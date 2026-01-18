import { useState } from 'react';
import { SubNav } from '../components/SubNav';

const tabs = [
  { id: 'geral', label: 'GERAL' },
  { id: 'por-segmento', label: 'POR SEGMENTO' },
  { id: 'por-perfil', label: 'POR PERFIL' },
  { id: 'por-localizacao', label: 'POR LOCALIZAÇÃO' },
];

export function RelatoriosGerais() {
  const [activeTab, setActiveTab] = useState('geral');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <SubNav tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div style={{ padding: '24px', backgroundColor: '#e9eef5', flexGrow: 1, overflow: 'auto' }}>
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '8px', 
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' }}>
            RELATÓRIOS GERAIS - {tabs.find(t => t.id === activeTab)?.label}
          </h2>
          <p style={{ color: '#666' }}>Conteúdo...</p>
        </div>
      </div>
    </div>
  );
}
