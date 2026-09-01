import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { AlertCircle, Plus, CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';

export const UnansweredQuestionsQueue = () => {
  const { unansweredQuestions, selectedCommittee, resolveUnansweredQuestion, setActiveTab } = usePujaConnect();
  const [selectedItem, setSelectedItem] = useState(null);
  const [answerInput, setAnswerInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('Event');

  const commQuestions = unansweredQuestions.filter(u => u.committeeId === selectedCommittee.id || !u.committeeId);

  const handleResolve = (e) => {
    e.preventDefault();
    if (selectedItem && answerInput) {
      resolveUnansweredQuestion(selectedItem.id, answerInput, categoryInput);
      setSelectedItem(null);
      setAnswerInput('');
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block font-heading">KNOWLEDGE GAP TRAINER</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Questions Needing Attention ({commQuestions.length})
          </h1>
          <p className="text-xs text-slate-500 mt-1">Questions asked by visitors where the chatbot could not find an answer. Add an answer to train the bot!</p>
        </div>

        <button
          onClick={() => setActiveTab('faqs')}
          className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition"
        >
          Manage All FAQs →
        </button>
      </div>

      {/* Unanswered Questions Table */}
      <div className="saas-card rounded-3xl overflow-hidden shadow-lg border border-slate-200">
        <table className="w-full text-left text-xs font-sans">
          <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider font-bold">
            <tr>
              <th className="p-4">Visitor Question Asked</th>
              <th className="p-4">Asked Date</th>
              <th className="p-4 text-center">Frequency Count</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {commQuestions.map(u => (
              <tr key={u.id} className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-900 text-sm">
                  "{u.question}"
                </td>
                <td className="p-4 text-slate-500 font-medium">{u.askedDate}</td>
                <td className="p-4 text-center">
                  <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs">
                    {u.count} Times
                  </span>
                </td>
                <td className="p-4">
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">
                    🟡 Unanswered
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => { setSelectedItem(u); setAnswerInput(''); }}
                    className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow flex items-center space-x-1.5 ml-auto"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>ADD ANSWER / FAQ</span>
                  </button>
                </td>
              </tr>
            ))}

            {commQuestions.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">
                  🎉 Great job! No unanswered questions in the queue right now.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Answer Modal Trainer */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-slate-900 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] text-indigo-600 uppercase font-bold tracking-wider">TRAIN BOT WITH ANSWER</span>
              <h3 className="font-heading font-extrabold text-xl">"{selectedItem.question}"</h3>
              <p className="text-slate-500">Asked {selectedItem.count} times by visitors today.</p>
            </div>

            <form onSubmit={handleResolve} className="space-y-3 font-sans">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Category</label>
                <select
                  value={categoryInput}
                  onChange={(e) => setCategoryInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                >
                  <option value="Timing">Timing</option>
                  <option value="Location">Location</option>
                  <option value="Event">Event</option>
                  <option value="Bhog">Bhog</option>
                  <option value="Anjali">Anjali</option>
                  <option value="Parking">Parking</option>
                  <option value="Contact">Contact</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Verified Answer for Chatbot *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Enter the official answer for visitors..."
                  value={answerInput}
                  onChange={(e) => setAnswerInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-medium"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button type="button" onClick={() => setSelectedItem(null)} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-full bg-indigo-600 text-white font-bold uppercase">Save & Train Chatbot</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
