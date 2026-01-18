export function RelatoriosEspecificos() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ padding: '24px', backgroundColor: '#e9eef5', flexGrow: 1, overflow: 'auto' }}>
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '8px', 
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' }}>
            RELATÓRIOS ESPECÍFICOS
          </h2>
          <p style={{ color: '#666' }}>Conteúdo dos Relatórios Específicos...</p>
        </div>
      </div>
    </div>
  );
}
