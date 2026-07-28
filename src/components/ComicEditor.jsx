import React from 'react';
import { MessageCircle, Cloud, Zap } from 'lucide-react';
import { ComicPanel } from './ComicPreview';

const bubbleTypes = [
  { id: 'speech', icon: MessageCircle, label: 'Speech' },
  { id: 'thought', icon: Cloud, label: 'Thought' },
  { id: 'shout', icon: Zap, label: 'Shout' }
];

const sentiments = [
  { id: 'happy', label: 'Happy' },
  { id: 'angry', label: 'Angry' },
  { id: 'surprised', label: 'Surprised' }
];

const ComicEditor = ({ avatars, comicData, setComicData }) => {
  const updatePanel = (panelId, updates) => {
    setComicData(prev => ({
      ...prev,
      panels: prev.panels.map(p => p.id === panelId ? { ...p, ...updates } : p)
    }));
  };

  const addPanel = () => {
    const newId = `panel-${Date.now()}`;
    setComicData(prev => ({
      ...prev,
      panels: [...prev.panels, { id: newId, elements: [] }]
    }));
  };

  const removePanel = (panelId) => {
    setComicData(prev => ({
      ...prev,
      panels: prev.panels.filter(p => p.id !== panelId)
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem', fontFamily: 'var(--font-comic)', letterSpacing: '2px', color: 'black' }}>WRITE YOUR SCRIPT</h2>
        <p style={{ color: 'black', fontWeight: 600, fontSize: '1.25rem' }}>Set the scene, write dialog, and adjust elements directly in the preview.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {comicData.panels.map((panel, index) => {
          const selectedChar = avatars.find(a => a.id === panel.characterId);
          
          return (
          <div key={panel.id} className="comic-card" style={{ 
            padding: '2.5rem', 
            position: 'relative'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3 style={{ color: 'black', margin: 0, fontSize: '2rem', fontFamily: 'var(--font-comic)', letterSpacing: '1px' }}>PANEL {index + 1}</h3>
              {comicData.panels.length > 1 && (
                <button 
                  onClick={() => removePanel(panel.id)}
                  style={{ background: '#ff4d4d', border: '3px solid black', boxShadow: '3px 3px 0 black', padding: '0.5rem 1rem', color: 'white', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold', fontFamily: 'var(--font-main)' }}
                >
                  REMOVE
                </button>
              )}
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'center' }}>
              {/* Left Column: Form Controls */}
              <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '400px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '1.25rem', color: 'black', fontWeight: 800, fontFamily: 'var(--font-comic)', letterSpacing: '1px' }}>CHARACTER</label>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {avatars.map(a => {
                      const isSelected = panel.characterId === a.id;
                      return (
                        <div 
                          key={a.id}
                          onClick={() => {
                            updatePanel(panel.id, { characterId: a.id });
                            if (!panel.sentiment) updatePanel(panel.id, { characterId: a.id, sentiment: 'happy' });
                          }}
                          style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '0',
                            border: `3px solid black`,
                            boxShadow: isSelected ? '4px 4px 0 #ff4d4d' : '4px 4px 0 black',
                            cursor: 'pointer',
                            background: 'white',
                            opacity: isSelected ? 1 : 0.7,
                            overflow: 'hidden',
                            transform: isSelected ? 'translate(-2px, -2px)' : 'none',
                            transition: 'all 0.1s'
                          }}
                          title={a.name}
                        >
                          <img src={a.url} alt={a.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                      )
                    })}
                  </div>
                </div>

                {selectedChar && (
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '1.25rem', color: 'black', fontWeight: 800, fontFamily: 'var(--font-comic)', letterSpacing: '1px' }}>SENTIMENT</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {sentiments.map(s => {
                        const isSelected = (panel.sentiment || 'happy') === s.id;
                        return (
                          <div
                            key={s.id}
                            onClick={() => updatePanel(panel.id, { sentiment: s.id })}
                            style={{
                              flex: 1,
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '0.5rem',
                              cursor: 'pointer',
                              opacity: isSelected ? 1 : 0.7,
                              border: '3px solid black',
                              background: 'white',
                              boxShadow: isSelected ? '4px 4px 0 #38bdf8' : '4px 4px 0 black',
                              transform: isSelected ? 'translate(-2px, -2px)' : 'none',
                              padding: '0.5rem',
                              transition: 'all 0.1s'
                            }}
                          >
                            <img 
                              src={selectedChar.sentiments[s.id]} 
                              alt={s.label}
                              style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                            />
                            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'black' }}>{s.label.toUpperCase()}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '1.25rem', color: 'black', fontWeight: 800, fontFamily: 'var(--font-comic)', letterSpacing: '1px' }}>BUBBLE TYPE</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {bubbleTypes.map(type => {
                      const Icon = type.icon;
                      const isSelected = panel.bubbleType === type.id;
                      return (
                        <button
                          key={type.id}
                          onClick={() => updatePanel(panel.id, { bubbleType: type.id })}
                          style={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem',
                            background: isSelected ? '#ffd700' : 'white',
                            border: '3px solid black',
                            boxShadow: isSelected ? '4px 4px 0 black' : '4px 4px 0 rgba(0,0,0,0.2)',
                            transform: isSelected ? 'translate(-2px, -2px)' : 'none',
                            color: 'black',
                            cursor: 'pointer',
                            transition: 'all 0.1s'
                          }}
                        >
                          <Icon size={24} />
                          <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{type.label.toUpperCase()}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '1.25rem', color: 'black', fontWeight: 800, fontFamily: 'var(--font-comic)', letterSpacing: '1px' }}>DIALOGUE</label>
                  <textarea 
                    className="comic-input"
                    rows={4}
                    style={{ width: '100%', resize: 'vertical' }}
                    placeholder="WHAT ARE THEY SAYING?"
                    value={panel.text || ''}
                    onChange={(e) => updatePanel(panel.id, { text: e.target.value })}
                  />
                </div>
              </div>

              {/* Right Column: Live Preview */}
              <div style={{ flex: '0 0 auto', alignSelf: 'center', boxShadow: '10px 10px 0 rgba(0,0,0,0.5)', border: '6px solid black' }}>
                <ComicPanel 
                  panel={panel} 
                  idx={index} 
                  avatars={avatars} 
                  setComicData={setComicData} 
                />
              </div>
            </div>
          </div>
        )})}
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button className="comic-btn-secondary" onClick={addPanel} style={{ padding: '15px 40px', fontSize: '1.5rem', background: '#4ade80' }}>
          + ADD ANOTHER PANEL
        </button>
      </div>
    </div>
  );
};

export default ComicEditor;
