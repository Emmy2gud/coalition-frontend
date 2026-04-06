import React from 'react';
import type { DiagnosticList } from '../services/patientService';

interface DiagnosticTableProps {
  diagnostics: DiagnosticList[];
}

const DiagnosticTable: React.FC<DiagnosticTableProps> = ({ diagnostics }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-6">
      <h3 className="text-2xl font-extrabold text-[#072635]">Diagnostic List</h3>
      
      <div className="overflow-x-auto rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#F6F7F8] rounded-t-xl">
            <tr>
              <th className="p-4 text-sm font-bold text-[#072635]">Problem/Diagnosis</th>
              <th className="p-4 text-sm font-bold text-[#072635]">Description</th>
              <th className="p-4 text-sm font-bold text-[#072635]">Status</th>
            </tr>
          </thead>
          <tbody className="max-h-[300px] overflow-y-auto">
            {diagnostics.map((diag, index) => (
              <tr key={index} className="border-b border-[#F6F7F8] last:border-0 hover:bg-[#F6F7F8]/50 transition-colors">
                <td className="p-4 text-sm text-[#072635]">{diag.name}</td>
                <td className="p-4 text-sm text-[#072635]">{diag.description}</td>
                <td className="p-4 text-sm text-[#072635]">{diag.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticTable;
