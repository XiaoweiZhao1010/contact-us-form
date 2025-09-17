export default function Input({
  id,
  label,
  type,
  name,
  value,
  onBlur,
  hasError,
  onChange,
}) {
  return (
    <div className="input-container">
      <label className="input-label" htmlFor={id}>
        {label}
      </label>
      <input
        className="input-input"
        type={type}
        id={id}
        name={name}
        value={value}
        onBlur={onBlur}
        onChange={onChange}
        required
      />
      {hasError && <p className="error-message">Please enter your {id}.</p>}
    </div>
  );
}
