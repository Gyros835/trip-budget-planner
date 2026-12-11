
# TripBudget – planer budżetu podróży

## Opis projektu

TripBudget to aplikacja SPA napisana w React, która pomaga zaplanować budżet podróży. Użytkownik może wybrać kraj, dodawać wydatki w jego walucie, przeliczać koszty na PLN oraz zapisywać swoje plany podróży.

Link do aplikacji: https://trip-budget-planner-mauve.vercel.app/

## Funkcjonalności

- Wyszukiwanie krajów i wyświetlanie informacji o nich.
- Pobieranie aktualnych kursów walut.
- Dodawanie wydatków z podziałem na kategorie.
- Obliczanie całkowitego kosztu podróży.
- Logowanie i wylogowywanie.
- Zapisywanie i usuwanie planów podróży.
- Przechowywanie danych w localStorage.
- Responsywny wygląd strony.

## Wykorzystane technologie

- React – tworzenie komponentów i interfejsu aplikacji.
- React Router DOM – nawigacja między podstronami.
- Context API – przechowywanie wspólnych danych aplikacji.
- JavaScript – logika aplikacji.
- CSS – wygląd i responsywność strony.
- Vite – uruchamianie i budowanie projektu.
- Vercel – publikacja aplikacji.

## Wykorzystane API

- REST Countries – pobieranie informacji o krajach (GET).
- Frankfurter – pobieranie kursów walut (GET).
- JSONPlaceholder – symulowanie zapisu podróży na serwerze (POST).

## Instalacja i uruchomienie

Do uruchomienia projektu potrzebny jest Node.js oraz npm.

Pobranie projektu i instalacja zależności:

```bash
git clone https://github.com/Gyros835/trip-budget-planner.git
cd trip-budget-planner
npm install
```

W głównym folderze projektu należy utworzyć plik `.env` i umieścić w nim własny klucz API REST Countries:

```env
REST_COUNTRIES_API_KEY=twoj_klucz_api
```

Uruchomienie aplikacji:

```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem http://localhost:5173.

## Zrzuty ekranu

### Strona główna

![Strona główna](screenshots/home.png)

### Planer podróży

![Planer](screenshots/planner.png)

### Logowanie

![Logowanie](screenshots/login.png)

## Struktura projektu

```text
trip-budget-planner/
├── api/          - obsługa API na Vercel
├── public/       - zasoby publiczne
├── screenshots/  - zrzuty ekranu
├── src/
│   ├── components/ - komponenty
│   ├── context/    - wspólny stan aplikacji
│   ├── hooks/      - własne hooki
│   ├── pages/      - podstrony
│   ├── services/   - komunikacja z API
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── README.md
├── package.json
├── vercel.json
└── vite.config.js
```

## Diagram komponentów

```mermaid
graph TD
    App --> Navbar
    App --> HomePage
    App --> PlannerPage
    App --> SavedTripsPage
    App --> LoginPage
    HomePage --> CountryCard
    PlannerPage --> ExpenseForm
    TripContext -.-> HomePage
    TripContext -.-> PlannerPage
    TripContext -.-> SavedTripsPage
    TripContext -.-> LoginPage
    TripContext -.-> Navbar
```

## Najważniejsze komponenty

- Navbar – nawigacja między podstronami.
- CountryCard – wyświetla informacje o kraju, np. jego nazwę, flagę i walutę.
- ExpenseForm – formularz dodawania wydatków, np. nocleg za 120 USD.
- HomePage – wyszukiwanie i wybieranie kraju.
- PlannerPage – dodawanie wydatków i obliczanie budżetu.
- SavedTripsPage – wyświetlanie i usuwanie zapisanych podróży.
- LoginPage – logowanie użytkownika za pomocą nazwy.
- TripContext – przechowywanie wspólnych danych, np. wydatków i zalogowanego użytkownika.

Przykład pobierania danych z kontekstu:

```jsx
const { user } = useTrip();
```

## Napotkane problemy i rozwiązania

- REST Countries przestało działać – zmieniłem wersję API na v5 i dodałem klucz API.
- Podróże różnych użytkowników wyświetlały się razem – dodałem filtrowanie według autora.
- Usunięcie jednej podróży powodowało usunięcie pozostałych – zastosowałem unikalne identyfikatory za pomocą `crypto.randomUUID()`.
- Proxy Vite nie działało po publikacji – dodałem osobną obsługę API na Vercel.

## Znane ograniczenia

- Logowanie jest symulowane i nie wykorzystuje haseł.
- Dane są zapisywane w localStorage, a nie w bazie danych.
- Zewnętrzne API mogą być chwilowo niedostępne.
- JSONPlaceholder jedynie symuluje zapis na serwerze.

## Możliwości dalszego rozwoju

- Dodanie prawdziwego systemu logowania i rejestracji.
- Zapisywanie podróży w bazie danych.
- Eksport budżetu do PDF.
- Dodanie wykresów wydatków.
