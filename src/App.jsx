import { useState } from 'react';
import { Palette, PenTool, Download } from 'lucide-react';
import Stepper from './components/Stepper';
import ComicEditor from './components/ComicEditor';
import ComicPreview from './components/ComicPreview';
import Home from './components/Home';

const avatars = [
  { 
    id: 'superhero', 
    name: 'Superhero', 
    url: '/avatars/superhero.png',
    sentiments: { happy: '/avatars/superhero.png', angry: '/avatars/superhero_angry.png', surprised: '/avatars/superhero_surprised.png' }
  },
  { 
    id: 'detective', 
    name: 'Detective', 
    url: '/avatars/detective.png',
    sentiments: { happy: '/avatars/detective.png', angry: '/avatars/detective_angry.png', surprised: '/avatars/detective_surprised.png' }
  },
  { 
    id: 'alien', 
    name: 'Alien', 
    url: '/avatars/alien.png',
    sentiments: { happy: '/avatars/alien.png', angry: '/avatars/alien_angry.png', surprised: '/avatars/alien_surprised.png' }
  },
  { 
    id: 'robot', 
    name: 'Robot', 
    url: '/avatars/robot.png',
    sentiments: { happy: '/avatars/robot.png', angry: '/avatars/robot_angry.png', surprised: '/avatars/robot_surprised.png' }
  }
];

function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [step, setStep] = useState(1);
  const [comicData, setComicData] = useState({
    panels: [
      { id: 'panel-1', elements: [] }
    ]
  });

  const nextStep = () => {
    if (step < 2) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  if (!isStarted) {
    return <Home onStart={() => setIsStarted(true)} />;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', fontFamily: 'var(--font-comic)', letterSpacing: '2px', color: '#ffd700', WebkitTextStroke: '2px black', textShadow: '4px 4px 0px #ff4d4d' }}>
          COMICGEN STUDIO
        </h1>
      </header>

      <main style={{ padding: '0', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <Stepper currentStep={step} />

        <div style={{ minHeight: '500px' }}>
          {step === 1 && (
            <ComicEditor 
              avatars={avatars}
              comicData={comicData}
              setComicData={setComicData}
            />
          )}
          
          {step === 2 && (
            <ComicPreview 
              comicData={comicData} 
              avatars={avatars}
              setComicData={setComicData}
            />
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '2rem', borderTop: '4px solid black' }}>
          <button 
            className="comic-btn-secondary" 
            onClick={prevStep} 
            disabled={step === 1}
            style={{ opacity: step === 1 ? 0.5 : 1 }}
          >
            Back
          </button>
          
          {step < 2 ? (
            <button 
              className="comic-btn" 
              onClick={nextStep}
            >
              Preview Comic <PenTool size={18} style={{ verticalAlign: 'middle', marginLeft: '5px' }} />
            </button>
          ) : (
            <button 
              className="comic-btn" 
              onClick={() => document.getElementById('download-comic-btn').click()}
            >
              Export Comic <Download size={18} style={{ verticalAlign: 'middle', marginLeft: '5px' }} />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
