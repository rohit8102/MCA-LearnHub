import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          <strong>MCA LearnHub</strong> –{' '}
          {t(
            'Personal MCA Semester II Self-Study Platform',
            'व्यक्तिगत MCA सेमेस्टर II स्व-अध्ययन प्लेटफ़ॉर्म'
          )}
        </span>
        <span>
          {t(
            'Source: AKU Patna MCA Syllabus (2026–27) · v1.0 Complete',
            'स्रोत: AKU पटना MCA सिलेबस (2026–27) · v1.0 पूर्ण'
          )}
        </span>
      </div>
    </footer>
  );
}
