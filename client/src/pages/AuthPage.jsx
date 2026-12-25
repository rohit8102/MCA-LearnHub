import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, LogIn, ShieldCheck, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function AuthPage() {
  const { t } = useLanguage();
  const { login, register, authLoading, user, isAuthenticated, storageMode, logout } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // login | register
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (mode === 'register') {
        await register({ name, email, password });
      } else {
        await login({ email, password });
      }
      navigate('/');
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your details.');
    }
  };

  if (isAuthenticated && user) {
    return (
      <div className="page-container" style={{ maxWidth: '520px' }}>
        <section className="panel" style={{ textAlign: 'center', padding: '2.5rem 2rem' }}>
          <div className="auth-avatar-lg">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <h1 className="page-title" style={{ marginTop: '0.75rem' }}>{user.name}</h1>
          <p style={{ marginBottom: '0.75rem' }}>{user.email}</p>
          <span className="tag tag-success" style={{ marginBottom: '1.25rem' }}>
            <ShieldCheck size={13} />{' '}
            {storageMode === 'mongodb'
              ? t('Synced via MongoDB', 'MongoDB से सिंक')
              : t('Synced via Local Server Store', 'लोकल सर्वर स्टोर से सिंक')}
          </span>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => navigate('/')}>
              {t('Go to Dashboard', 'डैशबोर्ड पर जाएँ')}
            </button>
            <button type="button" className="btn btn-secondary" onClick={logout}>
              {t('Sign Out', 'लॉग आउट')}
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ maxWidth: '480px' }}>
      <section className="panel" style={{ padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span className="tag tag-blue" style={{ marginBottom: '0.6rem' }}>
            <ShieldCheck size={13} /> {t('bcrypt + JWT Protected', 'bcrypt + JWT सुरक्षित')}
          </span>
          <h1 className="page-title" style={{ fontSize: '1.55rem' }}>
            {mode === 'login'
              ? t('Sign in to MCA LearnHub', 'MCA LearnHub में साइन इन करें')
              : t('Create Student Account', 'छात्र खाता बनाएँ')}
          </h1>
          <p style={{ fontSize: '0.88rem' }}>
            {t(
              'Save your Semester II progress, electives, lab completions, and mock quiz scores across sessions.',
              'अपनी प्रगति, इलेक्टिव, लैब पूर्णता और क्विज़ स्कोर को सर्वर पर सुरक्षित सहेजें।'
            )}
          </p>
        </div>

        <div className="filter-tabs" style={{ justifyContent: 'center', marginBottom: '1.25rem' }}>
          <button
            type="button"
            id="auth-mode-login"
            className={`filter-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => { setMode('login'); setError(null); }}
          >
            <LogIn size={13} style={{ marginRight: '0.3rem', verticalAlign: '-2px' }} />
            {t('Sign In', 'लॉग इन')}
          </button>
          <button
            type="button"
            id="auth-mode-register"
            className={`filter-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => { setMode('register'); setError(null); }}
          >
            <UserPlus size={13} style={{ marginRight: '0.3rem', verticalAlign: '-2px' }} />
            {t('Register', 'रजिस्टर')}
          </button>
        </div>

        {error && (
          <div className="auth-error-box" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <div className="elective-select-field">
              <label htmlFor="auth-name">{t('Full Name', 'पूरा नाम')}</label>
              <input
                id="auth-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rohit Kumar"
              />
            </div>
          )}

          <div className="elective-select-field">
            <label htmlFor="auth-email">{t('Email Address', 'ईमेल पता')}</label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@gmail.com"
            />
          </div>

          <div className="elective-select-field">
            <label htmlFor="auth-password">{t('Password', 'पासवर्ड')}</label>
            <div className="auth-password-wrap">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('At least 6 characters', 'कम से कम 6 अक्षर')}
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            id="auth-submit-btn"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem' }}
            disabled={authLoading}
          >
            {authLoading && <Loader2 size={15} className="spin" />}
            <span>
              {mode === 'login'
                ? t('Sign In', 'लॉग इन करें')
                : t('Create Account', 'खाता बनाएँ')}
            </span>
          </button>
        </form>

        <p className="field-hint" style={{ marginTop: '1rem', textAlign: 'center' }}>
          {t(
            'Optional: You can also study as a guest with localStorage persistence.',
            'वैकल्पिक: आप बिना लॉग इन किए भी localStorage के साथ पढ़ाई कर सकते हैं।'
          )}
        </p>
      </section>
    </div>
  );
}
