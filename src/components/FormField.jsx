function FormField({
  label,
  name,
  type = 'text',
  placeholder,
  register,
  rules,
  error,
  autoComplete,
}) {
  return (
    <div className="registration-form__field">
      <label className="registration-form__label" htmlFor={name}>
        {label}
      </label>

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`registration-form__input ${
          error ? 'registration-form__input--error' : ''
        }`}
        {...register(name, rules)}
      />

      {error && <p className="registration-form__error">{error.message}</p>}
    </div>
  );
}

export default FormField;
