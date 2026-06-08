import { useState } from 'react';

const ContactForm = () => {
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    gender: 'male',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Имя обязательно';
    else if (formData.name.trim().length < 2) newErrors.name = 'Минимум 2 символа';
    
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!formData.email.trim()) newErrors.email = 'Email обязателен';
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Некорректный email';
    
    if (!formData.message.trim()) newErrors.message = 'Сообщение обязательно';
    else if (formData.message.trim().length < 5) newErrors.message = 'Минимум 5 символов';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    const newContact = { ...formData, id: Date.now() };
    setContacts(prev => [...prev, newContact]);
    
    setFormData({ name: '', email: '', message: '', gender: 'male' });
    setErrors({});
  };

  return (
    <div className="contact-form-container">
      <h3>Форма обратной связи</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Имя:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>
        
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>
        
        <div className="form-group">
          <label>Пол:</label>
          <div className="radio-group">
            <label>
              <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} />
              Мужской
            </label>
            <label>
              <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} />
              Женский
            </label>
          </div>
        </div>
        
        <div className="form-group">
          <label>Сообщение:</label>
          <textarea name="message" value={formData.message} onChange={handleChange} rows="4" className={errors.message ? 'error' : ''} />
          {errors.message && <span className="error-text">{errors.message}</span>}
        </div>
        
        <button type="submit">Submit</button>
      </form>
      
      <ContactTable contacts={contacts} />
    </div>
  );
};

const ContactTable = ({ contacts }) => {
  if (contacts.length === 0) {
    return <div className="contact-table-placeholder">Нет отправленных контактов</div>;
  }
  return (
    <div className="contact-table-wrapper">
      <h4>Список отправленных контактов</h4>
      <table className="contact-table">
        <thead>
          <tr><th>Имя</th><th>Email</th><th>Пол</th><th>Сообщение</th></tr>
        </thead>
        <tbody>
          {contacts.map(contact => (
            <tr key={contact.id}>
              <td>{contact.name}</td><td>{contact.email}</td>
              <td>{contact.gender === 'male' ? 'Мужской' : 'Женский'}</td><td>{contact.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContactForm;