
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import CadastroAluno from './components/CadastroAluno';

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <Routes>
          <Route path="/cadastro" element={<CadastroAluno />} />
          <Route path="/" element={<Navigate to="/cadastro" />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
