import { useTranslation } from 'react-i18next';

const useItems = (t) => ([
  { title: t('benefits.fast'), icon: '🚚' },
  { title: t('benefits.quality'), icon: '✨' },
  { title: t('benefits.touch'), icon: '💌' },
]);

export default function Benefits() {
  const { t } = useTranslation();
  const items = useItems(t);
  return (
    <section className="container-padded grid md:grid-cols-3 gap-6 -mt-10">
      {items.map((b) => (
        <div key={b.title} className="card p-6 text-center">
          <div className="text-3xl">{b.icon}</div>
          <div className="mt-2 font-semibold">{b.title}</div>
        </div>
      ))}
    </section>
  );
}


