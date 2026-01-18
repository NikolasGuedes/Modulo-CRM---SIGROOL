import { Menu } from 'lucide-react';

interface TopBarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onMenuToggle: () => void;
}

const sections = [
  { id: 'premissas', label: 'PREMISSAS GERAIS' },
  { id: 'cadastro', label: 'CADASTRO' },
  { id: 'vendas', label: 'CONTROLE DE VENDAS' },
  { id: 'relatorios', label: 'RELATÓRIOS GERAIS' },
  { id: 'relatorios-especificos', label: 'RELATÓRIOS ESPECÍFICOS' },
  { id: 'dashboard', label: 'DASHBOARD' },
  { id: 'instrucoes', label: 'INSTRUÇÕES' },
];

export function TopBar({ activeSection, onSectionChange, onMenuToggle }: TopBarProps) {
  return (
    <div style={{ 
      backgroundColor: '#2f2f2f', 
      height: '60px', 
      display: 'flex', 
      flexShrink: 0,
      overflowX: 'auto',
      overflowY: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.25)'
    }}>
      <button
        onClick={onMenuToggle}
        style={{ 
          color: 'white', 
          padding: '0 1rem',
          border: 'none',
          background: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0
        }}
        className="md:hidden"
      >
        <Menu size={24} />
      </button>
      
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => onSectionChange(section.id)}
          style={{
            height: '100%',
            padding: '0 18px',
            color: 'white',
            fontSize: '0.78rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            border: 'none',
            background: activeSection === section.id ? '#5b9bd5' : 'transparent',
            cursor: 'pointer',
            transition: 'background 0.2s, color 0.2s',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}
          onMouseEnter={(e) => {
            if (activeSection !== section.id) {
              e.currentTarget.style.background = '#3c3c3c';
            }
          }}
          onMouseLeave={(e) => {
            if (activeSection !== section.id) {
              e.currentTarget.style.background = 'transparent';
            }
          }}
        >
          {section.label}
        </button>
      ))}
    </div>
  );
}
