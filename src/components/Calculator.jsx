// src/components/Calculator.jsx
import React, { useCallback, useMemo, useState } from 'react';

/** Generic square button (uniform color) */
function KeyButton({ label, onClick, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`bg-gray-700 text-white font-medium text-xl rounded-lg aspect-square flex items-center justify-center ${
        disabled ? 'opacity-40 pointer-events-none' : 'hover:bg-gray-600'
      }`}
    >
      {label}
    </button>
  );
}

/** Display panel */
function Display({ lastOp, value }) {
  return (
    <div className="p-4 border-b border-gray-700">
      <div className="text-gray-400 text-sm h-5 truncate">{lastOp}</div>
      <div className="text-white text-right text-4xl font-semibold truncate">{value}</div>
    </div>
  );
}

export default function Calculator() {
  /* State */
  const [lp, setLp] = useState(8000);
  const [buffer, setBuffer] = useState('');
  const [pendingOp, setPendingOp] = useState(null);
  const [lastOp, setLastOp] = useState('');
  const [history, setHistory] = useState([]);
  const [disabledPresets, setDisabledPresets] = useState(new Set());
  const [presetHistory, setPresetHistory] = useState([]);

  /* Helpers */
  const pushHistory = useCallback(prev => setHistory(h => [...h, prev]), []);

  const flushBuffer = useCallback(() => {
    if (!buffer) return 0;
    const val = parseInt(buffer, 10);
    setBuffer('');
    return val;
  }, [buffer]);

  const applyPending = useCallback(
    operand => {
      if (!pendingOp) return;
      const start = lp;
      const result = pendingOp === '+' ? start + operand : start - operand;
      pushHistory(start);
      setLastOp(`${start} ${pendingOp} ${operand} = ${result}`);
      setLp(Math.max(result, 0));
    },
    [lp, pendingOp, pushHistory]
  );

  /* Handlers */
  const handleDigit = useCallback(d => setBuffer(prev => (prev === '0' ? d : prev + d)), []);

  const handleBack = useCallback(() => setBuffer(prev => (prev.length > 1 ? prev.slice(0, -1) : '')), []);

  const handleOperator = useCallback(
    op => {
      const operand = flushBuffer();
      if (operand) applyPending(operand);
      setLastOp(`${lp} ${op}`);
      setPendingOp(op);
    },
    [flushBuffer, applyPending, lp]
  );

  const handleEquals = useCallback(() => {
    const operand = flushBuffer();
    if (operand || pendingOp) {
      applyPending(operand);
      setPendingOp(null);
    }
  }, [flushBuffer, applyPending, pendingOp]);

  const presetHandler = useCallback(
    (delta, label) => {
      setLp(prev => {
        const next = Math.max(prev - delta, 0);
        pushHistory(prev);
        setLastOp(`${label}: ${prev} - ${delta} = ${next}`);
        return next;
      });
      setDisabledPresets(s => new Set([...s, label]));
      setPresetHistory(ph => [...ph, label]);
    },
    [pushHistory]
  );

  const undoHandler = useCallback(() => {
    setHistory(h => {
      if (h.length === 0) return h;
      const current = lp;
      const hCopy = [...h];
      const prev = hCopy.pop();
      setLp(prev);
      setLastOp(`Undo: ${current} → ${prev}`);
      return hCopy;
    });
    setPendingOp(null);
    setBuffer('');
    setPresetHistory(ph => {
      if (ph.length === 0) return ph;
      const phCopy = [...ph];
      const lastLabel = phCopy.pop();
      setDisabledPresets(s => {
        const newSet = new Set(s);
        newSet.delete(lastLabel);
        return newSet;
      });
      return phCopy;
    });
  }, [lp]);

  const resetHandler = useCallback(() => {
    pushHistory(lp);
    setLp(8000);
    setBuffer('');
    setPendingOp(null);
    setLastOp('Reset → 8000');
    // also re-enable all presets
    setDisabledPresets(new Set());
    setPresetHistory([]);
  }, [lp, pushHistory]);

  const resetPresetsHandler = useCallback(() => {
    setDisabledPresets(new Set());
    setPresetHistory([]);
    setLastOp('Presets re‑enabled');
  }, []);

  /* Derived */
  const displayValue = buffer || String(lp);
  const digitsDisabled = pendingOp === null;

  const keypadRows = useMemo(
    () => [
      ['1', '2', '3', '←'],
      ['4', '5', '6', '+'],
      ['7', '8', '9', '-'],
      ['0', '00', '000', '='],
    ],
    []
  );

  const presets = useMemo(
    () => [
      { label: 'Dormouse', delta: 300 },
      { label: 'Rabbit', delta: 300 },
      { label: 'Cheesy', delta: 300 },
      { label: 'Hare', delta: 300 },
      { label: 'Ransom', delta: 900 },
      { label: 'Binder', delta: 900 },
      { label: 'Crypter', delta: 900 },
    ],
    []
  );

  /* Render */
  return (
    <div className="w-full max-w-sm space-y-6">
      {/* Calculator Card */}
      <div className="bg-gray-800 rounded-xl shadow-lg">
        <Display lastOp={lastOp} value={displayValue} />
        <div className="p-4 space-y-2">
          {keypadRows.map((row, r) => (
            <div key={r} className="grid grid-cols-4 gap-2">
              {row.map(k => {
                if (/^\d+$/.test(k))
                  return (
                    <KeyButton
                      key={k}
                      label={k}
                      disabled={digitsDisabled}
                      onClick={() => handleDigit(k)}
                    />
                  );
                if (k === '←')
                  return (
                    <KeyButton
                      key={k}
                      label={k}
                      disabled={buffer === ''}
                      onClick={handleBack}
                    />
                  );
                if (['+', '-'].includes(k))
                  return (
                    <KeyButton key={k} label={k} onClick={() => handleOperator(k)} />
                  );
                return <KeyButton key={k} label={k} onClick={handleEquals} />;
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Preset Card */}
      <div className="bg-gray-800 rounded-xl shadow-lg p-4 space-y-2">
        <div className="grid grid-cols-3 gap-2">
          {presets.map(({ label, delta }) => (
            <KeyButton
              key={label}
              label={label}
              disabled={disabledPresets.has(label)}
              onClick={() => presetHandler(delta, label)}
            />
          ))}
          <KeyButton label="Reset T" onClick={resetPresetsHandler} />
        </div>
      </div>

      {/* Undo & Reset Card */}
      <div className="bg-gray-800 rounded-xl shadow-lg p-4 flex justify-center gap-4">
        <KeyButton label="Undo" onClick={undoHandler} />
        <KeyButton label="Reset" onClick={resetHandler} />
      </div>
    </div>
  );
}
