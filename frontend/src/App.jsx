import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import QuestionPage from './pages/QuestionPage';
import ResultsPage from './pages/ResultsPage';

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/" element={user ? <HomePage /> : <Navigate to="/auth" />} />
      <Route path="/question" element={user ? <QuestionPage /> : <Navigate to="/auth" />} />
      <Route path="/results" element={user ? <ResultsPage /> : <Navigate to="/auth" />} />
    </Routes>
  );
}

export default App;