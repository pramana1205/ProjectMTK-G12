import { useState, useMemo, useEffect } from 'react';

// Default key: random permutation of alphabet
const DEFAULT_KEY = 'QWERTYUIOPASDFGHJKLZXCVBNM';
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function generateRandomKey() {
  const arr = ALPHABET.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join('');
}

function encrypt(plaintext, key, options) {
  let text = plaintext;
  if (options.uppercaseOnly) {
    text = text.toUpperCase();
  }
  if (options.filterNonLetters) {
    text = text.replace(/[^A-Za-z]/g, '');
  }
  return text.split('').map(ch => {
    const isLower = ch >= 'a' && ch <= 'z';
    const upperCh = ch.toUpperCase();
    const idx = ALPHABET.indexOf(upperCh);
    if (idx >= 0) {
      const targetCh = key[idx];
      return isLower ? targetCh.toLowerCase() : targetCh;
    }
    return ch;
  }).join('');
}

function SubstitutionTable({ plainAlpha, cipherAlpha, highlightIdx, onHoverCell }) {
  return (
    <div className="overflow-x-auto select-none scrollbar-thin pb-2">
      <div className="min-w-max">
        {/* Plain row */}
        <div className="flex items-center gap-1 mb-1">
          <div className="w-20 text-[10px] text-slate-500 font-tech uppercase font-semibold flex-shrink-0 text-right pr-3">Plaintext</div>
          {plainAlpha.split('').map((ch, i) => (
            <div
              key={i}
              onMouseEnter={() => onHoverCell(i)}
              onMouseLeave={() => onHoverCell(null)}
              className={`w-7 h-7 flex items-center justify-center rounded text-xs font-bold font-mono border transition-all duration-200 cursor-help
                ${highlightIdx === i
                  ? 'bg-emerald-500 border-emerald-400 text-white scale-110 shadow-lg glow-emerald char-active'
                  : 'key-cell-plain text-emerald-300 hover:border-emerald-500/50 hover:bg-emerald-500/5'}`}
            >
              {ch}
            </div>
          ))}
        </div>
        {/* Arrow row */}
        <div className="flex items-center gap-1 mb-1">
          <div className="w-20 flex-shrink-0"></div>
          {plainAlpha.split('').map((_, i) => (
            <div key={i} className={`w-7 flex justify-center transition-all ${highlightIdx === i ? 'text-amber-400 scale-125' : 'text-slate-800'}`}>
              <span className="text-[10px] font-bold">↓</span>
            </div>
          ))}
        </div>
        {/* Cipher row */}
        <div className="flex items-center gap-1">
          <div className="w-20 text-[10px] text-slate-500 font-tech uppercase font-semibold flex-shrink-0 text-right pr-3">Ciphertext</div>
          {cipherAlpha.split('').map((ch, i) => (
            <div
              key={i}
              onMouseEnter={() => onHoverCell(i)}
              onMouseLeave={() => onHoverCell(null)}
              className={`w-7 h-7 flex items-center justify-center rounded text-xs font-bold font-mono border transition-all duration-200 cursor-help
                ${highlightIdx === i
                  ? 'bg-teal-500 border-teal-400 text-white scale-110 shadow-lg glow-teal'
                  : 'key-cell-cipher text-teal-300 hover:border-teal-500/50 hover:bg-teal-500/5'}`}
            >
              {ch}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EnkripsiPage() {
  const [plaintext, setPlaintext] = useState(() => {
    const saved = localStorage.getItem('cipher_enc_plaintext');
    return saved === 'HELLO WORLD' ? '' : (saved || '');
  });
  const [key, setKey] = useState(() => {
    return localStorage.getItem('cipher_enc_key') || DEFAULT_KEY;
  });
  const [keyInput, setKeyInput] = useState(() => {
    return localStorage.getItem('cipher_enc_key') || DEFAULT_KEY;
  });
  const [keyError, setKeyError] = useState('');
  const [highlightIdx, setHighlightIdx] = useState(null);
  const [copied, setCopied] = useState(false);
  
  // Custom pipeline options
  const [options, setOptions] = useState({
    uppercaseOnly: true,
    filterNonLetters: false
  });

  const ciphertext = useMemo(() => encrypt(plaintext, key, options), [plaintext, key, options]);

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem('cipher_enc_plaintext', plaintext);
  }, [plaintext]);

  useEffect(() => {
    localStorage.setItem('cipher_enc_key', key);
  }, [key]);

  useEffect(() => {
    localStorage.setItem('cipher_enc_ciphertext', ciphertext);
  }, [ciphertext]);

  // Step-by-step breakdown
  const steps = useMemo(() => {
    let text = plaintext;
    if (options.uppercaseOnly) {
      text = text.toUpperCase();
    }
    if (options.filterNonLetters) {
      text = text.replace(/[^A-Za-z]/g, '');
    }
    return text.split('').map(ch => {
      const isLower = ch >= 'a' && ch <= 'z';
      const upperCh = ch.toUpperCase();
      const idx = ALPHABET.indexOf(upperCh);
      if (idx < 0) return { plain: ch, cipher: ch, idx: null, isLetter: false };
      const targetCh = key[idx];
      const cipherChar = isLower ? targetCh.toLowerCase() : targetCh;
      return { plain: ch, cipher: cipherChar, idx, isLetter: true };
    });
  }, [plaintext, key, options]);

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

  function copyResult() {
    navigator.clipboard.writeText(ciphertext);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen gradient-bg cyber-grid py-24 px-4 relative">
      <div className="absolute inset-0 scanline opacity-20 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Console Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pb-4 border-b border-emerald-500/20">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-white font-tech tracking-wide uppercase">
              MESIN <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent text-glow-emerald">ENKRIPSI DATA</span>
            </h1>
          </div>
          
          {/* Quick Stats */}
          <div className="flex gap-4 font-tech text-xs text-slate-500">
            <div>
              <span className="block text-right">PAYLOAD ENCODING</span>
              <span className="text-emerald-400 font-bold block text-right">Z26 SUBSTITUTION</span>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <span className="block text-right">INTEGRITY CHECK</span>
              <span className="text-teal-400 font-bold block text-right">CLEAN / ENCRYPTED</span>
            </div>
          </div>
        </div>

        {/* Unified Cyber Console Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left panel: Inputs, Keys, Options (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Input Payload Console */}
            <div className="cyber-card p-5 corner-decor relative">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-tech font-bold text-emerald-400 tracking-wider flex items-center gap-2">
                  <span>📝</span> DATA INPUT PAYLOAD
                </label>
                <div className="flex items-center gap-3 text-[10px] font-tech text-slate-500">
                  <span>LENGTH: {plaintext.length} CHARS</span>
                  <button onClick={() => setPlaintext('')} className="text-red-400 hover:text-red-300 font-bold">CLEAR</button>
                </div>
              </div>
              <textarea
                value={plaintext}
                onChange={e => setPlaintext(e.target.value)}
                placeholder="input text.."
                rows={5}
                className="w-full bg-black/50 border border-emerald-500/20 rounded-lg p-3 text-white font-mono text-sm focus:outline-none focus:border-emerald-400/50 focus:glow-emerald transition-all resize-none placeholder-slate-600"
              />
              
              {/* Encoding Options */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap gap-4 text-xs font-tech text-slate-400">
                <span className="text-slate-500 self-center">FILTERS:</span>
                <label className="flex items-center gap-1.5 cursor-pointer hover:text-white select-none">
                  <input
                    type="checkbox"
                    checked={options.uppercaseOnly}
                    onChange={e => setOptions(prev => ({ ...prev, uppercaseOnly: e.target.checked }))}
                    className="accent-emerald-500 rounded bg-slate-900 border-slate-700"
                  />
                  FORCE UPPERCASE (P=f(A-Z))
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer hover:text-white select-none">
                  <input
                    type="checkbox"
                    checked={options.filterNonLetters}
                    onChange={e => setOptions(prev => ({ ...prev, filterNonLetters: e.target.checked }))}
                    className="accent-emerald-500 rounded bg-slate-900 border-slate-700"
                  />
                  REMOVE SYMBOLS & SPACES
                </label>
              </div>
            </div>

            {/* Substitution Key Generator Panel */}
            <div className="cyber-card p-5 corner-decor">
              <div className="flex items-center justify-between gap-4 mb-4 pb-2 border-b border-slate-800">
                <h3 className="text-white font-tech font-bold text-xs tracking-wider flex items-center gap-2">
                  <span>🔑</span> ENCRYPTION KEY MATRIX [Z26]
                </h3>
                <button
                  onClick={() => { const k = generateRandomKey(); setKeyInput(k); setKey(k); setKeyError(''); }}
                  className="text-[10px] font-tech font-bold px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 hover:border-amber-400 transition-all uppercase"
                >
                  🎲 Generate Random Permutation
                </button>
              </div>

              <div className="flex gap-2 mb-3">
                <input
                  value={keyInput}
                  onChange={e => setKeyInput(e.target.value.toUpperCase())}
                  maxLength={26}
                  placeholder="Masukkan 26 karakter alfabet unik..."
                  className="flex-1 bg-black/50 border border-emerald-500/25 rounded-lg px-3 py-2 text-white font-mono text-xs tracking-widest focus:outline-none focus:border-emerald-400/50"
                />
                <button
                  onClick={applyKey}
                  className="px-4 py-2 font-tech font-bold text-xs bg-emerald-600 border border-emerald-500 rounded-lg text-white hover:bg-emerald-500 hover:glow-emerald transition-all uppercase"
                >
                  Apply Key
                </button>
              </div>
              {keyError && <p className="text-red-400 font-tech text-xs mb-3">⚠️ ERROR: {keyError}</p>}

              {/* Substitution matrix table */}
              <div className="bg-black/60 border border-slate-900 rounded-lg p-3">
                <SubstitutionTable plainAlpha={ALPHABET} cipherAlpha={key} highlightIdx={highlightIdx} onHoverCell={(idx) => setHighlightIdx(idx)} />
              </div>
            </div>
          </div>

          {/* Right panel: Output Ciphertext, Step Visuals (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Output Secure Vault */}
            <div className="cyber-card-teal p-5 corner-decor relative flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-tech font-bold text-teal-400 tracking-wider flex items-center gap-2">
                    <span>🔒</span> SECURE CIPHERTEXT OUTPUT
                  </label>
                  <span className="status-blinker-orange"></span>
                </div>
                <div className="w-full bg-black/50 border border-teal-500/20 rounded-lg p-3 text-teal-300 font-mono text-sm break-all leading-relaxed min-h-[110px] select-all">
                  {ciphertext || <span className="text-slate-600 italic">Waiting for input payload...</span>}
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-800">
                <span className="text-[10px] font-tech text-slate-500 uppercase">STATUS: DATA_ENCRYPTED</span>
                <button
                  onClick={copyResult}
                  className="font-tech font-bold text-xs px-3 py-1.5 rounded bg-teal-500/10 border border-teal-500/30 text-teal-400 hover:bg-teal-500/20 hover:border-teal-400 transition-all uppercase"
                >
                  {copied ? '✅ COPIED PAYLOAD' : '📋 COPY CIPHERTEXT'}
                </button>
              </div>
            </div>

            {/* Interactive Step-by-Step Analyzer */}
            <div className="cyber-card p-5 corner-decor">
              <h3 className="text-white font-tech font-bold text-xs tracking-wider mb-3 flex items-center gap-2">
                <span>⚡</span> LIVE PIPELINE SUBSTITUTOR
              </h3>
              
              <div className="bg-black/60 border border-slate-900 rounded-lg p-3 h-[125px] overflow-y-auto scrollbar-thin">
                <div className="flex flex-wrap gap-1.5">
                  {steps.map((step, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center cursor-help group"
                      onMouseEnter={() => setHighlightIdx(step.idx)}
                      onMouseLeave={() => setHighlightIdx(null)}
                    >
                      <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold font-mono border transition-all duration-200
                        ${step.isLetter ? (highlightIdx === step.idx ? 'step-active' : 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300') : 'bg-slate-900 border-slate-800 text-slate-600'}`}>
                        {step.plain}
                      </div>
                      {step.isLetter && <span className="text-[9px] text-amber-500/70 select-none">↓</span>}
                      {!step.isLetter && <span className="text-[9px] text-slate-800 select-none">·</span>}
                      <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold font-mono border transition-all duration-200
                        ${step.isLetter ? (highlightIdx === step.idx ? 'step-active border-teal-400' : 'bg-teal-500/5 border-teal-500/20 text-teal-300') : 'bg-slate-900 border-slate-800 text-slate-600'}`}>
                        {step.cipher}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[10px] font-tech text-slate-500 mt-2 italic">Hover character to trace its direct substitution mapping above</p>
            </div>
            
          </div>

        </div>

      </div>
    </div>
  );
}
