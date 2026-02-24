import { useState, useCallback } from 'react';
import { cardSet } from './assets/data/pharmacologyCards';
import Flashcard from './assets/components/Flashcard';
import GuessInput from './assets/components/GuessInput';
import './App.css';

/** Normalize for comparison: lowercase, strip punctuation, collapse whitespace */
function normalizeAnswer(text) {
  if (typeof text !== 'string') return '';
  return text
    .trim()
    .toLowerCase()
    .replace(/[\s.,;:—–\-'"()]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Lenient check: ignore case/punctuation, allow partial match (answer contains guess or vice versa) */
function checkGuess(guess, answer) {
  const g = normalizeAnswer(guess);
  const a = normalizeAnswer(answer);
  if (!g) return false;
  if (g === a) return true;
  if (a.includes(g)) return true;
  if (g.includes(a)) return true;
  const gWords = g.split(/\s+/).filter(Boolean);
  const aWords = new Set(a.split(/\s+/).filter(Boolean));
  const matchCount = gWords.filter((w) => aWords.has(w)).length;
  return matchCount >= Math.ceil(gWords.length * 0.6);
}

function shuffleArray(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function App() {
  const { title, description, cards } = cardSet;
  const totalInSet = cards.length;

  const [poolOrder, setPoolOrder] = useState(() => cards.map((_, i) => i));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [mastered, setMastered] = useState(new Set());

  const poolSize = poolOrder.length;
  const currentCardIndex = poolOrder[currentIndex];
  const currentCard = currentCardIndex != null ? cards[currentCardIndex] : null;
  const isFirstCard = currentIndex === 0;
  const isLastCard = currentIndex >= poolSize - 1;

  const resetCardState = useCallback(() => {
    setIsFlipped(false);
    setGuess('');
    setFeedback(null);
  }, []);

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleSubmitGuess = useCallback(() => {
    const correct = checkGuess(guess, currentCard.answer);
    setFeedback(correct ? 'correct' : 'incorrect');
    if (correct) {
      setCurrentStreak((s) => {
        const next = s + 1;
        setLongestStreak((ls) => Math.max(ls, next));
        return next;
      });
    } else {
      setCurrentStreak(0);
    }
  }, [guess, currentCard]);

  const goPrev = useCallback(() => {
    if (currentIndex <= 0) return;
    setCurrentIndex((i) => i - 1);
    resetCardState();
  }, [currentIndex, resetCardState]);

  const goNext = useCallback(() => {
    if (currentIndex >= poolSize - 1) return;
    setCurrentIndex((i) => i + 1);
    resetCardState();
  }, [currentIndex, poolSize, resetCardState]);

  const handleShuffle = useCallback(() => {
    setPoolOrder((order) => shuffleArray(order));
    setCurrentIndex(0);
    resetCardState();
  }, [resetCardState]);

  const handleMaster = useCallback(() => {
    const idx = poolOrder[currentIndex];
    setMastered((m) => new Set([...m, idx]));
    setPoolOrder((order) => order.filter((i) => i !== idx));
    setCurrentIndex((c) => (c >= poolSize - 1 ? Math.max(0, c - 1) : c));
    resetCardState();
  }, [currentIndex, poolOrder, poolSize, resetCardState]);

  const masteredList = [...mastered].map((i) => cards[i]);
  const allMastered = poolSize === 0;

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">{title}</h1>
        <p className="app-description">{description}</p>
        <p className="app-count">
          <strong>{totalInSet}</strong> card{totalInSet !== 1 ? 's' : ''} in set
          {mastered.size > 0 && (
            <> · <strong>{poolSize}</strong> in pool · <strong>{mastered.size}</strong> mastered</>
          )}
        </p>
        <div className="app-streaks" aria-live="polite">
          <span className="app-streak app-streak--current">Current streak: <strong>{currentStreak}</strong></span>
          <span className="app-streak app-streak--longest">Longest streak: <strong>{longestStreak}</strong></span>
        </div>
      </header>

      <main className="app-main">
        {allMastered ? (
          <div className="app-all-mastered">
            <p className="app-all-mastered-title">All cards mastered!</p>
            <p className="app-all-mastered-desc">You’ve marked every card in this set as mastered.</p>
            <section className="app-mastered-list" aria-label="Mastered cards">
              <h3>Mastered cards</h3>
              <ul>
                {masteredList.map((card, i) => (
                  <li key={card.question + i}>{card.question}</li>
                ))}
              </ul>
            </section>
          </div>
        ) : currentCard ? (
          <>
            <Flashcard
              question={currentCard.question}
              answer={currentCard.answer}
              questionImage={currentCard.questionImage}
              answerImage={currentCard.answerImage}
              category={currentCard.category}
              subject={currentCard.subject}
              difficulty={currentCard.difficulty}
              isFlipped={isFlipped}
              onFlip={handleFlip}
            />
            <GuessInput
              value={guess}
              onChange={setGuess}
              onSubmit={handleSubmitGuess}
              feedback={feedback}
              disabled={feedback !== null}
            />
            <div className="app-actions">
              <button
                type="button"
                className="app-btn app-btn--shuffle"
                onClick={handleShuffle}
                aria-label="Shuffle card order"
              >
                Shuffle
              </button>
              <button
                type="button"
                className="app-btn app-btn--master"
                onClick={handleMaster}
                aria-label="Mark card as mastered"
              >
                I’ve mastered this
              </button>
            </div>
            <div className="app-nav">
              <button
                type="button"
                className="app-nav-btn app-nav-btn--prev"
                onClick={goPrev}
                disabled={isFirstCard}
                aria-label="Previous card"
              >
                Back
              </button>
              <span className="app-nav-position">
                {currentIndex + 1} / {poolSize}
              </span>
              <button
                type="button"
                className="app-nav-btn app-nav-btn--next"
                onClick={goNext}
                disabled={isLastCard}
                aria-label="Next card"
              >
                Next
              </button>
            </div>
          </>
        ) : null}
      </main>

      {masteredList.length > 0 && !allMastered && (
        <section className="app-mastered-summary" aria-label="Mastered cards summary">
          <h3>Mastered ({masteredList.length})</h3>
          <ul>
            {masteredList.map((card, i) => (
              <li key={card.question + i}>{card.question}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="app-footer">
        <p>
          Created by Brianna Chung Z23744895
        </p>
      </footer>
    </div>
  );
}

export default App;
