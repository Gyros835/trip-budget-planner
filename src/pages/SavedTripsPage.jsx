import { Link } from 'react-router-dom';
import { useTrip } from '../context/TripContext';

export function SavedTripsPage() {
  const { savedTrips, setSavedTrips, user } = useTrip();

  function handleDeleteTrip(id) {
    setSavedTrips((prev) => prev.filter((trip) => trip.id !== id));
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Zapisane plany podróży</h1>
          <p>Zalogowany jako: <strong>{user?.name || 'Podróżnik'}</strong></p>
        </div>
        <Link to="/planner" className="btn-link">
          Nowy plan
        </Link>
      </div>

      {savedTrips.length === 0 ? (
        <div className="card">
          <p>Nie masz jeszcze żadnych zapisanych planów podróży.</p>
          <Link to="/planner">Przejdź do planera i zapisz pierwszy wyjazd</Link>
        </div>
      ) : (
        <div className="grid">
          {savedTrips.map((trip) => (
            <article key={trip.id} className="card">
              <h3>{trip.title}</h3>
              <p><strong>Kraj:</strong> {trip.country}</p>
              <p>
                <strong>Budżet:</strong> {Number(trip.totalForeign).toFixed(2)} {trip.currencyCode}{' '}
                ({Number(trip.totalPLN).toFixed(2)} PLN)
              </p>
              <p><strong>Liczba wydatków:</strong> {trip.expenses?.length || 0}</p>
              <button
                type="button"
                onClick={() => handleDeleteTrip(trip.id)}
                className="btn-danger"
              >
                Usuń plan
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}