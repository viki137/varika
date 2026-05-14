import { Laptop } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Laptop className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">Varinka<span className="text-blue-400">Techs</span></span>
          </div>
          <p className="text-sm text-center">
            Kenya's trusted marketplace for buying and selling laptops.
          </p>
          <p className="text-sm">&copy; {new Date().getFullYear()} VarinkaTechs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
