import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  FileText,
  FlaskConical,
  Info,
  Sparkles,
  Target,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningContext';
import { getSubjectByCode } from '../data/dashboardData';
import { getDetailedSyllabus } from '../data/syllabusIndex';
import { isAuthoredLesson } from '../data/lessons/lessonBuilder';
import CourseIcon from '../components/common/CourseIcon';

export default function SubjectDetailPage() {
  const { code } = useParams();
  const { t } = useLanguage();
  const {
    completedUnits,
    toggleUnitCompletion,
    getCourseProgress,
    selectedElectives,
    setElectiveTrack,
    markCourseVisited,
  } = useLearning();

  const course = getSubjectByCode(code);
  const syllabus = getDetailedSyllabus(code);

  const [activeTab, setActiveTab] = useState('syllabus');
  const [expandedUnits, setExpandedUnits] = useState({ 1: true });
  const [prevCode, setPrevCode] = useState(code);

  // Reset tab and accordion cleanly during render when navigating to another subject
  if (prevCode !== code) {
    setPrevCode(code);
    setActiveTab('syllabus');
    setExpandedUnits({ 1: true });
  }

  useEffect(() => {
    if (course) {
      markCourseVisited(course.code, 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course?.code]);

  if (!course || !syllabus) {
    return (
      <div className="page-container">
        <div className="panel" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <h1 className="page-title">{t('Course Not Found', 'कोर्स नहीं मिला')}</h1>
          <p style={{ marginBottom: '1.25rem' }}>
            {t(
              `No Semester II course matches code "${code}".`,
              `कोड "${code}" से कोई सेमेस्टर II कोर्स मेल नहीं खाता।`
            )}
          </p>
          <Link to="/subjects" className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>{t('Browse All Subjects', 'सभी विषय देखें')}</span>
          </Link>
        </div>
      </div>
    );
  }

  const { completed, total, percent } = getCourseProgress(course);
  const doneNumbers = completedUnits[course.code] || [];
  const isLab = Array.isArray(syllabus.assignments);
  const isElective =
    course.category === 'pe2' || course.category === 'pe3' || course.category === 'pe2Lab';
  const isTrackActive = !isElective || selectedElectives[course.category] === course.code;

  const toggleExpandUnit = (num) => {
    setExpandedUnits((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const setAllUnitsExpanded = (expand) => {
    if (!syllabus.units) return;
    const next = {};
    syllabus.units.forEach((u) => {
      next[u.number] = expand;
    });
    setExpandedUnits(next);
  };

  const totalTopicCount = isLab
    ? syllabus.assignments.length
    : syllabus.units.reduce((sum, u) => sum + u.topics.length, 0);

  return (
    <div className="page-container">
      <Link
        to={isLab ? '/labs' : '/subjects'}
        className="btn btn-secondary"
        style={{ marginBottom: '1rem' }}
      >
        <ArrowLeft size={15} />
        <span>
          {isLab
            ? t('Back to Practical Labs', 'प्रैक्टिकल लैब पर वापस जाएँ')
            : t('Back to Subjects', 'विषयों पर वापस जाएँ')}
        </span>
      </Link>

      {/* Course Overview Header */}
      <section className={`course-detail-hero accent-${course.accent}`}>
        <div className="course-detail-main">
          <div className="course-detail-badges">
            <div className={`subject-icon-box tone-${course.accent}`}>
              <CourseIcon name={course.icon} size={22} />
            </div>
            <span className="course-code-pill">{course.code}</span>
            <span className={`tag ${course.type === 'Theory' ? 'tag-blue' : 'tag-teal'}`}>
              {course.type}
            </span>
            <span className="tag tag-teal">{course.group}</span>
            {isElective && (
              <button
                type="button"
                className={`elective-toggle-btn ${isTrackActive ? 'is-selected' : ''}`}
                onClick={() => setElectiveTrack(course.category, course.code)}
                disabled={isTrackActive}
              >
                {isTrackActive ? (
                  <>
                    <Check size={13} />
                    {t('Active Track', 'सक्रिय ट्रैक')}
                  </>
                ) : (
                  t('Set as Active Track', 'सक्रिय ट्रैक चुनें')
                )}
              </button>
            )}
          </div>

          <h1 className="course-detail-title">{t(course.name, course.nameHi)}</h1>
          <p className="course-detail-desc">{t(course.description, course.descriptionHi)}</p>

          <div className="course-meta-strip">
            <span>
              <BookOpen size={15} /> L:T:P {course.ltp}
            </span>
            <span>
              <Clock size={15} /> {course.credits} {t('Credits', 'क्रेडिट')}
            </span>
            <span>
              <FileText size={15} /> IA {course.ia} + ESE {course.ese} = {course.total}
            </span>
            <span>
              {isLab ? (
                <>
                  <FlaskConical size={15} /> {totalTopicCount}{' '}
                  {t('Practical Assignments', 'प्रैक्टिकल असाइनमेंट')}
                </>
              ) : (
                <>
                  <Target size={15} /> {syllabus.units.length} {t('Units', 'यूनिट')} ·{' '}
                  {totalTopicCount} {t('Topics', 'टॉपिक')}
                </>
              )}
            </span>
            <span>
              {t('PDF Pages:', 'PDF पृष्ठ:')} {course.syllabusPages}
            </span>
          </div>
        </div>

        <div className="course-detail-progress">
          <div className="welcome-progress-top">
            <span className="welcome-progress-label">
              {t('Your Progress', 'आपकी प्रगति')}
            </span>
            <strong className="welcome-progress-pct">{percent}%</strong>
          </div>
          <div
            className="progress-track progress-track-lg"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`progress-fill progress-fill-${course.accent}`}
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="course-detail-count">
            {completed} / {total}{' '}
            {isLab
              ? t('lab milestones completed', 'लैब मॉड्यूल पूर्ण')
              : t('official units completed', 'आधिकारिक यूनिट पूर्ण')}
          </p>
        </div>
      </section>

      {/* Section Tabs */}
      <div className="detail-tabs-bar" role="tablist" aria-label="Course syllabus sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'syllabus'}
          id="tab-syllabus"
          className={`filter-tab ${activeTab === 'syllabus' ? 'active' : ''}`}
          onClick={() => setActiveTab('syllabus')}
        >
          {isLab
            ? t(`Practical Assignments (${syllabus.assignments.length})`, `प्रैक्टिकल असाइनमेंट (${syllabus.assignments.length})`)
            : t(`Units & Topics (${syllabus.units.length})`, `यूनिट व टॉपिक (${syllabus.units.length})`)}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'outcomes'}
          id="tab-outcomes"
          className={`filter-tab ${activeTab === 'outcomes' ? 'active' : ''}`}
          onClick={() => setActiveTab('outcomes')}
        >
          {t('Objectives & Outcomes', 'उद्देश्य व परिणाम')}
        </button>
        {syllabus.references && syllabus.references.length > 0 && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'references'}
            id="tab-references"
            className={`filter-tab ${activeTab === 'references' ? 'active' : ''}`}
            onClick={() => setActiveTab('references')}
          >
            {t(`Reference Books (${syllabus.references.length})`, `संदर्भ पुस्तकें (${syllabus.references.length})`)}
          </button>
        )}
      </div>

      {/* Tab 1: Syllabus Units & Topics OR Practical Assignments */}
      {activeTab === 'syllabus' && !isLab && (
        <section className="panel">
          <div className="panel-header-inline" style={{ marginBottom: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h2 className="section-heading">
                {t('Official Syllabus Units & Topics', 'आधिकारिक सिलेबस यूनिट और टॉपिक')}
              </h2>
              <p className="section-subheading" style={{ marginBottom: 0 }}>
                {t(
                  'Extracted verbatim from AKU Patna Syllabus PDF (2026–27). Tick units to track your progress.',
                  'AKU पटना सिलेबस PDF (2026–27) से लिया गया सटीक सिलेबस। प्रगति ट्रैक करने के लिए यूनिट चिह्नित करें।'
                )}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setAllUnitsExpanded(true)}
              >
                {t('Expand all', 'सभी खोलें')}
              </button>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setAllUnitsExpanded(false)}
              >
                {t('Collapse all', 'सभी बंद करें')}
              </button>
            </div>
          </div>

          <div className="unit-accordion-stack">
            {syllabus.units.map((unit) => {
              const isDone = doneNumbers.includes(unit.number);
              const isExpanded = Boolean(expandedUnits[unit.number]);

              return (
                <div
                  key={unit.number}
                  className={`unit-accordion-card ${isDone ? 'is-done' : ''}`}
                >
                  <div className="unit-accordion-header">
                    <button
                      type="button"
                      className="unit-done-toggle"
                      onClick={() => toggleUnitCompletion(course.code, unit.number, unit.title)}
                      aria-pressed={isDone}
                      title={isDone ? 'Mark unit incomplete' : 'Mark unit complete'}
                    >
                      {isDone ? (
                        <CheckCircle2 size={20} className="goal-icon-done" />
                      ) : (
                        <Circle size={20} className="goal-icon-pending" />
                      )}
                    </button>

                    <button
                      type="button"
                      className="unit-expand-trigger"
                      onClick={() => toggleExpandUnit(unit.number)}
                      aria-expanded={isExpanded}
                    >
                      <div className="unit-check-text">
                        <span className="unit-num-label">
                          {t(`Unit ${unit.number}`, `यूनिट ${unit.number}`)} · {unit.hours} hrs ·{' '}
                          {unit.topics.length} {t('topics', 'टॉपिक')}
                        </span>
                        <strong className="unit-title-label">{unit.title}</strong>
                      </div>
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="unit-accordion-body">
                      <ul className="topic-bullet-list">
                        {unit.topics.map((topic, idx) => {
                          const topicNum = idx + 1;
                          const isAuthored = isAuthoredLesson(course.code, unit.number, topicNum);
                          return (
                            <li key={idx} className="topic-bullet-item">
                              <span className="topic-index-dot" aria-hidden="true" />
                              <Link
                                to={`/learn/${course.code}/${unit.number}/${topicNum}`}
                                className="topic-link-row"
                              >
                                <span>{topic}</span>
                                {isAuthored && (
                                  <span className="tag tag-success" style={{ fontSize: '0.68rem', padding: '0.1rem 0.45rem' }}>
                                    <Sparkles size={11} /> {t('Full', 'पूर्ण')}
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="note-banner" style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
            <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              {t(
                'Phase 3 displays the complete official AKU syllabus data. Full Beginner-to-Advanced lesson explanations, diagrams, code examples, and expected outputs arrive in Phases 4 & 5.',
                'Phase 3 में संपूर्ण आधिकारिक AKU सिलेबस दिखाया गया है। विस्तृत बिगीनर-टू-एडवांस्ड पाठ, डायग्राम और कोड आउटपुट Phases 4 व 5 में आएँगे।'
              )}
            </span>
          </div>
        </section>
      )}

      {/* Tab 1 (Labs): Track Milestones + All 15 Official Practical Assignments */}
      {activeTab === 'syllabus' && isLab && (
        <div className="dashboard-primary-stack">
          <section className="panel">
            <h2 className="section-heading">
              {t('Lab Completion Milestones', 'लैब पूर्णता मॉड्यूल')}
            </h2>
            <p className="section-subheading">
              {t(
                'Toggle milestones to track overall practical progress on your dashboard.',
                'डैशबोर्ड पर प्रैक्टिकल प्रगति अपडेट करने के लिए मॉड्यूल चिह्नित करें।'
              )}
            </p>
            <ul className="unit-checklist">
              {course.units.map((unit) => {
                const isDone = doneNumbers.includes(unit.number);
                return (
                  <li key={unit.number} className={`unit-check-row ${isDone ? 'is-done' : ''}`}>
                    <button
                      type="button"
                      className="unit-check-btn"
                      onClick={() => toggleUnitCompletion(course.code, unit.number, unit.title)}
                      aria-pressed={isDone}
                    >
                      {isDone ? (
                        <CheckCircle2 size={20} className="goal-icon-done" />
                      ) : (
                        <Circle size={20} className="goal-icon-pending" />
                      )}
                      <div className="unit-check-text">
                        <span className="unit-num-label">
                          {t(`Module ${unit.number}`, `मॉड्यूल ${unit.number}`)}
                        </span>
                        <strong className="unit-title-label">{unit.title}</strong>
                      </div>
                    </button>
                    <span className="tag tag-blue">{unit.hours} hrs</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="panel">
            <h2 className="section-heading">
              {t(
                `Official Practical Assignments (${syllabus.assignments.length})`,
                `आधिकारिक प्रैक्टिकल असाइनमेंट (${syllabus.assignments.length})`
              )}
            </h2>
            <p className="section-subheading">
              {t(
                'Extracted verbatim from AKU Patna Syllabus PDF. Complete source code, execution steps, inputs/outputs & simulations arrive in Phase 6.',
                'AKU पटना सिलेबस PDF से लिए गए सभी आधिकारिक असाइनमेंट। सोर्स कोड, आउटपुट और सिमुलेशन Phase 6 में आएँगे।'
              )}
            </p>
            <ol className="assignment-list">
              {syllabus.assignments.map((item) => (
                <li key={item.number} className="assignment-row">
                  <span className="assignment-num">#{String(item.number).padStart(2, '0')}</span>
                  <div>
                    <strong className="assignment-title">{item.title}</strong>
                    <p className="assignment-statement">{item.statement}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}

      {/* Tab 2: Objectives & Outcomes */}
      {activeTab === 'outcomes' && (
        <div className="split-section">
          <section className="panel">
            <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Target size={18} />
              {t('Course Objectives', 'कोर्स उद्देश्य')}
            </h2>
            <p className="section-subheading">
              {t('Official objectives listed in the syllabus PDF', 'सिलेबस PDF में दर्ज आधिकारिक उद्देश्य')}
            </p>
            <ol className="numbered-syllabus-list">
              {syllabus.objectives.map((obj, i) => (
                <li key={i}>{obj}</li>
              ))}
            </ol>
          </section>

          <section className="panel">
            <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <CheckCircle2 size={18} />
              {t('Course Outcomes (COs)', 'कोर्स परिणाम (COs)')}
            </h2>
            <p className="section-subheading">
              {t('Expected competencies after completing this course', 'कोर्स पूरा करने के बाद अपेक्षित क्षमताएँ')}
            </p>
            <ol className="numbered-syllabus-list">
              {syllabus.outcomes.map((co, i) => (
                <li key={i}>
                  <span className="co-badge">CO{i + 1}</span> {co}
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}

      {/* Tab 3: Reference Books */}
      {activeTab === 'references' && syllabus.references && syllabus.references.length > 0 && (
        <section className="panel">
          <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <BookMarked size={18} />
            {t('Official Reference Textbooks', 'आधिकारिक संदर्भ पुस्तकें')}
          </h2>
          <p className="section-subheading">
            {t(
              'Recommended textbooks from AKU Patna MCA Semester II syllabus.',
              'AKU पटना MCA सेमेस्टर II सिलेबस में अनुशंसित पुस्तकें।'
            )}
          </p>
          <ol className="numbered-syllabus-list">
            {syllabus.references.map((ref, i) => (
              <li key={i}>{ref}</li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
