import { useState } from 'react';
import { SubNav } from '../components/SubNav';
import { DataTable, type DataRow } from '../components/DataTable';

const tabs = [
  { id: 'dados-gerais', label: 'DADOS GERAIS' },
  { id: 'segmentacao', label: 'SEGMENTAÇÃO' },
  { id: 'perfil', label: 'PERFIL' },
  { id: 'indicacoes', label: 'INDICAÇÕES' },
  { id: 'localizacao', label: 'LOCALIZAÇÃO' },
];

export function PremissasGerais() {
  const [activeTab, setActiveTab] = useState('dados-gerais');
  const [segmentacaoFatoresData, setSegmentacaoFatoresData] = useState<DataRow[]>([
    { id: 1, fator: 'Área de Interesse', saved: true },
    { id: 2, fator: 'Localização', saved: true },
    { id: 3, fator: 'Ramo de Atividade', saved: true },
    { id: 4, fator: 'Idade', saved: true },
    { id: 5, fator: 'Definir fator 5...', saved: false },
    { id: 6, fator: 'Definir fator 6...', saved: false },
    { id: 7, fator: 'Definir fator 7...', saved: false },
    { id: 8, fator: 'Definir fator 8...', saved: false },
    { id: 9, fator: 'Definir fator 9...', saved: false },
    { id: 10, fator: 'Definir fator 10...', saved: false },
  ]);

  const [etapasCicloData, setEtapasCicloData] = useState<DataRow[]>([
    { id: 1, etapa: '1º Contato', saved: true },
    { id: 2, etapa: 'Negociação', saved: true },
    { id: 3, etapa: 'Dados Cadastrais', saved: true },
    { id: 4, etapa: 'Venda Concluída', saved: true },
    { id: 5, etapa: 'Entrega', saved: true },
    { id: 6, etapa: 'Pós-Venda', saved: true },
    { id: 7, etapa: 'Nome da etapa 7...', saved: false },
    { id: 8, etapa: 'Nome da etapa 8...', saved: false },
    { id: 9, etapa: 'Nome da etapa 9...', saved: false },
    { id: 10, etapa: 'Nome da etapa 10...', saved: false },
  ]);
  const [segmentacaoData, setSegmentacaoData] = useState<DataRow[]>([
    { id: 1, fator: 'Área de Interesse', saved: true },
    { id: 2, fator: 'Localização', saved: true },
    { id: 3, fator: 'Ramo de Atividade', saved: true },
    { id: 4, fator: 'Idade', saved: true },
    { id: 5, fator: 'Definir fator 5...', saved: false },
    { id: 6, fator: 'Definir fator 6...', saved: false },
    { id: 7, fator: 'Definir fator 7...', saved: false },
    { id: 8, fator: 'Definir fator 8...', saved: false },
    { id: 9, fator: 'Definir fator 9...', saved: false },
    { id: 10, fator: 'Definir fator 10...', saved: false },
  ]);

  const [perfilSegmentacaoData, setPerfilSegmentacaoData] = useState<DataRow[]>([
    { id: 1, areaInteresse: 'Ex: Marketing', localizacao: 'Ex: Sul', ramo: 'Ex: Varejo', idade: 'Ex: 18-30', outro: '', saved: false },
    { id: 2, areaInteresse: 'Ex: Marketing', localizacao: 'Ex: Sul', ramo: 'Ex: Varejo', idade: 'Ex: 18-30', outro: '', saved: false },
    { id: 3, areaInteresse: 'Ex: Marketing', localizacao: 'Ex: Sul', ramo: 'Ex: Varejo', idade: 'Ex: 18-30', outro: '', saved: false },
    { id: 4, areaInteresse: 'Ex: Marketing', localizacao: 'Ex: Sul', ramo: 'Ex: Varejo', idade: 'Ex: 18-30', outro: '', saved: false },
    { id: 5, areaInteresse: 'Ex: Marketing', localizacao: 'Ex: Sul', ramo: 'Ex: Varejo', idade: 'Ex: 18-30', outro: '', saved: false },
  ]);

  const [perfilClienteData, setPerfilClienteData] = useState<DataRow[]>([
    { id: 1, perfil: 'Fiel', observacoes: '...', saved: true },
    { id: 2, perfil: 'Regular', observacoes: '...', saved: true },
    { id: 3, perfil: 'Prospectar', observacoes: '...', saved: true },
    { id: 4, perfil: 'Inativo', observacoes: '...', saved: true },
    { id: 5, perfil: 'Nome do perfil...', observacoes: '...', saved: false },
  ]);

  const [indicacoesData, setIndicacoesData] = useState<DataRow[]>([
    { id: 1, canal: 'Site', saved: true },
    { id: 2, canal: 'Indicação Direta', saved: true },
    { id: 3, canal: 'Instagram', saved: true },
    { id: 4, canal: 'Google Ads', saved: true },
    { id: 5, canal: 'Origem...', saved: false },
  ]);

  const [localizacaoData, setLocalizacaoData] = useState<DataRow[]>([
    { id: 1, localidade: 'São Paulo (SP)', saved: true },
    { id: 2, localidade: 'Rio de Janeiro (RJ)', saved: true },
    { id: 3, localidade: 'Ceará (CE)', saved: true },
    { id: 4, localidade: 'Cidade/Estado...', saved: false },
    { id: 5, localidade: 'Cidade/Estado...', saved: false },
  ]);

  const [cicloVendasData, setCicloVendasData] = useState<DataRow[]>([
    { id: 1, etapa: '1º Contato', saved: true },
    { id: 2, etapa: 'Negociação', saved: true },
    { id: 3, etapa: 'Dados Cadastrais', saved: true },
    { id: 4, etapa: 'Venda Concluída', saved: true },
    { id: 5, etapa: 'Entrega', saved: true },
    { id: 6, etapa: 'Pós-Venda', saved: true },
    { id: 7, etapa: 'Nome da etapa 7...', saved: false },
    { id: 8, etapa: 'Nome da etapa 8...', saved: false },
    { id: 9, etapa: 'Nome da etapa 9...', saved: false },
    { id: 10, etapa: 'Nome da etapa 10...', saved: false },
  ]);

  const handleSaveSegmentacao = (id: number, row: DataRow) => {
    setSegmentacaoData(segmentacaoData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleSaveCicloVendas = (id: number, row: DataRow) => {
    setCicloVendasData(cicloVendasData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleSavePerfilSegmentacao = (id: number, row: DataRow) => {
    setPerfilSegmentacaoData(perfilSegmentacaoData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleSavePerfilCliente = (id: number, row: DataRow) => {
    setPerfilClienteData(perfilClienteData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleSaveIndicacoes = (id: number, row: DataRow) => {
    setIndicacoesData(indicacoesData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleSaveLocalizacao = (id: number, row: DataRow) => {
    setLocalizacaoData(localizacaoData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleDelete = (id: number) => {
    if (confirm('Deseja realmente excluir este item?')) {
      setSegmentacaoData(segmentacaoData.filter(item => item.id !== id));
      setCicloVendasData(cicloVendasData.filter(item => item.id !== id));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <SubNav tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      
      {activeTab === 'segmentacao' && (
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '24px',
          overflow: 'auto', 
          flexGrow: 1,
          backgroundColor: '#e9eef5',
          padding: '24px'
        }}
        className="md:grid-cols-2"
        >
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            display: 'flex', 
            flexDirection: 'column',
            gap: '12px'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#2c3e50', padding: '0 4px', borderLeft: '4px solid #5b9bd5', paddingLeft: '12px', marginBottom: '8px' }}>
              Fatores de Segmentação
            </h3>
            <DataTable
              columns={[{ key: 'fator', label: 'Fatores de Segmentação' }]}
              data={segmentacaoData}
              onSave={handleSaveSegmentacao}
              onDelete={handleDelete}
            />
          </div>
          
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            display: 'flex', 
            flexDirection: 'column',
            gap: '12px'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#2c3e50', padding: '0 4px', borderLeft: '4px solid #48bb78', paddingLeft: '12px', marginBottom: '8px' }}>
              Etapas do Ciclo de Vendas
            </h3>
            <DataTable
              columns={[{ key: 'etapa', label: 'Etapas do Ciclo de Vendas' }]}
              data={cicloVendasData}
              onSave={handleSaveCicloVendas}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}

      {activeTab === 'perfil' && (
        <div style={{ overflow: 'auto', flexGrow: 1, backgroundColor: '#e9eef5', padding: '24px' }}>
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            marginBottom: '24px'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '16px', color: '#2c3e50', borderLeft: '4px solid #5b9bd5', paddingLeft: '12px' }}>
              Segmentação de Perfil
            </h3>
            <DataTable
              columns={[
                { key: 'areaInteresse', label: 'Área de interesse' },
                { key: 'localizacao', label: 'Localização' },
                { key: 'ramo', label: 'Ramo' },
                { key: 'idade', label: 'Idade' },
                { key: 'outro', label: 'Outro' },
              ]}
              data={perfilSegmentacaoData}
              onSave={handleSavePerfilSegmentacao}
              onDelete={handleDelete}
            />
          </div>
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '16px', color: '#2c3e50', borderLeft: '4px solid #48bb78', paddingLeft: '12px' }}>
              Perfil do Cliente
            </h3>
            <DataTable
              columns={[
                { key: 'perfil', label: 'Perfil do Cliente', width: '200px' },
                { key: 'observacoes', label: 'Observações' },
              ]}
              data={perfilClienteData}
              onSave={handleSavePerfilCliente}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}

      {activeTab === 'indicacoes' && (
        <div style={{ padding: '24px', overflow: 'auto', flexGrow: 1, backgroundColor: '#e9eef5' }}>
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <DataTable
              columns={[{ key: 'canal', label: 'Canal de Indicação', width: '300px' }]}
              data={indicacoesData}
              onSave={handleSaveIndicacoes}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}

      {activeTab === 'localizacao' && (
        <div style={{ padding: '24px', overflow: 'auto', flexGrow: 1, backgroundColor: '#e9eef5' }}>
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <DataTable
              columns={[{ key: 'localidade', label: 'Localidade Cadastrada', width: '300px' }]}
              data={localizacaoData}
              onSave={handleSaveLocalizacao}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}

      {activeTab === 'dados-gerais' && (
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '24px',
          overflow: 'auto', 
          flexGrow: 1,
          backgroundColor: '#e9eef5',
          padding: '24px'
        }}
        className="md:grid-cols-2"
        >
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            display: 'flex', 
            flexDirection: 'column',
            gap: '12px'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#2c3e50', padding: '0 4px', borderLeft: '4px solid #5b9bd5', paddingLeft: '12px', marginBottom: '8px' }}>
              Fatores de Segmentação
            </h3>
            <DataTable
              columns={[{ key: 'fator', label: 'Fatores de Segmentação' }]}
              data={segmentacaoFatoresData}
              onSave={(id, row) => setSegmentacaoFatoresData(segmentacaoFatoresData.map(item => item.id === id ? { ...row, saved: true } : item))}
              onDelete={(id) => setSegmentacaoFatoresData(segmentacaoFatoresData.filter(item => item.id !== id))}
            />
          </div>
          
          <div style={{ 
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            display: 'flex', 
            flexDirection: 'column',
            gap: '12px'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#2c3e50', padding: '0 4px', borderLeft: '4px solid #48bb78', paddingLeft: '12px', marginBottom: '8px' }}>
              Etapas do Ciclo de Vendas
            </h3>
            <DataTable
              columns={[{ key: 'etapa', label: 'Etapas do Ciclo de Vendas' }]}
              data={etapasCicloData}
              onSave={(id, row) => setEtapasCicloData(etapasCicloData.map(item => item.id === id ? { ...row, saved: true } : item))}
              onDelete={(id) => setEtapasCicloData(etapasCicloData.filter(item => item.id !== id))}
            />
          </div>
        </div>
      )}
    </div>
  );
}
