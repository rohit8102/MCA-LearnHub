import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Info, ListTree, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningContext';
import { getDetailedSyllabus } from '../data/syllabusIndex';
import { getCourseTopicSequence, getLessonContent } from '../data/lessons/lessonBuilder';
import LessonLeftSidebar from '../components/lesson/LessonLeftSidebar';
import LessonRightSidebar from '../components/lesson/LessonRightSidebar';
import LessonDiagram from '../components/lesson/LessonDiagram';
import CodeSnippetBlock from '../components/lesson/CodeSnippetBlock';
import LessonAssessment from '../components/lesson/LessonAssessment';

export default function LessonPage() {
  const { code, unit = '1', topic = '1' } = useParams();
  const { t } = useLanguage();
  const { completedTopics, toggleTopicCompletion, markCourseVisited } = useLearning();
  const [mobileListOpen, setMobileListOpen] = useState(false);

  const syllabus = getDetailedSyllabus(code);
  const lesson = getLessonContent(code, unit, topic);
  const sequence = getCourseTopicSequence(code);

  const currentIdx = sequence.findIndex((item) => item.key === lesson?.key);
  const prevItem = currentIdx > 0 ? sequence[currentIdx - 1] : null;
  const nextItem = currentIdx >= 0 && currentIdx < sequence.length - 1 ? sequence[currentIdx + 1] : null;

  useEffect(() => {
    if (lesson) {
      markCourseVisited(lesson.code, lesson.unitNumber, lesson.topicNumber);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.key]);

  if (!syllabus) {
    return (
      <div className="page-container">
        <div className="panel" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <h1 className="page-title">{t('Subject Not Found', 'विषय नहीं मिला')}</h1>
          <Link to="/subjects" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            <ArrowLeft size={15} /> {t('Browse Subjects', 'विषय देखें')}
          </Link>
        </div>
      </div>
    );
  }

  // Labs don't use the theory unit reader yet (Phase 6)
  if (!Array.isArray(syllabus.units)) {
    return <Navigate to={`/subjects/${syllabus.code}`} replace />;
  }

  if (!lesson) {
    return <Navigate to={`/learn/${syllabus.code}/1/1`} replace />;
  }

  const isCompleted = Boolean(completedTopics[lesson.key]);

  return (
    <div className="lesson-workspace">
      {/* Mobile toggle button for left unit/topic sidebar */}
      <div className="lesson-mobile-bar">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setMobileListOpen((prev) => !prev)}
        >
          <ListTree size={15} />
          <span>{mobileListOpen ? t('Hide Topics', 'टॉपिक छिपाएँ') : t('Units & Topics', 'यूनिट व टॉपिक')}</span>
        </button>
        <span className="course-code-pill">
          {lesson.code} · U{lesson.unitNumber}.{lesson.topicNumber}
        </span>
      </div>

      {/* Left Sidebar: Subject Units & Topics */}
      <div className={`lesson-left-wrap ${mobileListOpen ? 'is-open' : ''}`}>
        <LessonLeftSidebar
          syllabus={syllabus}
          activeUnit={lesson.unitNumber}
          activeTopic={lesson.topicNumber}
        />
      </div>

      {/* Main Content Area */}
      <article className="lesson-main-pane">
        <div className="lesson-breadcrumb">
          <Link to="/subjects">{t('Subjects', 'विषय')}</Link>
          <span>/</span>
          <Link to={`/subjects/${lesson.code}`}>{lesson.code}</Link>
          <span>/</span>
          <span>
            {t(`Unit ${lesson.unitNumber}`, `यूनिट ${lesson.unitNumber}`)} ·{' '}
            {t(`Topic ${lesson.topicNumber}`, `टॉपिक ${lesson.topicNumber}`)}
          </span>
        </div>

        <header className="lesson-header">
          <div className="lesson-header-badges">
            <span className="course-code-pill">{lesson.code}</span>
            <span className="tag tag-blue">
              {t(`Unit ${lesson.unitNumber}: ${lesson.unitTitle}`, `यूनिट ${lesson.unitNumber}: ${lesson.unitTitle}`)}
            </span>
            {lesson.isAuthored ? (
              <span className="tag tag-success">
                <Sparkles size={12} /> {t('Full 5-Level Lesson', 'पूर्ण 5-लेवल पाठ')}
              </span>
            ) : (
              <span className="tag tag-warning">
                {t('Structured Study Guide', 'संरचित स्टडी गाइड')}
              </span>
            )}
          </div>

          <h1 className="lesson-title">{lesson.title}</h1>

          {!lesson.isAuthored && (
            <div className="note-banner" style={{ marginTop: '0.9rem', display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>
                {t(
                  'This is a syllabus-grounded 5-level study guide. Deep authored notes are currently live for flagship lessons (marked with a sparkle icon in the sidebar) — start with MC201 U1.1, MC201 U2.7, MC202 U1.1, MC202 U2.6, MC203 U1.2, MC204B U2.2, MC204C U3.1, or MC206 U1.3.',
                  'यह सिलेबस-आधारित 5-लेवल स्टडी गाइड है। विस्तृत हस्तलिखित पाठ अभी प्रमुख टॉपिक (साइडबार में स्टार आइकन सहित) में उपलब्ध हैं — MC201, MC202, MC203, MC204B, MC204C व MC206 देखें।'
                )}
              </span>
            </div>
          )}
        </header>

        {/* Prerequisites & Learning Objectives */}
        <section className="lesson-intro-grid">
          <div className="lesson-info-box">
            <h3>{t('Prerequisites', 'आवश्यक पूर्व-ज्ञान')}</h3>
            <ul>
              {(lesson.prerequisites || []).map((item, i) => (
                <li key={i}>{t(item, lesson.prerequisitesHi?.[i] || item)}</li>
              ))}
            </ul>
          </div>
          <div className="lesson-info-box">
            <h3>
              <BookOpen size={15} /> {t('Learning Objectives', 'सीखने के उद्देश्य')}
            </h3>
            <ul>
              {(lesson.objectives || []).map((item, i) => (
                <li key={i}>{t(item, lesson.objectivesHi?.[i] || item)}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Level 1: Beginner */}
        <section id="section-beginner" className="lesson-level-card">
          <div className="lesson-level-head">
            <span className="level-pill level-1">Level 1</span>
            <h2>{t('Beginner – Simple Concept & Intuition', 'शुरुआती (Beginner) – सरल अवधारणा')}</h2>
          </div>
          <p className="lesson-lead">{t(lesson.levels.beginner.summary, lesson.levels.beginner.summaryHi)}</p>

          <div className="lesson-point-grid">
            {lesson.levels.beginner.points.map((pt, i) => (
              <div key={i} className="lesson-point-box">
                <strong>{t(pt.title, pt.titleHi)}</strong>
                <p>{t(pt.body, pt.bodyHi)}</p>
              </div>
            ))}
          </div>

          {lesson.levels.beginner.terms?.length > 0 && (
            <div className="lesson-terms-box">
              <h4>{t('Key Terminology', 'मुख्य शब्दावली')}</h4>
              <dl>
                {lesson.levels.beginner.terms.map((item, i) => (
                  <div key={i} className="lesson-term-row">
                    <dt>{item.term}</dt>
                    <dd>{t(item.meaning, item.meaningHi)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>

        {/* Level 2: Intermediate */}
        <section id="section-intermediate" className="lesson-level-card">
          <div className="lesson-level-head">
            <span className="level-pill level-2">Level 2</span>
            <h2>{t('Intermediate – Working Principles & Diagrams', 'मध्यम (Intermediate) – कार्यप्रणाली व डायग्राम')}</h2>
          </div>
          <p className="lesson-lead">
            {t(lesson.levels.intermediate.explanation, lesson.levels.intermediate.explanationHi)}
          </p>

          <LessonDiagram type={lesson.diagram} />

          <ol className="lesson-steps-list">
            {lesson.levels.intermediate.steps.map((step, i) => (
              <li key={i}>{t(step, lesson.levels.intermediate.stepsHi?.[i] || step)}</li>
            ))}
          </ol>
        </section>

        {/* Level 3: Advanced */}
        <section id="section-advanced" className="lesson-level-card">
          <div className="lesson-level-head">
            <span className="level-pill level-3">Level 3</span>
            <h2>{t('Advanced – Internals & Industry Use Cases', 'उन्नत (Advanced) – आंतरिक कार्यप्रणाली व उपयोग')}</h2>
          </div>
          <p className="lesson-lead">
            {t(lesson.levels.advanced.explanation, lesson.levels.advanced.explanationHi)}
          </p>
          {lesson.levels.advanced.useCases?.length > 0 && (
            <ul className="topic-bullet-list" style={{ gridTemplateColumns: '1fr', marginTop: '0.85rem' }}>
              {lesson.levels.advanced.useCases.map((uc, i) => (
                <li key={i} className="topic-bullet-item">
                  <span className="topic-index-dot" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Level 4: Practical Implementation */}
        <section id="section-practical" className="lesson-level-card">
          <div className="lesson-level-head">
            <span className="level-pill level-4">Level 4</span>
            <h2>{t('Practical Implementation & Output', 'प्रैक्टिकल कोड व आउटपुट')}</h2>
          </div>
          <CodeSnippetBlock
            practical={lesson.levels.practical}
            courseCode={lesson.code}
            lessonTitle={lesson.title}
          />
        </section>

        {/* Level 5: Assessment */}
        <section id="section-assessment" className="lesson-level-card">
          <div className="lesson-level-head">
            <span className="level-pill level-5">Level 5</span>
            <h2>{t('Assessment & Practice Questions', 'मूल्यांकन व अभ्यास प्रश्न')}</h2>
          </div>
          <LessonAssessment assessment={lesson.levels.assessment} />
        </section>
      </article>

      {/* Right Sidebar: Metadata, TOC, Mark Complete, Prev/Next */}
      <LessonRightSidebar
        lesson={lesson}
        isCompleted={isCompleted}
        onToggleComplete={() => toggleTopicCompletion(lesson.key, lesson.code, lesson.title)}
        prevItem={prevItem}
        nextItem={nextItem}
      />
    </div>
  );
}
