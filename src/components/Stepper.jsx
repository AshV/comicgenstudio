import React from 'react';
import { Users, PenTool, Image as ImageIcon } from 'lucide-react';

const Stepper = ({ currentStep }) => {
  const steps = [
    { num: 1, label: 'Write Script', icon: PenTool },
    { num: 2, label: 'Preview', icon: ImageIcon }
  ];

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '24px', left: '10%', right: '10%', height: '2px', background: 'var(--border-color)', zIndex: 0 }} />
      
      {steps.map((step) => {
        const Icon = step.icon;
        const isActive = currentStep >= step.num;
        
        return (
          <div key={step.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, gap: '0.5rem', width: '100px' }}>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              borderRadius: '50%', 
              background: isActive ? 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' : 'var(--bg-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isActive ? 'var(--shadow-glow)' : 'none',
              transition: 'all 0.3s ease',
              border: isActive ? 'none' : '1px solid var(--border-color)'
            }}>
              <Icon color={isActive ? '#fff' : 'var(--text-secondary)'} size={20} />
            </div>
            <span style={{ 
              fontSize: '0.875rem', 
              fontWeight: isActive ? '600' : '400',
              color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)'
            }}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
