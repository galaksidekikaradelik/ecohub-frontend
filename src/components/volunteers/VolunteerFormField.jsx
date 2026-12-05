
function VolunteerFormField({
  label,
  name,
  value,
  onChange,
  error,
  placeholder = "",
  type = "text",
  textarea = false,
  required = true,
  rows = 4,
  fullWidth = false,
}) {
  const wrapperClass = `vol-field ${
    textarea || fullWidth ? "vol-field-full" : ""
  }`;

  return (
    <div className={wrapperClass}>
      <label htmlFor={name}>
        {label} {required && <span>*</span>}
      </label>

      {textarea ? (
        <textarea
          id={name}
          rows={rows}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          placeholder={placeholder}
          required={required}
        />
      ) : (
        <input
          id={name}
          type={type}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          placeholder={placeholder}
          required={required}
        />
      )}

      {error && (
        <small className="vol-error">
          {error}
        </small>
      )}
    </div>
  );
}

export default VolunteerFormField;
