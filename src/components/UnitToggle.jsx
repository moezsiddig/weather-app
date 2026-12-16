const UnitToggle = ({ units, onChange, disabled }) => {
  return (
    <div className="unit-toggle">
      <button
        type="button"
        className={units === 'metric' ? 'active' : ''}
        onClick={() => onChange('metric')}
        disabled={disabled}
      >
        °C
      </button>
      <button
        type="button"
        className={units === 'imperial' ? 'active' : ''}
        onClick={() => onChange('imperial')}
        disabled={disabled}
      >
        °F
      </button>
    </div>
  );
};

export default UnitToggle;
