import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-cilent'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { ThemeProvider } from 'next-themes';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Results from './pages/Results';
import Detail from './pages/Detail';
import NavigatePage from './pages/Navigate';
import Rate from './pages/Rate';
import SavePrompt from './pages/SavePrompt';
import ThankYou from './pages/ThankYou';
import Saved from './pages/Saved';

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoadingAuth } = useAuth();

  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-900">
        <div className="w-8 h-8 border-4 border-slate-700 border-t-teal-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/Login" replace />;
  }

  return children;
}

function GuestRoute({ children }) {
  const { isAuthenticated, isLoadingAuth } = useAuth();

  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-900">
        <div className="w-8 h-8 border-4 border-slate-700 border-t-teal-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/Home" replace />;
  }

  return children;
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Login" replace />} />
      <Route path="/Login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/Signup" element={<GuestRoute><Signup /></GuestRoute>} />
      <Route path="/Home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/Results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
      <Route path="/Detail" element={<ProtectedRoute><Detail /></ProtectedRoute>} />
      <Route path="/Navigate" element={<ProtectedRoute><NavigatePage /></ProtectedRoute>} />
      <Route path="/Rate" element={<ProtectedRoute><Rate /></ProtectedRoute>} />
      <Route path="/SavePrompt" element={<ProtectedRoute><SavePrompt /></ProtectedRoute>} />
      <Route path="/ThankYou" element={<ProtectedRoute><ThankYou /></ProtectedRoute>} />
      <Route path="/Saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <AppRoutes />
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
