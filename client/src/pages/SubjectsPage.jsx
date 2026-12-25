import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningContext';
import { SUBJECT_CATALOG } from '../data/dashboardData';
import { matchesSyllabusQuery } from '../data/syllabusIndex';
import SubjectCard from '../components/dashboard/SubjectCard';

const FILTER_TABS = [
  { id: 'all', label: 'All Courses', labelHi: 'सभी कोर्स' },
  { id: 'core', label: 'Core (CC & AEC)', labelHi: 'कोर (CC व AEC)' },
  { id: 'pe2', label: 'PE-II Tracks (MC204)', labelHi: 'PE-II ट्रैक (MC204)' },
  { id: 'pe3', label: 'PE-III Tracks (MC205)', labelHi: 'PE-III ट्रैक (MC205)' },
  { id: 'labs', label: 'Labs (MC207–209)', labelHi: 'लैब (MC207–209)' },
];

export default function SubjectsPage() {
  const { t } = useLanguage();
  const { selectedElectives, setElectiveTrack, searchQuery, setSearchQuery } = useLearning();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SUBJECT_CATALOG.filter((course) => {
      if (activeFilter === 'core' && course.category !== 'core') return false;
      if (activeFilter === 'pe2' && course.category !== 'pe2') return false;
      if (activeFilter === 'pe3' && course.category !== 'pe3') return false;
      if (activeFilter === 'labs' && course.category !== 'lab' && course.category !== 'pe2Lab') {
        return false;
      }

      if (!query) return true;
      return (
        course.code.toLowerCase().includes(query) ||
        course.name.toLowerCase().includes(query) ||
        course.nameHi.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        matchesSyllabusQuery(course.code, query)
      );
    });
  }, [activeFilter, searchQuery]);

  const isElectiveCategory = (cat) => cat === 'pe2' || cat === 'pe3' || cat === 'pe2Lab';

  const handleActivate = (course) => {
    setElectiveTrack(course.category, course.code);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          {t('All Semester II Subjects & Electives', 'सभी सेमेस्टर II विषय और इलेक्टिव')}
        </h1>
        <p>
          {t(
            'Core courses are always enrolled. Activate your chosen PE-II, PE-III, or Lab track below — other tracks remain open for optional study.',
            'कोर विषय हमेशा सक्रिय रहते हैं। नीचे अपने चुने हुए PE-II, PE-III या लैब ट्रैक को सक्रिय करें — अन्य ट्रैक वैकल्पिक अध्ययन के लिए खुले हैं।'
          )}
        </p>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Filter courses by category">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeFilter === tab.id}
            className={`filter-tab ${activeFilter === tab.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(tab.id)}
          >
            {t(tab.label, tab.labelHi)}
          </button>
        ))}
      </div>

      {searchQuery && (
        <div className="search-result-banner">
          <span>
            {t(
              `Showing ${filteredCourses.length} result(s) for "${searchQuery}"`,
              `"${searchQuery}" के लिए ${filteredCourses.length} परिणाम`
            )}
          </span>
          <button
            type="button"
            className="btn-icon"
            onClick={() => setSearchQuery('')}
          >
            {t('Clear filter', 'फ़िल्टर हटाएँ')}
          </button>
        </div>
      )}

      {filteredCourses.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
          <h2 className="section-heading">
            {t('No matching courses found', 'कोई मेल खाने वाला कोर्स नहीं मिला')}
          </h2>
          <p style={{ marginTop: '0.4rem' }}>
            {t(
              'Try searching by course code (like MC201, MC204B, MC206) or reset your filter.',
              'कोर्स कोड (जैसे MC201, MC204B, MC206) से खोजें या फ़िल्टर रीसेट करें।'
            )}
          </p>
        </div>
      ) : (
        <div className="subjects-grid subjects-grid-3col">
          {filteredCourses.map((course) => {
            const isElective = isElectiveCategory(course.category);
            const isSelected =
              !isElective || selectedElectives[course.category] === course.code;

            return (
              <SubjectCard
                key={course.code}
                course={course}
                isElectiveOptional={!isSelected}
                showActivateButton={isElective}
                onActivate={handleActivate}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
