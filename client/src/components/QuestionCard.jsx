export function QuestionCard({ question, selectedOption, onSelect, markedForReview, onToggleReview, disabled = false }) {
  if (!question) {
    return null;
  }

  return (
    <section className={`card question-card ${disabled ? "disabled" : ""}`}>
      <div className="card-head">
        <div>
          <p className="eyebrow">{question.section}</p>
          <h2>{question.statement}</h2>
        </div>
        <button className="ghost-button" type="button" onClick={onToggleReview} disabled={disabled}>
          {markedForReview ? "Unmark review" : "Mark for review"}
        </button>
      </div>

      <div className="options-grid">
        {[
          ["A", question.optionA],
          ["B", question.optionB],
          ["C", question.optionC],
          ["D", question.optionD]
        ].map(([key, label]) => (
          <label key={key} className={`option-item ${selectedOption === key ? "selected" : ""} ${disabled ? "disabled" : ""}`}>
            <input
              type="radio"
              name={`question-${question.id}`}
              checked={selectedOption === key}
              onChange={() => onSelect(key)}
              disabled={disabled}
            />
            <span className="option-letter">{key}</span>
            <span>{label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
