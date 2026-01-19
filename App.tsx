
import React, { useState } from 'react';
import { Topic, Claim, VerificationStatus } from './types';
import { INITIAL_CLAIMS, TOPIC_COLORS } from './constants';
import { verifyClaim } from './services/geminiService';
import WorldMap from './components/WorldMap';
import Dashboard from './components/Dashboard';
import ClaimCard from './components/ClaimCard';

const App: React.FC = () => {
  const [claims, setClaims] = useState<Claim[]>(INITIAL_CLAIMS);
  const [selectedTopic, setSelectedTopic] = useState<Topic | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTopic, setNewTopic] = useState<Topic>(Topic.GENERAL);

  const filteredClaims = claims.filter(c => {
    const matchesTopic = selectedTopic === 'All' || c.topic === selectedTopic;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  const handleAddClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    setIsVerifying(true);
    const placeholderClaim: Claim = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      description: newDesc,
      topic: newTopic,
      region: 'Global',
      lat: (Math.random() * 120) - 60,
      lng: (Math.random() * 360) - 180,
      status: VerificationStatus.PENDING,
      score: 50,
      timestamp: new Date().toISOString(),
      sources: []
    };

    setClaims(prev => [placeholderClaim, ...prev]);
    setIsAdding(false);
    setNewTitle('');
    setNewDesc('');

    const result = await verifyClaim(newTitle, newDesc);
    
    setClaims(prev => prev.map(c => 
      c.id === placeholderClaim.id 
        ? { ...c, status: result.status, score: result.score, verificationReport: result.report, sources: result.sources } 
        : c
    ));
    setIsVerifying(false);
  };

  return (
    <div className="flex h-screen bg-[#F3EFE7] text-[#3A352F] overflow-hidden">
      {/* Sidebar: Claims Feed & Search */}
      <aside className="w-96 flex-shrink-0 border-r border-[#D6CFB3] bg-[#E6DFD3] flex flex-col shadow-inner">
        <div className="p-8 border-b border-[#D6CFB3]">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-[#C97C5D] rounded-xl flex items-center justify-center shadow-lg shadow-[#C97C5D]/30 rotate-3">
              <i className="fa-solid fa-feather-pointed text-white text-2xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#3A352F]">Harsh</h1>
              <p className="text-[9px] text-[#3A352F]/40 uppercase tracking-[0.3em] font-black">Archive Tracker</p>
            </div>
          </div>

          <div className="relative mb-6">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-[#3A352F]/30 text-xs"></i>
            <input 
              type="text" 
              placeholder="Search documents..."
              className="w-full bg-[#F3EFE7] border border-[#D6CFB3] rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#C97C5D]/30 transition-all placeholder:text-[#3A352F]/30"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', ...Object.values(Topic)].map(t => (
              <button 
                key={t}
                onClick={() => setSelectedTopic(t as any)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border ${
                  selectedTopic === t ? 'bg-[#3A352F] text-[#F3EFE7] border-[#3A352F]' : 'bg-transparent text-[#3A352F]/50 border-[#D6CFB3] hover:border-[#3A352F]/40 hover:text-[#3A352F]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-[10px] font-black text-[#3A352F]/30 uppercase tracking-[0.2em]">Latest Findings</h2>
            <button 
              onClick={() => setIsAdding(true)}
              className="text-[10px] text-[#C97C5D] hover:text-[#B36A5E] font-black uppercase tracking-wider flex items-center gap-2 group"
            >
              <i className="fa-solid fa-plus-circle transition-transform group-hover:scale-110"></i> Report Claim
            </button>
          </div>
          {filteredClaims.map(claim => (
            <ClaimCard 
              key={claim.id} 
              claim={claim} 
              onClick={() => setSelectedClaim(claim)} 
            />
          ))}
          {filteredClaims.length === 0 && (
            <div className="text-center py-20 opacity-20">
              <i className="fa-solid fa-box-open text-4xl mb-4"></i>
              <p className="text-sm font-bold uppercase tracking-widest">No Records Found</p>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-[#D6CFB3] px-10 flex items-center justify-between bg-[#F3EFE7]">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-[#8FAF9A]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8FAF9A] animate-pulse"></span> 
              Fact-Check Engine Active
            </div>
            <div className="h-6 w-[1px] bg-[#D6CFB3]"></div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#3A352F]/40">
              Files in Vault: <span className="text-[#3A352F]">{claims.length}</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
             {isVerifying && (
               <div className="flex items-center gap-3 px-5 py-2 bg-[#D8B26E]/10 rounded-full border border-[#D8B26E]/30">
                 <i className="fa-solid fa-compass fa-spin text-[#D8B26E]"></i>
                 <span className="text-[10px] font-black text-[#D8B26E] uppercase tracking-widest">AI Cross-Referencing...</span>
               </div>
             )}
             <div className="w-10 h-10 rounded-full bg-[#E6DFD3] border border-[#D6CFB3] flex items-center justify-center text-[#3A352F]/60 cursor-pointer hover:bg-[#DDD6C3] transition-colors">
               <i className="fa-solid fa-user-tie text-lg"></i>
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 space-y-10 scroll-smooth">
          <WorldMap claims={filteredClaims} onClaimClick={setSelectedClaim} />
          <div className="px-2">
            <h3 className="text-xl font-bold mb-8 text-[#3A352F]/60">Verification Insights</h3>
            <Dashboard claims={claims} />
          </div>
        </div>
      </main>

      {/* Claim Details Sidebar */}
      {selectedClaim && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#3A352F]/30 backdrop-blur-sm transition-all">
          <div className="w-full max-w-xl bg-[#F3EFE7] h-full p-12 shadow-2xl animate-slide-left border-l border-[#D6CFB3] flex flex-col relative overflow-hidden">
             {/* Background watermark icon */}
            <i className="fa-solid fa-shield-halved absolute -bottom-20 -right-20 text-[300px] text-[#3A352F]/5 rotate-12 pointer-events-none"></i>
            
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold text-[#3A352F]">File Entry #{selectedClaim.id.slice(0,4).toUpperCase()}</h2>
              <button 
                onClick={() => setSelectedClaim(null)}
                className="w-12 h-12 rounded-full hover:bg-[#E6DFD3] flex items-center justify-center text-[#3A352F] border border-[#D6CFB3]"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-4 relative">
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                   <span className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-[0.2em] text-white ${TOPIC_COLORS[selectedClaim.topic]}`}>
                     {selectedClaim.topic}
                   </span>
                   <span className="text-[#3A352F]/40 text-xs font-bold uppercase tracking-widest">Logged: {new Date(selectedClaim.timestamp).toLocaleDateString()}</span>
                </div>
                <h3 className="text-4xl font-bold mb-6 leading-tight text-[#3A352F]">{selectedClaim.title}</h3>
                <p className="text-[#3A352F]/80 text-lg leading-relaxed mb-10 italic">"{selectedClaim.description}"</p>
              </div>

              <div className="bg-[#E6DFD3] rounded-3xl p-8 border border-[#D6CFB3] mb-10 shadow-lg relative overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#C97C5D]">Intelligence Report</h4>
                  <div className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                    selectedClaim.status === VerificationStatus.DEBUNKED ? 'bg-[#B36A5E]/10 text-[#B36A5E] border-[#B36A5E]/30' : 
                    selectedClaim.status === VerificationStatus.VERIFIED ? 'bg-[#8FAF9A]/10 text-[#8FAF9A] border-[#8FAF9A]/30' : 
                    'bg-[#D8B26E]/10 text-[#D8B26E] border-[#D8B26E]/30'
                  }`}>
                    {selectedClaim.status}
                  </div>
                </div>

                <div className="mb-8">
                   <div className="flex justify-between mb-3">
                      <span className="text-[10px] font-black text-[#3A352F]/40 uppercase tracking-widest">Disinfo Probablity</span>
                      <span className="text-sm font-black text-[#B36A5E]">{selectedClaim.score}%</span>
                   </div>
                   <div className="h-3 w-full bg-[#F3EFE7] rounded-full overflow-hidden border border-[#D6CFB3]/50">
                      <div 
                        className="h-full bg-gradient-to-r from-[#8FAF9A] via-[#D8B26E] to-[#B36A5E]"
                        style={{ width: `${selectedClaim.score}%` }}
                      />
                   </div>
                </div>

                <div className="prose prose-sm text-[#3A352F]/80 font-medium leading-relaxed">
                  {selectedClaim.verificationReport || "AI Engine is currently synthesizing current event metadata..."}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#3A352F]/40 px-2">Grounding Sources</h4>
                {selectedClaim.sources.length > 0 ? (
                  selectedClaim.sources.map((source, idx) => (
                    <a 
                      key={idx} 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group block p-5 bg-[#F3EFE7] hover:bg-white border border-[#D6CFB3] rounded-2xl transition-all"
                    >
                      <div className="flex items-center justify-between">
                         <span className="text-sm font-bold text-[#3A352F] group-hover:text-[#C97C5D]">{source.title}</span>
                         <i className="fa-solid fa-external-link text-xs text-[#D6CFB3] group-hover:text-[#C97C5D]"></i>
                      </div>
                      <span className="text-[10px] text-[#3A352F]/40 truncate block mt-2 font-mono">{source.uri}</span>
                    </a>
                  ))
                ) : (
                  <div className="text-center py-10 bg-[#E6DFD3]/40 border border-dashed border-[#D6CFB3] rounded-2xl text-[#3A352F]/30 italic text-sm">
                    No citation data found in global repository.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Submit Claim Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A352F]/40 backdrop-blur-lg p-6">
          <div className="w-full max-w-xl bg-[#F3EFE7] rounded-[2.5rem] p-12 border border-[#D6CFB3] shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-bold text-[#3A352F]">Archive a Claim</h2>
                <p className="text-xs font-bold text-[#3A352F]/40 uppercase tracking-widest mt-1">Global misinformation reporting</p>
              </div>
              <button onClick={() => setIsAdding(false)} className="w-10 h-10 flex items-center justify-center text-[#3A352F]/40 hover:text-[#3A352F]">
                <i className="fa-solid fa-times text-2xl"></i>
              </button>
            </div>

            <form onSubmit={handleAddClaim} className="space-y-8">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-[#3A352F]/40 mb-3">Topic Categorization</label>
                <div className="grid grid-cols-3 gap-3">
                  {Object.values(Topic).map(t => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setNewTopic(t)}
                      className={`py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                        newTopic === t ? 'bg-[#C97C5D] text-white border-[#C97C5D]' : 'bg-[#E6DFD3] text-[#3A352F]/50 border-[#D6CFB3] hover:border-[#3A352F]/40'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-[#3A352F]/40 mb-3">Brief Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Health myth in regional social groups"
                  className="w-full bg-[#E6DFD3] border border-[#D6CFB3] rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#C97C5D]/30 transition-all placeholder:text-[#3A352F]/30"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-[#3A352F]/40 mb-3">Narrative Context</label>
                <textarea 
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Provide details about the claim's origin and stated facts..."
                  rows={4}
                  className="w-full bg-[#E6DFD3] border border-[#D6CFB3] rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#C97C5D]/30 transition-all placeholder:text-[#3A352F]/30 resize-none"
                  required
                />
              </div>

              <div className="bg-[#C97C5D]/5 border border-[#C97C5D]/20 p-5 rounded-2xl flex items-start gap-4">
                 <i className="fa-solid fa-magnifying-glass-location text-[#C97C5D] mt-1 text-lg"></i>
                 <p className="text-[11px] text-[#3A352F]/70 font-medium leading-relaxed">
                   Upon submission, our archival engine performs a deep-scan using multi-modal AI models to verify against global ground-truth databases.
                 </p>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-[#C97C5D] hover:bg-[#B36A5E] text-white font-black uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl shadow-[#C97C5D]/20"
              >
                Execute Investigation
              </button>
            </form>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes slide-left {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slide-left {
          animation: slide-left 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
};

export default App;
