import "./PersonCard.css";

function PersonCard({ title, age, message, extraLabel, extraValue }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p className="message">{message}</p>

      {extraLabel && (
        <p><strong>{extraLabel}:</strong> {extraValue}</p>
      )}
    </div>
  );
}

export default PersonCard;
