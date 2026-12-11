import { useState } from 'react';
import { useTrip } from '../context/TripContext';

const CATEGORIES = ['Noclegi', 'Transport', 'Jedzenie', 'Atrakcje', 'Inne'];

export function ExpenseForm() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [amountForeign, setAmountForeign] = useState('');
  const [errors, setErrors] = useState({});

  const { addExpense, currencyCode } = useTrip();

  function validate() {
    const nextErrors = {};
    if (!title.trim()) {
      nextErrors.title = 'Wpisz nazwę wydatku.';
    } else if (title.trim().length < 2) {
      nextErrors.title = 'Nazwa powinna mieć co najmniej 2 znaki.';
    }

    const numericAmount = Number(amountForeign);
    if (!amountForeign || Number.isNaN(numericAmount) || numericAmount <= 0) {
      nextErrors.amountForeign = 'Podaj kwotę większą od zera.';
    }

    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    addExpense({
      title,
      category,
      amountForeign: Number(amountForeign),
    });

    setTitle('');
    setAmountForeign('');
  }

  return (
    <form onSubmit={handleSubmit} className="card form" noValidate>
      <h3>Dodaj planowany wydatek</h3>

      <label htmlFor="expense-title">Nazwa wydatku</label>
      <input
        id="expense-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="np. Bilet lotniczy albo hotel"
      />
      {errors.title && <p className="error-text">{errors.title}</p>}

      <label htmlFor="expense-category">Kategoria</label>
      <select
        id="expense-category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <label htmlFor="expense-amount">Kwota ({currencyCode})</label>
      <input
        id="expense-amount"
        type="number"
        step="0.01"
        value={amountForeign}
        onChange={(e) => setAmountForeign(e.target.value)}
        placeholder="np. 120"
      />
      {errors.amountForeign && <p className="error-text">{errors.amountForeign}</p>}

      <button type="submit">Dodaj do budżetu</button>
    </form>
  );
}