import React from 'react';
import { Search, MoreHorizontal } from 'lucide-react';
import type { Patient } from '../services/patientService';

interface PatientListProps {
  patients: Patient[];
}

const PatientList: React.FC<PatientListProps> = ({ patients }) => {

  return (
    <aside className="w-[367px] bg-white rounded-2xl p-5 flex flex-col gap-6 shadow-sm min-h-[calc(100vh-140px)]">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-[#072635]">Patients</h2>
        <Search size={20} className="text-[#072635] cursor-pointer" />
      </div>

      <div className="flex flex-col gap-4">
        {/* Only Jessica Taylor displayed as per instructions */}
                {
          patients.map((patient) => (
                  <div className="flex items-center justify-between p-4 bg-[#D8FCF7] rounded-xl cursor-not-allowed">
          <div className="flex items-center gap-3">
            <img 
              src={patient.profile_picture} 
              alt={patient.name} 
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-[#072635]">{patient.name}</span>
              <span className="text-xs text-[#707070]">{patient.gender}, {patient.age}</span>
            </div>
          </div>
          <MoreHorizontal size={20} className="text-[#072635]" />
        </div>
          ))
        }

      </div>
    </aside>
  );
};

export default PatientList;
