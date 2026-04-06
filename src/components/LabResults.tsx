import React from 'react';
import { Download } from 'lucide-react';

interface LabResultsProps {
  results: string[];
}

const LabResults: React.FC<LabResultsProps> = ({ results }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-6">
      <h3 className="text-2xl font-extrabold text-[#072635]">Lab Results</h3>
      
      <div className="flex flex-col gap-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
        {results.map((result, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded hover:bg-[#F6F7F8] transition-colors cursor-pointer group">
            <span className="text-sm text-[#072635]">{result}</span>
            <Download size={20} className="text-[#072635] opacity-80 group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabResults;
