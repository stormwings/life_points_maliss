// src/components/Calculator.jsx
import React, { useState } from 'react';

export default function Calculator() {
  // Puntos de vida iniciales en 8000
  const [display, setDisplay] = useState('8000');
  const [accumulator, setAccumulator] = useState(null);
  const [pendingOp, setPendingOp] = useState(null);
  const [waiting, setWaiting] = useState(false);

  const backspace = () => {
    if (!waiting) setDisplay(prev => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  };

  const inputValue = val => {
    if (waiting) {
      setDisplay(val);
      setWaiting(false);
    } else {
      setDisplay(prev => (prev === '0' ? val : prev + val));
    }
  };

  const performOp = op => {
    const value = parseFloat(display);
    let result = accumulator ?? value;

    if (accumulator != null && pendingOp) {
      switch (pendingOp) {
        case '+': result += value; break;
        case '-': result -= value; break;
        default: break;
      }
    }

    setAccumulator(result);
    setDisplay(String(result));
    setPendingOp(op !== '=' ? op : null);
    setWaiting(true);
    if (op === '=') setAccumulator(null);
  };

  // Layout final de botones
  const rows = [
    ['1', '2', '3', '←'],
    ['4', '5', '6', '+'],
    ['7', '8', '9', '-'],
    ['0', '00', '000', '='],
  ];

  return (
    <div className="w-full max-w-sm bg-gray-800 rounded-xl shadow-lg">
      {/* Display */}
      <div className="p-4 border-b border-gray-700">
        <div className="text-gray-400 text-sm">
          {accumulator != null && pendingOp ? `${accumulator}${pendingOp}` : ''}
        </div>
        <div className="text-white text-right text-4xl font-semibold truncate">
          {display}
        </div>
      </div>

      {/* Keypad */}
      <div className="p-4 space-y-2">
        {rows.map((row, r) => (
          <div key={r} className="grid grid-cols-4 gap-2">
            {row.map((btn, c) => {
              const style =
                btn === '='            ? 'bg-blue-600 hover:bg-blue-500' :
                ['+','-'].includes(btn) ? 'bg-yellow-500 hover:bg-yellow-400' :
                btn === '←'            ? 'bg-purple-600 hover:bg-purple-500' :
                                         'bg-gray-700 hover:bg-gray-600';
              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => {
                    if (btn === '←') backspace();
                    else if (btn === '=') performOp('=');
                    else if (['+','-'].includes(btn)) performOp(btn);
                    else inputValue(btn);
                  }}
                  className={`${style} text-white font-medium text-xl rounded-lg aspect-square flex items-center justify-center`}
                >
                  {btn}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
