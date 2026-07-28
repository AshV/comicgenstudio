import React from 'react';
import { PenTool, Move, Download, Zap } from 'lucide-react';

const Home = ({ onStart }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      minHeight: '100vh', 
      justifyContent: 'center', 
      padding: '4rem 2rem',
      width: '100vw',
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      overflowY: 'auto',
      zIndex: 1000
    }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '6rem', maxWidth: '800px', position: 'relative', marginTop: '2rem' }}>
        
        <h1 className="comic-title" style={{ fontSize: 'clamp(4rem, 8vw, 6rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
          COMICGEN STUDIO!
        </h1>
        <div style={{ 
          background: 'white', 
          padding: '1.5rem', 
          border: '6px solid black', 
          boxShadow: '10px 10px 0 black',
          display: 'inline-block',
          marginBottom: '3.5rem',
          transform: 'rotate(-2deg)'
        }}>
          <p style={{ color: 'black', fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-main)' }}>
            The fastest way to create premium, highly customizable comic strips right in your browser. No drawing skills required!
          </p>
        </div>
        <br/>
        <button 
          className="comic-btn"
          onClick={onStart}
          style={{ transform: 'rotate(2deg)' }}
        >
          START CREATING NOW! <Zap size={24} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '10px' }} fill="white" />
        </button>
      </div>

      {/* How to use */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', width: '100%', maxWidth: '1200px', paddingBottom: '4rem' }}>
        
        <div className="comic-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <PenTool size={48} color="black" />
          </div>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-comic)', letterSpacing: '1px' }}>1. WRITE SCRIPT</h3>
          <p style={{ fontWeight: 600, fontSize: '1.1rem', color: 'black' }}>
            Add panels. Select characters, choose their sentiments, and write your dialogue instantly.
          </p>
        </div>

        <div className="comic-card" style={{ padding: '2.5rem', textAlign: 'center', transform: 'translateY(30px)' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <Move size={48} color="black" />
          </div>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-comic)', letterSpacing: '1px' }}>2. DESIGN & DRAG</h3>
          <p style={{ fontWeight: 600, fontSize: '1.1rem', color: 'black' }}>
            See the live visual preview right next to your script. Drag characters and speech bubbles to compose the perfect shot.
          </p>
        </div>

        <div className="comic-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <Download size={48} color="black" />
          </div>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-comic)', letterSpacing: '1px' }}>3. GRID & EXPORT</h3>
          <p style={{ fontWeight: 600, fontSize: '1.1rem', color: 'black' }}>
            Choose your perfect grid layout and download a crystal-clear image of your comic.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Home;
