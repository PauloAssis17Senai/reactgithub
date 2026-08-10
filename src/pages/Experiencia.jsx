import React from 'react';
// segui o mesmo padrão das outras telas
const Experiencia = () => (
  <div className="card shadow-sm p-4 mt-4">
    <h2 className="card-title text-warning">Histórico Profissional</h2>
    <ul className="list-group list-group-flush mt-3"> {/* cria uma lista do bootstrap*/}
      <li className="list-group-item"><strong>Estagiário Frontend</strong> - Empresa Luna Studio (2025 - Atual)</li>
      <li className="list-group-item"><strong>Estudante Desenvolvimento de sistemas</strong> - SENAI (2025 - 2026)</li>
    </ul>
  </div>
);

export default Experiencia;
