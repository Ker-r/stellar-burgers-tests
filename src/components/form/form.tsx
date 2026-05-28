import {
  ChangeEventHandler,
  FC,
  FormEventHandler,
  useState
} from 'react';
import { IFormProps } from './types';

import styles from './form.module.css';
import clsx from 'clsx';
import {
  Button,
  EmailInput,
  Input,
  PasswordInput
} from '@ya.praktikum/react-developer-burger-ui-components';
// Используйте для проверки формата введённого имени
import { namePattern } from '../../utils/constants';

// Минимальная проверка формата e-mail (как в библиотечном EmailInput)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Form: FC<IFormProps> = ({ setMode, className }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');

  // Ошибка имени и ошибка несовпадения паролей — наша зона ответственности.
  // Ошибки e-mail и длины паролей библиотечные инпуты показывают сами.
  const [nameError, setNameError] = useState(false);
  const [passwordMatchError, setPasswordMatchError] = useState(false);

  const handleNameChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    setName(e.target.value);
  };

  const handleNameBlur = () => {
    setNameError(name !== '' && !namePattern.test(name));
  };

  const handleNameFocus = () => {
    setNameError(false);
  };

  // Кнопка активна, только когда каждое поле само по себе корректно.
  // Совпадение паролей сюда НЕ входит — иначе при несовпадении нельзя было бы
  // нажать «Зарегистрироваться» и увидеть ошибку.
  const isValid =
    namePattern.test(name) &&
    emailPattern.test(email) &&
    password.length >= 6 &&
    repeatPassword.length >= 6;

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    if (password !== repeatPassword) {
      setPasswordMatchError(true);
      return;
    }

    // Реального запроса на сервер нет — просто показываем экран успеха.
    setMode('complete');
  };

  // Подменяем у поля «Повторите пароль» текст ошибки на «Пароли не совпадают».
  // Поскольку PasswordInput прокидывает лишние пропсы в Input последними,
  // переданные error/errorText переопределяют его внутреннюю проверку длины.
  const repeatErrorProps = passwordMatchError
    ? { error: true, errorText: 'Пароли не совпадают' }
    : {};

  return (
    <form
      className={clsx(styles.form, className)}
      data-testid='form'
      onSubmit={handleSubmit}
    >
      <div className={styles.icon} />
      <div className={styles.text_box}>
        <p className='text text_type_main-large'>Мы нуждаемся в вашей силе!</p>
        <p className={clsx(styles.text, 'text text_type_main-medium')}>
          Зарегистрируйтесь на нашей платформе, чтобы присоединиться к списку
          контрибьюторов
        </p>
      </div>
      <fieldset className={styles.fieldset}>
        <Input
          type='text'
          name='name'
          placeholder='Имя'
          value={name}
          onChange={handleNameChange}
          onBlur={handleNameBlur}
          onFocus={handleNameFocus}
          error={nameError}
          errorText='Некорректный формат имени'
          data-testid='name-input'
          required
          extraClass={styles.input}
          {...({} as any)}
        />
        <EmailInput
          name='email'
          placeholder='E-mail'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          data-testid='email-input'
          required
          extraClass={styles.input}
        />
        <PasswordInput
          name='password'
          placeholder='Пароль'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          data-testid='password-input'
          required
          extraClass={styles.input}
        />
        <PasswordInput
          name='repeatPassword'
          placeholder='Повторите пароль'
          value={repeatPassword}
          onChange={(e) => {
            setRepeatPassword(e.target.value);
            setPasswordMatchError(false);
          }}
          data-testid='repeat-password-input'
          required
          extraClass={styles.input}
          {...(repeatErrorProps as object)}
        />
        <Button
          htmlType='submit'
          type='primary'
          size='medium'
          disabled={!isValid}
        >
          Зарегистрироваться
        </Button>
      </fieldset>
      <div className={styles.signin_box}>
        <p className='text text_type_main-default text_color_inactive'>
          Уже зарегистрированы?
        </p>
        <Button
          htmlType='button'
          type='secondary'
          size='medium'
          extraClass={styles.signin_btn}
        >
          Войти
        </Button>
      </div>
    </form>
  );
};