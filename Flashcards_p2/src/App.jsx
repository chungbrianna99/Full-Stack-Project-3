import { useState, useCallback } from 'react';
import { cardSet } from './assets/data/pharmacologyCards';
import Flashcard from './assets/components/Flashcard';
import GuessInput from './assets/components/GuessInput';
import './App.css';

function normalizeAnswer(text) {
  if (typeof text !== 'string') return '';
  return text.trim().toLowerCase();
}

function checkGuess(guess, answer) {
  const g = normalizeAnswer(guess);
  const a = normalizeAnswer(answer);
  if (!g) return false;
  return g === a || a.includes(g);
}

function App() {
  const { title, description, cards } = cardSet;
  const totalCards = cards.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState(null);

  const currentCard = cards[currentIndex];
  const isFirstCard = currentIndex === 0;
  const isLastCard = currentIndex === totalCards - 1;

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleSubmitGuess = useCallback(() => {
    const correct = checkGuess(guess, currentCard.answer);
    setFeedback(correct ? 'correct' : 'incorrect');
  }, [guess, currentCard.answer]);

  const goPrev = useCallback(() => {
    if (currentIndex <= 0) return;
    setCurrentIndex((i) => i - 1);
    setIsFlipped(false);
    setGuess('');
    setFeedback(null);
  }, [currentIndex]);

  const goNext = useCallback(() => {
    if (currentIndex >= totalCards - 1) return;
    setCurrentIndex((i) => i + 1);
    setIsFlipped(false);
    setGuess('');
    setFeedback(null);
  }, [currentIndex, totalCards]);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">{title}</h1>
        <p className="app-description">{description}</p>
        <p className="app-count">
          <strong>{totalCards}</strong> card{totalCards !== 1 ? 's' : ''} in this set
        </p>
      </header>

      <main className="app-main">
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
            {currentIndex + 1} / {totalCards}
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
      </main>

      <footer className="app-footer">
        <p>
          Created by Brianna Chung Z23744895
        </p>
      </footer>
    </div>
  );
}

export default App;
