// src/components/Calculator.jsx
import React, { useState } from 'react';

export default function Calculator() {
  // Puntos de vida iniciales en 8000
  const [display, setDisplay] = useState('8000');
  const [accumulator, setAccumulator] = useState(null);
  const [pendingOp, setPendingOp] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [lastOpText, setLastOpText] = useState(''); // guarda texto de última operación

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

    // Construir texto de operación
    if (accumulator != null && pendingOp) {
      const before = accumulator;
      setLastOpText(`${before} ${pendingOp} ${value}`);
      switch (pendingOp) {
        case '+': result = accumulator + value; break;
        case '-': result = accumulator - value; break;
        default: break;
      }
    } else if (op === '=') {
      // si es '=', mostrar última operación completa
      setLastOpText(lastOpText + ` = ${display}`);
    } else {
      // primer operador: mostrar valor y operador
      setLastOpText(`${display} ${op}`);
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

  // Botones adicionales (placeholders)
  const extraButtons = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="w-full max-w-sm space-y-4">
      {/* Calculadora principal */}
      <div className="bg-gray-800 rounded-xl shadow-lg">
        {/* Display */}
        <div className="p-4 border-b border-gray-700">
          {/* Texto de última operación */}
          <div className="text-gray-400 text-sm">
            {lastOpText}
          </div>
          <div className="text-white text-right text-4xl font-semibold truncate">
            {display}
          </div>
        </div>

        {/* Teclado */}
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

      {/* Card adicional con 6 botones */}
      <div className="mt-6 bg-gray-800 rounded-xl shadow-lg p-4">
        <div className="grid grid-cols-3 gap-2">
          {extraButtons.map(key => (
            <button
              key={key}
              onClick={() => {
                if ([ 'A', 'B', 'C', 'D' ].includes(key)) {
                  setDisplay(prev => {
                    const newVal = parseInt(prev, 10) - 300;
                    return String(newVal >= 0 ? newVal : 0);
                  });
                }
              }}
              className="bg-gray-700 hover:bg-gray-600 text-white font-medium text-lg rounded-lg aspect-square flex items-center justify-center"
            >
              {key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
