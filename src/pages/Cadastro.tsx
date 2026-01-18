import { useState } from 'react';
import { SubNav } from '../components/SubNav';
import { DataTable, type DataRow } from '../components/DataTable';

const tabs = [
  { id: 'clientes', label: 'CLIENTES' },
  { id: 'vendedores', label: 'VENDEDORES' },
  { id: 'metas', label: 'METAS' },
];

export function Cadastro() {
  const [activeTab, setActiveTab] = useState('clientes');
  const [clientesData, setClientesData] = useState<DataRow[]>([
    { id: 1, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 2, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 3, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 4, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 5, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 6, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 7, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 8, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 9, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
    { id: 10, nome: 'Nome...', infoAdicional: '', dataCadastro: 'DD/MM/AAAA', comoConheceu: '', telefone: '', email: '', localidade: '', qtdCompras: '', valorTotal: '', perfil: '', areaInteresse: '', saved: false },
  ]);

  const [vendedoresData, setVendedoresData] = useState<DataRow[]>([
    { id: 1, nome: 'Nome...', observacoes: '', vendasRealizadas: '', vendasAberto: '', saved: false },
    { id: 2, nome: 'Nome...', observacoes: '', vendasRealizadas: '', vendasAberto: '', saved: false },
    { id: 3, nome: 'Nome...', observacoes: '', vendasRealizadas: '', vendasAberto: '', saved: false },
    { id: 4, nome: 'Nome...', observacoes: '', vendasRealizadas: '', vendasAberto: '', saved: false },
    { id: 5, nome: 'Nome...', observacoes: '', vendasRealizadas: '', vendasAberto: '', saved: false },
  ]);

  const [metasData, setMetasData] = useState<DataRow[]>([
    { id: 0, localizacao: 'Total Geral', jan: 'R$ 6.000', fev: 'R$ 6.500', mar: 'R$ 12.000', abr: '', mai: '', jun: '', jul: '', ago: '', set: '', out: '', nov: '', saved: true },
    { id: 1, localizacao: 'Estado...', jan: '', fev: '', mar: '', abr: '', mai: '', jun: '', jul: '', ago: '', set: '', out: '', nov: '', saved: false },
    { id: 2, localizacao: 'Estado...', jan: '', fev: '', mar: '', abr: '', mai: '', jun: '', jul: '', ago: '', set: '', out: '', nov: '', saved: false },
    { id: 3, localizacao: 'Estado...', jan: '', fev: '', mar: '', abr: '', mai: '', jun: '', jul: '', ago: '', set: '', out: '', nov: '', saved: false },
    { id: 4, localizacao: 'Estado...', jan: '', fev: '', mar: '', abr: '', mai: '', jun: '', jul: '', ago: '', set: '', out: '', nov: '', saved: false },
  ]);

  const handleSave = (id: number, row: DataRow) => {
    setClientesData(clientesData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleSaveVendedores = (id: number, row: DataRow) => {
    setVendedoresData(vendedoresData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleSaveMetas = (id: number, row: DataRow) => {
    setMetasData(metasData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleDelete = (id: number) => {
    if (confirm('Deseja realmente excluir este item?')) {
      if (activeTab === 'clientes') {
        setClientesData(clientesData.filter(item => item.id !== id));
      } else if (activeTab === 'vendedores') {
        setVendedoresData(vendedoresData.filter(item => item.id !== id));
      } else if (activeTab === 'metas') {
        setMetasData(metasData.filter(item => item.id !== id));
      }
    }
  };

  const columns = [
    { key: 'nome', label: 'Nome do Cliente', width: '150px' },
    { key: 'infoAdicional', label: 'Info Adicional' },
    { key: 'dataCadastro', label: 'Data Cadastro', width: '120px' },
    { key: 'comoConheceu', label: 'Como conheceu' },
    { key: 'telefone', label: 'Telefone' },
    { key: 'email', label: 'E-mail', width: '180px' },
    { key: 'localidade', label: 'Localidade' },
    { key: 'qtdCompras', label: 'Qtd Compras', width: '100px' },
    { key: 'valorTotal', label: 'Valor Total', width: '120px' },
    { key: 'perfil', label: 'Perfil' },
    { key: 'areaInteresse', label: 'Área Interesse' },
  ];

  const vendedoresColumns = [
    { key: 'nome', label: 'Nome do Vendedor', width: '200px' },
    { key: 'observacoes', label: 'Observações' },
    { key: 'vendasRealizadas', label: 'Vendas Realizadas', width: '150px' },
    { key: 'vendasAberto', label: 'Vendas Aberto', width: '150px' },
  ];

  const metasColumns = [
    { key: 'localizacao', label: 'Localização geográfica', width: '200px' },
    { key: 'jan', label: 'Jan', width: '100px' },
    { key: 'fev', label: 'Fev', width: '100px' },
    { key: 'mar', label: 'Mar', width: '100px' },
    { key: 'abr', label: 'Abr', width: '100px' },
    { key: 'mai', label: 'Mai', width: '100px' },
    { key: 'jun', label: 'Jun', width: '100px' },
    { key: 'jul', label: 'Jul', width: '100px' },
    { key: 'ago', label: 'Ago', width: '100px' },
    { key: 'set', label: 'Set', width: '100px' },
    { key: 'out', label: 'Out', width: '100px' },
    { key: 'nov', label: 'Nov', width: '100px' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <SubNav tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      
      {activeTab === 'clientes' && (
        <div style={{ padding: '24px', backgroundColor: '#e9eef5', flexGrow: 1, overflow: 'auto' }}>
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '8px', 
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <DataTable
              columns={columns}
              data={clientesData}
              onSave={handleSave}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}

      {activeTab === 'vendedores' && (
        <div style={{ padding: '24px', backgroundColor: '#e9eef5', flexGrow: 1, overflow: 'auto' }}>
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '8px', 
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <DataTable
              columns={vendedoresColumns}
              data={vendedoresData}
              onSave={handleSaveVendedores}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}

      {activeTab === 'metas' && (
        <div style={{ padding: '24px', backgroundColor: '#e9eef5', flexGrow: 1, overflow: 'auto' }}>
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '8px', 
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <DataTable
              columns={metasColumns}
              data={metasData}
              onSave={handleSaveMetas}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}
    </div>
  );
}
