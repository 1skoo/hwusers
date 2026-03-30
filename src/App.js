import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    age: '',
    email: ''
  });
  const [errors, setErrors] = useState({});

  // тянем данные с апи
  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data.users);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let errs = {};

    // валидация
    if (!form.firstName.trim()) errs.firstName = 'введите имя';
    if (!form.lastName.trim()) errs.lastName = 'введите фамилию';
    if (!form.email.includes('@')) errs.email = 'некорректный email';
    if (Number(form.age) <= 0) errs.age = 'возраст должен быть > 0';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // создаем юзера и кидаем в начало
    const newUser = {
      id: Date.now(),
      ...form,
      age: Number(form.age)
    };

    setUsers(prev => [newUser, ...prev]);
    
    setForm({ firstName: '', lastName: '', age: '', email: '' });
    setErrors({});
  };

  const filteredUsers = users.filter(u => 
    u.firstName.toLowerCase().includes(search.toLowerCase()) ||
    u.lastName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">Список пользователей</h1>

      <div className="search-box">
        <input 
          type="text" 
          placeholder="Поиск по имени..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <form className="user-form" onSubmit={handleSubmit}>
        <div className="user-form__field">
          <input 
            name="firstName" 
            placeholder="Имя" 
            value={form.firstName} 
            onChange={handleChange} 
          />
          {errors.firstName && <span className="error">{errors.firstName}</span>}
        </div>

        <div className="user-form__field">
          <input 
            name="lastName" 
            placeholder="Фамилия" 
            value={form.lastName} 
            onChange={handleChange} 
          />
          {errors.lastName && <span className="error">{errors.lastName}</span>}
        </div>

        <div className="user-form__field">
          <input 
            name="age" 
            type="number" 
            placeholder="Возраст" 
            value={form.age} 
            onChange={handleChange} 
          />
          {errors.age && <span className="error">{errors.age}</span>}
        </div>

        <div className="user-form__field">
          <input 
            name="email" 
            placeholder="Email" 
            value={form.email} 
            onChange={handleChange} 
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <button type="submit" className="submit-btn">Добавить</button>
      </form>

      <div className="user-list">
        {filteredUsers.map(user => (
          <div key={user.id} className="user-card">
            <p className="user-card__name">{user.firstName} {user.lastName}</p>
            <p className="user-card__info">Возраст: {user.age}</p>
            <p className="user-card__info">Email: {user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;