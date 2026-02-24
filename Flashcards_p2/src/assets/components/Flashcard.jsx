import './Flashcard.css';

/**
 * Displays one half of a card pair at a time. Click to flip between question and answer.
 */
function Flashcard({ question, answer, questionImage, answerImage, category, subject, difficulty, isFlipped, onFlip }) {
  const baseClass = `flashcard flashcard--${(category || '').toLowerCase().replace(/\s+/g, '-')}`;
  const subjectClass = subject ? ` flashcard-subject--${subject.toLowerCase().replace(/\s+/g, '-')}` : '';
  const diffClass = difficulty ? ` flashcard-difficulty--${difficulty.toLowerCase()}` : '';

  return (
    <div
      className={`${baseClass}${subjectClass}${diffClass}`}
      onClick={onFlip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onFlip()}
      aria-label={isFlipped ? 'Show question' : 'Show answer'}
    >
      <div className={`flashcard-inner ${isFlipped ? 'flashcard-inner--flipped' : ''}`}>
        <div className="flashcard-face flashcard-face--front">
          <span className="flashcard-label">Question</span>
          {/* show optional image */}
          {/** questionImage and answerImage are optional fields on the card object **/}
          {(!isFlipped && typeof question === 'string' && question) || (!isFlipped && question?.length) ? (
            <>
              {/** render image if provided via questionImage prop (passed name 'question') **/}
            </>
          ) : null}
          {/** We'll handle image rendering using attributes on the question/answer values when passed in as objects **/}
          {/** If question is an object with image/text, support that shape. Otherwise assume string. */}
          {(!isFlipped && questionImage) && (
            <div className="flashcard-media">
              <img src={questionImage} alt="question image" />
            </div>
          )}
          {(!isFlipped && question && typeof question === 'string') && (
            <p className="flashcard-text">{question}</p>
          )}
        </div>

        <div className="flashcard-face flashcard-face--back">
          <span className="flashcard-label">Answer</span>
          {isFlipped && answerImage && (
            <div className="flashcard-media">
              <img src={answerImage} alt="answer image" />
            </div>
          )}
          {isFlipped && typeof answer === 'string' && (
            <p className="flashcard-text">{answer}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Flashcard;
