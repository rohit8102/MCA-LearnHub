import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Shuffle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { FLASHCARDS } from '../../data/quizzes/examBank';

export default function FlashcardsPanel() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('ALL');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const cards = useMemo(() => {
    const base = filter === 'ALL' ? [...FLASHCARDS] : FLASHCARDS.filter((c) => c.courseCode === filter);
    if (shuffleSeed === 0) return base;
    // Deterministic lightweight shuffle when user clicks Shuffle
    return [...base].sort((a, b) => {
      const ha = (a.id.charCodeAt(3) * 31 + shuffleSeed * 17) % 97;
      const hb = (b.id.charCodeAt(3) * 31 + shuffleSeed * 17) % 97;
      return ha - hb;
    });
  }, [filter, shuffleSeed]);

  const safeIndex = Math.min(index, Math.max(cards.length - 1, 0));
  const card = cards[safeIndex];

  const handleFilter = (code) => {
    setFilter(code);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <section className="panel">
      <div className="panel-header-inline" style={{ flexWrap: 'wrap' }}>
        <div>
          <h2 className="section-heading">
            {t('Revision Flashcards (Active Recall)', 'रिवीज़न फ्लैशकार्ड (Active Recall)')}
          </h2>
          <p className="section-subheading" style={{ marginBottom: 0 }}>
            {t('Click the card to flip between concept and bilingual definition.', 'अवधारणा और हिंदी/अंग्रेज़ी परिभाषा के लिए कार्ड पर क्लिक करें।')}
          </p>
        </div>
        <button
          type="button"
          className="btn-icon"
          onClick={() => {
            setShuffleSeed((s) => s + 1);
            setIndex(0);
            setFlipped(false);
          }}
        >
          <Shuffle size={14} /> {t('Shuffle', 'शफल करें')}
        </button>
      </div>

      <div className="filter-tabs" style={{ marginBottom: '1.25rem' }}>
        {['ALL', 'MC201', 'MC202', 'MC203', 'MC204B', 'MC204C', 'MC206'].map((code) => (
          <button
            key={code}
            type="button"
            className={`filter-tab ${filter === code ? 'active' : ''}`}
            onClick={() => handleFilter(code)}
          >
            {code === 'ALL' ? t('All', 'सभी') : code}
          </button>
        ))}
      </div>

      {card && (
        <div className="flashcard-stage">
          <button
            type="button"
            id="flashcard-flip-btn"
            className={`flashcard-box ${flipped ? 'is-flipped' : ''}`}
            onClick={() => setFlipped((prev) => !prev)}
          >
            <div className="flashcard-top-meta">
              <span className="course-code-pill">{card.courseCode}</span>
              <span className="tag tag-teal">
                {flipped ? t('Definition', 'परिभाषा') : t('Term / Prompt', 'शब्द / प्रश्न')}
              </span>
            </div>
            <div className="flashcard-content">
              {flipped ? (
                <p className="flashcard-back-text">{t(card.back, card.backHi)}</p>
              ) : (
                <h3 className="flashcard-front-text">{card.front}</h3>
              )}
            </div>
            <span className="flashcard-hint">
              <RotateCw size={13} /> {t('Click to flip card', 'पलटने के लिए क्लिक करें')}
            </span>
          </button>

          <div className="flashcard-controls">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={safeIndex === 0}
              onClick={() => {
                setIndex((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
            >
              <ArrowLeft size={15} /> {t('Prev', 'पिछला')}
            </button>
            <span className="flashcard-counter">
              {safeIndex + 1} / {cards.length}
            </span>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={safeIndex >= cards.length - 1}
              onClick={() => {
                setIndex((i) => Math.min(cards.length - 1, i + 1));
                setFlipped(false);
              }}
            >
              {t('Next', 'अगला')} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
