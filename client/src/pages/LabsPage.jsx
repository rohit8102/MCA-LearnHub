import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningContext';
import { SUBJECT_CATALOG } from '../data/dashboardData';
import CourseIcon from '../components/common/CourseIcon';

export default function LabsPage() {
  const { t } = useLanguage();
  const { selectedElectives, setElectiveTrack, getLabAssignmentCount } = useLearning();

  const coreLabs = SUBJECT_CATALOG.filter((c) => c.category === 'lab');
  const electiveLabs = SUBJECT_CATALOG.filter((c) => c.category === 'pe2Lab');

  const renderLabCard = (lab, isElective = false) => {
    const isSelected = !isElective || selectedElectives.pe2Lab === lab.code;
    const done = getLabAssignmentCount(lab.code);
    const total = 15;
    const pct = Math.round((done / total) * 100);

    return (
      <article key={lab.code} className={`subject-card accent-${lab.accent}`} id={`lab-card-${lab.code}`}>
        <div className="subject-card-top">
          <div className={`subject-icon-box tone-${lab.accent}`}>
            <CourseIcon name={lab.icon} size={20} />
          </div>
          <div className="subject-badges">
            <span className="course-code-pill">{lab.code}</span>
            <span className="course-meta-pill">0:0:4 · 2 Cr</span>
          </div>
        </div>

        <div className="subject-card-body">
          <h3 className="subject-card-title">{t(lab.name, lab.nameHi)}</h3>
          <p className="subject-card-desc">{t(lab.description, lab.descriptionHi)}</p>
          {lab.code === 'MC208' && (
            <span className="tag tag-success" style={{ marginTop: '0.5rem' }}>
              <Sparkles size={11} /> {t('Includes Interactive IoT Simulator', 'इंटरैक्टिव IoT सिम्युलेटर सहित')}
            </span>
          )}
        </div>

        <div className="subject-progress-block">
          <div className="subject-progress-row">
            <span>
              {done} / {total} {t('assignments done', 'असाइनमेंट पूर्ण')}
            </span>
            <strong>{pct}%</strong>
          </div>
          <div className="progress-track">
            <div className={`progress-fill progress-fill-${lab.accent}`} style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="subject-card-footer">
          <Link to={`/labs/${lab.code}/1`} className="subject-continue-link">
            <span>{t('Open Lab Workbench', 'लैब वर्कबेंच खोलें')}</span>
            <ArrowRight size={15} />
          </Link>
          {isElective && (
            <button
              type="button"
              className={`elective-toggle-btn ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setElectiveTrack('pe2Lab', lab.code)}
              disabled={isSelected}
            >
              {isSelected ? (
                <>
                  <Check size={13} /> {t('Active', 'सक्रिय')}
                </>
              ) : (
                t('Activate', 'चुनें')
              )}
            </button>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          {t('Practical Laboratory Hub (MC207–MC209)', 'प्रैक्टिकल प्रयोगशाला हब (MC207–MC209)')}
        </h1>
        <p>
          {t(
            'Open any lab workbench to view all 15 official AKU assignments, verified source code, execution steps, viva tips, and the interactive IoT hardware simulator.',
            'सभी 15 आधिकारिक AKU असाइनमेंट, सत्यापित कोड, निष्पादन चरण, वाइवा टिप्स और IoT सिम्युलेटर के लिए कोई भी लैब वर्कबेंच खोलें।'
          )}
        </p>
      </div>

      <section style={{ marginBottom: '2rem' }}>
        <h2 className="section-heading" style={{ marginBottom: '0.9rem' }}>
          {t('Compulsory Practical Labs', 'अनिवार्य प्रैक्टिकल लैब')}
        </h2>
        <div className="labs-grid labs-grid-2col">
          {coreLabs.map((lab) => renderLabCard(lab, false))}
        </div>
      </section>

      <section>
        <h2 className="section-heading" style={{ marginBottom: '0.3rem' }}>
          {t(
            'Professional Elective – II Lab Tracks (Select any 1)',
            'प्रोफेशनल इलेक्टिव – II लैब ट्रैक (कोई एक चुनें)'
          )}
        </h2>
        <p className="section-subheading">
          {t(
            'Activate your official lab track; the other three remain open for optional hands-on learning.',
            'अपना आधिकारिक लैब ट्रैक सक्रिय करें; अन्य तीन वैकल्पिक अभ्यास के लिए खुले रहेंगे।'
          )}
        </p>
        <div className="labs-grid labs-grid-2col">
          {electiveLabs.map((lab) => renderLabCard(lab, true))}
        </div>
      </section>

      <div className="note-banner" style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>
          {t(
            'Python & JavaScript lab solutions launch straight into the live Code Playground. Hardware-based IoT exercises include a clearly labeled browser simulator inside MC208.',
            'Python और JavaScript लैब समाधान सीधे लाइव कोड प्लेग्राउंड में खुलते हैं। MC208 के हार्डवेयर अभ्यास के लिए इंटरैक्टिव ब्राउज़र सिम्युलेटर शामिल है।'
          )}
        </span>
      </div>
    </div>
  );
}
