import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Languages, LogIn, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';
import Footer from '../common/Footer';

export default function AppLayout({ children }) {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const { searchQuery, setSearchQuery } = useLearning();
  const { user, isAuthenticated } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isLessonRoute = pathname.startsWith('/learn/');
  const [sidebarOverride, setSidebarOverride] = useState(null);
  const [prevIsLesson, setPrevIsLesson] = useState(isLessonRoute);

  if (prevIsLesson !== isLessonRoute) {
    setPrevIsLesson(isLessonRoute);
    setSidebarOverride(null);
  }

  const effectiveCollapsed = sidebarOverride !== null ? sidebarOverride : isLessonRoute || isCollapsed;

  // Always start at the top when switching between pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchQuery.trim()) {
      navigate('/subjects');
    }
  };

  const handleToggleCollapse = () => {
    setSidebarOverride(null);
    setIsCollapsed((prev) => !(sidebarOverride !== null ? sidebarOverride : isLessonRoute || prev));
    if (isLessonRoute) {
      setSidebarOverride(!effectiveCollapsed);
    }
  };

  return (
    <div className={`app-shell ${effectiveCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        isCollapsed={effectiveCollapsed}
        onToggleCollapse={handleToggleCollapse}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <div className="app-main-column">
        <header className="app-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="btn-icon mobile-only"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
              id="mobile-menu-btn"
            >
              <Menu size={18} />
            </button>

            <form className="topbar-search" onSubmit={handleSearchSubmit} role="search">
              <Search size={16} className="search-icon" aria-hidden="true" />
              <input
                type="search"
                id="global-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(
                  'Search subjects, codes (MC201), or units...',
                  'विषय, कोड (MC201) या यूनिट खोजें...'
                )}
                aria-label="Search subjects or course codes"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </form>
          </div>

          <div className="topbar-right">
            <span className="topbar-sem-badge desktop-only">
              {t('MCA Sem II · 2026–27', 'MCA सेम II · 2026–27')}
            </span>

            <button
              type="button"
              id="language-toggle-btn"
              className="btn-icon"
              onClick={toggleLanguage}
              title={t('Switch to Hindi', 'अंग्रेजी में बदलें')}
              aria-label="Toggle language between English and Hindi"
            >
              <Languages size={16} />
              <span>{language === 'en' ? 'EN / हिं' : 'हिं / EN'}</span>
            </button>

            <button
              type="button"
              id="theme-toggle-btn"
              className="btn-icon"
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              aria-label="Toggle light and dark theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <Link to="/auth" className="btn-icon auth-topbar-btn" id="topbar-auth-link">
              {isAuthenticated && user ? (
                <>
                  <span className="auth-avatar-sm">{user.name.slice(0, 1).toUpperCase()}</span>
                  <span className="desktop-only">{user.name.split(' ')[0]}</span>
                </>
              ) : (
                <>
                  <LogIn size={15} />
                  <span className="desktop-only">{t('Sign In', 'लॉग इन')}</span>
                </>
              )}
            </Link>
          </div>
        </header>

        <main className="app-content">{children}</main>

        <Footer />
      </div>
    </div>
  );
}
