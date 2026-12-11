export function CountryCard({ country, isSelected, onSelect }) {
  const currencyCode = country.currencies
    ? Object.keys(country.currencies)[0]
    : 'Brak';
  const currencyName = country.currencies
    ? Object.values(country.currencies)[0]?.name
    : '';
  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'Brak danych';
  const capital = country.capital?.[0] || 'Brak stolicy';
  const timezone = country.timezones?.[0] || '';

  return (
    <article className={`card country-card ${isSelected ? 'selected' : ''}`}>
      {(country.flags?.svg || country.flags?.png) ? (
        <img
          src={country.flags.svg || country.flags.png}
          alt={`Flaga: ${country.name.common}`}
          className="flag-img"
        />
      ) : (
        <p>Brak dostępnej flagi</p>
      )}
      <h3>{country.name.common}</h3>
      <p><strong>Stolica:</strong> {capital}</p>
      <p><strong>Waluta:</strong> {currencyCode} {currencyName ? `(${currencyName})` : ''}</p>
      <p><strong>Języki:</strong> {languages}</p>
      <p><strong>Strefa czasowa:</strong> {timezone}</p>
      <button type="button" onClick={() => onSelect(country)}>
        {isSelected ? 'Wybrany kraj' : 'Wybierz kraj do planu'}
      </button>
    </article>
  );
}