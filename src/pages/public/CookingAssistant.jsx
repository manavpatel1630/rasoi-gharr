import { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, Play, Pause, RotateCcw, ChefHat, Send, Sparkles, Info } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';
import { getLocalized } from '../../utils/formatters';

const QUICK_PROMPTS = [
  'How do I make khaman dhokla softer?',
  'Substitute for kasuri methi?',
  'How long to steam dum biryani?',
  'Next cooking step please',
];

export default function CookingAssistant() {
  const { recipes } = useData();
  const { lang } = useLanguage();
  const [selectedRecipeId, setSelectedRecipeId] = useState(recipes[0]?.id);
  const [stepIndex, setStepIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [timerSec, setTimerSec] = useState(300);
  const [timerRunning, setTimerRunning] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Namaste! I am your Rasoi Ghar kitchen guide preview. Ask for ingredient swaps, step timings, or tap the mic button to simulate hands-free navigation.',
    },
  ]);

  const recipe = recipes.find((r) => r.id === selectedRecipeId) || recipes[0];
  const steps = recipe.steps?.[lang] || recipe.steps?.en || [];

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerSec((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    setStepIndex(0);
  }, [selectedRecipeId]);

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const reply = (prompt) => {
    const lower = prompt.toLowerCase();
    let answer =
      'For deeper aroma, dry-roast whole spices lightly on low flame until fragrant before grinding. This demo assistant is ready to connect to a live LLM voice endpoint.';
    if (lower.includes('next')) {
      const next = Math.min(steps.length - 1, stepIndex + 1);
      setStepIndex(next);
      answer = `Moving to Step ${next + 1}: "${steps[next]}"`;
    } else if (lower.includes('dhokla') || lower.includes('soft')) {
      answer =
        'Sift fine besan twice, add Eno only after the steamer reaches a rolling boil, and spoon warm citrus-sugar water generously while the khaman is still slightly warm.';
    } else if (lower.includes('kasuri') || lower.includes('substitute')) {
      answer =
        'You can substitute 1 tbsp crushed kasuri methi with 1 tsp freshly crushed fennel seeds plus a pinch of celery leaves, though authentic Nagauri methi gives the signature makhani aroma.';
    } else if (lower.includes('biryani') || lower.includes('dum')) {
      answer =
        'Parboil aged basmati to 70% tenderness, seal the handi tightly, and steam on very low dum for 25 minutes. Rest unopened for 10 minutes before serving.';
    }
    setMessages((prev) => [...prev, { role: 'user', text: prompt }, { role: 'assistant', text: answer }]);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    reply(question.trim());
    setQuestion('');
  };

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-16 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Hands-Free Companion"
            title="Cooking & Voice Assistant"
            subtitle="Step-by-step guided cooking with live kitchen timer, voice command preview, and instant culinary Q&A."
            dark
          />
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-[#D2A34A]/35 text-xs text-[#E8EEE5]">
            <Info className="w-3.5 h-3.5 text-[#D2A34A] shrink-0" />
            <span>Interactive UI Preview — simulated responses; connect Web Speech API or backend voice endpoint when ready.</span>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Guided Step & Timer */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#172B25]/8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#172B25] text-[#D2A34A] flex items-center justify-center">
                  <ChefHat className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#7F9676]">Active Dish</p>
                  <h2 className="font-serif text-xl sm:text-2xl text-[#172B25]">
                    {getLocalized(recipe.title, lang)}
                  </h2>
                </div>
              </div>
              <select
                value={selectedRecipeId}
                onChange={(e) => setSelectedRecipeId(e.target.value)}
                className="px-4 py-2 rounded-full bg-[#F5F0E6] border border-[#172B25]/15 text-xs font-semibold text-[#172B25]"
              >
                {recipes.map((r) => (
                  <option key={r.id} value={r.id}>{getLocalized(r.title, lang)}</option>
                ))}
              </select>
            </div>

            <div className="p-6 rounded-2xl bg-[#E8EEE5] border border-[#A5B99C]/60 min-h-[150px] flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-semibold text-[#172B25] uppercase tracking-widest mb-3">
                <span>Step {stepIndex + 1} of {steps.length}</span>
                <span className="inline-flex items-center gap-1 text-[#B18432]">
                  <Volume2 className="w-4 h-4" /> Voice Readout Slot
                </span>
              </div>
              <p className="font-serif text-xl sm:text-2xl text-[#172B25] leading-relaxed">
                {steps[stepIndex]}
              </p>
              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  disabled={stepIndex === 0}
                  className="px-4 py-2 rounded-full bg-white text-[#172B25] text-xs font-semibold disabled:opacity-40"
                >
                  ← Previous Step
                </button>
                <button
                  onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
                  disabled={stepIndex === steps.length - 1}
                  className="px-5 py-2 rounded-full bg-[#172B25] text-[#F5F0E6] text-xs font-semibold disabled:opacity-40"
                >
                  Next Step →
                </button>
              </div>
            </div>

            {/* Mic Orb */}
            <div className="mt-8 flex flex-col items-center text-center">
              <button
                type="button"
                onClick={() => setListening((l) => !l)}
                className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                  listening
                    ? 'bg-[#D2A34A] text-[#172B25] scale-105 shadow-[0_0_0_12px_rgba(210,163,74,0.22)]'
                    : 'bg-[#172B25] text-[#D2A34A] hover:scale-105'
                }`}
                aria-label={listening ? 'Stop listening' : 'Start voice preview'}
              >
                {listening ? <Mic className="w-8 h-8" /> : <MicOff className="w-7 h-7" />}
              </button>
              <p className="mt-3 text-sm font-medium text-[#172B25]">
                {listening ? 'Listening preview active… Say “Next step”' : 'Tap to preview hands-free voice cue'}
              </p>
            </div>
          </div>

          {/* Kitchen Timer */}
          <div className="bg-[#172B25] text-[#F5F0E6] rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6 rg-grain">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D2A34A] font-semibold">Simmer Timer</p>
              <p className="font-serif text-5xl tracking-wider mt-1">{formatTimer(timerSec)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {[60, 300, 900].map((val) => (
                <button
                  key={val}
                  onClick={() => { setTimerRunning(false); setTimerSec(val); }}
                  className="px-3.5 py-2 rounded-full bg-white/10 text-xs font-medium hover:bg-white/20"
                >
                  {val / 60}m
                </button>
              ))}
              <button
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D2A34A] text-[#172B25] text-xs font-semibold"
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={() => { setTimerRunning(false); setTimerSec(300); }}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Reset timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Culinary Chat */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-[#172B25]/8 flex flex-col h-[560px] overflow-hidden">
          <div className="px-6 py-4 bg-[#E8EEE5] border-b border-[#172B25]/8 flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#B18432]" />
            <h3 className="font-serif text-lg text-[#172B25]">Ask Rasoi Assistant</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-auto bg-[#172B25] text-[#F5F0E6]'
                    : 'bg-[#F5F0E6] text-[#252925]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="px-4 py-2 border-t border-[#172B25]/8 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                onClick={() => reply(qp)}
                className="whitespace-nowrap px-3 py-1.5 rounded-full bg-[#E8EEE5] text-[#172B25] text-[11px] font-medium hover:bg-[#D2A34A]/40"
              >
                {qp}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-[#172B25]/8 flex gap-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about spices, timing, or swaps..."
              className="flex-1 px-4 py-2.5 rounded-full bg-[#F5F0E6] text-sm focus:outline-none focus:ring-2 focus:ring-[#D2A34A]"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-full bg-[#172B25] text-[#D2A34A] flex items-center justify-center shrink-0 hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>
    </PageTransition>
  );
}
