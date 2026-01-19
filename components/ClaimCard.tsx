
import React from 'react';
import { Claim, VerificationStatus } from '../types';
import { TOPIC_COLORS } from '../constants';

interface ClaimCardProps {
  claim: Claim;
  onClick: () => void;
}

const ClaimCard: React.FC<ClaimCardProps> = ({ claim, onClick }) => {
  const getStatusStyle = (status: VerificationStatus) => {
    switch (status) {
      case VerificationStatus.VERIFIED: return 'bg-[#8FAF9A]/20 text-[#6F8F7A] border-[#8FAF9A]/30';
      case VerificationStatus.DEBUNKED: return 'bg-[#B36A5E]/20 text-[#934A3E] border-[#B36A5E]/30';
      case VerificationStatus.PENDING: return 'bg-[#D8B26E]/20 text-[#B8924E] border-[#D8B26E]/30';
      default: return 'bg-[#3A352F]/10 text-[#3A352F]/70 border-[#3A352F]/20';
    }
  };

  return (
    <div 
      onClick={onClick}
      className="group bg-[#E6DFD3] border border-[#D6CFB3] p-4 rounded-xl hover:bg-[#DDD6C3] transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md"
    >
      <div className="flex items-start justify-between mb-2">
        <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm text-white shadow-sm ${TOPIC_COLORS[claim.topic]}`}>
          {claim.topic}
        </span>
        <span className="text-[10px] text-[#3A352F]/50 font-medium">
          {new Date(claim.timestamp).toLocaleDateString()}
        </span>
      </div>
      <h4 className="text-sm font-bold text-[#3A352F] group-hover:text-[#C97C5D] transition-colors mb-1 truncate">
        {claim.title}
      </h4>
      <p className="text-xs text-[#3A352F]/70 line-clamp-2 mb-3 leading-relaxed">
        {claim.description}
      </p>
      
      <div className="flex items-center justify-between">
        <div className={`text-[10px] font-bold border px-2 py-1 rounded uppercase tracking-tighter ${getStatusStyle(claim.status)}`}>
          {claim.status}
        </div>
        <div className="flex items-center gap-2">
          <div className="w-12 h-1 bg-[#D6CFB3] rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${claim.score > 70 ? 'bg-[#B36A5E]' : 'bg-[#D8B26E]'}`} 
              style={{ width: `${claim.score}%` }}
            />
          </div>
          <span className="text-[10px] font-mono font-bold text-[#3A352F]/60">{claim.score}%</span>
        </div>
      </div>
    </div>
  );
};

export default ClaimCard;
