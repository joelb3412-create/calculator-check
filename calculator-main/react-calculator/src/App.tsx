import { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion, AnimatePresence } from 'framer-motion';

// --- Eco-Glass Button Component ---
interface CalcButtonProps {
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
  colSpan?: boolean;
  value: string;
  activeKey: string | null;
}

const CalcButton: React.FC<CalcButtonProps> = ({ onClick, className, children, colSpan, value, activeKey }) => {
  const isActive = activeKey === value;

  const activeAnimation = {
    scale: 0.9,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    color: "#065f46", // Deep Forest Green
    boxShadow: "0 0 20px rgba(255,255,255,0.5)",
  };

  const initialStyle = {
    scale: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    color: "#ffffff",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
  };

  return (
    <div className={`relative ${colSpan ? 'col-span-2' : ''}`}>
      {/* Gentle Water Ripple Effect */}
      <AnimatePresence>
        {(isActive || activeKey === 'mouseTap-' + children) && (
          <motion.div
            initial={{ opacity: 0.6, scale: 0.8 }}
            animate={{ opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0 rounded-2xl pointer-events-none z-0 bg-white/20 blur-md"
          />
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
        whileTap={{ ...activeAnimation }}
        animate={isActive ? activeAnimation : initialStyle}
        transition={{ duration: 0.2 }}
        onClick={onClick}
        className={`${colSpan ? 'w-full text-left pl-6' : 'w-full'} ${className} relative p-4 text-xl font-medium transition-all border border-white/20 z-10 rounded-2xl backdrop-blur-md`}
      >
        {children}
      </motion.button>
    </div>
  );
};

function App(): JSX.Element {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const inputDigit = (digit: number): void => {
    if (waitingForNewValue) { setDisplay(String(digit)); setWaitingForNewValue(false); } 
    else { setDisplay(display === '0' ? String(digit) : display + digit); }
  };
  const inputDot = (): void => {
    if (waitingForNewValue) { setDisplay('0.'); setWaitingForNewValue(false); return; }
    if (!display.includes('.')) { setDisplay(display + '.'); }
  };
  const clearDisplay = (): void => { setDisplay('0'); setPreviousValue(null); setOperator(null); setWaitingForNewValue(false); };
  const deleteLast = (): void => {
    if (waitingForNewValue) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };
  const performOperation = (nextOperator: string): void => {
    const inputValue = parseFloat(display);
    if (previousValue == null) { setPreviousValue(inputValue); } 
    else if (operator) {
      const currentValue = previousValue || 0;
      let newValue = currentValue;
      if (operator === '+') newValue = currentValue + inputValue;
      else if (operator === '-') newValue = currentValue - inputValue;
      else if (operator === '×') newValue = currentValue * inputValue;
      else if (operator === '÷') newValue = currentValue / inputValue;
      newValue = Math.round(newValue * 100000000) / 100000000;
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }
    setWaitingForNewValue(true);
    setOperator(nextOperator);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      const { key } = event;
      let visualKey = key;
      if (key === 'Enter') visualKey = '=';
      if (key === 'Escape' || key === 'Delete') visualKey = 'AC';
      if (key === 'Backspace') visualKey = '⌫';
      if (key === '*') visualKey = '×';
      if (key === '/') visualKey = '÷';
      setActiveKey(visualKey);

      if (/\d/.test(key)) { event.preventDefault(); inputDigit(parseInt(key, 10)); } 
      else if (key === '.') { event.preventDefault(); inputDot(); } 
      else if (key === '=' || key === 'Enter') { event.preventDefault(); performOperation('='); } 
      else if (key === 'Backspace') { event.preventDefault(); deleteLast(); } 
      else if (key === 'Escape' || key === 'Delete') { event.preventDefault(); clearDisplay(); } 
      else if (key === '+') { event.preventDefault(); performOperation('+'); } 
      else if (key === '-') { event.preventDefault(); performOperation('-'); } 
      else if (key === '*') { event.preventDefault(); performOperation('×'); } 
      else if (key === '/') { event.preventDefault(); performOperation('÷'); }
    };
    const handleKeyUp = (): void => { setActiveKey(null); };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [display, previousValue, operator, waitingForNewValue]);

  return (
    // Background: Lush Green Forest
    <div className="min-h-screen bg-[#064e3b] flex items-center justify-center p-4 font-sans relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2560&auto=format&fit=crop')] bg-cover bg-center bg-blend-soft-light">
      
      {/* Forest Overlay */}
      <div className="absolute inset-0 bg-emerald-950/40 pointer-events-none"></div>
      
      {/* Sunlight Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-400/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* 3D TILT WRAPPER */}
      <Tilt className="z-10" glareEnable={true} glareMaxOpacity={0.2} glareColor="#ffffff" glarePosition="all" tiltMaxAngleX={7} tiltMaxAngleY={7} perspective={1000} scale={1.02} transitionSpeed={2000} trackOnWindow={false}>
        
        {/* Main Body - Frosted Eco-Glass */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] w-full max-w-xs p-7 border border-white/30 relative overflow-hidden">
          
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>

          {/* Display Screen */}
          <div className="text-right mb-6 h-28 flex flex-col justify-end relative z-20 px-2">
            <span className="text-emerald-100/70 text-xs block font-bold tracking-[0.2em] mb-2 h-4 uppercase">
              {previousValue != null ? `${previousValue} ${operator || ''}` : 'Ambient Mode'}
            </span>
            <span className="text-white text-7xl font-light tracking-tighter overflow-hidden break-all block drop-shadow-md">
              {display}
            </span>
          </div>

          {/* Keypad Grid */}
          <div className="grid grid-cols-4 gap-3 relative z-20">
            <CalcButton value="AC" activeKey={activeKey} onClick={clearDisplay} colSpan={true} className="!text-emerald-200">AC</CalcButton>
            <CalcButton value="⌫" activeKey={activeKey} onClick={deleteLast} className="!text-emerald-200">⌫</CalcButton>
            <CalcButton value="÷" activeKey={activeKey} onClick={() => performOperation('÷')} className="!bg-amber-500/30 !text-amber-200 !border-amber-400/40 text-2xl font-light">÷</CalcButton>
            
            <CalcButton value="7" activeKey={activeKey} onClick={() => inputDigit(7)}>7</CalcButton>
            <CalcButton value="8" activeKey={activeKey} onClick={() => inputDigit(8)}>8</CalcButton>
            <CalcButton value="9" activeKey={activeKey} onClick={() => inputDigit(9)}>9</CalcButton>
            <CalcButton value="×" activeKey={activeKey} onClick={() => performOperation('×')} className="!bg-amber-500/30 !text-amber-200 !border-amber-400/40 text-2xl font-light">×</CalcButton>
            
            <CalcButton value="4" activeKey={activeKey} onClick={() => inputDigit(4)}>4</CalcButton>
            <CalcButton value="5" activeKey={activeKey} onClick={() => inputDigit(5)}>5</CalcButton>
            <CalcButton value="6" activeKey={activeKey} onClick={() => inputDigit(6)}>6</CalcButton>
            <CalcButton value="-" activeKey={activeKey} onClick={() => performOperation('-')} className="!bg-amber-500/30 !text-amber-200 !border-amber-400/40 text-2xl font-light">−</CalcButton>
            
            <CalcButton value="1" activeKey={activeKey} onClick={() => inputDigit(1)}>1</CalcButton>
            <CalcButton value="2" activeKey={activeKey} onClick={() => inputDigit(2)}>2</CalcButton>
            <CalcButton value="3" activeKey={activeKey} onClick={() => inputDigit(3)}>3</CalcButton>
            <CalcButton value="+" activeKey={activeKey} onClick={() => performOperation('+')} className="!bg-amber-500/30 !text-amber-200 !border-amber-400/40 text-2xl font-light">+</CalcButton>
            
            <CalcButton value="0" activeKey={activeKey} onClick={() => inputDigit(0)} colSpan={true}>0</CalcButton>
            <CalcButton value="." activeKey={activeKey} onClick={inputDot}>.</CalcButton>
            
            {/* The Sun-Drenched Equals Button */}
            <CalcButton value="=" activeKey={activeKey} onClick={() => performOperation('=')} className="!bg-amber-500 hover:!bg-amber-400 !text-emerald-950 text-3xl font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)] border-amber-300">=</CalcButton>
          </div>
        </div>
      </Tilt>
    </div>
  );
}

export default App;