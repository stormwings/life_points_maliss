// src/components/Calculator.jsx
import React, { useCallback, useMemo, useState } from 'react';

/**
 * KeyButton – reusable square button used by the calculator keypad.
 * Accepts a `label`, a click handler and an optional `variant` for color-coding.
 */
function KeyButton({ label, onClick, variant = 'default' }) {
  const base = 'text-white font-medium text-xl rounded-lg aspect-square flex items-center justify-center';
  const palettes = {
    default: 'bg-gray-700 hover:bg-gray-600',
    operator: 'bg-yellow-500 hover:bg-yellow-400',
    equals: 'bg-blue-600 hover:bg-blue-500',
    back: 'bg-purple-600 hover:bg-purple-500',
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${palettes[variant]}`}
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

/** Calculator – main component */
export default function Calculator() {
  /* -------------------------------------------------------------------------- */
  /* State                                                                      */
  /* -------------------------------------------------------------------------- */
  const [lp, setLp] = useState(8000);         // current life points
  const [buffer, setBuffer] = useState('');   // typed numeric buffer as string
  const [pendingOp, setPendingOp] = useState(null); // '+' | '-' | null
  const [lastOp, setLastOp] = useState('');   // textual feedback

  /* -------------------------------------------------------------------------- */
  /* Helpers                                                                    */
  /* -------------------------------------------------------------------------- */
  const flushBuffer = useCallback(() => {
    if (buffer === '') return 0;
    const value = parseInt(buffer, 10);
    setBuffer('');
    return value;
  }, [buffer]);

  const applyPending = useCallback((value) => {
    if (!pendingOp) return value;
    const base = lp;
    const result = pendingOp === '+' ? base + value : base - value;
    setLastOp(`${base} ${pendingOp} ${value} = ${result}`);
    setLp(Math.max(result, 0));
  }, [lp, pendingOp]);

  /* -------------------------------------------------------------------------- */
  /* Numeric input handlers                                                     */
  /* -------------------------------------------------------------------------- */
  const handleDigit = useCallback((d) => {
    setBuffer(prev => (prev === '0' ? d : prev + d));
  }, []);

  const handleBack = useCallback(() => {
    setBuffer(prev => (prev.length > 1 ? prev.slice(0, -1) : ''));
  }, []);

  /* -------------------------------------------------------------------------- */
  /* Operator handlers                                                          */
  /* -------------------------------------------------------------------------- */
  const handleOperator = useCallback((op) => {
    const value = flushBuffer();
    if (value) applyPending(value);
    setPendingOp(op);
  }, [flushBuffer, applyPending]);

  const handleEquals = useCallback(() => {
    const value = flushBuffer();
    if (value || pendingOp) {
      applyPending(value);
      setPendingOp(null);
    }
  }, [flushBuffer, applyPending, pendingOp]);

  /* -------------------------------------------------------------------------- */
  /* Special preset buttons                                                     */
  /* -------------------------------------------------------------------------- */
  const presetHandler = useCallback((delta, label) => {
    setLp(prev => {
      const next = Math.max(prev - delta, 0);
      setLastOp(`${label}: ${prev} - ${delta} = ${next}`);
      return next;
    });
  }, []);

  /* -------------------------------------------------------------------------- */
  /* Derived values                                                             */
  /* -------------------------------------------------------------------------- */
  const displayValue = buffer || String(lp);

  /** Rows for the main keypad (4 × 4) */
  const keypadRows = useMemo(() => ([
    ['1', '2', '3', '←'],
    ['4', '5', '6', '+'],
    ['7', '8', '9', '-'],
    ['0', '00', '000', '='],
  ]), []);

  /** Extra preset buttons */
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
      {/* Card: Calculator */}
      <div className="bg-gray-800 rounded-xl shadow-lg">
        <Display lastOp={lastOp} value={displayValue} />

        {/* Keypad */}
        <div className="p-4 space-y-2">
          {keypadRows.map((row, rIdx) => (
            <div key={rIdx} className="grid grid-cols-4 gap-2">
              {row.map((key) => {
                if (/^\d+$/.test(key)) {
                  // digits and multiples of 0
                  return (
                    <KeyButton key={key} label={key} onClick={() => handleDigit(key)} />
                  );
                }

                if (key === '←') {
                  return (
                    <KeyButton key={key} label={key} onClick={handleBack} variant="back" />
                  );
                }

                if (['+', '-'].includes(key)) {
                  return (
                    <KeyButton key={key} label={key} onClick={() => handleOperator(key)} variant="operator" />
                  );
                }

                // '='
                return (
                  <KeyButton key={key} label={key} onClick={handleEquals} variant="equals" />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Card: Preset adjustments */}
      <div className="bg-gray-800 rounded-xl shadow-lg p-4">
        <div className="grid grid-cols-3 gap-2">
          {presets.map(({ label, delta }) => (
            <KeyButton
              key={label}
              label={label}
              onClick={() => presetHandler(delta, label)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
