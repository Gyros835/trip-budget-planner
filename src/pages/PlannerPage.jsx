import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTrip } from '../context/TripContext';
import { saveTripToServer } from '../services/api';
import { ExpenseForm } from '../components/ExpenseForm';

export function PlannerPage() {
  const {
    country,
    currencyCode,
    exchangeRate,
    rateLoading,
    rateError,
    expenses,
    setExpenses,
    removeExpense,
    savedTrips,
    setSavedTrips,
    user,
  } = useTrip();

  const [tripName, setTripName] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);
  const [saveError, setSaveError] = useState(null);

  const summary = useMemo(() => {
    const totalForeign = expenses.reduce(
      (sum, item) => sum + Number(item.amountForeign || 0),
      0
    );
    const totalPLN = totalForeign * exchangeRate;

    const byCategory = expenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + Number(item.amountForeign || 0);
      return acc;
    }, {});

    return {
      totalForeign,
      totalPLN,
      byCategory,
    };
  }, [expenses, exchangeRate]);

  async function handleSaveTrip(e) {
    e.preventDefault();
    setSaveMessage(null);
    setSaveError(null);

    if (!country) {
      setSaveError('Najpierw wybierz kraj na stronie głównej.');
      return;
    }

    if (expenses.length === 0) {
      setSaveError('Dodaj przynajmniej jeden wydatek przed zapisaniem planu.');
      return;
    }

    const finalTitle = tripName.trim() || `Wyjazd: ${country.name.common}`;
    const payload = {
      title: finalTitle,
      author: user ? user.name : 'Gość',
      country: country.name.common,
      currencyCode,
      exchangeRate,
      totalForeign: Number(summary.totalForeign.toFixed(2)),
      totalPLN: Number(summary.totalPLN.toFixed(2)),
      expenses,
      createdAt: new Date().toISOString(),
    };

    setSaving(true);
    try {
      await saveTripToServer(payload);

      const savedRecord = {
        ...payload,
        id: crypto.randomUUID(),
      };

      setSavedTrips((prev) => [savedRecord, ...prev]);
      setExpenses([]);
      setTripName('');
      setSaveMessage(`Plan „${finalTitle}” został zapisany (ID odpowiedzi: ${savedRecord.id}).`);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="page">
      <h1>Planer budżetu podróży</h1>

      {!country ? (
        <div className="card">
          <p>Nie wybrano jeszcze kraju docelowego.</p>
          <Link to="/">Przejdź do listy krajów</Link>
        </div>
      ) : (
        <div className="card country-banner">
          <div>
            <h2>{country.name.common}</h2>
            <p>Waluta docelowa: <strong>{currencyCode}</strong></p>
            {rateLoading && <p className="info-text">Pobieranie aktualnego kursu...</p>}
            {rateError && <p className="error-text">Uwaga: {rateError} (użyto przelicznika 1)</p>}
            {!rateLoading && (
              <p>
                Kurs: <strong>1 {currencyCode} = {exchangeRate.toFixed(4)} PLN</strong>
              </p>
            )}
          </div>
          <Link to="/">Zmień kraj</Link>
        </div>
      )}

      <div className="planner-grid">
        <ExpenseForm />

        <div className="card">
          <h3>Podsumowanie kosztów</h3>
          <p>
            Suma w {currencyCode}: <strong>{summary.totalForeign.toFixed(2)} {currencyCode}</strong>
          </p>
          <p>
            Suma w PLN: <strong>{summary.totalPLN.toFixed(2)} PLN</strong>
          </p>

          {Object.keys(summary.byCategory).length > 0 && (
            <ul className="category-list">
              {Object.entries(summary.byCategory).map(([cat, amount]) => (
                <li key={cat}>
                  <span>{cat}</span>
                  <span>
                    {amount.toFixed(2)} {currencyCode} ({(amount * exchangeRate).toFixed(2)} PLN)
                  </span>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={handleSaveTrip} className="save-form">
            <label htmlFor="trip-name">Nazwa planu podróży</label>
            <input
              id="trip-name"
              type="text"
              value={tripName}
              onChange={(e) => setTripName(e.target.value)}
              placeholder={country ? `np. Wakacje w ${country.name.common}` : 'Nazwa planu'}
            />
            <button type="submit" disabled={saving}>
              {saving ? 'Zapisywanie...' : 'Zapisz plan podróży'}
            </button>
          </form>

          {saveMessage && <p className="success-text">{saveMessage}</p>}
          {saveError && <p className="error-text">{saveError}</p>}
          <p className="muted-text">Liczba zapisanych planów: {savedTrips.length}</p>
        </div>
      </div>

      <div className="card">
        <h3>Lista dodanych wydatków ({expenses.length})</h3>
        {expenses.length === 0 ? (
          <p className="info-text">Brak dodanych wydatków. Dodaj pierwszy wydatek powyżej.</p>
        ) : (
          <ul className="expense-list">
            {expenses.map((item) => {
              const plnValue = item.amountForeign * exchangeRate;
              return (
                <li key={item.id} className="expense-row">
                  <div>
                    <strong>{item.title}</strong>
                    <span className="badge">{item.category}</span>
                  </div>
                  <div className="expense-right">
                    <span>
                      {item.amountForeign.toFixed(2)} {currencyCode} / {plnValue.toFixed(2)} PLN
                    </span>
                    <button
                      type="button"
                      onClick={() => removeExpense(item.id)}
                      className="btn-danger"
                    >
                      Usuń
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}