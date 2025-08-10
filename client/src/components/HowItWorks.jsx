import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function HowItWorks() {
  const { t } = useTranslation();
  const steps = [
    { icon: '🧩', title: t('how.choose'), text: t('how.chooseDesc') },
    { icon: '🎁', title: t('how.personalize'), text: t('how.personalizeDesc') },
    { icon: '📦', title: t('how.deliver'), text: t('how.deliverDesc') },
  ];
  return (
    <section className="section">
      <h2 className="text-3xl md:text-4xl font-bold text-center">{t('how.title')}</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {steps.map((s, i) => (
          <motion.div key={s.title} className="card p-6 text-center" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-3xl">{s.icon}</div>
            <div className="mt-2 font-semibold">{s.title}</div>
            <div className="opacity-70 text-sm mt-1">{s.text}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


