import { useState } from 'react';
import './App.css';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { PremissasGerais } from '@/pages/PremissasGerais';
import { Cadastro } from '@/pages/Cadastro';
import { ControleVendas } from '@/pages/ControleVendas';
import { RelatoriosGerais } from '@/pages/RelatoriosGerais';
import { RelatoriosEspecificos } from '@/pages/RelatoriosEspecificos';
import { Dashboard } from '@/pages/Dashboard';
import { Instrucoes } from '@/pages/Instrucoes';

function App() {
  const [activeSection, setActiveSection] = useState('premissas');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'premissas':
        return <PremissasGerais />;
      case 'cadastro':
        return <Cadastro />;
      case 'vendas':
        return <ControleVendas />;
      case 'relatorios':
        return <RelatoriosGerais />;
      case 'relatorios-especificos':
        return <RelatoriosEspecificos />;
      case 'dashboard':
        return <Dashboard />;
      case 'instrucoes':
        return <Instrucoes />;
      default:
        return <PremissasGerais />;
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      width: '100vw', 
      overflow: 'hidden',
      backgroundColor: '#e9eef5',
      margin: 0,
      padding: 0,
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <Sidebar isOpen={isSidebarOpen} />
      
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        width: '100%',
        overflow: 'hidden',
        transition: 'margin 0.3s',
        backgroundColor: '#e9eef5'
      }}
      className="md:ml-56"
      >
        <TopBar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection}
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        
        <main style={{ 
          flexGrow: 1, 
          overflow: 'hidden', 
          display: 'flex', 
          flexDirection: 'column',
          backgroundColor: '#e9eef5'
        }}>
          {renderContent()}
        </main>

        <footer style={{
          backgroundColor: '#e9eef5',
          color: '#6b7280',
          fontSize: '0.78rem',
          padding: '0.75rem 1.5rem',
          borderTop: '1px solid #d6deea',
          textAlign: 'right',
          flexShrink: 0
        }}>
          SIGROOL CRM © 2026 - Gestão Integrada de Dados Profissionais
        </footer>
      </div>

      {/* Overlay para fechar sidebar no mobile */}
      {isSidebarOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1040
          }}
          className="md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
