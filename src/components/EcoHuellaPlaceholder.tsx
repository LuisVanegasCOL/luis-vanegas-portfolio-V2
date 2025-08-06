import React from 'react';

const EcoHuellaPlaceholder: React.FC = () => {
  return (
    <div className="w-full h-48 bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-4 w-8 h-8 border-2 border-white rounded-full"></div>
        <div className="absolute top-8 right-8 w-6 h-6 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-8 left-8 w-4 h-4 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-4 right-4 w-10 h-10 border-2 border-white rounded-full"></div>
      </div>
      
      {/* Main content */}
      <div className="text-center text-white z-10">
        <div className="text-4xl mb-2">🌱</div>
        <div className="text-xl font-bold mb-1">EcoHuella</div>
        <div className="text-sm opacity-90">Aplicación Ecológica</div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-2 right-2 text-white text-xs opacity-70">
        ♻️
      </div>
      <div className="absolute bottom-2 left-2 text-white text-xs opacity-70">
        💚
      </div>
    </div>
  );
};

export default EcoHuellaPlaceholder; 