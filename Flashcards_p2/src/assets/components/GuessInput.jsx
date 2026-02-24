import './GuessInput.css';

/**
 * Input area for the user to type their guess before seeing the answer.
 * Shows correct/incorrect feedback after submit.
 */
function GuessInput({ value, onChange, onSubmit, feedback, disabled }) {
  const isCorrect = feedback === 'correct';
  const isIncorrect = feedback === 'incorrect';

  return (
    <div className="guess-input">
      <label htmlFor="guess" className="guess-input__label">
        Your guess
      </label>
      <div className="guess-input__row">
        <input
          id="guess"
          type="text"
          className="guess-input__field"
          placeholder="Type your answer here..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
          disabled={disabled}
          aria-describedby={feedback ? 'guess-feedback' : undefined}
        />
        <button
          type="button"
          className="guess-input__submit"
          onClick={onSubmit}
          disabled={disabled}
        >
          Submit
        </button>
      </div>
      {feedback && (
        <p
          id="guess-feedback"
          role="status"
          className={`guess-input__feedback ${
            isCorrect ? 'guess-input__feedback--correct' : ''
          } ${isIncorrect ? 'guess-input__feedback--incorrect' : ''}`}
        >
          {isCorrect ? 'Correct!' : 'Incorrect.'}
        </p>
      )}
    </div>
  );
}

export default GuessInput;
