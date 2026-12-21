import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuShoppingBag, LuSparkles, LuX } from 'react-icons/lu';
import { products } from '../data/products.js';

const questions = [
  {
    q: 'Which scent family do you love most?',
    options: [
      { label: 'Warm & woody', product: 'amber-oud' },
      { label: 'Soft & floral', product: 'rose-elixir' },
      { label: 'Deep & sensual', product: 'velvet-musk' },
      { label: 'Sweet & creamy', product: 'vanilla-bloom' },
    ],
  },
  {
    q: 'When will you wear it most?',
    options: [
      { label: 'Evenings & occasions', product: 'amber-oud' },
      { label: 'Everyday elegance', product: 'rose-elixir' },
      { label: 'Nights out', product: 'velvet-musk' },
      { label: 'Cozy days at home', product: 'vanilla-bloom' },
    ],
  },
  {
    q: 'Pick a mood:',
    options: [
      { label: 'Bold and confident', product: 'amber-oud' },
      { label: 'Graceful and calm', product: 'rose-elixir' },
      { label: 'Mysterious and warm', product: 'velvet-musk' },
      { label: 'Soft and comforting', product: 'vanilla-bloom' },
    ],
  },
];

export default function QuizModal({ open, onClose, onAddToBag }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const result = useMemo(() => {
    if (answers.length < questions.length) return null;
    const counts = {};
    answers.forEach((id) => {
      counts[id] = (counts[id] || 0) + 1;
    });
    const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    return products.find((p) => p.id === winner);
  }, [answers]);

  const close = () => {
    onClose();
    setTimeout(() => {
      setStep(0);
      setAnswers([]);
    }, 250);
  };

  const choose = (productId) => {
    setAnswers((prev) => [...prev, productId]);
    setStep((prev) => prev + 1);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-end justify-center bg-cocoa/55 p-4 sm:items-center"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            className="w-full max-w-lg rounded-[28px] bg-cream p-7 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow flex items-center gap-2">
                  <LuSparkles size={14} /> Scent Quiz
                </p>
                <h3 className="mt-3 font-serif text-3xl font-bold leading-tight">
                  {result ? 'Your Signature Scent' : questions[step].q}
                </h3>
              </div>
              <button className="rounded-full p-2 hover:bg-peach" onClick={close} aria-label="Close quiz">
                <LuX size={20} />
              </button>
            </div>

            {!result ? (
              <>
                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-peach">
                  <div
                    className="h-full rounded-full bg-tan transition-all duration-500"
                    style={{ width: `${(step / questions.length) * 100}%` }}
                  />
                </div>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-cocoa/55">
                  Question {step + 1} of {questions.length}
                </p>
                <div className="mt-6 grid gap-3">
                  {questions[step].options.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => choose(opt.product)}
                      className="rounded-2xl border border-cocoa/10 bg-white px-5 py-4 text-left font-medium shadow-sm transition hover:border-tan hover:bg-peach/50"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-7 text-center">
                <img src={result.image} alt={result.name} className="mx-auto h-56 w-full rounded-3xl object-cover" />
                <h4 className="mt-6 font-serif text-3xl font-bold">{result.name}</h4>
                <p className="mt-1 text-cocoa/65">{result.notes}</p>
                <p className="mt-3 text-lg font-semibold">${result.price}</p>
                <button
                  className="btn-filled mt-6 w-full"
                  onClick={() => {
                    onAddToBag(result);
                    close();
                  }}
                >
                  <LuShoppingBag size={16} /> Add to Bag
                </button>
                <button
                  className="mt-4 text-sm font-medium text-cocoa/65 underline underline-offset-4 hover:text-cocoa"
                  onClick={() => {
                    setStep(0);
                    setAnswers([]);
                  }}
                >
                  Retake quiz
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
