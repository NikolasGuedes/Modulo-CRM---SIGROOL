import { FileText } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  const baseStyle: React.CSSProperties = {
    position: 'fixed',
    left: 0,
    top: 0,
    height: '100vh',
    width: '14rem',
    backgroundColor: '#243444',
    color: 'white',
    flexShrink: 0,
    zIndex: 1050,
    transition: 'transform 0.3s'
  };

  // No mobile: controla com isOpen
  // No desktop: sempre visível
  const mobileStyle: React.CSSProperties = {
    ...baseStyle,
    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)'
  };

  return (
    <>
      {/* Sidebar para mobile */}
      <div
        style={mobileStyle}
        className="md:hidden"
      >
        <div style={{
          height: '60px',
          padding: '0 1.25rem',
          fontSize: '1.5rem',
          color: 'white',
          fontWeight: 800,
          backgroundColor: '#1e2c3b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          letterSpacing: '2px',
          borderBottom: '1px solid #31465c',
          boxShadow: '0 2px 6px rgba(0,0,0,0.25)'
        }}>
          SIGROOL
        </div>
        
        <nav style={{ marginTop: '1rem' }}>
          <a
            href="#"
            style={{
              backgroundColor: '#243444',
              color: '#d7dee6',
              border: 'none',
              padding: '16px 20px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              fontWeight: 'bold',
              borderLeft: '4px solid transparent',
              gap: '12px',
              letterSpacing: '0.01em',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2d3e52';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.borderLeft = '4px solid #5b9bd5';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#243444';
              e.currentTarget.style.color = '#d7dee6';
              e.currentTarget.style.borderLeft = '4px solid transparent';
            }}
          >
            <FileText style={{ marginRight: '0.25rem' }} size={20} />
            Gestão CRM
          </a>
        </nav>
      </div>

      {/* Sidebar para desktop - sempre visível */}
      <div
        style={{ ...baseStyle, transform: 'translateX(0)' }}
        className="hidden md:block"
      >
        <div style={{
          height: '60px',
          padding: '0 1.25rem',
          fontSize: '1.5rem',
          color: 'white',
          fontWeight: 800,
          backgroundColor: '#1e2c3b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          letterSpacing: '2px',
          borderBottom: '1px solid #31465c',
          boxShadow: '0 2px 6px rgba(0,0,0,0.25)'
        }}>
          SIGROOL
        </div>
        
        <nav style={{ marginTop: '1rem' }}>
          <a
            href="#"
            style={{
              backgroundColor: '#243444',
              color: '#d7dee6',
              border: 'none',
              padding: '16px 20px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              fontWeight: 'bold',
              borderLeft: '4px solid transparent',
              gap: '12px',
              letterSpacing: '0.01em',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2d3e52';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.borderLeft = '4px solid #5b9bd5';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#243444';
              e.currentTarget.style.color = '#d7dee6';
              e.currentTarget.style.borderLeft = '4px solid transparent';
            }}
          >
            <FileText style={{ marginRight: '0.25rem' }} size={20} />
            Gestão CRM
          </a>
        </nav>
      </div>
    </>
  );
}
