import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  Gauge,
  Printer,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';

const TOC_ITEMS = [
  { id: 'section-beginner', label: 'Level 1: Beginner', labelHi: 'लेवल 1: शुरुआती (Beginner)' },
  { id: 'section-intermediate', label: 'Level 2: Intermediate', labelHi: 'लेवल 2: मध्यम (Intermediate)' },
  { id: 'section-advanced', label: 'Level 3: Advanced', labelHi: 'लेवल 3: उन्नत (Advanced)' },
  { id: 'section-practical', label: 'Level 4: Practical Code', labelHi: 'लेवल 4: प्रैक्टिकल कोड' },
  { id: 'section-assessment', label: 'Level 5: Assessment', labelHi: 'लेवल 5: मूल्यांकन व MCQ' },
];

export default function LessonRightSidebar({
  lesson,
  isCompleted,
  onToggleComplete,
  prevItem,
  nextItem,
}) {
  const { t } = useLanguage();
  const { isBookmarked, toggleBookmark } = useLearning();
  const bookmarked = isBookmarked(lesson.key);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className="lesson-right-pane" aria-label="Lesson metadata and navigation">
      <div className="lesson-right-card">
        <div className="lesson-meta-row">
          <span>
            <Gauge size={14} /> {t('Difficulty', 'स्तर')}
          </span>
          <span
            className={`tag ${
              lesson.difficulty === 'Beginner'
                ? 'tag-success'
                : lesson.difficulty === 'Intermediate'
                ? 'tag-blue'
                : 'tag-warning'
            }`}
          >
            {lesson.difficulty}
          </span>
        </div>
        <div className="lesson-meta-row">
          <span>
            <Clock size={14} /> {t('Est. Time', 'अनुमानित समय')}
          </span>
          <strong>{lesson.estimatedMinutes} min</strong>
        </div>

        <button
          type="button"
          id="mark-topic-complete-btn"
          className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
          style={{ width: '100%', marginTop: '0.85rem' }}
          onClick={onToggleComplete}
        >
          {isCompleted ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          <span>
            {isCompleted
              ? t('Completed (Undo)', 'पूर्ण (पूर्ववत करें)')
              : t('Mark as Completed', 'पूर्ण चिह्नित करें')}
          </span>
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem', marginTop: '0.5rem' }}>
          <button
            type="button"
            id="bookmark-lesson-btn"
            className="btn-icon"
            style={{ width: '100%' }}
            onClick={() =>
              toggleBookmark({
                key: lesson.key,
                code: lesson.code,
                unitNumber: lesson.unitNumber,
                topicNumber: lesson.topicNumber,
                title: lesson.title,
              })
            }
          >
            <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
            <span>{bookmarked ? t('Saved', 'सेव') : t('Bookmark', 'बुकमार्क')}</span>
          </button>

          <button
            type="button"
            id="print-lesson-btn"
            className="btn-icon"
            style={{ width: '100%' }}
            onClick={() => window.print()}
          >
            <Printer size={14} />
            <span>PDF</span>
          </button>
        </div>
      </div>

      <div className="lesson-right-card">
        <h3 className="lesson-toc-heading">{t('On This Lesson', 'इस पाठ में')}</h3>
        <ul className="lesson-toc-list">
          {TOC_ITEMS.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => jumpTo(item.id)}>
                {t(item.label, item.labelHi)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="lesson-prev-next">
        {prevItem ? (
          <Link
            to={`/learn/${prevItem.code}/${prevItem.unitNumber}/${prevItem.topicNumber}`}
            className="lesson-nav-btn"
          >
            <ArrowLeft size={14} />
            <span>{t('Previous Topic', 'पिछला टॉपिक')}</span>
          </Link>
        ) : (
          <span className="lesson-nav-btn is-disabled">
            <ArrowLeft size={14} /> {t('First Topic', 'पहला टॉपिक')}
          </span>
        )}

        {nextItem ? (
          <Link
            to={`/learn/${nextItem.code}/${nextItem.unitNumber}/${nextItem.topicNumber}`}
            className="lesson-nav-btn is-next"
            id="next-topic-btn"
          >
            <span>{t('Next Topic', 'अगला टॉपिक')}</span>
            <ArrowRight size={14} />
          </Link>
        ) : (
          <span className="lesson-nav-btn is-disabled is-next">
            {t('Last Topic', 'अंतिम टॉपिक')} <ArrowRight size={14} />
          </span>
        )}
      </div>
    </aside>
  );
}
