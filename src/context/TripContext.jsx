import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fetchExchangeRateToPLN } from '../services/api';

const TripContext = createContext(null);

export function TripProvider({ children }) {
  const [selectedCountry, useLocalStorageSelected] = [null, null];
  void selectedCountry;
  void useLocalStorageSelected;

  const [country, setCountry] = useLocalStorage('tbp_country', null);
  const [expenses, setExpenses] = useLocalStorage('tbp_expenses', []);
  
  const [allSavedTrips, setAllSavedTrips] = useLocalStorage('tbp_saved_trips', []);
  const [user, setUser] = useLocalStorage('tbp_user', null);

  const savedTrips = user
    ? allSavedTrips.filter((trip) => trip.author === user.name)
    : [];

  function setSavedTrips(update) {
    if (!user) return;

    setAllSavedTrips((prev) => {
      const userTrips = prev.filter(
        (trip) => trip.author === user.name
      );

      const otherTrips = prev.filter(
        (trip) => trip.author !== user.name
      );

      const updatedTrips = typeof update === 'function'
        ? update(userTrips)
        : update;

      return [...otherTrips, ...updatedTrips];
    });
  }


  const [exchangeRate, setExchangeRate] = useState(1);
  const [rateLoading, setRateLoading] = useState(false);
  const [rateError, setRateError] = useState(null);

  const currencyCode = country?.currencies
    ? Object.keys(country.currencies)[0]
    : 'PLN';

  useEffect(() => {
    let isCancelled = false;

    async function loadRate() {
      if (!country) {
        setExchangeRate(1);
        setRateError(null);
        return;
      }

      setRateLoading(true);
      setRateError(null);

      try {
        const rate = await fetchExchangeRateToPLN(currencyCode);
        if (!isCancelled) {
          setExchangeRate(rate);
        }
      } catch (err) {
        if (!isCancelled) {
          setRateError(err.message);
          setExchangeRate(1);
        }
      } finally {
        if (!isCancelled) {
          setRateLoading(false);
        }
      }
    }

    loadRate();

    return () => {
      isCancelled = true;
    };
  }, [country, currencyCode]);

  const addExpense = useCallback(
    (expense) => {
      const newExpense = {
        id: crypto.randomUUID(),
        title: expense.title.trim(),
        category: expense.category,
        amountForeign: Number(expense.amountForeign),
      };
      setExpenses((prev) => [newExpense, ...prev]);
    },
    [setExpenses]
  );

  const removeExpense = useCallback(
    (id) => {
      setExpenses((prev) => prev.filter((item) => item.id !== id));
    },
    [setExpenses]
  );

  const login = useCallback(
    (username) => {
      setUser({ name: username.trim() || 'Podróżnik', loggedInAt: new Date().toISOString() });
    },
    [setUser]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const value = {
    country,
    setCountry,
    currencyCode,
    exchangeRate,
    rateLoading,
    rateError,
    expenses,
    setExpenses,
    addExpense,
    removeExpense,
    savedTrips,
    setSavedTrips,
    user,
    login,
    logout,
  };

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrip musi być użyty wewnątrz TripProvider');
  }
  return context;
}