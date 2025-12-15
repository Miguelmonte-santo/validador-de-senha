import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import CadastroAluno from './components/CadastroAluno';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/cadastro" element={<CadastroAluno />} />
        <Route path="/" element={<Navigate to="/cadastro" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;