import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl tracking-tight text-blue-600">
          UniWay Nghề
        </Link>
        <nav className="flex items-center gap-4 text-sm font-semibold text-slate-600">
          <Link to="/majors" className="hover:text-blue-600 transition-colors">Thư viện ngành</Link>
          <Link to="/about" className="hover:text-blue-600 transition-colors">Về dự án</Link>
        </nav>
      </div>
    </header>
  );
}
