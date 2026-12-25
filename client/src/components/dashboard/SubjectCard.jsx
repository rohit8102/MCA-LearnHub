import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';
import CourseIcon from '../common/CourseIcon';

export default function SubjectCard({
  course,
  isElectiveOptional = false,
  onActivate,
  showActivateButton = false,
}) {
  const { t } = useLanguage();
  const { getCourseProgress, markCourseVisited } = useLearning();
  const { completed, total, percent } = getCourseProgress(course);

  return (
    <article className={`subject-card accent-${course.accent}`} id={`course-card-${course.code}`}>
      <div className="subject-card-top">
        <div className={`subject-icon-box tone-${course.accent}`}>
          <CourseIcon name={course.icon} size={20} />
        </div>
        <div className="subject-badges">
          <span className="course-code-pill">{course.code}</span>
          <span className="course-meta-pill">
            {course.group} · {course.credits} {t('Cr', 'क्रे')}
          </span>
        </div>
      </div>

      <div className="subject-card-body">
        <h3 className="subject-card-title">{t(course.name, course.nameHi)}</h3>
        <p className="subject-card-desc">{t(course.description, course.descriptionHi)}</p>
      </div>

      <div className="subject-progress-block">
        <div className="subject-progress-row">
          <span>
            {completed} / {total}{' '}
            {course.type === 'Practical'
              ? t('modules done', 'मॉड्यूल पूर्ण')
              : t('units done', 'यूनिट पूर्ण')}
          </span>
          <strong>{percent}%</strong>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${course.code} progress`}
        >
          <div
            className={`progress-fill progress-fill-${course.accent}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div className="subject-card-footer">
        <Link
          to={`/subjects/${course.code}`}
          onClick={() => markCourseVisited(course.code, 1)}
          className="subject-continue-link"
        >
          <span>
            {percent > 0
              ? t('Continue Learning', 'पढ़ाई जारी रखें')
              : t('Open Course', 'कोर्स खोलें')}
          </span>
          <ArrowRight size={15} />
        </Link>

        {showActivateButton && onActivate && (
          <button
            type="button"
            className={`elective-toggle-btn ${!isElectiveOptional ? 'is-selected' : ''}`}
            onClick={() => onActivate(course)}
            disabled={!isElectiveOptional}
          >
            {!isElectiveOptional ? (
              <>
                <Check size={13} />
                {t('Active', 'सक्रिय')}
              </>
            ) : (
              t('Activate', 'चुनें')
            )}
          </button>
        )}
      </div>
    </article>
  );
}
