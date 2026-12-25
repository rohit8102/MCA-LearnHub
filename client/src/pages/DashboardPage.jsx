import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningContext';
import WelcomeBanner from '../components/dashboard/WelcomeBanner';
import StatsGrid from '../components/dashboard/StatsGrid';
import SubjectCard from '../components/dashboard/SubjectCard';
import ElectiveSelector from '../components/dashboard/ElectiveSelector';
import DailyGoalsCard from '../components/dashboard/DailyGoalsCard';
import ActivitySidebar from '../components/dashboard/ActivitySidebar';

export default function DashboardPage() {
  const { t } = useLanguage();
  const { activeTheoryCourses, activeLabCourses } = useLearning();

  return (
    <div className="page-container">
      <WelcomeBanner />

      <StatsGrid />

      <div className="dashboard-main-grid">
        <div className="dashboard-primary-stack">
          {/* Active Theory Subjects Grid (6 courses) */}
          <section aria-label="Active Semester II theory subjects">
            <div className="section-row-header">
              <div>
                <h2 className="section-heading">
                  {t('Your Semester II Subjects', 'आपके सेमेस्टर II विषय')}
                </h2>
                <p className="section-subheading" style={{ marginBottom: 0 }}>
                  {t(
                    'Core courses plus your active PE-II and PE-III selections',
                    'कोर विषय और आपके सक्रिय PE-II व PE-III चयन'
                  )}
                </p>
              </div>
              <Link to="/subjects" className="panel-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <span>{t('Browse all', 'सभी देखें')}</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="subjects-grid">
              {activeTheoryCourses.map((course) => (
                <SubjectCard key={course.code} course={course} />
              ))}
            </div>
          </section>

          {/* Practical Lab Courses (3 active labs) */}
          <section aria-label="Active practical laboratories">
            <div className="section-row-header">
              <div>
                <h2 className="section-heading">
                  {t('Practical Laboratories', 'प्रैक्टिकल प्रयोगशालाएँ')}
                </h2>
                <p className="section-subheading" style={{ marginBottom: 0 }}>
                  {t(
                    'MC207, MC208, and your selected PE-II Lab track',
                    'MC207, MC208 और आपका चुना हुआ PE-II लैब ट्रैक'
                  )}
                </p>
              </div>
              <Link to="/labs" className="panel-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <span>{t('Open Lab Hub', 'लैब हब खोलें')}</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="labs-grid">
              {activeLabCourses.map((course) => (
                <SubjectCard key={course.code} course={course} />
              ))}
            </div>
          </section>

          {/* Configurable Electives */}
          <ElectiveSelector />

          {/* Interactive Daily Learning Goals */}
          <DailyGoalsCard />
        </div>

        {/* Right Side Column */}
        <ActivitySidebar />
      </div>
    </div>
  );
}
