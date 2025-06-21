// src/components/Calculator.jsx
import React, { useCallback, useMemo, useState } from 'react';

/** KeyButton – reusable square button (uniform color) */
function KeyButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-gray-700 hover:bg-gray-600 text-white font-medium text-xl rounded-lg aspect-square flex items-center justify-center"
    >
      {label}
    </button>
  );
}

/** Display – shows last operation and current Life Points */
function Display({ lastOp, value }) {
  return (
    <div className="p-4 border-b border-gray-700">
      <div className="text-gray-400 text-sm h-5 truncate">{lastOp}</div>
      <div className="text-white text-right text-4xl font-semibold truncate">{value}</div>
    </div>
  );
}

export default function Calculator() {
  /* -------------------------------------------------------------------------- */
  /* State                                                                      */
  /* -------------------------------------------------------------------------- */
  const [lp, setLp] = useState(8000);
  const [buffer, setBuffer] = useState('');
  const [pendingOp, setPendingOp] = useState(null); // '+' | '-' | null
  const [lastOp, setLastOp] = useState('');

  /* -------------------------------------------------------------------------- */
  /* Helpers                                                                    */
  /* -------------------------------------------------------------------------- */
  const flushBuffer = useCallback(() => {
    if (!buffer) return 0;
    const val = parseInt(buffer, 10);
    setBuffer('');
    return val;
  }, [buffer]);

  const applyPending = useCallback((operand) => {
    if (!pendingOp) return;
    const start = lp;
    const result = pendingOp === '+' ? start + operand : start - operand;
    setLastOp(`${start} ${pendingOp} ${operand} = ${result}`);
    setLp(Math.max(result, 0));
  }, [lp, pendingOp]);

  /* -------------------------------------------------------------------------- */
  /* Handlers                                                                   */
  /* -------------------------------------------------------------------------- */
  const handleDigit = useCallback((d) => {
    setBuffer(prev => (prev === '0' ? d : prev + d));
  }, []);

  const handleBack = useCallback(() => {
    setBuffer(prev => (prev.length > 1 ? prev.slice(0, -1) : ''));
  }, []);

  const handleOperator = useCallback((op) => {
    const operand = flushBuffer();
    if (operand) applyPending(operand);
    // Show immediate feedback so user can confirm operator
    const baseVal = operand ? (pendingOp ? lp : parseInt(lp) + 0) : lp;
    setLastOp(`${baseVal} ${op}`);
    setPendingOp(op);
  }, [flushBuffer, applyPending, lp, pendingOp]);

  const handleEquals = useCallback(() => {
    const operand = flushBuffer();
    if (operand || pendingOp) {
      applyPending(operand);
      setPendingOp(null);
    }
  }, [flushBuffer, applyPending, pendingOp]);

  const presetHandler = useCallback((delta, label) => {
    setLp(prev => {
      const next = Math.max(prev - delta, 0);
      setLastOp(`${label}: ${prev} - ${delta} = ${next}`);
      return next;
    });
  }, []);

  /* -------------------------------------------------------------------------- */
  /* Derived                                                                    */
  /* -------------------------------------------------------------------------- */
  const displayValue = buffer || String(lp);

  const keypadRows = useMemo(() => ([
    ['1', '2', '3', '←'],
    ['4', '5', '6', '+'],
    ['7', '8', '9', '-'],
    ['0', '00', '000', '='],
  ]), []);

  const presets = useMemo(() => ([
    { label: 'A', delta: 300 },
    { label: 'B', delta: 300 },
    { label: 'C', delta: 300 },
    { label: 'D', delta: 300 },
    { label: 'E', delta: 900 },
    { label: 'F', delta: 900 },
    { label: 'G', delta: 900 },
  ]), []);

  /* -------------------------------------------------------------------------- */
  /* Render                                                                     */
  /* -------------------------------------------------------------------------- */
  return (
    <div className="w-full max-w-sm space-y-6">
      {/* Calculator */}
      <div className="bg-gray-800 rounded-xl shadow-lg">
        <Display lastOp={lastOp} value={displayValue} />

        <div className="p-4 space-y-2">
          {keypadRows.map((row, r) => (
            <div key={r} className="grid grid-cols-4 gap-2">
              {row.map((k) => {
                if (/^\d+$/.test(k)) return <KeyButton key={k} label={k} onClick={() => handleDigit(k)} />;
                if (k === '←') return <KeyButton key={k} label={k} onClick={handleBack} />;
                if (['+', '-'].includes(k)) return <KeyButton key={k} label={k} onClick={() => handleOperator(k)} />;
                return <KeyButton key={k} label={k} onClick={handleEquals} />;
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Presets */}
      <div className="bg-gray-800 rounded-xl shadow-lg p-4">
        <div className="grid grid-cols-3 gap-2">
          {presets.map(({ label, delta }) => (
            <KeyButton key={label} label={label} onClick={() => presetHandler(delta, label)} />
          ))}
        </div>
      </div>
    </div>
  );
}
