import { DOMAIN_TRUONG } from '../config';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-slate-50 py-8">
      <div className="max-w-xl mx-auto px-4 text-center text-sm text-slate-500">
        <p className="mb-2 font-medium text-slate-700">Dự án PathFinders</p>
        <p className="mb-4">
          UniWay Nghề — Khám phá bản thân thời đại AI. Đồng hành cùng{' '}
          <a href={`https://${DOMAIN_TRUONG}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">
            UniWay Trường
          </a>
        </p>
        <p className="mt-6 text-xs text-slate-400">© 2026 PathFinders.</p>
      </div>
    </footer>
  );
}
