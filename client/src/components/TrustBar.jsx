import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function TrustBar() {
  const { t } = useTranslation();
  const items = [
    { icon: '🧡', text: t('trust.love') },
    { icon: '🚚', text: t('trust.fast') },
    { icon: '✅', text: t('trust.quality') },
    { icon: '🇮🇱', text: t('trust.israel') },
  ];
  return (
    <div className="container-padded mt-6">
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
        {items.map((it, idx) => (
          <motion.div key={idx} className="card px-4 py-3 flex items-center gap-2 text-sm" initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-lg">{it.icon}</span>
            <span className="opacity-80">{it.text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}


