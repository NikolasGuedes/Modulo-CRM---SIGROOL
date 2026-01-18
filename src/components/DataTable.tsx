import { useState } from 'react';
import { Check, Edit, Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';

export interface DataRow {
  id: number;
  [key: string]: string | number | boolean | undefined;
  saved?: boolean;
}

interface DataTableProps {
  columns: { key: string; label: string; width?: string }[];
  data: DataRow[];
  onSave: (id: number, row: DataRow) => void;
  onDelete: (id: number) => void;
  renderCell?: (row: DataRow, column: string) => React.ReactNode;
}

export function DataTable({ 
  columns, 
  data, 
  onSave, 
  onDelete,
  renderCell 
}: DataTableProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedData, setEditedData] = useState<DataRow>({} as DataRow);

  const handleEdit = (row: DataRow) => {
    setEditingId(row.id);
    setEditedData({ ...row });
  };

  const handleSave = (id: number) => {
    onSave(id, editedData);
    setEditingId(null);
  };

  const handleInputChange = (key: string, value: string) => {
    setEditedData({ ...editedData, [key]: value });
  };

  return (
    <div className="overflow-auto">
      <div className="rounded-lg border border-[#d5dce6] bg-white shadow-[0_3px_10px_rgba(20,29,39,0.07)]">
        <Table className="min-w-full text-[13px]">
          <TableHeader>
            <TableRow className="bg-[#f1f3f6] hover:bg-[#f1f3f6] border-b border-[#d9e2ec]">
              <TableHead className="w-[60px] text-center font-semibold text-[#2c3e50] border-r border-[#d9e2ec] uppercase tracking-[0.02em] py-3">#</TableHead>
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className="font-semibold text-[#2c3e50] border-r border-[#d9e2ec] uppercase tracking-[0.02em]"
                  style={{ minWidth: col.width || '140px' }}
                >
                  {col.label}
                </TableHead>
              ))}
              <TableHead className="w-[110px] text-center font-semibold text-[#2c3e50] uppercase tracking-[0.02em]">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow
                key={row.id}
                className="bg-white hover:bg-[#f5f7fb] border-b border-[#e2e8f0]"
              >
                <TableCell className="text-center bg-[#f5f7fa] font-semibold text-[#4a5562] border-r border-[#e2e8f0] px-4 py-3 align-middle">
                  {row.id}
                </TableCell>
                {columns.map((col) => (
                  <TableCell key={col.key} className="border-r border-[#e2e8f0] px-4 py-3 align-middle">
                    {editingId === row.id && !renderCell ? (
                      <input
                        type="text"
                        value={String(editedData[col.key] || '')}
                        onChange={(e) => handleInputChange(col.key, e.target.value)}
                        className="w-full rounded border border-[#cbd5e1] bg-white px-2 py-2 text-sm outline-none focus:border-[#5b9bd5] focus:ring-2 focus:ring-[#5b9bd5]/30"
                      />
                    ) : (
                      <div className="min-h-[42px] flex items-center text-[#2f3640]">
                        {renderCell ? renderCell(row, col.key) : (
                          editingId === row.id ? (
                            <input
                              type="text"
                              value={String(editedData[col.key] || '')}
                              onChange={(e) => handleInputChange(col.key, e.target.value)}
                              className="w-full rounded border border-[#cbd5e1] bg-white px-2 py-2 text-sm outline-none focus:border-[#5b9bd5] focus:ring-2 focus:ring-[#5b9bd5]/30"
                            />
                          ) : row[col.key]
                        )}
                      </div>
                    )}
                  </TableCell>
                ))}
                <TableCell className="text-center px-4 py-2">
                  <div className="flex justify-center gap-1">
                    {editingId === row.id ? (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleSave(row.id)}
                        title="Salvar"
                        style={{ color: '#48bb78' }}
                      >
                        <Check className="h-5 w-5" />
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleEdit(row)}
                        title="Editar"
                        style={{ color: '#4299e1' }}
                      >
                        <Edit className="h-5 w-5" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onDelete(row.id)}
                      title="Excluir"
                      style={{ color: '#f56565' }}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
