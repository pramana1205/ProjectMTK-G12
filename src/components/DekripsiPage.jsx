import { useState, useMemo, useEffect } from 'react';

const DEFAULT_KEY = 'QWERTYUIOPASDFGHJKLZXCVBNM';
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function decrypt(ciphertext, key) {
  return ciphertext.split('').map(ch => {
    const isLower = ch >= 'a' && ch <= 'z';
    const upperCh = ch.toUpperCase();
    const idx = key.indexOf(upperCh);
    if (idx >= 0) {
      const targetCh = ALPHABET[idx];
      return isLower ? targetCh.toLowerCase() : targetCh;
    }
    return ch;
  }).join('');
}

export default function DekripsiPage() {
  const [ciphertext, setCiphertext] = useState(() => {
    const saved = localStorage.getItem('cipher_dec_ciphertext');
    return saved === 'ITSSG VGKSR' ? '' : (saved || '');
  });
  const [key, setKey] = useState(() => {
    return localStorage.getItem('cipher_dec_key') || DEFAULT_KEY;
  });
  const [keyInput, setKeyInput] = useState(() => {
    return localStorage.getItem('cipher_dec_key') || DEFAULT_KEY;
  });
  const [keyError, setKeyError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showInverse, setShowInverse] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(null);
  const [importSuccess, setImportSuccess] = useState(false);

  // Auto-save Decryption states
  useEffect(() => {
    localStorage.setItem('cipher_dec_ciphertext', ciphertext);
  }, [ciphertext]);

  useEffect(() => {
    localStorage.setItem('cipher_dec_key', key);
  }, [key]);

  function importFromEncryption() {
    const savedCipher = localStorage.getItem('cipher_enc_ciphertext');
    const savedKey = localStorage.getItem('cipher_enc_key');
    if (savedCipher) {
      setCiphertext(savedCipher);
    }
    if (savedKey) {
      setKey(savedKey);
      setKeyInput(savedKey);
    }
    setImportSuccess(true);
    setTimeout(() => setImportSuccess(false), 2000);
  }

  // Inverse key computation
  const inverseKey = useMemo(() => {
    const result = new Array(26).fill('');
    key.split('').forEach((ch, i) => {
      const j = ALPHABET.indexOf(ch);
      result[j] = ALPHABET[i];
    });
    return result.join('');
  }, [key]);

  const plaintext = useMemo(() => decrypt(ciphertext, key), [ciphertext, key]);

  const steps = useMemo(() => {
    return ciphertext.split('').map(ch => {
      const isLower = ch >= 'a' && ch <= 'z';
      const upperCh = ch.toUpperCase();
      const idx = key.indexOf(upperCh);
      if (idx < 0) return { cipher: ch, plain: ch, idx: null, isLetter: false };
      const targetCh = ALPHABET[idx];
      const plainChar = isLower ? targetCh.toLowerCase() : targetCh;
      return { cipher: ch, plain: plainChar, idx, isLetter: true };
    });
  }, [ciphertext, key]);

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
    navigator.clipboard.writeText(plaintext);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const displayKey = showInverse ? inverseKey : key;
  const displayAlpha = showInverse ? key : ALPHABET;

  return (
    <div className="min-h-screen gradient-bg cyber-grid py-24 px-4 relative">
      <div className="absolute inset-0 scanline opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-6">

        {/* Console Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pb-4 border-b border-teal-500/20">
          <div className="space-y-1">
            
            <h1 className="text-3xl font-black text-white font-tech tracking-wide uppercase">
              MESIN <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent text-glow-teal">DEKRIPSI DATA</span>
            </h1>
          </div>

          {/* Quick Stats */}
          <div className="flex gap-4 font-tech text-xs text-slate-500">
            <div>
              <span className="block text-right">PAYLOAD INTAKE</span>
              <span className="text-teal-400 font-bold block text-right">SECURE CIPHERTEXT</span>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <span className="block text-right">RECOVERY STATUS</span>
              <span className="text-emerald-400 font-bold block text-right">COMPLETED</span>
            </div>
          </div>
        </div>

        {/* Unified Cyber Console Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left panel: Inputs, Keys, Options (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">

            {/* Ciphertext Intake Console */}
            <div className="cyber-card-teal p-5 corner-decor relative">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-tech font-bold text-teal-400 tracking-wider flex items-center gap-2">
                  <span>🔒</span> DATA CIPHERTEXT INTAKE
                </label>
                <div className="flex items-center gap-3 text-[10px] font-tech text-slate-500">
                  <button
                    onClick={importFromEncryption}
                    className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 transition-colors"
                  >
                    {importSuccess ? '✓ SYNCED' : '📥 IMPOR DARI ENKRIPSI'}
                  </button>
                  <span>|</span>
                  <span>LENGTH: {ciphertext.length} CHARS</span>
                  <span>|</span>
                  <button onClick={() => setCiphertext('')} className="text-red-400 hover:text-red-300 font-bold">CLEAR</button>
                </div>
              </div>
              <textarea
                value={ciphertext}
                onChange={e => setCiphertext(e.target.value)}
                placeholder="input ciphertext.."
                rows={5}
                className="w-full bg-black/50 border border-teal-500/20 rounded-lg p-3 text-teal-300 font-mono text-sm focus:outline-none focus:border-teal-400/50 focus:glow-teal transition-all resize-none placeholder-slate-600 tracking-wider"
              />
            </div>

            {/* Decryption Key Matrix Panel */}
            <div className="cyber-card p-5 corner-decor">
              <div className="flex items-center justify-between gap-4 mb-4 pb-2 border-b border-slate-800">
                <h3 className="text-white font-tech font-bold text-xs tracking-wider flex items-center gap-2">
                  <span>🔑</span> CORRESPONDING MATRIX KEY
                </h3>
                <button
                  onClick={() => setShowInverse(!showInverse)}
                  className={`text-[10px] font-tech font-bold px-3 py-1 rounded transition-all uppercase border
                    ${showInverse ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' : 'bg-slate-700/20 border-slate-600 text-slate-400 hover:border-amber-500/30'}`}
                >
                  {showInverse ? '🔄 View Standard Key' : '🔄 View Inverse Key (π⁻¹)'}
                </button>
              </div>

              <div className="flex gap-2 mb-3">
                <input
                  value={keyInput}
                  onChange={e => setKeyInput(e.target.value.toUpperCase())}
                  maxLength={26}
                  placeholder="Masukkan kunci enkripsi yang sama..."
                  className="flex-1 bg-black/50 border border-amber-500/20 rounded-lg px-3 py-2 text-white font-mono text-xs tracking-widest focus:outline-none focus:border-amber-400/50"
                />
                <button
                  onClick={applyKey}
                  className="px-5 py-2 font-tech font-bold text-xs bg-teal-600 border border-teal-500 rounded-lg text-white hover:bg-teal-500 hover:glow-teal transition-all uppercase"
                >
                  Terapkan
                </button>
              </div>
              {keyError && <p className="text-red-400 font-tech text-xs mb-3">⚠️ ERROR: {keyError}</p>}

              {/* Inverse table visualization */}
              <div className="bg-black/60 border border-slate-900 rounded-lg p-3">
                <p className="text-[10px] text-slate-500 mb-2 font-tech uppercase tracking-wider">
                  {showInverse ? 'Tabel Invers (Ciphertext → Plaintext)' : 'Tabel Kunci (Plaintext → Ciphertext)'}
                </p>
                <div className="overflow-x-auto select-none scrollbar-thin">
                  <div className="min-w-max">
                    <div className="flex items-center gap-1 mb-1">
                      <div className="w-20 text-[10px] text-slate-500 font-tech uppercase font-semibold flex-shrink-0 text-right pr-3">
                        {showInverse ? 'Ciphertext' : 'Plaintext'}
                      </div>
                      {displayAlpha.split('').map((ch, i) => {
                        const originalIdx = showInverse ? key.indexOf(ch) : ALPHABET.indexOf(ch);
                        return (
                          <div
                            key={i}
                            onMouseEnter={() => setHighlightIdx(originalIdx)}
                            onMouseLeave={() => setHighlightIdx(null)}
                            className={`w-7 h-7 flex items-center justify-center rounded text-xs font-bold font-mono border transition-all duration-200 cursor-help
                              ${highlightIdx === originalIdx
                                ? 'bg-teal-500 border-teal-400 text-white scale-110 shadow-lg glow-teal char-active'
                                : 'key-cell-cipher text-teal-300 hover:border-teal-500/50 hover:bg-teal-500/5'}`}
                          >
                            {ch}
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-1 mb-1">
                      <div className="w-20 flex-shrink-0"></div>
                      {ALPHABET.split('').map((_, i) => {
                        const originalIdx = showInverse ? i : i;
                        return (
                          <div key={i} className={`w-7 flex justify-center transition-all ${highlightIdx === originalIdx ? 'text-amber-400 scale-125' : 'text-slate-800'}`}>
                            <span className="text-[10px] font-bold">↓</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-20 text-[10px] text-slate-500 font-tech uppercase font-semibold flex-shrink-0 text-right pr-3">
                        {showInverse ? 'Plaintext' : 'Ciphertext'}
                      </div>
                      {displayKey.split('').map((ch, i) => {
                        const originalIdx = showInverse ? i : i;
                        return (
                          <div
                            key={i}
                            onMouseEnter={() => setHighlightIdx(originalIdx)}
                            onMouseLeave={() => setHighlightIdx(null)}
                            className={`w-7 h-7 flex items-center justify-center rounded text-xs font-bold font-mono border transition-all duration-200 cursor-help
                              ${highlightIdx === originalIdx
                                ? 'bg-emerald-500 border-emerald-400 text-white scale-110 shadow-lg glow-emerald'
                                : 'key-cell-plain text-emerald-300 hover:border-emerald-500/50 hover:bg-emerald-500/5'}`}
                          >
                            {ch}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Output Plaintext, Step Visuals (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">

            {/* Plaintext Recovery Vault */}
            <div className="cyber-card p-5 corner-decor relative flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-tech font-bold text-emerald-400 tracking-wider flex items-center gap-2">
                    <span>🔓</span> RECOVERED PLAINTEXT VAULT
                  </label>
                  <span className="status-blinker"></span>
                </div>
                <div className="w-full bg-black/50 border border-emerald-500/20 rounded-lg p-3 text-emerald-300 font-mono text-sm break-all leading-relaxed min-h-[110px] select-all">
                  {plaintext || <span className="text-slate-600 italic">Waiting for ciphertext intake...</span>}
                </div>
              </div>

              <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-800">
                <span className="text-[10px] font-tech text-slate-500 uppercase">STATUS: DATA_DECRYPTED</span>
                <button
                  onClick={copyResult}
                  className="font-tech font-bold text-xs px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-400 transition-all uppercase"
                >
                  {copied ? '✅ COPIED PAYLOAD' : '📋 COPY PLAINTEXT'}
                </button>
              </div>
            </div>

            {/* Interactive Step-by-Step Analyzer */}
            <div className="cyber-card p-5 corner-decor">
              <h3 className="text-white font-tech font-bold text-xs tracking-wider mb-3 flex items-center gap-2">
                <span>⚡</span> LIVE RECOVERY PIPELINE
              </h3>

              <div className="bg-black/60 border border-slate-900 rounded-lg p-3 h-[125px] overflow-y-auto scrollbar-thin">
                <div className="flex flex-wrap gap-1.5">
                  {steps.map((step, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center cursor-help group"
                      onMouseEnter={() => { if (step.idx !== null) setHighlightIdx(step.idx); }}
                      onMouseLeave={() => setHighlightIdx(null)}
                    >
                      <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold font-mono border transition-all duration-200
                        ${step.isLetter ? (highlightIdx === step.idx ? 'step-active border-teal-400' : 'bg-teal-500/5 border-teal-500/20 text-teal-300') : 'bg-slate-900 border-slate-800 text-slate-600'}`}>
                        {step.cipher}
                      </div>
                      {step.isLetter && <span className="text-[9px] text-amber-500/70 select-none">↓</span>}
                      {!step.isLetter && <span className="text-[9px] text-slate-800 select-none">·</span>}
                      <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold font-mono border transition-all duration-200
                        ${step.isLetter ? (highlightIdx === step.idx ? 'step-active' : 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300') : 'bg-slate-900 border-slate-800 text-slate-600'}`}>
                        {step.plain}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[10px] font-tech text-slate-500 mt-2 italic">Hover character to trace its direct inverse mapping above</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
