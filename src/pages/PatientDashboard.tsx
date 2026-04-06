import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import PatientList from '../components/PatientList';
import BloodPressureChart from '../components/BloodPressureChart';
import HealthMetricCard from '../components/HealthMetricCard';
import DiagnosticTable from '../components/DiagnosticTable';
import PatientDetails from '../components/PatientDetails';
import LabResults from '../components/LabResults';
import { fetchJessicaTaylor, fetchPatients } from '../services/patientService';
import type { Patient } from '../services/patientService';

const PatientDashboard: React.FC = () => {
  const [patients, setPatients] = useState<Patient[] | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      const patientdata = await fetchJessicaTaylor();
      const allpatients = await fetchPatients();
     setSelectedPatient(patientdata)
      setPatients(allpatients);
      setLoading(false);
    };
    getData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#F6F7F8]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#01F0D0]"></div>
      </div>
    );
  }

  if (!patients || !selectedPatient) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#F6F7F8]">
        <p className="text-[#072635] font-bold">Patient not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F8] font-manrope font-manrope">
      <Header />
      
      <main className="pt-[110px] pb-8 px-8 flex gap-8 max-w-[1600px] mx-auto overflow-x-hidden">
        {/* Left Sidebar */}
          <PatientList patients={patients} />

        {/* Center Content */}
        <div className="flex-grow flex flex-col gap-8 min-w-0">
          {/* Top Section: Health Metrics */}
          <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-6">
            <h2 className="text-2xl font-extrabold text-[#072635]">Diagnosis History</h2>
            <BloodPressureChart data={selectedPatient.diagnosis_history} />
            
            <div className="flex flex-wrap gap-4">
              <HealthMetricCard 
                type="respiratory" 
                value={selectedPatient.diagnosis_history[0].respiratory_rate.value} 
                unit="bpm" 
                levels={selectedPatient.diagnosis_history[0].respiratory_rate.levels} 
              />
              <HealthMetricCard 
                type="temperature" 
                value={selectedPatient.diagnosis_history[0].temperature.value} 
                unit="°F" 
                levels={selectedPatient.diagnosis_history[0].temperature.levels} 
              />
              <HealthMetricCard 
                type="heart" 
                value={selectedPatient.diagnosis_history[0].heart_rate.value} 
                unit="bpm" 
                levels={selectedPatient.diagnosis_history[0].heart_rate.levels} 
              />
            </div>
          </div>

          {/* Bottom Section: Diagnostics */}
          <DiagnosticTable diagnostics={selectedPatient.diagnostic_list} />
        </div>


        {/* Right Sidebar */}
        <div className="flex flex-col gap-8 flex-shrink-0">
          <PatientDetails patient={selectedPatient} />
          <LabResults results={selectedPatient.lab_results} />
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;
