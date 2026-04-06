import React from 'react';
import { Calendar, Phone, Shield, User } from 'lucide-react';
import type { Patient } from '../services/patientService';

interface PatientDetailsProps {
  patient: Patient | null;
}

const PatientDetails: React.FC<PatientDetailsProps> = ({ patient }) => {
  if (!patient) return <div className="p-4">Loading patient details...</div>;

  return (
    <aside className="w-[367px] bg-white rounded-2xl p-8 flex flex-col gap-8 shadow-sm flex-shrink-0">
      <div className="flex flex-col items-center gap-6">
        <img 
          src={patient.profile_picture} 
          alt={patient.name} 
          className="w-48 h-48 rounded-full object-cover"
        />
        <h2 className="text-2xl font-extrabold text-[#072635]">{patient.name}</h2>
      </div>

      <div className="flex flex-col gap-6">
        <DetailItem 
          icon={<Calendar size={20} className="p-2 mb-1 bg-[#F6F7F8] rounded-full text-[#072635] w-10 h-10" />} 
          label="Date of Birth" 
          value={patient.date_of_birth} 
        />
        <DetailItem 
          icon={<User size={20} className="p-2 mb-1 bg-[#F6F7F8] rounded-full text-[#072635] w-10 h-10" />} 
          label="Gender" 
          value={patient.gender} 
        />
        <DetailItem 
          icon={<Phone size={20} className="p-2 mb-1 bg-[#F6F7F8] rounded-full text-[#072635] w-10 h-10" />} 
          label="Contact Info." 
          value={patient.phone_number} 
        />
        <DetailItem 
          icon={<Phone size={20} className="p-2 mb-1 bg-[#F6F7F8] rounded-full text-[#072635] w-10 h-10" />} 
          label="Emergency Contact" 
          value={patient.emergency_contact} 
        />
        <DetailItem 
          icon={<Shield size={20} className="p-2 mb-1 bg-[#F6F7F8] rounded-full text-[#072635] w-10 h-10" />} 
          label="Insurance Provider" 
          value={patient.insurance_type} 
        />
      </div>

      <button className="bg-[#01F0D0] text-[#072635] font-bold py-3.5 px-10 rounded-full hover:bg-[#00d7ba] transition-colors mt-auto">
        Show All Information
      </button>
    </aside>
  );
};

const DetailItem: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    {icon}
    <div className="flex flex-col">
      <span className="text-xs font-medium text-[#707070]">{label}</span>
      <span className="text-sm font-bold text-[#072635]">{value}</span>
    </div>
  </div>
);

export default PatientDetails;
