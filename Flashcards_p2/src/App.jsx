import { useState, useCallback } from 'react';
import { cardSet } from './assets/data/pharmacologyCards';
import Flashcard from './assets/components/Flashcard';
import './App.css';

function getRandomIndex(length) {
  return Math.floor(Math.random() * length);
}

function App() {
  const { title, description, cards } = cardSet;
  const totalCards = cards.length;

  const [currentIndex, setCurrentIndex] = useState(() => getRandomIndex(totalCards));
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = cards[currentIndex];

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleNext = useCallback(() => {
    let nextIndex = getRandomIndex(totalCards);
    // Avoid showing the same card if there's more than one
    if (totalCards > 1 && nextIndex === currentIndex) {
      nextIndex = (nextIndex + 1) % totalCards;
    }
    setCurrentIndex(nextIndex);
    setIsFlipped(false);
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
        <button type="button" className="app-next" onClick={handleNext}>
          Next Card
        </button>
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
