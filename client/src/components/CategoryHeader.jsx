export default function CategoryHeader({ title, subtitle }) {
  return (
    <div className="bg-sky/50 rounded-xl p-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="opacity-80">{subtitle}</p>
    </div>
  );
}


