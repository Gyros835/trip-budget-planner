import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { TripProvider, useTrip } from './context/TripContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { PlannerPage } from './pages/PlannerPage';
import { SavedTripsPage } from './pages/SavedTripsPage';
import { LoginPage } from './pages/LoginPage';

function ProtectedRoute({ children }) {
  const { user } = useTrip();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

function AppContent() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/planner" element={<PlannerPage />} />
          <Route
            path="/saved"
            element={
              <ProtectedRoute>
                <SavedTripsPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TripProvider>
        <AppContent />
      </TripProvider>
    </BrowserRouter>
  );
}
