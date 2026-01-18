import { useState } from 'react';
import { SubNav } from '../components/SubNav';
import { DataTable, type DataRow } from '../components/DataTable';


const tabs = [
  { id: 'pipeline', label: 'PIPELINE DE VENDAS' },
];

export function ControleVendas() {
  const [activeTab, setActiveTab] = useState('pipeline');
  const [pipelineData, setPipelineData] = useState<DataRow[]>([
    { 
      id: 1, 
      cliente: 'Cliente 1', 
      vendedor: 'Jorge', 
      itemVendido: 'Carro', 
      valorNegociacao: 'R$10.000,00', 
      dataContato: '02/01/2015', 
      observacoes: 'Obs 1', 
      statusNegociacao: 'Fechada', 
      etapaCiclo: 'Venda concluída', 
      dataUltimoContato: '', 
      saved: true 
    },
    { 
      id: 2, 
      cliente: 'Cliente 2', 
      vendedor: 'Ana', 
      itemVendido: 'Kombi', 
      valorNegociacao: 'R$5.700,00', 
      dataContato: '03/01/2015', 
      observacoes: 'Obs 2', 
      statusNegociacao: 'Fechada', 
      etapaCiclo: 'Venda concluída', 
      dataUltimoContato: '', 
      saved: true 
    },
    { 
      id: 3, 
      cliente: 'Cliente 3', 
      vendedor: 'Claudio', 
      itemVendido: 'Caminhão', 
      valorNegociacao: 'R$30.000,00', 
      dataContato: '04/02/2015', 
      observacoes: 'Obs 3', 
      statusNegociacao: 'Em negociação', 
      etapaCiclo: 'Negociação da venda', 
      dataUltimoContato: '', 
      saved: true 
    },
    { 
      id: 4, 
      cliente: 'Cliente...', 
      vendedor: 'Vendedor...', 
      itemVendido: 'Item...', 
      valorNegociacao: 'R$ 0,00', 
      dataContato: 'DD/MM/AAAA', 
      observacoes: '', 
      statusNegociacao: 'Status...', 
      etapaCiclo: 'Etapa...', 
      dataUltimoContato: 'DD/MM/AAAA', 
      saved: false 
    },
    { 
      id: 5, 
      cliente: 'Cliente...', 
      vendedor: 'Vendedor...', 
      itemVendido: 'Item...', 
      valorNegociacao: 'R$ 0,00', 
      dataContato: 'DD/MM/AAAA', 
      observacoes: '', 
      statusNegociacao: 'Status...', 
      etapaCiclo: 'Etapa...', 
      dataUltimoContato: 'DD/MM/AAAA', 
      saved: false 
    },
  ]);

  const handleSave = (id: number, row: DataRow) => {
    setPipelineData(pipelineData.map(item => 
      item.id === id ? { ...row, saved: true } : item
    ));
  };

  const handleStatusChange = (id: number, newStatus: string) => {
    setPipelineData(pipelineData.map(item => 
      item.id === id ? { ...item, statusNegociacao: newStatus, saved: true } : item
    ));
  };

  const handleDelete = (id: number) => {
    setPipelineData(pipelineData.filter(item => item.id !== id));
  };

  const renderCell = (row: DataRow, column: string) => {
    if (column === 'statusNegociacao') {
      const status = String(row.statusNegociacao || '');
      
      const getStatusColor = (s: string) => {
        if (s === 'Fechada') return '#48bb78';
        if (s === 'Em negociação') return '#ed8936';
        if (s === 'Perdida') return '#f56565';
        if (s === 'Aguardando') return '#4299e1';
        return '#718096';
      };

      return (
        <select
          value={status}
          onChange={(e) => handleStatusChange(row.id, e.target.value)}
          disabled={row.saved}
          style={{
            width: '100%',
            minWidth: '150px',
            padding: '8px 12px',
            fontSize: '13px',
            border: row.saved ? 'none' : '2px solid #cbd5e1',
            borderRadius: '6px',
            backgroundColor: row.saved ? getStatusColor(status) : 'white',
            color: row.saved ? 'white' : '#333',
            fontWeight: row.saved ? '600' : '400',
            cursor: row.saved ? 'default' : 'pointer',
            outline: 'none',
            appearance: row.saved ? 'none' : 'auto',
            textAlign: 'center'
          }}
        >
          <option value="">Selecione...</option>
          <option value="Fechada">Fechada - Ganhamos</option>
          <option value="Em negociação">Em negociação</option>
          <option value="Perdida">Perdida</option>
          <option value="Aguardando">Aguardando</option>
        </select>
      );
    }
    return row[column];
  };

  const columns = [
    { key: 'cliente', label: 'Qual foi o cliente?' },
    { key: 'vendedor', label: 'Vendedor responsável' },
    { key: 'itemVendido', label: 'Itens Vendidos' },
    { key: 'valorNegociacao', label: 'Valor da negociação', width: '130px' },
    { key: 'dataContato', label: 'Data do 1º Contato', width: '120px' },
    { key: 'observacoes', label: 'Observações' },
    { key: 'statusNegociacao', label: 'Status da Negociação', width: '150px' },
    { key: 'etapaCiclo', label: 'Etapa do ciclo de vendas' },
    { key: 'dataUltimoContato', label: 'Data do último contato', width: '120px' },
  ];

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
          <DataTable
            columns={columns}
            data={pipelineData}
            onSave={handleSave}
            onDelete={handleDelete}
            renderCell={renderCell}
          />
        </div>
      </div>
    </div>
  );
}
