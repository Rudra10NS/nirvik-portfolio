export default function Navbar() {
  return (
    <header className="border-b border-gray-700 bg-gray-900/40 backdrop-blur-sm">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Text */}
          <a href="/" className="group flex items-center space-x-4">
            {/* Clean NSR Logo */}
            <div className="relative">
              <div className="w-12 h-12 bg-gray-800/80 rounded-xl border border-gray-600 group-hover:border-teal-400/60 transition-all duration-300 flex items-center justify-center shadow-md">
                <span className="text-lg font-semibold text-teal-300 tracking-tight">
                  NSR
                </span>
              </div>
            </div>
            
            {/* Portfolio Text */}
            <div className="flex flex-col">
              <span className="text-gray-300 text-lg font-light italic">
                Portfolio de Nirvik
              </span>
            </div>
          </a>

          {/* Right Corner Text */}
          <div className="text-right">
            <div className="text-sm text-gray-400 font-light italic">
              Learner • Artist • Dreamer
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}