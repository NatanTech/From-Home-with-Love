import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose/60 via-cream to-sky" />
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/40 blur-3xl" />
      <div className="container-padded grid md:grid-cols-2 items-center gap-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="pill mb-3 text-sm">💛 {t('trust.love')}</div>
          <h1 className="font-bold tracking-tight leading-[1.15] text-3xl md:text-5xl">
            {t('homeTagline')}
          </h1>
          <p className="mt-3 text-base md:text-lg opacity-90">{t('homeSub')}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link className="btn-primary shadow-lg hover:scale-[1.02]" to="/custom">{t('startPackage')}</Link>
            <a href="#ready-made" className="btn-secondary">{t('readyMade')}</a>
          </div>
          <div className="mt-4 text-sm opacity-80">⭐️⭐️⭐️⭐️⭐️ 1,000+ happy parents</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="card p-6 md:p-8">
          <img alt="Student opening a package" src="/images/hero-student.svg" className="w-full" />
        </motion.div>
      </div>
    </section>
  );
}


