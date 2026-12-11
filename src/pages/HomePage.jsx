
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCountriesByName } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';
import { useTrip } from '../context/TripContext';
import { CountryCard } from '../components/CountryCard';

export function HomePage() {
  const [query, setQuery] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedQuery = useDebounce(query, 400);
  const { country: selectedCountry, setCountry } = useTrip();
  const navigate = useNavigate();

  useEffect(() => {
    let isCancelled = false;

    async function loadCountries() {
      setLoading(true);
      setError(null);
      setCountries([]);

      try {
        const data = await fetchCountriesByName(debouncedQuery);

        if (!isCancelled) {
          setCountries(data);
        }
      } catch (err) {
        if (!isCancelled) {
          setCountries([]);
          setError(err.message);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    loadCountries();

    return () => {
      isCancelled = true;
    };
  }, [debouncedQuery]);

  function handleSelectCountry(chosenCountry) {
    setCountry(chosenCountry);
    navigate('/planner');
  }

  return (
    <section className="page">
      <h1>Wybierz kierunek podróży</h1>

      <p>
        Wyszukaj kraj, sprawdź walutę, język i strefę czasową,
        a potem przejdź do budżetu.
      </p>

      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Wpisz nazwę kraju po angielsku, np. Japan, Spain, Norway..."
        />
      </div>

      {loading && (
        <p className="info-text">Ładowanie krajów...</p>
      )}

      {error && (
        <p className="error-text">Błąd: {error}</p>
      )}

      {!loading && !error && countries.length === 0 && (
        <p className="info-text">
          Nie znaleziono żadnego kraju dla frazy
          {' '}„{debouncedQuery}”.
        </p>
      )}

      <div className="grid">
        {countries.map((item) => (
          <CountryCard
            key={`${item.cca3}-${item.name.common}`}
            country={item}
            isSelected={selectedCountry?.cca3 === item.cca3}
            onSelect={handleSelectCountry}
          />
        ))}
      </div>
    </section>
  );
}
