import { NavLink } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Code2,
  FileSpreadsheet,
  FlaskConical,
  GraduationCap,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings2,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';

export default function Sidebar({ isCollapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) {
  const { t } = useLanguage();
  const { activeTheoryCourses, getCourseProgress } = useLearning();

  const navItems = [
    { to: '/', label: 'Dashboard', labelHi: 'डैशबोर्ड', icon: LayoutDashboard, end: true },
    { to: '/subjects', label: 'My Subjects', labelHi: 'मेरे विषय', icon: BookOpen },
    { to: '/code-lab', label: 'Code Playground', labelHi: 'कोड प्लेग्राउंड', icon: Code2 },
    { to: '/labs', label: 'Practical Labs', labelHi: 'प्रैक्टिकल लैब', icon: FlaskConical },
    { to: '/exam-prep', label: 'Exam Prep', labelHi: 'परीक्षा तैयारी', icon: ClipboardCheck },
    { to: '/notes', label: 'Notes & Bookmarks', labelHi: 'नोट्स व बुकमार्क', icon: Bookmark },
    {
      to: '/syllabus-structure',
      label: 'Course Structure',
      labelHi: 'कोर्स संरचना',
      icon: FileSpreadsheet,
    },
    { to: '/setup', label: 'Setup & API', labelHi: 'सेटअप व API', icon: Settings2 },
  ];

  const handleLinkClick = () => {
    if (isMobileOpen) onCloseMobile();
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`app-sidebar ${isCollapsed ? 'is-collapsed' : ''} ${
          isMobileOpen ? 'is-mobile-open' : ''
        }`}
        aria-label="Sidebar navigation"
      >
        {/* Brand Header */}
        <div className="sidebar-header">
          <NavLink to="/" className="sidebar-brand" onClick={handleLinkClick} id="sidebar-brand-link">
            <span className="brand-mark" aria-hidden="true">
              <GraduationCap size={20} />
            </span>
            {!isCollapsed && (
              <span className="sidebar-brand-text">
                <strong>MCA LearnHub</strong>
                <span>{t('Semester II · AKU', 'सेमेस्टर II · AKU')}</span>
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className="sidebar-collapse-btn desktop-only"
            onClick={onToggleCollapse}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            id="sidebar-collapse-btn"
          >
            {isCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>

          <button
            type="button"
            className="sidebar-collapse-btn mobile-only"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="sidebar-nav">
          {!isCollapsed && (
            <div className="sidebar-section-label">
              {t('Learning Space', 'लर्निंग स्पेस')}
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={handleLinkClick}
                title={isCollapsed ? t(item.label, item.labelHi) : undefined}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} aria-hidden="true" />
                {!isCollapsed && <span>{t(item.label, item.labelHi)}</span>}
              </NavLink>
            );
          })}

          {/* Active Enrolled Theory Courses quick list */}
          {!isCollapsed && (
            <>
              <div className="sidebar-section-label" style={{ marginTop: '1.25rem' }}>
                {t('Active Subjects (6)', 'सक्रिय विषय (6)')}
              </div>
              <div className="sidebar-course-list">
                {activeTheoryCourses.map((course) => {
                  const { percent } = getCourseProgress(course);
                  return (
                    <NavLink
                      key={course.code}
                      to={`/subjects/${course.code}`}
                      onClick={handleLinkClick}
                      className={({ isActive }) =>
                        `sidebar-course-item ${isActive ? 'active' : ''}`
                      }
                    >
                      <span className="sidebar-course-code">{course.code}</span>
                      <span className="sidebar-course-name">{t(course.name, course.nameHi)}</span>
                      <span className="sidebar-course-pct">{percent}%</span>
                    </NavLink>
                  );
                })}
              </div>
            </>
          )}
        </nav>

        {/* Footer Semester Badge */}
        {!isCollapsed && (
          <div className="sidebar-footer">
            <span className="sidebar-phase-pill">
              {t('v1.0 · All 10 Phases Complete', 'v1.0 · सभी 10 चरण पूर्ण')}
            </span>
            <p className="sidebar-footer-note">
              {t('2026–27 Syllabus · 24 Credits', '2026–27 सिलेबस · 24 क्रेडिट')}
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
