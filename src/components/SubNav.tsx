interface SubNavProps {
  tabs: { id: string; label: string }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function SubNav({ tabs, activeTab, onTabChange }: SubNavProps) {
  return (
    <div style={{ 
      backgroundColor: '#5b9bd5', 
      height: '56px', 
      display: 'flex', 
      alignItems: 'flex-end',
      paddingLeft: '24px',
      paddingRight: '12px',
      gap: '8px',
      boxShadow: '0 3px 8px rgba(0,0,0,0.12)',
      flexShrink: 0
    }}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          style={{
            padding: '10px 18px',
            fontSize: '0.7rem',
            fontWeight: 'bold',
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: activeTab === tab.id ? '#f7f9fb' : 'transparent',
            color: activeTab === tab.id ? '#243447' : 'white',
            borderRadius: activeTab === tab.id ? '8px 8px 0 0' : '8px 8px 0 0',
            boxShadow: activeTab === tab.id ? '0 -2px 6px rgba(0,0,0,0.08)' : 'none',
            opacity: activeTab === tab.id ? 1 : 0.85,
            transition: 'opacity 0.2s, background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => {
            if (activeTab !== tab.id) e.currentTarget.style.opacity = '0.8';
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
