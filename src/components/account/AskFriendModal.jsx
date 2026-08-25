import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Share2, X, Copy, CheckCircle2, ThumbsUp, Heart } from 'lucide-react';

export const AskFriendModal = () => {
  const { activeModal, setActiveModal, wishlist, products } = useDvita();
  const [copied, setCopied] = useState(false);

  if (activeModal !== 'askFriend') return null;

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  const shareableUrl = `https://dvita.com/vote/aarav-wishlist-8890`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 text-[#0D0D0D]">
      <div className="bg-[#FBF9F5] border border-[#0D0D0D]/10 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-3">
          <div className="flex items-center space-x-2">
            <Share2 className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-lg font-bold">ASK A FRIEND — FRAME POLL</h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#C8A97E]">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4 font-mono text-xs">
          <p className="text-gray-600 leading-relaxed font-sans">
            Can't decide which frame looks best on you? Share your curated shortlist with friends and let them vote on their favorite pair.
          </p>

          {/* Share Link Input Box */}
          <div className="p-3 bg-white rounded-2xl border border-[#0D0D0D]/10 flex items-center justify-between space-x-2">
            <input
              type="text"
              readOnly
              value={shareableUrl}
              className="bg-transparent text-xs font-bold text-[#0D0D0D] w-full focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="px-4 py-2 rounded-xl bg-[#0D0D0D] text-white font-bold text-xs uppercase shrink-0 hover:bg-[#C8A97E] hover:text-black transition flex items-center space-x-1"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? 'COPIED!' : 'COPY LINK'}</span>
            </button>
          </div>

          {/* Wishlist Items Voting Preview */}
          <div className="space-y-3 pt-2">
            <span className="text-[10px] text-[#C8A97E] uppercase font-bold tracking-widest block">
              YOUR POLL SHORTLIST ({wishlistedProducts.length} FRAMES)
            </span>

            <div className="space-y-2">
              {wishlistedProducts.map(item => (
                <div key={item.id} className="p-3 bg-white rounded-xl border border-gray-200 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={item.images[0]} alt="" className="w-12 h-12 object-cover rounded-lg bg-[#F4F0EA]" />
                    <div>
                      <h5 className="font-editorial font-bold text-xs">{item.name}</h5>
                      <span className="text-[10px] text-gray-500">{item.frameShape} • ₹{item.price}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 bg-emerald-50 px-2.5 py-1 rounded text-emerald-700 font-bold text-[11px]">
                    <ThumbsUp className="w-3 h-3 mr-1" />
                    <span>3 Votes</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
