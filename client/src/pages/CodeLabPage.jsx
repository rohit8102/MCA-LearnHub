import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AlertTriangle, BookOpen, Code2, Info, Lightbulb, ListOrdered, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CODE_EXAMPLES } from '../data/codeExamples';
import { fetchCodeRuntimes } from '../services/api';
import CodePlayground from '../components/code/CodePlayground';

export default function CodeLabPage() {
  const { t } = useLanguage();
  const location = useLocation();
  const customStarter = location.state?.starter;

  const [selectedId, setSelectedId] = useState(
    customStarter ? 'custom' : CODE_EXAMPLES[0].id
  );
  const [langFilter, setLangFilter] = useState('all');
  const [runtimes, setRuntimes] = useState(null);

  useEffect(() => {
    let active = true;
    fetchCodeRuntimes()
      .then((data) => {
        if (active) setRuntimes(data.runtimes);
      })
      .catch(() => {
        if (active) setRuntimes(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredExamples = useMemo(() => {
    if (langFilter === 'all') return CODE_EXAMPLES;
    return CODE_EXAMPLES.filter((item) => item.language === langFilter);
  }, [langFilter]);

  const activeExample =
    selectedId === 'custom' && customStarter
      ? {
          id: 'custom',
          courseCode: customStarter.courseCode || 'CUSTOM',
          unitLabel: t('Loaded from Lesson', 'पाठ से लोड किया गया'),
          language: customStarter.language === 'javascript' ? 'javascript' : 'python',
          difficulty: 'Practice',
          title: customStarter.title || t('Lesson Code Snippet', 'पाठ कोड स्निपेट'),
          titleHi: customStarter.title || 'पाठ कोड स्निपेट',
          problem: customStarter.problem || 'Experiment with the code from your lesson.',
          problemHi: customStarter.problemHi || customStarter.problem || 'कोड का अभ्यास करें।',
          concept: 'Edit any line below and click Run Code to observe real execution output.',
          conceptHi: 'किसी भी लाइन को बदलें और वास्तविक आउटपुट देखने के लिए "कोड चलाएँ" दबाएँ।',
          algorithm: [],
          code: customStarter.code || '',
          lineByLine: customStarter.lineByLine || [],
          runLocal: customStarter.runCommand || 'Run via local Python 3 / Node.js',
          sampleInput: customStarter.sampleInput || '',
          expectedOutput: customStarter.expectedOutput || '',
          outputExplanation: customStarter.outputNote || '',
          commonMistakes: customStarter.commonErrors || [],
          practiceExercise: 'Modify inputs or logic and re-run to verify how the output changes.',
        }
      : CODE_EXAMPLES.find((item) => item.id === selectedId) || CODE_EXAMPLES[0];

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="code-lab-head-row">
          <div>
            <h1 className="page-title">
              {t('Interactive Code Playground & Output System', 'इंटरैक्टिव कोड प्लेग्राउंड व आउटपुट सिस्टम')}
            </h1>
            <p>
              {t(
                'Write, edit, and run real Python 3 & JavaScript programs with live stdout/stderr, stdin input, and 11-point explanations.',
                'लाइव stdin/stdout/stderr और 11-बिंदु व्याख्या के साथ वास्तविक Python 3 और JavaScript प्रोग्राम चलाएँ।'
              )}
            </p>
          </div>

          {runtimes && (
            <div className="runtime-badges">
              <span className={`tag ${runtimes.python?.available ? 'tag-success' : 'tag-warning'}`}>
                {runtimes.python?.available ? runtimes.python.version : 'Python unavailable'}
              </span>
              <span className="tag tag-blue">Node.js {runtimes.javascript?.version}</span>
            </div>
          )}
        </div>
      </div>

      <div className="codelab-layout">
        {/* Left Problem Library Picker */}
        <aside className="codelab-picker panel" aria-label="Code examples library">
          <div className="codelab-filter-row">
            {['all', 'python', 'javascript'].map((lang) => (
              <button
                key={lang}
                type="button"
                className={`filter-tab ${langFilter === lang ? 'active' : ''}`}
                style={{ padding: '0.28rem 0.65rem', fontSize: '0.76rem' }}
                onClick={() => setLangFilter(lang)}
              >
                {lang === 'all' ? 'All' : lang === 'python' ? 'Python' : 'JS'}
              </button>
            ))}
          </div>

          <ul className="codelab-example-list">
            {customStarter && (langFilter === 'all' || langFilter === (customStarter.language === 'javascript' ? 'javascript' : 'python')) && (
              <li>
                <button
                  type="button"
                  className={`codelab-example-btn ${selectedId === 'custom' ? 'active' : ''}`}
                  onClick={() => setSelectedId('custom')}
                >
                  <span className="course-code-pill">Lesson</span>
                  <span className="codelab-ex-title">{customStarter.title || 'Loaded Snippet'}</span>
                </button>
              </li>
            )}
            {filteredExamples.map((ex) => (
              <li key={ex.id}>
                <button
                  type="button"
                  className={`codelab-example-btn ${selectedId === ex.id ? 'active' : ''}`}
                  onClick={() => setSelectedId(ex.id)}
                >
                  <div className="codelab-ex-top">
                    <span className="course-code-pill">{ex.courseCode}</span>
                    <span className="codelab-lang-mini">
                      {ex.language === 'python' ? 'PY' : 'JS'}
                    </span>
                  </div>
                  <span className="codelab-ex-title">{t(ex.title, ex.titleHi)}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Right Workspace: Interactive Editor + 11-Point Guide */}
        <div className="codelab-main">
          <section className="panel">
            <div className="codelab-title-bar">
              <div>
                <div className="lesson-header-badges" style={{ marginBottom: '0.4rem' }}>
                  <span className="course-code-pill">{activeExample.courseCode}</span>
                  <span className="tag tag-teal">{activeExample.unitLabel}</span>
                  <span className="tag tag-blue">{activeExample.difficulty}</span>
                </div>
                <h2 className="section-heading" style={{ fontSize: '1.25rem' }}>
                  {t(activeExample.title, activeExample.titleHi)}
                </h2>
              </div>
            </div>

            <p className="codelab-problem">
              <strong>1. {t('Problem Statement:', 'समस्या विवरण:')}</strong>{' '}
              {t(activeExample.problem, activeExample.problemHi)}
            </p>
            <p className="codelab-concept">
              <strong>2. {t('Concept Explanation:', 'अवधारणा व्याख्या:')}</strong>{' '}
              {t(activeExample.concept, activeExample.conceptHi)}
            </p>

            {/* Keyed editor so switching examples resets cleanly */}
            <CodePlayground
              key={activeExample.id}
              initialLanguage={activeExample.language}
              initialCode={activeExample.code}
              initialStdin={activeExample.sampleInput}
              expectedOutput={activeExample.expectedOutput}
            />
          </section>

          {/* Structured Remaining Points (3, 5, 6, 8, 9, 10, 11) */}
          <div className="codelab-details-grid">
            {activeExample.algorithm.length > 0 && (
              <section className="panel">
                <h3 className="codelab-card-heading">
                  <ListOrdered size={16} /> 3. {t('Algorithm / Logic', 'एल्गोरिथ्म / लॉजिक')}
                </h3>
                <ol className="numbered-syllabus-list">
                  {activeExample.algorithm.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </section>
            )}

            {activeExample.lineByLine.length > 0 && (
              <section className="panel">
                <h3 className="codelab-card-heading">
                  <Code2 size={16} /> 5. {t('Line-by-Line Explanation', 'लाइन-दर-लाइन व्याख्या')}
                </h3>
                <ul className="assessment-q-list">
                  {activeExample.lineByLine.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </section>
            )}

            <section className="panel">
              <h3 className="codelab-card-heading">
                <BookOpen size={16} /> 6 &amp; 8. {t('Execute Locally & Expected Output', 'लोकल रन और अपेक्षित आउटपुट')}
              </h3>
              <p style={{ fontSize: '0.84rem', marginBottom: '0.5rem' }}>
                <strong>{t('Command:', 'कमांड:')}</strong>{' '}
                <code className="inline-cmd">{activeExample.runLocal}</code>
              </p>
              {activeExample.expectedOutput && (
                <pre className="code-block" style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  {activeExample.expectedOutput}
                </pre>
              )}
              {activeExample.outputExplanation && (
                <p style={{ fontSize: '0.84rem', marginTop: '0.6rem' }}>
                  <strong>9. {t('Output Explanation:', 'आउटपुट व्याख्या:')}</strong>{' '}
                  {activeExample.outputExplanation}
                </p>
              )}
            </section>

            <section className="panel">
              {activeExample.commonMistakes.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <h3 className="codelab-card-heading" style={{ color: 'var(--tone-amber)' }}>
                    <AlertTriangle size={16} /> 10. {t('Common Mistakes', 'सामान्य गलतियाँ')}
                  </h3>
                  <ul className="assessment-q-list">
                    {activeExample.commonMistakes.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="codelab-card-heading" style={{ color: 'var(--accent-teal)' }}>
                  <Lightbulb size={16} /> 11. {t('Practice Exercise', 'अभ्यास प्रश्न')}
                </h3>
                <p style={{ fontSize: '0.86rem' }}>{activeExample.practiceExercise}</p>
              </div>
            </section>
          </div>

          <div className="note-banner" style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
            <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              <strong>{t('Honest Execution Note:', 'वास्तविक एक्ज़ीक्यूशन नोट:')}</strong>{' '}
              {t(
                'Code executes live on your local MCA LearnHub server (sanitized environment without secrets, 4-second timeout, 64 KB output cap). For public multi-user deployment, switch execution to a sandboxed container service or Pyodide WebAssembly.',
                'कोड आपके लोकल MCA LearnHub सर्वर पर वास्तविक रूप से चलता है (4-सेकंड टाइमआउट और 64 KB सीमा सहित)। सार्वजनिक उपयोग के लिए कंटेनर सैंडबॉक्स या Pyodide उपयोग करें।'
              )}
            </span>
          </div>
          <p className="field-hint" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.3rem' }}>
            <Info size={13} /> Zero fabricated execution results — console shows raw stdout/stderr returned by the runtime.
          </p>
        </div>
      </div>
    </div>
  );
}
