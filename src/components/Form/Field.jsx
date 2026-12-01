export default function Field({ label, name, value, onChange, error, hint, type = "text", multiline = false, inputRef, ...rest }) {
  const Control = multiline ? "textarea" : "input";
  return (
    <div className={`field${error ? " field-invalid" : ""}`}>
      <label>
        <span>{label}</span>
        <Control
          name={name}
          value={value}
          onChange={onChange}
          type={multiline ? undefined : type}
          rows={multiline ? 4 : undefined}
          ref={inputRef}
          {...rest}
        />
      </label>
      {hint && !error && <p className="field-hint">{hint}</p>}
      {error && (
        <p className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
