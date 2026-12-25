import { SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningContext';
import { getElectiveTracks } from '../../data/dashboardData';

const GROUPS = [
  {
    key: 'pe2',
    label: 'Professional Elective – II (Theory)',
    labelHi: 'प्रोफेशनल इलेक्टिव – II (थ्योरी)',
    hint: 'Auto-pairs matching PE-II Lab track',
    hintHi: 'संबंधित PE-II लैब ट्रैक अपने-आप चुनेगा',
  },
  {
    key: 'pe3',
    label: 'Professional Elective – III (Theory)',
    labelHi: 'प्रोफेशनल इलेक्टिव – III (थ्योरी)',
    hint: 'Independent elective selection',
    hintHi: 'स्वतंत्र इलेक्टिव चयन',
  },
  {
    key: 'pe2Lab',
    label: 'Professional Elective – II Lab',
    labelHi: 'प्रोफेशनल इलेक्टिव – II लैब',
    hint: 'Override lab track if needed',
    hintHi: 'आवश्यक होने पर लैब ट्रैक बदलें',
  },
];

export default function ElectiveSelector() {
  const { t } = useLanguage();
  const { selectedElectives, setElectiveTrack } = useLearning();

  return (
    <section className="panel" aria-label="Configure active elective tracks">
      <div className="panel-header-inline">
        <div>
          <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <SlidersHorizontal size={18} />
            {t('Your Selected Elective Tracks', 'आपके चुने हुए इलेक्टिव ट्रैक')}
          </h2>
          <p className="section-subheading" style={{ marginBottom: 0 }}>
            {t(
              'Choose the electives you are enrolled in. Other tracks remain available under "My Subjects" for optional study.',
              'वे इलेक्टिव चुनें जिनमें आप नामांकित हैं। अन्य ट्रैक "मेरे विषय" में वैकल्पिक अध्ययन के लिए उपलब्ध रहेंगे।'
            )}
          </p>
        </div>
      </div>

      <div className="elective-selector-grid">
        {GROUPS.map((group) => {
          const tracks = getElectiveTracks(group.key);
          return (
            <div key={group.key} className="elective-select-field">
              <label htmlFor={`elective-select-${group.key}`}>
                {t(group.label, group.labelHi)}
              </label>
              <select
                id={`elective-select-${group.key}`}
                value={selectedElectives[group.key]}
                onChange={(e) => setElectiveTrack(group.key, e.target.value)}
              >
                {tracks.map((track) => (
                  <option key={track.code} value={track.code}>
                    {track.code} – {t(track.name, track.nameHi)}
                  </option>
                ))}
              </select>
              <span className="field-hint">{t(group.hint, group.hintHi)}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
