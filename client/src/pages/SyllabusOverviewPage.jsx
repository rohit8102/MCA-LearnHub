import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, FlaskConical, Info, Layers, Target } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ACADEMIC_INFO, CORE_COURSES, ELECTIVE_GROUPS } from '../data/syllabusMeta';
import { getSyllabusStats } from '../data/syllabusIndex';

export default function SyllabusOverviewPage() {
  const { t } = useLanguage();
  const stats = getSyllabusStats();

  const resolveCourseLink = (code) => {
    if (code === 'MC204*') return '/subjects/MC204B';
    if (code === 'MC205*') return '/subjects/MC205B';
    if (code === 'MC209*') return '/subjects/MC209B';
    return `/subjects/${code}`;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Link to="/" className="btn btn-secondary" style={{ marginBottom: '1rem' }}>
          <ArrowLeft size={15} />
          <span>{t('Back to Dashboard', 'डैशबोर्ड पर वापस जाएँ')}</span>
        </Link>
        <h1 className="page-title">
          {t(
            'Official MCA Semester II Course Structure (2026–27)',
            'आधिकारिक MCA सेमेस्टर II कोर्स संरचना (2026–27)'
          )}
        </h1>
        <p>
          {ACADEMIC_INFO.university} · {ACADEMIC_INFO.program} ·{' '}
          {t(
            'Click any course code or elective track to view its complete official syllabus.',
            'संपूर्ण आधिकारिक सिलेबस देखने के लिए किसी भी कोर्स कोड या इलेक्टिव ट्रैक पर क्लिक करें।'
          )}
        </p>
      </div>

      {/* Live Extracted Syllabus Inventory */}
      <section className="kpi-grid" style={{ marginBottom: '1.5rem' }} aria-label="Extracted syllabus statistics">
        <article className="kpi-card">
          <div className="kpi-icon tone-blue">
            <BookOpen size={20} />
          </div>
          <div className="kpi-body">
            <span className="kpi-label">{t('Total Courses Extracted', 'कुल निकाले गए कोर्स')}</span>
            <strong className="kpi-value">{stats.totalCourses}</strong>
            <span className="kpi-hint">{stats.totalTheoryCourses} Theory + {stats.totalLabCourses} Labs</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon tone-teal">
            <Layers size={20} />
          </div>
          <div className="kpi-body">
            <span className="kpi-label">{t('Theory Units & Topics', 'थ्योरी यूनिट व टॉपिक')}</span>
            <strong className="kpi-value">{stats.totalUnits} / {stats.totalTopics}</strong>
            <span className="kpi-hint">{t('Units / official topics', 'यूनिट / आधिकारिक टॉपिक')}</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon tone-indigo">
            <FlaskConical size={20} />
          </div>
          <div className="kpi-body">
            <span className="kpi-label">{t('Practical Assignments', 'प्रैक्टिकल असाइनमेंट')}</span>
            <strong className="kpi-value">{stats.totalAssignments}</strong>
            <span className="kpi-hint">{t('15 per lab × 6 labs', 'प्रति लैब 15 × 6 लैब')}</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon tone-amber">
            <Target size={20} />
          </div>
          <div className="kpi-body">
            <span className="kpi-label">{t('Course Outcomes & Refs', 'कोर्स परिणाम व पुस्तकें')}</span>
            <strong className="kpi-value">{stats.totalOutcomes} / {stats.totalReferences}</strong>
            <span className="kpi-hint">{t('Official COs / textbooks', 'आधिकारिक CO / संदर्भ पुस्तकें')}</span>
          </div>
        </article>
      </section>

      <div className="table-wrapper">
        <table className="syllabus-table">
          <thead>
            <tr>
              <th>{t('Code', 'कोड')}</th>
              <th>{t('Course Name', 'कोर्स नाम')}</th>
              <th>{t('Type', 'प्रकार')}</th>
              <th>{t('Group', 'समूह')}</th>
              <th>L:T:P</th>
              <th>{t('Credits', 'क्रेडिट')}</th>
              <th>IA / ESE</th>
              <th>{t('Total', 'कुल')}</th>
              <th>{t('PDF Pages', 'PDF पृष्ठ')}</th>
            </tr>
          </thead>
          <tbody>
            {CORE_COURSES.map((course) => (
              <tr key={course.code}>
                <td className="course-code">
                  <Link to={resolveCourseLink(course.code)}>{course.code}</Link>
                </td>
                <td>{t(course.name, course.nameHi)}</td>
                <td>
                  <span className={`tag ${course.type === 'Theory' ? 'tag-blue' : 'tag-teal'}`}>
                    {course.type}
                  </span>
                </td>
                <td>{course.group}</td>
                <td className="health-value">{course.ltp}</td>
                <td>{course.credits}</td>
                <td className="health-value">
                  {course.ia} / {course.ese}
                </td>
                <td>
                  <strong>{course.total}</strong>
                </td>
                <td className="health-value">{course.syllabusPages}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="elective-grid" aria-label="Professional elective tracks">
        {ELECTIVE_GROUPS.map((group) => (
          <div key={group.title} className="panel">
            <h2 className="section-heading" style={{ fontSize: '1rem' }}>
              {t(group.title, group.titleHi)}
            </h2>
            <ul className="elective-list">
              {group.tracks.map((track) => (
                <li key={track.code}>
                  <Link to={`/subjects/${track.code}`} className="course-code">
                    {track.code}
                  </Link>
                  <Link to={`/subjects/${track.code}`} style={{ color: 'var(--text-secondary)' }}>
                    {track.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="note-banner" style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>
          <strong>{t('Official PDF Note: ', 'आधिकारिक PDF नोट: ')}</strong>
          {ACADEMIC_INFO.internshipNote}
        </span>
      </div>
    </div>
  );
}
