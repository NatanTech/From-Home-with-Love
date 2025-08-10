export default function Seo({ title, description }) {
  document.title = title ? `${title} – From Home with Love` : 'From Home with Love';
  const meta = document.querySelector('meta[name="description"]');
  if (meta && description) meta.setAttribute('content', description);
  return null;
}


