import { useState, useEffect } from 'react';

export default function HeroPage({ setActiveTab }) {
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [entropyProgress, setEntropyProgress] = useState(0);

  useEffect(() => {
    const logs = [
      'SYS_INIT: Booting Cryptographic Module [Z26]...',
      'SYS_STAT: Checking Bipartite Graph structures... OK',
      'ALGO_LOAD: Monoalphabetic Substitution mapping active.',
      'KEY_SPACE: 26! (approx 4.03 x 10^26 permutations)',
      'SECURITY_LEVEL: Basic Security - Frequency Analysis Vulnerable',
      'SYS_READY: Ready for data encryption and payload recovery.'
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setTerminalLogs(prev => [...prev, `[+] ${logs[currentLogIndex]}`]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
      }
    }, 450);

    const progressInterval = setInterval(() => {
      setEntropyProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 5;
      });
    }, 80);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="min-h-screen gradient-bg cyber-grid relative pt-24 pb-12 px-4 overflow-hidden">
      {/* Scanline overlay */}
      <div className="absolute inset-0 scanline opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        <div className="lg:col-span-7 space-y-8">
          
          <div className="text-left space-y-4">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-white">
              SISTEM <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent text-glow-emerald">
                PENGAMANAN DATA
              </span>
            </h1>
            
            <p className="text-slate-400 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              Modul kriptografi simetris berbasis <strong className="text-emerald-400 font-medium">Simple Substitution Cipher</strong> untuk melindungi kerahasiaan payload data teks dengan memetakan 26 alfabet latin secara acak.
            </p>
          </div>

          {/* Premium Tech Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { id: 'enkripsi', title: 'ENCRYPT', desc: 'Secure data payload with random/custom key permutation', icon: '🔒', color: 'emerald', codeName: 'ENC_ENGINE_01' },
              { id: 'dekripsi', title: 'DECRYPT', desc: 'Restore encrypted ciphertext back to plaintext original state', icon: '🔓', color: 'teal', codeName: 'DEC_ENGINE_02' },
              { id: 'analisis', title: 'ANALYZE', desc: 'Assess cipher strength and frequency analysis vulnerabilities', icon: '📊', color: 'amber', codeName: 'SEC_AUDIT_03' }
            ].map((card) => (
              <button
                key={card.id}
                onClick={() => setActiveTab(card.id)}
                className={`cyber-card${card.color !== 'emerald' ? '-' + card.color : ''} p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] cursor-pointer corner-decor group flex flex-col justify-between h-48
                  ${card.color === 'emerald' ? 'hover:border-emerald-400/50 hover:glow-emerald' : 
                    card.color === 'teal' ? 'hover:border-teal-400/50 hover:glow-teal' : 'hover:border-amber-400/50 hover:glow-amber'}`}
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-2xl">{card.icon}</span>
                    <span className="font-tech text-[10px] text-slate-500 tracking-wider font-semibold">{card.codeName}</span>
                  </div>
                  <h3 className={`font-tech font-bold text-lg tracking-wide uppercase ${
                    card.color === 'emerald' ? 'text-emerald-400' : 
                    card.color === 'teal' ? 'text-teal-400' : 'text-amber-400'
                  }`}>
                    {card.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed line-clamp-3">
                    {card.desc}
                  </p>
                </div>
                <div className={`text-[10px] font-tech font-bold uppercase tracking-wider mt-4 flex items-center gap-1
                  ${card.color === 'emerald' ? 'text-emerald-400' : 
                    card.color === 'teal' ? 'text-teal-400' : 'text-amber-400'}`}>
                  INITIALIZE PROCESS <span className="group-hover:translate-x-1.5 transition-transform">→</span>
                </div>
              </button>
            ))}
          </div>

          {/* Quick System specs */}
          <div className="cyber-card p-4 border-slate-800 bg-slate-950/40">
            <h4 className="font-tech text-xs text-slate-500 uppercase tracking-widest mb-3">System Specifications</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-tech">
              <div>
                <span className="text-slate-500 block">ALGORITHM</span>
                <span className="text-white font-medium">Substitution Z26</span>
              </div>
              <div>
                <span className="text-slate-500 block">KEY TYPE</span>
                <span className="text-white font-medium">Monoalphabetic</span>
              </div>
              <div>
                <span className="text-slate-500 block">KEYS SPACE</span>
                <span className="text-emerald-400 font-medium">26! (Permutations)</span>
              </div>
              <div>
                <span className="text-slate-500 block">INTEGRITY CHECK</span>
                <span className="text-teal-400 font-medium">INDEX COINCIDENCE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: High-Tech Security Console & Live Feed */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Security Status Console */}
          <div className="cyber-card p-6 border-emerald-500/20 glow-emerald relative">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-emerald-500/10">
              <div className="flex items-center gap-2">
                <span className="status-blinker"></span>
                <h3 className="font-tech text-sm font-bold tracking-widest text-emerald-400">SECURE CONSOLE FEED</h3>
              </div>
              <span className="font-tech text-[10px] text-slate-500">SYS_OPERATIONAL</span>
            </div>

            {/* Simulated terminal screen */}
            <div className="bg-black/80 border border-emerald-500/10 rounded p-4 h-64 font-tech text-xs text-emerald-400/90 overflow-y-auto space-y-2 select-none scrollbar-thin">
              {terminalLogs.map((log, index) => (
                <div key={index} className="leading-relaxed whitespace-pre-wrap font-mono text-[11px]">
                  {log}
                </div>
              ))}
              <div className="leading-relaxed">
                <span>[+] Monitoring active process...</span>
                <span className="terminal-cursor"></span>
              </div>
            </div>

            {/* Live Metrics indicators */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded p-3 text-center">
                <span className="font-tech text-[10px] text-slate-500 block mb-1">KEY SPACE COVERAGE</span>
                <div className="flex items-center justify-center gap-2">
                  <div className="text-xl font-bold font-tech text-emerald-400">88.4 <span className="text-xs font-normal">BITS</span></div>
                </div>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded p-3 text-center">
                <span className="font-tech text-[10px] text-slate-500 block mb-1">ENTROPY RATING</span>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 font-bold font-tech uppercase tracking-wide">WEAK</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Entropy Gauge */}
          <div className="cyber-card p-4 border-slate-800 bg-slate-950/40">
            <div className="flex justify-between items-center mb-2">
              <span className="font-tech text-xs text-slate-400">SECURE INVERSION MATRIX GENERATION</span>
              <span className="font-tech text-xs text-emerald-400">{entropyProgress}%</span>
            </div>
            <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-emerald-500/10">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-300"
                style={{ width: `${entropyProgress}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-tech text-slate-500">
              <span>MATRIX_READY</span>
              <span>CALCULATION_LOAD: LOW</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
