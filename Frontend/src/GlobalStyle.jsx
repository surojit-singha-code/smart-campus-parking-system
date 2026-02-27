import React from 'react';

const GlobalStyle = () => (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; background: #0A0F1E; color: #F9FAFB; }
    ::-webkit-scrollbar { width: 6px; } 
    ::-webkit-scrollbar-track { background: #0A0F1E; }
    ::-webkit-scrollbar-thumb { background: #374151; border-radius: 3px; }
    .gradient-text { background: linear-gradient(135deg, #818CF8, #A78BFA); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .gradient-btn { background: linear-gradient(135deg, #4F46E5, #7C3AED); border: none; cursor: pointer; transition: all 0.2s; }
    .gradient-btn:hover { background: linear-gradient(135deg, #4338CA, #6D28D9); transform: translateY(-1px); box-shadow: 0 8px 25px rgba(79,70,229,0.3); }
    .card-hover { transition: all 0.2s; }
    .card-hover:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(79,70,229,0.1); }
    .pulse-dot { animation: pulse 2s infinite; }
    @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(1.1)} }
    .car-anim { animation: carMove 4s linear infinite; }
    @keyframes carMove { 0%{transform:translateX(-60px)} 100%{transform:translateX(calc(100vw + 60px))} }
    .spin { animation: spin 1s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .fade-in { animation: fadeIn 0.4s ease; }
    @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
    .grid-bg { background-image: linear-gradient(rgba(79,70,229,0.03) 1px,transparent 1px), linear-gradient(90deg,rgba(79,70,229,0.03) 1px,transparent 1px); background-size: 40px 40px; }
    input, select, textarea { outline: none; }
    input:focus, select:focus, textarea:focus { border-color: #4F46E5 !important; box-shadow: 0 0 0 3px rgba(79,70,229,0.15); }
    table { border-collapse: collapse; width: 100%; }
    th, td { text-align: left; }
    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 1000; }
  `}</style>
);

export default GlobalStyle;
