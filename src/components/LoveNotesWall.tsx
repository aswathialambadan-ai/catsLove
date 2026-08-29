import React, { useState, useEffect } from 'react';
import type { LoveNote } from '../types';
import { soundEngine } from '../utils/soundEngine';
import { Plus, X, StickyNote, Heart } from 'lucide-react';

const DEFAULT_NOTES: LoveNote[] = [
  {
    id: '1',
    text: 'Reminder: You are my favorite person in the entire world! 💖',
    color: 'bg-pink-100 border-pink-300 text-pink-900',
    rotation: -2,
    author: 'Mochi 🎀',
  },
  {
    id: '2',
    text: 'I miss your smile so much right now... 🥺🐾',
    color: 'bg-amber-100 border-amber-300 text-amber-900',
    rotation: 3,
    author: 'Milo 🐾',
  },
  {
    id: '3',
    text: 'Distance is just a test, and we are passing with 100%! ✨',
    color: 'bg-purple-100 border-purple-300 text-purple-900',
    rotation: -1,
    author: 'Secret Admirer 💌',
  },
  {
    id: '4',
    text: 'Can\'t wait for the moment we finally hug in real life! 🥰',
    color: 'bg-teal-100 border-teal-300 text-teal-900',
    rotation: 2,
    author: 'Always Yours 💖',
  },
];

const PASTEL_COLORS = [
  { name: 'Pink', class: 'bg-pink-100 border-pink-300 text-pink-900' },
  { name: 'Yellow', class: 'bg-amber-100 border-amber-300 text-amber-900' },
  { name: 'Lavender', class: 'bg-purple-100 border-purple-300 text-purple-900' },
  { name: 'Mint', class: 'bg-teal-100 border-teal-300 text-teal-900' },
];

export const LoveNotesWall: React.FC<{ onBoostLove: (amt: number) => void }> = ({ onBoostLove }) => {
  const [notes, setNotes] = useState<LoveNote[]>([]);
  const [newNoteText, setNewNoteText] = useState('');
  const [selectedColor, setSelectedColor] = useState(PASTEL_COLORS[0].class);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('cat_love_sticky_notes');
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch {
        setNotes(DEFAULT_NOTES);
      }
    } else {
      setNotes(DEFAULT_NOTES);
    }
  }, []);

  const saveNotes = (updated: LoveNote[]) => {
    setNotes(updated);
    localStorage.setItem('cat_love_sticky_notes', JSON.stringify(updated));
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    soundEngine.playSparkle();

    const newNote: LoveNote = {
      id: Date.now().toString(),
      text: newNoteText.trim(),
      color: selectedColor,
      rotation: Math.floor(Math.random() * 6) - 3,
      author: 'You 💕',
    };

    const updated = [newNote, ...notes];
    saveNotes(updated);
    setNewNoteText('');
    setIsFormOpen(false);
    onBoostLove(10);
  };

  const handleDeleteNote = (id: string) => {
    soundEngine.playPop();
    const updated = notes.filter((n) => n.id !== id);
    saveNotes(updated);
  };

  return (
    <div className="w-full bg-white/40 backdrop-blur-md rounded-3xl p-6 border-2 border-pink-200/80 shadow-xl my-6 relative overflow-hidden">
      {/* SECTION HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="font-display font-black text-2xl text-pink-600 flex items-center gap-2">
            <StickyNote className="w-6 h-6 text-pink-500" />
            💌 Cute Sticky Love Notes
          </h3>
          <p className="text-xs text-purple-600 font-semibold">
            Post sweet messages on Mochi & Milo's memory wall! ✨
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playPop();
            setIsFormOpen(!isFormOpen);
          }}
          className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold shadow-md hover:scale-105 transition flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Post a Sticky Note
        </button>
      </div>

      {/* ADD NOTE FORM */}
      {isFormOpen && (
        <form onSubmit={handleAddNote} className="bg-white rounded-2xl p-4 mb-6 border border-pink-300 shadow-lg space-y-3 animate-scale-up">
          <textarea
            rows={2}
            placeholder="Write your sweet love note..."
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            className="w-full p-3 rounded-xl border border-pink-200 text-sm focus:ring-2 focus:ring-pink-400 focus:outline-none bg-pink-50/40"
            required
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Color:</span>
              {PASTEL_COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.class)}
                  className={`w-6 h-6 rounded-full border-2 ${c.class.split(' ')[0]} ${
                    selectedColor === c.class ? 'scale-125 border-pink-500 shadow' : 'border-transparent'
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-200 text-slate-700 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl text-xs font-bold bg-pink-500 text-white shadow hover:bg-pink-600"
              >
                Post Note 📌
              </button>
            </div>
          </div>
        </form>
      )}

      {/* STICKY NOTES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {notes.map((note) => (
          <div
            key={note.id}
            className={`p-4 rounded-2xl border-2 shadow-md hover:shadow-xl transition transform hover:-translate-y-1 relative group ${note.color}`}
            style={{ transform: `rotate(${note.rotation}deg)` }}
          >
            <button
              onClick={() => handleDeleteNote(note.id)}
              className="absolute top-2 right-2 p-1 rounded-full bg-white/60 text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <span className="text-xl block mb-1">📌</span>
            <p className="font-handwriting font-bold text-sm leading-relaxed mb-3">
              "{note.text}"
            </p>
            <span className="text-[11px] font-bold opacity-75 flex items-center gap-1">
              <Heart className="w-3 h-3 fill-current" /> {note.author}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
