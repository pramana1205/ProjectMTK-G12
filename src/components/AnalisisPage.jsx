import { useState, useMemo, useEffect } from 'react';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DEFAULT_KEY = 'QWERTYUIOPASDFGHJKLZXCVBNM';

const EN_FREQ = {
  E: 12.70, T: 9.06, A: 8.17, O: 7.51, I: 6.97, N: 6.75, S: 6.33,
  H: 6.09, R: 5.99, D: 4.25, L: 4.03, C: 2.78, U: 2.76, M: 2.41,
  W: 2.36, F: 2.23, G: 2.02, Y: 1.97, P: 1.93, B: 1.29, V: 0.98,
  K: 0.77, J: 0.15, X: 0.15, Q: 0.10, Z: 0.07
};

function getFrequency(text) {
  const clean = text.toUpperCase().replace(/[^A-Z]/g, '');
  const freq = {};
  ALPHABET.split('').forEach(c => freq[c] = 0);
  clean.split('').forEach(c => freq[c] = (freq[c] || 0) + 1);
  const total = clean.length || 1;
  return Object.fromEntries(Object.entries(freq).map(([k, v]) => [k, (v / total) * 100]));
}

const BARS_PALETTE = [
  '#10b981', '#059669', '#34d399', '#0d9488', '#0f766e',
  '#14b8a6', '#2563eb', '#3b82f6', '#d97706', '#f59e0b',
];

export default function AnalisisPage() {
  const [text, setText] = useState(() => {
    const saved = localStorage.getItem('cipher_ana_text');
    return saved === 'ITSSG VGKSR' ? '' : (saved || '');
  });
  const [key, setKey] = useState(() => {
    return localStorage.getItem('cipher_ana_key') || DEFAULT_KEY;
  });
  const [keyInput, setKeyInput] = useState(() => {
    return localStorage.getItem('cipher_ana_key') || DEFAULT_KEY;
  });
  const [viewMode, setViewMode] = useState('bar'); // 'bar' or 'table'
  const [importSource, setImportSource] = useState(null); // 'enc', 'dec', or null
  const [keyError, setKeyError] = useState('');

  useEffect(() => {
    localStorage.setItem('cipher_ana_text', text);
  }, [text]);

  useEffect(() => {
    localStorage.setItem('cipher_ana_key', key);
  }, [key]);

  function importFromEncryption() {
    const savedCipher = localStorage.getItem('cipher_enc_ciphertext');
    const savedKey = localStorage.getItem('cipher_enc_key');
    if (savedCipher) setText(savedCipher);
    if (savedKey) {
      setKey(savedKey);
      setKeyInput(savedKey);
    }
    setImportSource('enc');
    setTimeout(() => setImportSource(null), 2000);
  }

  function importFromDecryption() {
    const savedCipher = localStorage.getItem('cipher_dec_ciphertext');
    const savedKey = localStorage.getItem('cipher_dec_key');
    if (savedCipher) setText(savedCipher);
    if (savedKey) {
      setKey(savedKey);
      setKeyInput(savedKey);
    }
    setImportSource('dec');
    setTimeout(() => setImportSource(null), 2000);
  }

  const freq = useMemo(() => getFrequency(text), [text]);
  const maxFreq = useMemo(() => Math.max(...Object.values(freq), 1), [freq]);

  // Key analysis
  const keyAnalysis = useMemo(() => {
    return ALPHABET.split('').map((ch, i) => ({
      plain: ch,
      cipher: key[i] || '?',
      enFreq: EN_FREQ[ch] || 0,
    }));
  }, [key]);

  // Index of Coincidence
  const ic = useMemo(() => {
    const clean = text.toUpperCase().replace(/[^A-Z]/g, '');
    const n = clean.length;
    if (n < 2) return 0;
    const counts = {};
    ALPHABET.split('').forEach(c => counts[c] = 0);
    clean.split('').forEach(c => counts[c]++);
    const sum = Object.values(counts).reduce((acc, c) => acc + c * (c - 1), 0);
    return sum / (n * (n - 1));
  }, [text]);

  function applyKey() {
    const k = keyInput.toUpperCase().trim();
    if (k.length !== 26) { setKeyError('Kunci harus tepat 26 karakter'); return; }
    const unique = new Set(k.split(''));
    if (unique.size !== 26 || !k.split('').every(c => ALPHABET.includes(c))) {
      setKeyError('Kunci harus berisi 26 huruf unik (A-Z)'); return;
    }
    setKey(k);
    setKeyError('');
  }

  return (
    <div className="min-h-screen gradient-bg cyber-grid py-24 px-4 relative">
      <div className="absolute inset-0 scanline opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-6">
        
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pb-4 border-b border-amber-500/20">
          <div className="space-y-1">
            
            <h1 className="text-3xl font-black text-white font-tech tracking-wide uppercase">
              ANALISIS KEAMANAN & <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent text-glow-amber">EVALUASI ENKRIPSI</span>
            </h1>
          </div>

          {/* Quick Stats */}
          <div className="flex gap-4 font-tech text-xs text-slate-500">
            <div>
              <span className="block text-right">AUDIT TARGET</span>
              <span className="text-amber-400 font-bold block text-right">CIPHERTEXT DISTRIBUTION</span>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <span className="block text-right">SECURITY STATUS</span>
              <span className="text-red-400 font-bold block text-right">VULNERABLE (MONO)</span>
            </div>
          </div>
        </div>

        {/* Inputs and Diagnostic Gauges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Textarea intake payload */}
          <div className="lg:col-span-7 cyber-card p-5 corner-decor">
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-tech font-bold text-amber-400 tracking-wider flex items-center gap-2">
                <span>📝</span> CIPHERTEXT FOR DIAGNOSIS
              </label>
              <div className="flex items-center gap-3 text-[10px] font-tech text-slate-500">
                <button
                  onClick={importFromEncryption}
                  className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 transition-colors"
                >
                  {importSource === 'enc' ? '✓ SYNCED ENC' : '📥 IMPOR ENKRIPSI'}
                </button>
                <span>|</span>
                <button
                  onClick={importFromDecryption}
                  className="text-teal-400 hover:text-teal-300 font-bold flex items-center gap-1 transition-colors"
                >
                  {importSource === 'dec' ? '✓ SYNCED DEC' : '📥 IMPOR DEKRIPSI'}
                </button>
                <span>|</span>
                <button onClick={() => setText('')} className="text-red-400 hover:text-red-300 font-bold">CLEAR</button>
              </div>
            </div>
             <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="input ciphertext.."
              rows={4}
              className="w-full bg-black/50 border border-amber-500/20 rounded-lg p-3 text-white font-mono text-sm resize-none focus:outline-none focus:border-amber-400/50 focus:glow-amber transition-all"
            />
          </div>

          {/* IC Meter Dashboard */}
          <div className="lg:col-span-5 cyber-card p-5 corner-decor flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3 pb-1 border-b border-slate-800">
                <span className="text-xs font-tech font-bold text-teal-400 tracking-wider">INDEX OF COINCIDENCE (IC)</span>
                <span className="font-tech text-[9px] text-slate-500">MATH_METRIC: ℤ₂₆</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold font-tech text-white bg-black/50 border border-slate-800 rounded px-3 py-1.5 glow-emerald">{ic.toFixed(4)}</div>
                <div className="text-[11px] font-tech text-slate-400 leading-normal space-y-0.5">
                  <div>• Standard English text: <span className="text-emerald-400">~0.065</span></div>
                  <div>• Randomized dummy text: <span className="text-slate-500">~0.038</span></div>
                  <div className={`font-bold mt-1.5 flex items-center gap-1.5 ${ic > 0.05 ? 'text-red-400' : ic > 0.04 ? 'text-yellow-400' : 'text-emerald-400'}`}>
                    <span className="status-blinker"></span>
                    {ic > 0.05 ? 'HIGH COINCIDENCE: MONOALPHABETIC VULNERABILITY' : ic > 0.04 ? 'MODERATE CORRELATION: SUSPICIOUS' : 'LOW CORRELATION: SECURELY RANDOMIZED'}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-slate-800">
              <div className="flex gap-2">
                <input
                  value={keyInput}
                  onChange={e => setKeyInput(e.target.value.toUpperCase())}
                  maxLength={26}
                  placeholder="Set Kunci Pemetaan..."
                  className="flex-1 bg-black/50 border border-slate-800 rounded px-2 py-1 text-white font-mono text-[10px] tracking-widest focus:outline-none focus:border-amber-500/50"
                />
                <button onClick={applyKey} className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-tech font-bold rounded uppercase hover:bg-amber-500/20">
                  Apply Key
                </button>
              </div>
              {keyError && <p className="text-red-400 font-tech text-[10px] mt-1">⚠️ {keyError}</p>}
            </div>
          </div>
        </div>

        {/* View Toggle Controller */}
        <div className="flex justify-between items-center">
          <div className="flex gap-1 p-0.5 bg-black/40 border border-slate-800 rounded-lg">
            {['bar', 'table'].map(v => (
              <button
                key={v}
                onClick={() => setViewMode(v)}
                className={`px-3 py-1 rounded font-tech text-xs tracking-wider uppercase transition-all
                  ${viewMode === v ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400' : 'text-slate-500 hover:text-white'}`}
              >
                {v === 'bar' ? '📊 Bar Diagram' : '📋 Detailed Database Table'}
              </button>
            ))}
          </div>
          <div className="text-[10px] font-tech text-slate-500 hidden sm:block">TARGET_LANGUAGE: ENGLISH STANDARD</div>
        </div>

        {/* Distribution Graphs & Tables */}
        <div className="cyber-card p-6 corner-decor">
          <h3 className="text-white font-tech font-bold text-xs tracking-wider mb-4 flex items-center gap-2">
            <span>📈</span> FREQUENCY DISTRIBUTION ANALYSIS
          </h3>

          {viewMode === 'bar' ? (
            <div className="space-y-2 max-h-[300px] overflow-y-auto scrollbar-thin pr-2">
              {ALPHABET.split('').sort((a, b) => freq[b] - freq[a]).map((ch, i) => {
                const pct = freq[ch] || 0;
                if (pct === 0) return null;
                const color = BARS_PALETTE[i % BARS_PALETTE.length];
                const plainIdx = key.indexOf(ch);
                const plainOf = plainIdx >= 0 ? ALPHABET[plainIdx] : '?';
                const enPct = EN_FREQ[plainOf] || 0;
                return (
                  <div key={ch} className="flex items-center gap-3">
                    <div className="w-5 text-center font-bold font-tech text-xs text-slate-300">{ch}</div>
                    <div className="flex-1 relative">
                      <div className="h-6 bg-black/60 border border-slate-900 rounded overflow-hidden relative">
                        {/* Reference standard distribution overlay */}
                        <div
                          className="absolute top-0 bottom-0 rounded opacity-25"
                          style={{ width: `${(enPct / 15) * 100}%`, background: '#94a3b8' }}
                        />
                        {/* Ciphertext distribution bar */}
                        <div
                          className="h-full rounded progress-bar flex items-center px-2"
                          style={{ width: `${(pct / maxFreq) * 100}%`, background: color, opacity: 0.8 }}
                        />
                      </div>
                    </div>
                    <div className="w-12 text-right font-tech text-xs font-bold" style={{ color }}>{pct.toFixed(1)}%</div>
                    <div className="w-10 text-right font-tech text-[10px] text-slate-600">{enPct.toFixed(1)}%</div>
                  </div>
                );
              })}
              
              <div className="flex items-center gap-3 mt-4 pt-3 border-t border-slate-800">
                <div className="w-5"></div>
                <div className="flex-1 flex items-center gap-4 text-[10px] font-tech text-slate-500">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-emerald-500 opacity-80"></span>Ciphertext Distribution</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-slate-400 opacity-30"></span>Standard English Target</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full text-xs font-tech">
                <thead>
                  <tr className="border-b border-slate-800 text-left text-slate-500 uppercase tracking-widest">
                    <th className="py-2 px-3">Character</th>
                    <th className="py-2 px-3 text-right">Occurrence</th>
                    <th className="py-2 px-3 text-right">% Ciphertext</th>
                    <th className="py-2 px-3 text-right">% Reference Target</th>
                    <th className="py-2 px-3 text-center">Permutation Key Mapping</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-[11px]">
                  {ALPHABET.split('').sort((a, b) => freq[b] - freq[a]).map(ch => {
                    const pct = freq[ch] || 0;
                    const plainIdx = key.indexOf(ch);
                    const plainOf = plainIdx >= 0 ? ALPHABET[plainIdx] : '?';
                    return (
                      <tr key={ch} className={`border-b border-slate-900 transition-colors hover:bg-slate-900/40 ${pct === 0 ? 'opacity-20' : ''}`}>
                        <td className="py-2 px-3 font-bold text-white">{ch}</td>
                        <td className="py-2 px-3 text-right text-amber-400 font-tech font-bold">{Math.round((pct / 100) * (text.toUpperCase().replace(/[^A-Z]/g, '').length || 1))}</td>
                        <td className="py-2 px-3 text-right text-white font-tech font-bold">{pct.toFixed(2)}%</td>
                        <td className="py-2 px-3 text-right text-slate-400 font-tech">{(EN_FREQ[plainOf] || 0).toFixed(2)}%</td>
                        <td className="py-2 px-3 text-center">
                          <span className="text-emerald-400">{plainOf}</span>
                          <span className="text-slate-600 mx-2">→</span>
                          <span className="text-teal-400">{ch}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Full Interactive Patch Panel Matrix */}
        <div className="cyber-card p-6 corner-decor">
          <h3 className="text-white font-tech font-bold text-xs tracking-wider mb-4 flex items-center gap-2">
            <span>🗝️</span> SUBSTITUTION MATRIX PATCH PANEL
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-13 gap-2 select-none">
            {keyAnalysis.map(({ plain, cipher, enFreq }) => (
              <div
                key={plain}
                className="group relative bg-black/40 border border-slate-800 rounded p-2 text-center hover:border-emerald-500/40 hover:scale-105 hover:glow-emerald transition-all duration-200 cursor-help"
              >
                <div className="text-xs font-bold font-mono text-emerald-400">{plain}</div>
                <div className="text-[9px] text-slate-600 my-0.5">↓</div>
                <div className="text-xs font-bold font-mono text-teal-400">{cipher}</div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[9px] font-tech tracking-wider uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                  <span className="text-slate-500">REF FREQ: </span>
                  <span className="text-emerald-400">{enFreq.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
