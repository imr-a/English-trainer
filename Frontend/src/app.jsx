import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ProgressProvider } from './contexts/ProgressContext';

// Layout Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AITutor from './pages/AITutor';
import GrammarTrainer from './pages/GrammarTrainer';
import VocabularyBuilder from './pages/VocabularyBuilder';
import SpeakingTrainer from './pages/SpeakingTrainer';
import PronunciationTrainer from './pages/PronunciationTrainer';
import ReadingTrainer from './pages/ReadingTrainer';
import WritingTrainer from './pages/WritingTrainer';
import InterviewTrainer from './pages/InterviewTrainer';
import GroupDiscussion from './pages/GroupDiscussion';
import PublicSpeaking from './pages/PublicSpeaking';
import ProgressDashboard from './pages/ProgressDashboard';
import Certificates from './pages/Certificates';
import AdminPanel from './pages/AdminPanel';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <ProgressProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* Protected Routes */}
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/ai-tutor" element={
                    <ProtectedRoute>
                      <AITutor />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/grammar" element={
                    <ProtectedRoute>
                      <GrammarTrainer />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/vocabulary" element={
                    <ProtectedRoute>
                      <VocabularyBuilder />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/speaking" element={
                    <ProtectedRoute>
                      <SpeakingTrainer />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/pronunciation" element={
                    <ProtectedRoute>
                      <PronunciationTrainer />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/reading" element={
                    <ProtectedRoute>
                      <ReadingTrainer />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/writing" element={
                    <ProtectedRoute>
                      <WritingTrainer />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/interview" element={
                    <ProtectedRoute>
                      <InterviewTrainer />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/group-discussion" element={
                    <ProtectedRoute>
                      <GroupDiscussion />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/public-speaking" element={
                    <ProtectedRoute>
                      <PublicSpeaking />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/progress" element={
                    <ProtectedRoute>
                      <ProgressDashboard />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/certificates" element={
                    <ProtectedRoute>
                      <Certificates />
                    </ProtectedRoute>
                  } />

                  {/* Admin Routes */}
                  <Route path="/admin/*" element={
                    <AdminRoute>
                      <AdminPanel />
                    </AdminRoute>
                  } />

                  {/* 404 */}
                  <Route path="/404" element={<NotFound />} />
                  <Route path="*" element={<Navigate to="/404" replace />} />
                </Routes>
              </main>
              <Footer />
            </div>

            {/* Toast Notifications */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#10b981',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 4000,
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </ProgressProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;