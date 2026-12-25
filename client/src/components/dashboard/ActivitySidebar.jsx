import { Link } from 'react-router-dom';
import { CalendarClock, Clock, FlaskConical } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';
import { UPCOMING_ASSESSMENTS } from '../../data/dashboardData';

export default function ActivitySidebar() {
  const { t } = useLanguage();
  const { recentActions, activeLabCourses, getCourseProgress } = useLearning();

  return (
    <div className="dashboard-side-stack">
      {/* Recent Lessons / Activity */}
      <section className="panel" aria-label="Recent learning activity">
        <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Clock size={18} />
          {t('Recent Activity', 'हाल की गतिविधि')}
        </h2>
        <p className="section-subheading">
          {t('Latest units & goals you completed', 'आपकी हालिया पूर्ण यूनिट व लक्ष्य')}
        </p>

        {recentActions.length === 0 ? (
          <p className="empty-state-copy">
            {t(
              'No activity recorded yet. Open any subject and tick a unit, or complete a daily goal to start your streak!',
              'अभी कोई गतिविधि नहीं है। अपनी स्ट्रीक शुरू करने के लिए कोई यूनिट या दैनिक लक्ष्य पूरा करें।'
            )}
          </p>
        ) : (
          <ul className="mini-list">
            {recentActions.map((item) => (
              <li key={item.id} className="mini-list-item">
                <span className="course-code-pill">{item.courseCode}</span>
                <span className="mini-list-text">{item.label}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Practical Assignment Quick Progress */}
      <section className="panel" aria-label="Practical lab progress">
        <div className="panel-header-inline">
          <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <FlaskConical size={18} />
            {t('Practical Lab Progress', 'प्रैक्टिकल लैब प्रगति')}
          </h2>
          <Link to="/labs" className="panel-link">
            {t('View all', 'सभी देखें')}
          </Link>
        </div>

        <div className="lab-mini-bars">
          {activeLabCourses.map((lab) => {
            const { completed, total, percent } = getCourseProgress(lab);
            return (
              <Link key={lab.code} to={`/subjects/${lab.code}`} className="lab-mini-row">
                <div className="lab-mini-meta">
                  <span className="course-code">{lab.code}</span>
                  <span className="lab-mini-title">{t(lab.name, lab.nameHi)}</span>
                  <span className="lab-mini-count">
                    {completed}/{total}
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill progress-fill-${lab.accent}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Upcoming Tests (Phase 7 Preview) */}
      <section className="panel" aria-label="Upcoming assessments">
        <div className="panel-header-inline">
          <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <CalendarClock size={18} />
            {t('Upcoming Tests', 'आगामी टेस्ट')}
          </h2>
          <Link to="/exam-prep" className="panel-link">
            {t('Exam Prep', 'परीक्षा तैयारी')}
          </Link>
        </div>
        <p className="section-subheading">
          {t('Live mock quizzes ready in Exam Prep', 'परीक्षा तैयारी में लाइव क्विज़ उपलब्ध')}
        </p>

        <ul className="mini-list">
          {UPCOMING_ASSESSMENTS.map((test) => (
            <li key={test.id} className="test-item">
              <div>
                <div className="test-item-top">
                  <span className="course-code-pill">{test.code}</span>
                  <span className="test-type">{test.type}</span>
                </div>
                <p className="test-title">{t(test.title, test.titleHi)}</p>
              </div>
              <span className="tag tag-blue">{test.tag}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
