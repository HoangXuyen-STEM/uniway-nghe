import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MajorCard from '../components/MajorCard';
import majorsData from '../data/majors.json';
import { filterApproved } from '../utils/approved';
import { NHOM_NGANH_LABELS, VITALITY_BADGES, AI_IMPACT_LEVELS } from '../config';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Majors() {
  useDocumentTitle('Thư viện ngành thời AI — UniWay Nghề', 'Tra cứu chi tiết 30 ngành học thời đại AI: mức độ bị AI thay thế, sức sống ngành và định hướng nghề nghiệp.');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedVitality, setSelectedVitality] = useState('');
  const [selectedAiImpact, setSelectedAiImpact] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const removeAccents = (str) => {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  };

  const approvedMajors = filterApproved(majorsData.majors);

  const filteredMajors = approvedMajors.filter(major => {
    // 1. Search text
    if (searchTerm) {
      const searchNormalized = removeAccents(searchTerm);
      const nameNormalized = removeAccents(major.ten_nganh);
      const descNormalized = removeAccents(major.mo_ta);
      if (!nameNormalized.includes(searchNormalized) && !descNormalized.includes(searchNormalized)) {
        return false;
      }
    }

    // 2. Group
    if (selectedGroup && major.nhom_nganh !== selectedGroup) {
      return false;
    }

    // 3. Vitality
    if (selectedVitality && major.suc_song !== selectedVitality) {
      return false;
    }

    // 4. AI Impact
    if (selectedAiImpact && major.aiImpact?.tong_quan !== selectedAiImpact) {
      return false;
    }

    // 5. Subject Group
    if (selectedSubject && !major.to_hop_mon.includes(selectedSubject)) {
      return false;
    }

    return true;
  });

  const handleReset = () => {
    setSearchTerm('');
    setSelectedGroup('');
    setSelectedVitality('');
    setSelectedAiImpact('');
    setSelectedSubject('');
  };

  // Get list of unique subjects across all approved majors
  const allSubjects = Array.from(
    new Set(approvedMajors.flatMap(m => m.to_hop_mon))
  ).sort();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Thư viện ngành</h1>
          <p className="text-slate-600 text-sm">Tra cứu xu hướng sức sống và mức độ tác động của AI đối với các ngành học.</p>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 items-end">
            
            {/* Search */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Tìm kiếm</label>
              <input 
                type="text" 
                placeholder="Nhập tên ngành, từ khóa..." 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Nhom nganh */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nhóm ngành</label>
              <select
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                value={selectedGroup}
                onChange={(e) => setSelectedGroup(e.target.value)}
              >
                <option value="">Tất cả nhóm</option>
                {Object.entries(NHOM_NGANH_LABELS).map(([key, value]) => (
                  <option key={key} value={key}>{value}</option>
                ))}
              </select>
            </div>

            {/* Suc song */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Sức sống ngành</label>
              <select
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                value={selectedVitality}
                onChange={(e) => setSelectedVitality(e.target.value)}
              >
                <option value="">Tất cả mức</option>
                {Object.entries(VITALITY_BADGES).map(([key, val]) => (
                  <option key={key} value={key}>{val.text}</option>
                ))}
              </select>
            </div>

            {/* AI Impact */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Tác động của AI</label>
              <select
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                value={selectedAiImpact}
                onChange={(e) => setSelectedAiImpact(e.target.value)}
              >
                <option value="">Tất cả mức</option>
                {Object.entries(AI_IMPACT_LEVELS).map(([key, val]) => (
                  <option key={key} value={key}>{val.text}</option>
                ))}
              </select>
            </div>

            {/* To hop mon */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Khối thi</label>
              <select
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                <option value="">Tất cả khối</option>
                {allSubjects.map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            {/* Reset Button */}
            <div className="lg:col-span-5 flex justify-between items-center border-t border-slate-100 pt-4 mt-2">
              <div className="text-sm font-medium text-slate-500">
                Tìm thấy <span className="font-bold text-blue-600">{filteredMajors.length}</span> ngành phù hợp
              </div>
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H18" />
                </svg>
                Đặt lại bộ lọc
              </button>
            </div>
          </div>
        </div>

        {/* Results grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMajors.map(major => (
            <MajorCard key={major.id} major={major} context={{}} />
          ))}
          {filteredMajors.length === 0 && (
            <div className="col-span-full text-center py-16 bg-white rounded-2xl border border-slate-200 text-slate-500">
              Không tìm thấy ngành học nào khớp với điều kiện lọc hiện tại.
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
