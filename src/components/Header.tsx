import React from 'react';
import { Home, Users, Calendar, MessageSquare, CreditCard, Settings, MoreVertical } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 h-[72px] bg-white shadow-sm z-50 flex items-center justify-between px-8 rounded-full m-4 mt-6">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <svg width="211" height="48" viewBox="0 0 211 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.38 24.19L24.19 19.38L24.19 28.99L19.38 24.19Z" fill="#01F0D0"/>
          <path d="M24.19 19.38L28.99 24.19L24.19 28.99V19.38Z" fill="#01F0D0"/>
          <text x="35" y="32" fill="#072635" fontSize="26" fontWeight="800" fontFamily="Manrope">Tech.Care</text>
        </svg>
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-2">
        <NavItem icon={<Home size={20} />} label="Overview" />
        <NavItem icon={<Users size={20} />} label="Patients" active />
        <NavItem icon={<Calendar size={20} />} label="Schedule" />
        <NavItem icon={<MessageSquare size={20} />} label="Message" />
        <NavItem icon={<CreditCard size={20} />} label="Transactions" />
      </nav>

      {/* User Profile */}
      <div className="flex items-center gap-4 pl-4 border-l border-[#F6F7F8]">
        <div className="flex items-center gap-3">
          <img 
            src="https://fedskillstest.coalitiontechnologies.workers.dev/images/doctor.png" 
            alt="Dr. Jose Simmons" 
            className="w-11 h-11 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-[#072635]">Dr. Jose Simmons</span>
            <span className="text-xs text-[#707070]">General Practitioner</span>
          </div>
        </div>
        <div className="flex items-center gap-2 ml-2">
          <Settings size={20} className="text-[#072635] cursor-pointer" />
          <MoreVertical size={20} className="text-[#072635] cursor-pointer" />
        </div>
      </div>
    </header>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <div className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition-colors ${active ? 'bg-[#01F0D0] text-[#072635]' : 'text-[#072635] hover:bg-[#F6F7F8]'}`}>
    {icon}
    <span className="text-sm font-bold">{label}</span>
  </div>
);

export default Header;