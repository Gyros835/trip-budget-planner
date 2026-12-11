import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTrip } from '../context/TripContext';

export function LoginPage() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { login } = useTrip();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/saved';

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Podaj swoje imię lub pseudonim.');
      return;
    }
    setError('');
    login(name);
    navigate(from, { replace: true });
  }

  return (
    <section className="page">
      <h1>Logowanie do planera</h1>
      <form onSubmit={handleSubmit} className="card form">
        <label htmlFor="username">Twoje imię / nick</label>
        <input
          id="username"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="np. Dominik"
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Zaloguj się</button>
      </form>
    </section>
  );
}