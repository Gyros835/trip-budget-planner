
const API_URL = '/api/countries';

export async function fetchCountriesByName(query) {
  const trimmedQuery = query.trim();

  let url = `${API_URL}?limit=25`;

  if (trimmedQuery.length > 0) {
    url = `${API_URL}?q=${encodeURIComponent(trimmedQuery)}&limit=100`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Błąd API: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors) {
    throw new Error(
      result.errors[0]?.message || 'Błąd pobierania krajów.'
    );
  }

  const countries = result.data?.objects || [];

  return countries.map((country) => {
    const currencies = {};

    (country.currencies || []).forEach((currency) => {
      currencies[currency.code] = {
        name: currency.name,
        symbol: currency.symbol,
      };
    });

    const languages = {};

    (country.languages || []).forEach((language, index) => {
      languages[index] = language.name;
    });

    return {
      cca3: country.codes?.alpha_3 || country.names?.common,
      name: {
        common: country.names?.common || 'Nieznany kraj',
      },
      flags: {
        svg: country.flag?.url_svg,
        png: country.flag?.url_png,
      },
      capital: (country.capitals || []).map(
        (capital) => capital.name
      ),
      currencies,
      languages,
      timezones: country.timezones || [],
    };
  });
}


export async function fetchExchangeRateToPLN(currencyCode) {
  if (!currencyCode || currencyCode === 'PLN') {
    return 1;
  }

  const response = await fetch(
    `https://api.frankfurter.dev/v2/rate/${currencyCode}/PLN`
  );

  if (!response.ok) {
    throw new Error(`Brak kursu dla waluty ${currencyCode}`);
  }

  const data = await response.json();

  return data.rate;
}

export async function saveTripToServer(tripPlan) {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/posts',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(tripPlan),
    }
  );

  if (!response.ok) {
    throw new Error('Nie udało się wysłać planu na serwer.');
  }

  return response.json();
}
