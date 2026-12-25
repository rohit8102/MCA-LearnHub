import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { LearningProvider } from './context/LearningContext';
import App from './App';

// Load design tokens, base styles, legacy utility styles, and Phase 2 dashboard styles
import './styles/variables.css';
import './styles/global.css';
import './styles/phase1.css';
import './styles/dashboard.css';
import './styles/lesson.css';
import './styles/code.css';
import './styles/lab.css';
import './styles/exam.css';
import './styles/notes.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <LearningProvider>
              <App />
            </LearningProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
