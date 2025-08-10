import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function FinalCta() {
  const { t } = useTranslation();
  return (
    <section className="container-padded mt-20 mb-24">
      <div className="bg-moss text-white rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-soft">
        <div>
          <div className="text-2xl md:text-3xl font-bold tracking-tight">{t('cta.title')}</div>
          <div className="opacity-90 mt-1">{t('cta.subtitle')}</div>
        </div>
        <Link to="/custom" className="btn-secondary bg-white text-moss hover:shadow-lg">{t('startPackage')}</Link>
      </div>
    </section>
  );
}


