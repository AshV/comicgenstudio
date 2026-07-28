import React, { useRef, useEffect, useState } from 'react';
import html2canvas from 'html2canvas';
import { Rnd } from 'react-rnd';
import { FlipHorizontal } from 'lucide-react';

export const ComicPanel = ({ panel, idx, avatars, setComicData, isExport = false }) => {
  const charInfo = avatars.find(a => a.id === panel.characterId);
  const sentiment = panel.sentiment || 'happy';
  const imgUrl = charInfo ? charInfo.sentiments[sentiment] : null;

  const updatePanel = (updates) => {
    if (setComicData) {
      setComicData(prev => ({
        ...prev,
        panels: prev.panels.map(p => p.id === panel.id ? { ...p, ...updates } : p)
      }));
    }
  };

  const getBackgroundStyle = (sentiment) => {
    const angrySvg = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><path d="M-7,35 L35,-7 M21,63 L63,21 M-35,7 L7,-35" stroke="rgba(0,0,0,0.1)" stroke-width="14"/></svg>`);
    const surprisedSvg = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"><circle cx="0" cy="0" r="20" fill="none" stroke="#ff8c00" stroke-width="12"/><circle cx="50" cy="0" r="20" fill="none" stroke="#ff8c00" stroke-width="12"/><circle cx="0" cy="50" r="20" fill="none" stroke="#ff8c00" stroke-width="12"/><circle cx="50" cy="50" r="20" fill="none" stroke="#ff8c00" stroke-width="12"/><circle cx="25" cy="25" r="20" fill="none" stroke="#ff8c00" stroke-width="12"/></svg>`);
    const happySvg = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15"><circle cx="2" cy="2" r="2" fill="#ffffff"/></svg>`);

    if (sentiment === 'angry') {
      return {
        backgroundColor: '#ff4d4d',
        backgroundImage: `url("data:image/svg+xml;utf8,${angrySvg}")`
      };
    }
    if (sentiment === 'surprised') {
      return {
        backgroundColor: '#ffd700',
        backgroundImage: `url("data:image/svg+xml;utf8,${surprisedSvg}")`
      };
    }
    return {
      backgroundColor: '#87ceeb',
      backgroundImage: `url("data:image/svg+xml;utf8,${happySvg}")`
    };
  };

  // Default positions and sizes
  const charPos = panel.charPos || { x: 20, y: 80 };
  const charSize = panel.charSize || { width: 280, height: 320 };
  const charFlip = panel.charFlip || false;

  const bubblePos = panel.bubblePos || { x: 10, y: 10 };
  const bubbleSize = panel.bubbleSize || { width: 300, height: 100 };
  
  // Dynamically calculate if the bubble should flip to face the character
  const charCenterX = charPos.x + (parseInt(charSize.width) || 280) / 2;
  const bw = parseInt(bubbleSize.width) || 300;
  const bh = parseInt(bubbleSize.height) || 100;
  const bubbleCenterX = bubblePos.x + bw / 2;
  const autoBubbleFlip = bubbleCenterX > charCenterX;
  
  const dynamicFontSize = Math.max(12, Math.min(bw / 10, bh / 4));

  return (
    <div 
      style={{
        width: '320px',
        height: '380px',
        border: '4px solid black',
        position: 'relative',
        overflow: 'hidden',
        ...getBackgroundStyle(sentiment)
      }}
    >
      {/* Panel Number Box */}
      {!isExport && (
        <div style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'white', padding: '4px 10px', border: '3px solid black', fontWeight: 'bold', zIndex: 15, color: 'black', fontFamily: 'var(--font-comic)', fontSize: '18px', boxShadow: '2px 2px 0 rgba(0,0,0,1)', pointerEvents: 'none' }}>
          {idx + 1}
        </div>
      )}

      {/* Character */}
      {imgUrl && (
        isExport ? (
          <div style={{
            position: 'absolute',
            left: charPos.x,
            top: charPos.y,
            width: charSize.width,
            height: charSize.height,
            zIndex: 5
          }}>
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              <img 
                src={imgUrl} 
                alt="Character"
                crossOrigin="anonymous"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transform: `scaleX(${charFlip ? -1 : 1}) ${sentiment === 'surprised' ? 'scale(1.1) translateY(-10px)' : ''}`,
                }}
              />
            </div>
          </div>
        ) : (
          <Rnd
            position={charPos}
            size={charSize}
            onDragStop={(e, d) => updatePanel({ charPos: { x: d.x, y: d.y } })}
            onResizeStop={(e, direction, ref, delta, position) => {
              updatePanel({
                charSize: { width: ref.style.width, height: ref.style.height },
                charPos: position
              });
            }}
            lockAspectRatio={true}
            style={{ zIndex: 5 }}
          >
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              <button 
                onClick={(e) => { e.stopPropagation(); updatePanel({ charFlip: !charFlip }); }}
                style={{ position: 'absolute', top: -30, right: 0, background: 'var(--accent-primary)', border: 'none', borderRadius: '4px', padding: '4px', cursor: 'pointer', zIndex: 20 }}
                title="Flip Character"
              >
                <FlipHorizontal size={14} color="white" />
              </button>
              <img 
                src={imgUrl} 
                alt="Character"
                crossOrigin="anonymous"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transform: `scaleX(${charFlip ? -1 : 1}) ${sentiment === 'surprised' ? 'scale(1.1) translateY(-10px)' : ''}`,
                  transition: 'transform 0.3s',
                  pointerEvents: 'none' // Prevent native image dragging
                }}
              />
            </div>
          </Rnd>
        )
      )}

      {/* Bubble */}
      {panel.text && panel.bubbleType && (
        isExport ? (
          <div style={{
            position: 'absolute',
            left: bubblePos.x,
            top: bubblePos.y,
            width: bubbleSize.width,
            height: bubbleSize.height,
            zIndex: 10
          }}>
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <div 
                className={`comic-bubble comic-bubble-${panel.bubbleType}`}
                style={{ 
                  margin: 0,
                  width: '100%',
                  height: '100%',
                  maxWidth: 'none',
                  minWidth: '50px',
                  transform: autoBubbleFlip ? 'scaleX(-1)' : 'none'
                }}
              >
                {panel.bubbleType === 'shout' && (
                  <>
                    <div className="comic-bubble-shout-bg" />
                    <div className="comic-bubble-shout-inner" />
                  </>
                )}
                <span style={{ 
                  position: 'relative', 
                  zIndex: 2, 
                  display: 'inline-block',
                  transform: autoBubbleFlip ? 'scaleX(-1)' : 'none',
                  fontSize: `${dynamicFontSize}px`
                }}>
                  {panel.text}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <Rnd
            position={bubblePos}
            size={bubbleSize}
            onDragStop={(e, d) => updatePanel({ bubblePos: { x: d.x, y: d.y } })}
            onResizeStop={(e, direction, ref, delta, position) => {
              updatePanel({
                bubbleSize: { width: ref.style.width, height: ref.style.height },
                bubblePos: position
              });
            }}
            style={{ zIndex: 10 }}
          >
             <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <div 
                className={`comic-bubble comic-bubble-${panel.bubbleType}`}
                style={{ 
                  margin: 0,
                  width: '100%',
                  height: '100%',
                  maxWidth: 'none', // Override index.css constraints
                  minWidth: '50px',
                  transform: autoBubbleFlip ? 'scaleX(-1)' : 'none',
                  transition: 'transform 0.3s'
                }}
              >
                {panel.bubbleType === 'shout' && (
                  <>
                    <div className="comic-bubble-shout-bg" />
                    <div className="comic-bubble-shout-inner" />
                  </>
                )}
                <span style={{ 
                  position: 'relative', 
                  zIndex: 2, 
                  display: 'inline-block',
                  transform: autoBubbleFlip ? 'scaleX(-1)' : 'none',
                  transition: 'transform 0.3s',
                  fontSize: `${dynamicFontSize}px`
                }}>
                  {panel.text}
                </span>
              </div>
            </div>
          </Rnd>
        )
      )}
    </div>
  );
};


const ComicPreview = ({ comicData, avatars, setComicData }) => {
  const exportRef = useRef(null);
  const [exportLayout, setExportLayout] = useState('row');

  useEffect(() => {
    window.downloadComic = async () => {
      if (exportRef.current) {
        try {
          // Temporarily make it visible for html2canvas to capture it accurately
          exportRef.current.style.left = '0';
          exportRef.current.style.top = '0';
          exportRef.current.style.zIndex = '-1000';
          
          const canvas = await html2canvas(exportRef.current, { 
            scale: 2,
            backgroundColor: '#ffffff',
            useCORS: true
          });
          
          exportRef.current.style.left = '-10000px';
          exportRef.current.style.top = '-10000px';
          
          const link = document.createElement('a');
          link.download = 'my-comic-strip.png';
          link.href = canvas.toDataURL('image/png');
          link.click();
        } catch (error) {
          console.error("Error generating comic image", error);
        }
      }
    };
  }, []);

  const getGridTemplate = () => {
    switch (exportLayout) {
      case 'col': return '320px';
      case 'grid2': return 'repeat(2, 320px)';
      case 'grid3': return 'repeat(3, 320px)';
      case 'row': default: return `repeat(${comicData.panels.length}, 320px)`;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem', fontFamily: 'var(--font-comic)', letterSpacing: '2px', color: 'black' }}>YOUR MASTERPIECE</h2>
        <p style={{ color: 'black', fontWeight: 600, fontSize: '1.25rem' }}>Drag and resize elements directly in the preview!</p>
      </div>

      <div className="comic-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1.5rem 2.5rem', border: '4px solid black' }}>
        <span style={{ fontWeight: 800, color: 'black', fontFamily: 'var(--font-comic)', fontSize: '1.25rem', letterSpacing: '1px' }}>EXPORT LAYOUT:</span>
        <select 
          className="comic-input"
          value={exportLayout} 
          onChange={(e) => setExportLayout(e.target.value)}
          style={{ padding: '0.5rem 1rem', fontSize: '1rem', cursor: 'pointer' }}
        >
          <option value="row">Single Row (Horizontal)</option>
          <option value="col">Single Column (Vertical)</option>
          <option value="grid2">2-Column Grid</option>
          <option value="grid3">3-Column Grid</option>
        </select>
      </div>

      {/* Visual Preview Container (matching export layout) */}
      <div 
        style={{ 
          display: 'grid',
          gridTemplateColumns: getGridTemplate(),
          justifyContent: 'center',
          gap: '15px', 
          background: 'white', 
          padding: '20px', 
          border: '6px solid black',
          maxWidth: '100%',
          overflowX: 'auto',
          boxShadow: '14px 14px 0 rgba(0,0,0,1)'
        }}
      >
        {comicData.panels.map((panel, idx) => (
          <ComicPanel 
            key={panel.id} 
            panel={panel} 
            idx={idx} 
            avatars={avatars} 
            setComicData={setComicData}
          />
        ))}
      </div>
      
      {/* Hidden Export Container */}
      <div style={{ position: 'fixed', left: '-10000px', top: '-10000px', pointerEvents: 'none' }}>
        <div 
          ref={exportRef}
          style={{
            display: 'grid',
            gridTemplateColumns: getGridTemplate(),
            gap: '15px',
            background: 'white',
            padding: '20px',
            width: 'max-content'
          }}
        >
          {comicData.panels.map((panel, idx) => (
            <ComicPanel 
              key={`export-${panel.id}`} 
              panel={panel} 
              idx={idx} 
              avatars={avatars}
              isExport={true}
            />
          ))}
        </div>
      </div>
      
      <button 
        id="download-comic-btn" 
        style={{ display: 'none' }} 
        onClick={() => window.downloadComic()}
      />
    </div>
  );
};

export default ComicPreview;
