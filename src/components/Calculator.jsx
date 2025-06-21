import React, { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [accumulator, setAccumulator] = useState(null);
  const [pendingOp, setPendingOp] = useState(null);
  const [waiting, setWaiting] = useState(false);

  const inputDigit = (digit) => {
    if (waiting) {
      setDisplay(digit);
      setWaiting(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDot = () => {
    if (waiting) {
      setDisplay('0.');
      setWaiting(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clearAll = () => {
    setDisplay('0');
    setAccumulator(null);
    setPendingOp(null);
    setWaiting(false);
  };

  const performOp = (op) => {
    const value = parseFloat(display);
    let result = accumulator;

    if (accumulator == null) {
      result = value;
    } else if (pendingOp) {
      switch (pendingOp) {
        case '+': result = accumulator + value; break;
        case '-': result = accumulator - value; break;
        case '*': result = accumulator * value; break;
        case '/': result = accumulator / value; break;
        case '%': result = (accumulator * value) / 100; break;
        case '^': result = Math.pow(accumulator, value); break;
        default: break;
      }
    }

    setAccumulator(result);
    setDisplay(String(result));
    setPendingOp(op !== '=' ? op : null);
    setWaiting(true);
    if (op === '=') setAccumulator(null);
  };

  const handleSqrt = () => {
    const value = parseFloat(display);
    const result = Math.sqrt(value);
    setDisplay(String(result));
    setAccumulator(null);
    setPendingOp(null);
    setWaiting(true);
  };

  const buttons = [
    ['C','%','^','√'],
    ['7','8','9','/'],
    ['4','5','6','*'],
    ['1','2','3','-'],
    ['0','.','=','+'],
  ];

  return (
    <div className="w-full max-w-xs bg-gray-800 rounded-xl shadow-lg">
      {/* Display */}
      <div className="px-4 pt-6 pb-2 border-b border-gray-700">
        <div className="text-gray-400 text-sm">{accumulator != null && pendingOp ? `${accumulator}${pendingOp}` : ''}</div>
        <div className="text-white text-right text-4xl font-semibold leading-tight">{display}</div>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-2 p-4">
        {buttons.flat().map((btn) => {
          const isOperator = ['+','-','*','/','='].includes(btn);
          const bg = btn === 'C'
            ? 'bg-red-600 hover:bg-red-500'
            : btn === '='
            ? 'bg-blue-600 hover:bg-blue-500'
            : isOperator
            ? 'bg-yellow-500 hover:bg-yellow-400'
            : 'bg-gray-700 hover:bg-gray-600';

          return (
            <button
              key={btn}
              onClick={() => {
                if (btn === 'C') clearAll();
                else if (btn === '=') performOp('=');
                else if (btn === '√') handleSqrt();
                else if (['+','-','*','/','%','^'].includes(btn)) performOp(btn);
                else if (btn === '.') inputDot();
                else inputDigit(btn);
              }}
              className={`${bg} text-white font-medium text-xl rounded-lg aspect-square flex items-center justify-center shadow`}
            >
              {btn}
            </button>
          );
        })}
      </div>
    </div>
  );
}