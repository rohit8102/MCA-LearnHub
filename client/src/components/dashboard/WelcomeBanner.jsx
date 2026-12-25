import { Link } from 'react-router-dom';
import { ArrowRight, Flame, GraduationCap } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';
import { getSubjectByCode } from '../../data/dashboardData';

export default function WelcomeBanner() {
  const { t } = useLanguage();
  const { lastVisited, overallStats } = useLearning();
  const resumeCourse = getSubjectByCode(lastVisited?.courseCode) || getSubjectByCode('MC201');

  return (
    <section className="welcome-banner" aria-label="Welcome and study progress overview">
      <div className="welcome-banner-copy">
        <div className="welcome-meta-row">
          <span className="welcome-chip">
            <GraduationCap size={14} aria-hidden="true" />
            {t(
              'Aryabhatta Knowledge University · Semester II',
              'आर्यभट्ट नॉलेज यूनिवर्सिटी · सेमेस्टर II'
            )}
          </span>
          <span className="streak-chip" title={t('Active study days in a row', 'लगातार अध्ययन दिवस')}>
            <Flame size={14} aria-hidden="true" />
            {overallStats.streak}{' '}
            {overallStats.streak === 1
              ? t('day streak', 'दिन स्ट्रीक')
              : t('day streak', 'दिन स्ट्रीक')}
          </span>
        </div>

        <h1 className="welcome-title">
          {t('Welcome back to MCA LearnHub', 'MCA LearnHub में आपका स्वागत है')}
        </h1>
        <p className="welcome-subtitle">
          {overallStats.totalCompleted === 0
            ? t(
                'Select your elective tracks below and open MC201 or any course to start tracking your Semester II unit progress.',
                'नीचे अपने इलेक्टिव ट्रैक चुनें और सेमेस्टर II की यूनिट प्रगति शुरू करने के लिए MC201 या कोई भी विषय खोलें।'
              )
            : t(
                `You have completed ${overallStats.totalCompleted} of ${overallStats.totalUnits} tracked units across your active theory and lab courses. Keep going!`,
                `आपने अपने सक्रिय थ्योरी और लैब विषयों में ${overallStats.totalUnits} में से ${overallStats.totalCompleted} यूनिट पूरी कर ली हैं। जारी रखें!`
              )}
        </p>

        <div className="welcome-actions">
          <Link
            to={
              resumeCourse.type === 'Practical'
                ? `/subjects/${resumeCourse.code}`
                : `/learn/${resumeCourse.code}/${lastVisited?.unitNumber || 1}/${lastVisited?.topicNumber || 1}`
            }
            className="btn btn-primary"
            id="continue-learning-hero-btn"
          >
            <span>
              {t(
                `Continue ${resumeCourse.code}`,
                `${resumeCourse.code} जारी रखें`
              )}
            </span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/syllabus-structure" className="btn btn-secondary">
            {t('Official Course Scheme', 'आधिकारिक कोर्स योजना')}
          </Link>
        </div>
      </div>

      <div className="welcome-progress-box">
        <div className="welcome-progress-top">
          <span className="welcome-progress-label">
            {t('Overall Semester Progress', 'समग्र सेमेस्टर प्रगति')}
          </span>
          <strong className="welcome-progress-pct" id="overall-progress-pct">
            {overallStats.overallPercent}%
          </strong>
        </div>
        <div
          className="progress-track progress-track-lg"
          role="progressbar"
          aria-valuenow={overallStats.overallPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall semester progress"
        >
          <div
            className="progress-fill progress-fill-blue"
            style={{ width: `${overallStats.overallPercent}%` }}
          />
        </div>
        <div className="welcome-progress-foot">
          <span>
            {overallStats.theoryCompleted}/{overallStats.theoryTotal}{' '}
            {t('Theory Units', 'थ्योरी यूनिट')}
          </span>
          <span>
            {overallStats.labCompleted}/{overallStats.labTotal}{' '}
            {t('Lab Milestones', 'लैब मॉड्यूल')}
          </span>
        </div>
      </div>
    </section>
  );
}
