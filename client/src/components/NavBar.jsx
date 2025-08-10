import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <div className="container-padded py-3 flex items-center gap-4">
      <Link to="/" className="flex items-center gap-2 font-bold text-lg">
        <span className="inline-block w-8 h-8 rounded-lg bg-rose" />
        From Home with Love
      </Link>
      <nav className="ml-auto flex items-center gap-3">
        <Link className="btn-secondary" to="/custom">Start Your Package</Link>
      </nav>
    </div>
  );
}


