

const tabs = [
  { id: 'home', label: 'Beranda', icon: '🏠' },
  { id: 'enkripsi', label: 'Enkripsi', icon: '🔒' },
  { id: 'dekripsi', label: 'Dekripsi', icon: '🔓' },
  { id: 'analisis', label: 'Analisis', icon: '📊' },
];

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-b border-white/10"
         style={{ background: 'rgba(9,13,22,0.85)', backdropFilter: 'blur(20px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-lg font-bold shadow-lg">
              🔐
            </div>
            <div>
              <div className="text-sm font-bold text-white leading-tight">Pengamanan Data</div>
              <div className="text-xs text-emerald-400 leading-tight">Kriptografi Substitusi · Kelompok 2</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative nav-item px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1.5
                  ${activeTab === tab.id
                    ? 'text-white bg-emerald-500/10 border border-emerald-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile tabs - scroll */}
          <div className="md:hidden flex items-center gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-shrink-0 px-2 py-1.5 rounded-lg text-xs font-medium transition-all
                  ${activeTab === tab.id ? 'text-white bg-emerald-500/20' : 'text-slate-400'}`}
              >
                {tab.icon}
              </button>
            ))}
          </div>

          {/* Badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-xs text-emerald-300 font-medium">Sistem Pengamanan Data</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
