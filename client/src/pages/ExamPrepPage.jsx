import { useState } from 'react';
import { Award, BookOpen, Calculator, ClipboardCheck, Eye, EyeOff, History } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningContext';
import { ACADEMIC_INFO } from '../data/syllabusMeta';
import { MODEL_EXAM_PAPER, QUESTION_BANK } from '../data/quizzes/examBank';
import MockTestPanel from '../components/exam/MockTestPanel';
import FlashcardsPanel from '../components/exam/FlashcardsPanel';

const TABS = [
  { id: 'mock', label: 'Mock Test & MCQs', labelHi: 'मॉक टेस्ट व MCQ' },
  { id: 'bank', label: 'Question Bank', labelHi: 'प्रश्न बैंक' },
  { id: 'flashcards', label: 'Flashcards', labelHi: 'फ्लैशकार्ड' },
  { id: 'model', label: 'Model Paper (70M)', labelHi: 'मॉडल पेपर (70 अंक)' },
  { id: 'history', label: 'Quiz History', labelHi: 'क्विज़ हिस्ट्री' },
];

export default function ExamPrepPage() {
  const { t } = useLanguage();
  const { quizHistory } = useLearning();
  const [activeTab, setActiveTab] = useState('mock');
  const [revealed, setRevealed] = useState({});

  const toggleReveal = (key) => {
    setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          {t('Examination Preparation Module', 'परीक्षा तैयारी मॉड्यूल')}
        </h1>
        <p>
          {t(
            'Timed mock tests, bilingual flashcards, solved numericals, AKU 70-mark model paper, and saved quiz history.',
            'समयबद्ध मॉक टेस्ट, द्विभाषी फ्लैशकार्ड, हल न्यूमेरिकल, AKU 70-अंक मॉडल पेपर और सहेजी गई क्विज़ हिस्ट्री।'
          )}
        </p>
      </div>

      {/* AKU Official Evaluation Scheme Strip */}
      <section className="kpi-grid" style={{ marginBottom: '1.25rem' }}>
        <article className="kpi-card">
          <div className="kpi-icon tone-blue"><Award size={20} /></div>
          <div className="kpi-body">
            <span className="kpi-label">{t('Total Marks', 'कुल अंक')}</span>
            <strong className="kpi-value">{ACADEMIC_INFO.totalMarks}</strong>
            <span className="kpi-hint">9 courses × 100 marks</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon tone-teal"><ClipboardCheck size={20} /></div>
          <div className="kpi-body">
            <span className="kpi-label">{t('Internal (IA)', 'आंतरिक (IA)')}</span>
            <strong className="kpi-value">{ACADEMIC_INFO.internalAssessment}</strong>
            <span className="kpi-hint">30 marks / course</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon tone-indigo"><BookOpen size={20} /></div>
          <div className="kpi-body">
            <span className="kpi-label">{t('End Sem (ESE)', 'अंत सेम (ESE)')}</span>
            <strong className="kpi-value">{ACADEMIC_INFO.endSemesterExam}</strong>
            <span className="kpi-hint">70 marks / course</span>
          </div>
        </article>
        <article className="kpi-card">
          <div className="kpi-icon tone-amber"><History size={20} /></div>
          <div className="kpi-body">
            <span className="kpi-label">{t('Mock Attempts', 'मॉक प्रयास')}</span>
            <strong className="kpi-value">{quizHistory.length}</strong>
            <span className="kpi-hint">
              {quizHistory[0] ? `Latest: ${quizHistory[0].percent}%` : t('Take your first mock!', 'पहला टेस्ट दें!')}
            </span>
          </div>
        </article>
      </section>

      {/* Tabs */}
      <div className="detail-tabs-bar" role="tablist" aria-label="Exam preparation sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`exam-tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            className={`filter-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {t(tab.label, tab.labelHi)}
          </button>
        ))}
      </div>

      {/* Tab 1: Timed Mock Test */}
      {activeTab === 'mock' && <MockTestPanel />}

      {/* Tab 2: Question Bank & Solved Numericals */}
      {activeTab === 'bank' && (
        <div className="dashboard-primary-stack">
          <section className="panel">
            <h2 className="section-heading">{t('Important Definitions', 'महत्वपूर्ण परिभाषाएँ')}</h2>
            <div className="def-grid" style={{ marginTop: '0.75rem' }}>
              {QUESTION_BANK.definitions.map((item, i) => (
                <div key={i} className="def-card">
                  <div className="lesson-header-badges" style={{ marginBottom: '0.35rem' }}>
                    <span className="course-code-pill">{item.code}</span>
                    <strong>{item.term}</strong>
                  </div>
                  <p style={{ fontSize: '0.85rem' }}>{item.def}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Calculator size={18} /> {t('Solved Numerical Problems', 'हल किए गए संख्यात्मक प्रश्न')}
            </h2>
            <div className="mcq-list" style={{ marginTop: '0.75rem' }}>
              {QUESTION_BANK.numericals.map((num, idx) => {
                const key = `num-${idx}`;
                const shown = Boolean(revealed[key]);
                return (
                  <div key={key} className="numerical-card">
                    <div className="lesson-header-badges" style={{ marginBottom: '0.4rem' }}>
                      <span className="course-code-pill">{num.code}</span>
                      <strong>{num.title}</strong>
                    </div>
                    <p style={{ fontSize: '0.88rem', marginBottom: '0.5rem' }}>{num.problem}</p>
                    <button
                      type="button"
                      className="btn-icon reveal-btn"
                      onClick={() => toggleReveal(key)}
                    >
                      {shown ? <EyeOff size={14} /> : <Eye size={14} />}
                      <span>{shown ? t('Hide Solution', 'हल छिपाएँ') : t('Show Solution', 'हल देखें')}</span>
                    </button>
                    {shown && (
                      <pre className="code-block" style={{ marginTop: '0.65rem', whiteSpace: 'pre-wrap' }}>
                        {num.solution}
                      </pre>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <div className="split-section">
            <section className="panel">
              <h2 className="section-heading">{t('Short-Answer Questions', 'लघु उत्तरीय प्रश्न')}</h2>
              <div className="mcq-list" style={{ marginTop: '0.75rem' }}>
                {QUESTION_BANK.shortQuestions.map((item, idx) => {
                  const key = `sq-${idx}`;
                  const shown = Boolean(revealed[key]);
                  return (
                    <div key={key} className="def-card">
                      <span className="course-code-pill">{item.code}</span>
                      <p style={{ fontWeight: 600, fontSize: '0.88rem', marginTop: '0.35rem', color: 'var(--text-primary)' }}>
                        {item.q}
                      </p>
                      <button
                        type="button"
                        className="btn-icon reveal-btn"
                        onClick={() => toggleReveal(key)}
                      >
                        {shown ? <EyeOff size={13} /> : <Eye size={13} />}
                        <span>{shown ? t('Hide Answer', 'उत्तर छिपाएँ') : t('Reveal Answer', 'उत्तर देखें')}</span>
                      </button>
                      {shown && <p style={{ fontSize: '0.84rem', marginTop: '0.5rem' }}>{item.ans}</p>}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="panel">
              <h2 className="section-heading">{t('Long-Answer Exam Questions', 'दीर्घ उत्तरीय परीक्षा प्रश्न')}</h2>
              <ol className="numbered-syllabus-list" style={{ marginTop: '0.75rem' }}>
                {QUESTION_BANK.longQuestions.map((item, idx) => (
                  <li key={idx}>
                    <span className="course-code-pill" style={{ marginRight: '0.4rem' }}>{item.code}</span>
                    {item.q}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      )}

      {/* Tab 3: Flashcards */}
      {activeTab === 'flashcards' && <FlashcardsPanel />}

      {/* Tab 4: AKU 70-Mark Model Paper */}
      {activeTab === 'model' && (
        <section className="panel">
          <div className="model-paper-header">
            <h2 className="section-heading" style={{ fontSize: '1.2rem' }}>{MODEL_EXAM_PAPER.university}</h2>
            <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{MODEL_EXAM_PAPER.exam}</p>
            <p>{MODEL_EXAM_PAPER.subject}</p>
            <div className="model-paper-meta">
              <span>Time: {MODEL_EXAM_PAPER.duration}</span>
              <span>Full Marks: {MODEL_EXAM_PAPER.maxMarks}</span>
            </div>
          </div>

          <ul className="assessment-q-list" style={{ marginBottom: '1rem' }}>
            {MODEL_EXAM_PAPER.instructions.map((ins, i) => (
              <li key={i}><strong>Note:</strong> {ins}</li>
            ))}
          </ul>

          {MODEL_EXAM_PAPER.sections.map((sec) => (
            <div key={sec.label} className="model-section-block">
              <h3>{sec.label}</h3>
              <ul className="assessment-q-list">
                {sec.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Tab 5: Saved Quiz History */}
      {activeTab === 'history' && (
        <section className="panel">
          <h2 className="section-heading">{t('Saved Mock Test History', 'सहेजी गई मॉक टेस्ट हिस्ट्री')}</h2>
          <p className="section-subheading">
            {t('Stored persistently in your browser (syncs with MongoDB in Phase 8).', 'आपके ब्राउज़र में सुरक्षित सहेजा जाता है (Phase 8 में MongoDB सिंक)।')}
          </p>
          {quizHistory.length === 0 ? (
            <p className="empty-state-copy">
              {t('No mock tests completed yet. Switch to "Mock Test & MCQs" to take your first quiz!', 'अभी कोई मॉक टेस्ट नहीं दिया गया है। पहला टेस्ट देने के लिए "मॉक टेस्ट व MCQ" टैब खोलें।')}
            </p>
          ) : (
            <div className="table-wrapper">
              <table className="syllabus-table">
                <thead>
                  <tr>
                    <th>{t('Subject', 'विषय')}</th>
                    <th>{t('Score', 'स्कोर')}</th>
                    <th>{t('Percentage', 'प्रतिशत')}</th>
                    <th>{t('Status', 'स्थिति')}</th>
                    <th>{t('Date', 'तारीख')}</th>
                  </tr>
                </thead>
                <tbody>
                  {quizHistory.map((row) => (
                    <tr key={row.id}>
                      <td className="course-code">{row.subject}</td>
                      <td>{row.correct} / {row.total}</td>
                      <td><strong>{row.percent}%</strong></td>
                      <td>
                        <span className={`tag ${row.percent >= 75 ? 'tag-success' : row.percent >= 40 ? 'tag-blue' : 'tag-warning'}`}>
                          {row.percent >= 75 ? 'Distinction' : row.percent >= 40 ? 'Pass' : 'Revise'}
                        </span>
                      </td>
                      <td className="health-value">{new Date(row.takenAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
