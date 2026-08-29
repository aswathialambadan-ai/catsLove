import React, { useState, useEffect } from 'react';
import type { MemoryItem } from '../types';
import { soundEngine } from '../utils/soundEngine';
import { X, Plus, Sparkles } from 'lucide-react';

interface MemoryJarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_MEMORIES: MemoryItem[] = [
  {
    id: '1',
    title: 'That one silly conversation 😂',
    detail: 'We started talking about random nonsense at 2 AM and laughed until our eyes teared up. I never wanted that moment to end.',
    emoji: '😂',
    date: 'A cozy midnight',
  },
  {
    id: '2',
    title: 'Remember when we stayed up too late?',
    detail: 'Fighting off sleep just to send one more message... "Okay last one!", "No you hang up first!". Pure adorable magic.',
    emoji: '🌙',
    date: 'Every single night',
  },
  {
    id: '3',
    title: 'That random photo you sent me 📸',
    detail: 'You sent me a silly selfie or cat picture and it instantly made my entire day 100x brighter. I still look at it when I miss you.',
    emoji: '📸',
    date: 'Saved forever in my heart',
  },
  {
    id: '4',
    title: 'That moment I couldn\'t stop smiling 💖',
    detail: 'When you told me something sweet out of nowhere and my heart skipped three beats. Mochi and Milo were jealous of how happy I was.',
    emoji: '💖',
    date: 'Unforgettable',
  },
];

export const MemoryJarModal: React.FC<MemoryJarModalProps> = ({ isOpen, onClose }) => {
  const [memories, setMemories] = useState<MemoryItem[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [newEmoji, setNewEmoji] = useState('💕');

  useEffect(() => {
    const saved = localStorage.getItem('cat_love_memories');
    if (saved) {
      try {
        setMemories(JSON.parse(saved));
      } catch {
        setMemories(DEFAULT_MEMORIES);
      }
    } else {
      setMemories(DEFAULT_MEMORIES);
    }
  }, []);

  const saveMemories = (items: MemoryItem[]) => {
    setMemories(items);
    localStorage.setItem('cat_love_memories', JSON.stringify(items));
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDetail.trim()) return;

    soundEngine.playSparkle();

    const newItem: MemoryItem = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      detail: newDetail.trim(),
      emoji: newEmoji || '💕',
      date: 'Just now',
      isCustom: true,
    };

    const updated = [newItem, ...memories];
    saveMemories(updated);

    setNewTitle('');
    setNewDetail('');
    setIsAdding(false);
    setSelectedMemory(newItem);
  };

  const handleDeleteCustomMemory = (id: string) => {
    soundEngine.playPop();
    const updated = memories.filter((m) => m.id !== id);
    saveMemories(updated);
    setSelectedMemory(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-fade-in">
      <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-rose-100 rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border-4 border-pink-200 relative">
        {/* CLOSE BUTTON */}
        <button
          onClick={() => {
            soundEngine.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 text-pink-600 hover:bg-pink-100 transition shadow"
        >
          <X className="w-5 h-5" />
        </button>

        {/* HEADER */}
        <div className="text-center mb-6">
          <span className="text-5xl inline-block animate-bounce">🫙</span>
          <h2 className="font-display font-bold text-3xl text-pink-600 mt-2">
            Our Little Memories
          </h2>
          <p className="text-sm text-purple-600">
            A jar filled with moments that make Mochi & Milo purr with joy ✨
          </p>
        </div>

        {/* ADD MEMORY BUTTON */}
        {!isAdding && (
          <button
            onClick={() => {
              soundEngine.playPop();
              setIsAdding(true);
            }}
            className="w-full mb-6 py-3 px-4 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:from-pink-500 hover:to-rose-500 transition transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5" /> Add a Sweet New Memory 💖
          </button>
        )}

        {/* ADD FORM */}
        {isAdding && (
          <form onSubmit={handleAddMemory} className="bg-white/90 rounded-2xl p-5 mb-6 shadow-md border border-pink-200">
            <h3 className="font-bold text-pink-600 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Add Memory to Jar
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Memory Title</label>
                <input
                  type="text"
                  placeholder="e.g. That time we watched stars together..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Memory Story</label>
                <textarea
                  rows={3}
                  placeholder="Write your sweet detail here..."
                  value={newDetail}
                  onChange={(e) => setNewDetail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Emoji Sticker</label>
                <div className="flex gap-2 text-xl">
                  {['💕', '😂', '🌙', '📸', '🧸', '🐱', '✨', '🐾'].map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setNewEmoji(em)}
                      className={`p-1.5 rounded-lg border ${
                        newEmoji === em ? 'bg-pink-200 border-pink-400 scale-110' : 'bg-white border-slate-200'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-200 hover:bg-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-pink-500 hover:bg-pink-600 shadow"
                >
                  Save Memory 🫙
                </button>
              </div>
            </div>
          </form>
        )}

        {/* MEMORIES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {memories.map((mem) => (
            <div
              key={mem.id}
              onClick={() => {
                soundEngine.playPop();
                setSelectedMemory(mem);
              }}
              className="bg-white/80 hover:bg-white backdrop-blur-sm rounded-2xl p-4 border border-pink-200 shadow-md hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer relative group"
            >
              <span className="text-3xl absolute -top-3 -right-2 transform rotate-12 group-hover:scale-125 transition">
                {mem.emoji}
              </span>
              <h4 className="font-bold text-pink-700 pr-6 text-base">{mem.title}</h4>
              <p className="text-xs text-slate-600 line-clamp-2 mt-1">{mem.detail}</p>
              {mem.date && <span className="text-[10px] text-pink-400 font-semibold mt-2 block">{mem.date}</span>}
            </div>
          ))}
        </div>

        {/* MEMORY READ MODAL OVERLAY */}
        {selectedMemory && (
          <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border-4 border-pink-300 animate-scale-up text-center relative">
              <span className="text-6xl mb-3 inline-block animate-bounce">{selectedMemory.emoji}</span>
              <h3 className="font-display font-bold text-2xl text-pink-600 mb-2">
                {selectedMemory.title}
              </h3>
              <div className="p-4 bg-pink-50 rounded-2xl border border-pink-100 mb-4 text-sm text-slate-700 font-medium leading-relaxed">
                "{selectedMemory.detail}"
              </div>
              <div className="flex justify-between items-center text-xs text-purple-500 font-semibold px-2">
                <span>{selectedMemory.date || 'Sweet Memory'}</span>
                {selectedMemory.isCustom && (
                  <button
                    onClick={() => handleDeleteCustomMemory(selectedMemory.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete Memory
                  </button>
                )}
              </div>

              <button
                onClick={() => setSelectedMemory(null)}
                className="mt-5 w-full py-2.5 rounded-xl bg-pink-500 text-white font-bold shadow hover:bg-pink-600"
              >
                Close Memory 💕
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
