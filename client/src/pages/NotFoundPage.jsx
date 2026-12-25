import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="page-container not-found">
      <div className="not-found-code">404</div>
      <h1 style={{ marginBottom: '0.5rem' }}>
        {t('Page Not Found', 'पेज नहीं मिला')}
      </h1>
      <p style={{ marginBottom: '1.5rem' }}>
        {t(
          'This route is not available yet. More modules will be unlocked in upcoming phases.',
          'यह रूट अभी उपलब्ध नहीं है। आगे के चरणों में नए मॉड्यूल जोड़े जाएँगे।'
        )}
      </p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={16} />
        <span>{t('Return to Dashboard', 'डैशबोर्ड पर वापस जाएँ')}</span>
      </Link>
    </div>
  );
}
