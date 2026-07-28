import React from 'react';

const AvatarSelection = ({ avatars, selected, onSelect }) => {
  const toggleSelection = (id) => {
    if (selected.includes(id)) {
      onSelect(selected.filter(a => a !== id));
    } else {
      onSelect([...selected, id]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Who's in your comic?</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Select one or more characters for your cast.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {avatars.map((avatar) => {
          const isSelected = selected.includes(avatar.id);
          
          return (
            <div 
              key={avatar.id}
              onClick={() => toggleSelection(avatar.id)}
              style={{
                width: '180px',
                padding: '1rem',
                borderRadius: 'var(--radius-lg)',
                background: isSelected ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-secondary)',
                border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                transform: isSelected ? 'translateY(-5px)' : 'none',
                boxShadow: isSelected ? 'var(--shadow-glow)' : 'var(--shadow-md)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <img 
                src={avatar.url} 
                alt={avatar.name} 
                style={{ 
                  width: '120px', 
                  height: '120px', 
                  borderRadius: '50%', 
                  objectFit: 'cover',
                  border: '2px solid var(--bg-primary)'
                }} 
              />
              <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{avatar.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AvatarSelection;
