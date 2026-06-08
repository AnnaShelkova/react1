import { useState } from 'react';

const EmailForm = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' }); // type: 'success' или 'error'

  const validateEmail = (email) => {
    // Простая, но надёжная регулярка для валидации email
    const re = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setMessage({ text: 'Пожалуйста, введите email.', type: 'error' });
      return;
    }
    if (!validateEmail(email)) {
      setMessage({ text: 'Некорректный email. Пример: user@example.com', type: 'error' });
      return;
    }
    setMessage({ text: `Письмо успешно отправлено на ${email}!`, type: 'success' });
    setEmail('');
  };

  return (
    <div className="email-form-container">
      <h3>Форма подписки</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email адрес:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@domain.com"
          />
        </div>
        <button type="submit">Отправить</button>
        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
};

export default EmailForm;