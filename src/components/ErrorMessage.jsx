const ErrorMessage = ({ message, onClose }) => {
  return (
    <div className="error-message" role="alert">
      <span>⚠️ {message}</span>
      <button type="button" onClick={onClose} aria-label="Close message">
        ✕
      </button>
    </div>
  );
};

export default ErrorMessage;
