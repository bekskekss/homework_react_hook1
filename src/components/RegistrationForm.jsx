import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import FormField from './FormField';
import './RegistrationForm.css';

function RegistrationForm() {
  const [submittedUser, setSubmittedUser] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
  });

  const passwordValue = watch('password');

  const onSubmit = (formData) => {
    const userData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
    };

    setSubmittedUser(userData);
    toast.success('Регистрация прошла успешно!');
    reset();
  };

  return (
    <section className="registration-form">
      <h1 className="registration-form__title">Регистрация пользователя</h1>
      <p className="registration-form__subtitle">
        Заполните форму. Поля с ошибками подсветятся автоматически.
      </p>

      <form
        className="registration-form__form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FormField
          label="Имя"
          name="name"
          placeholder="Например, Айсулуу"
          register={register}
          error={errors.name}
          rules={{
            required: 'Пожалуйста, введите имя',
          }}
          autoComplete="name"
        />

        <FormField
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          register={register}
          error={errors.email}
          rules={{
            required: 'Email обязателен',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Введите корректный email, например name@mail.com',
            },
          }}
          autoComplete="email"
        />

        <FormField
          label="Пароль"
          name="password"
          type="password"
          placeholder="Не меньше 6 символов"
          register={register}
          error={errors.password}
          rules={{
            required: 'Пароль обязателен',
            minLength: {
              value: 6,
              message: 'Пароль должен содержать минимум 6 символов',
            },
          }}
          autoComplete="new-password"
        />

        <FormField
          label="Подтверждение пароля"
          name="confirmPassword"
          type="password"
          placeholder="Повторите пароль"
          register={register}
          error={errors.confirmPassword}
          rules={{
            required: 'Подтвердите пароль',
            validate: (value) =>
              value === passwordValue || 'Пароли не совпадают',
          }}
          autoComplete="new-password"
        />

        <button
          className="registration-form__submit"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Отправка...' : 'Зарегистрироваться'}
        </button>
      </form>

      {submittedUser && (
        <div className="registration-form__result">
          <h2 className="registration-form__result-title">
            Данные последней отправки
          </h2>
          <p className="registration-form__result-item">
            <strong>Имя:</strong> {submittedUser.name}
          </p>
          <p className="registration-form__result-item">
            <strong>Email:</strong> {submittedUser.email}
          </p>
          <p className="registration-form__result-item">
            <strong>Пароль:</strong> {submittedUser.password}
          </p>
        </div>
      )}
    </section>
  );
}

export default RegistrationForm;
