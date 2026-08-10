// Importações
import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';


// Página Inicial
const Inicio = () => (
  <div className="card shadow-sm p-4 mt-4">
    <h2 className="card-title text-primary">Página Inicial</h2>
    <p className="card-text">Bem-vindo ao meu portfólio interativo desenvolvido com Vite e React!</p>
  </div>
);

// Página Sobre Mim
const Sobre = () => (
  <div className="card shadow-sm p-4 mt-4">
    <h2 className="card-title text-success">Sobre Mim & Formação</h2>
    <p className="card-text">Estudante de desenvolvimento web focado em tecnologias frontend.</p>
  </div>
);

// Página de Experiência Profissional 
const Experiencia = () => (
  <div className="card shadow-sm p-4 mt-4">
    <h2 className="card-title text-warning">Histórico Profissional</h2>
    <ul className="list-group list-group-flush mt-3">
      <li className="list-group-item"><strong>Estagiário Frontend</strong> - Empresa Luna Studio (2025 - Atual)</li>
      <li className="list-group-item"><strong>Estudante Desenvolvimento de sistemas</strong> - SENAI (2025 - 2026)</li>
    </ul>
  </div>
);

// Página de Projetos 
const Projetos = () => (
  <div className="card shadow-sm p-4 mt-4">
    <h2 className="card-title text-danger">Projetos Desenvolvidos</h2>
    <p className="card-text">Confira meus principais códigos desenvolvidos durante o curso:</p>
    <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-dark">Ver meu GitHub</a>
  </div>
);

// Página de Contato
const Contato = () => (
  <div className="card shadow-sm p-4 mt-4">
    <h2 className="card-title text-info">Contato</h2>
    <p className="card-text">E-mail: <strong>aluno@email.com</strong></p>
  </div>
);


// 3. Estrutura principal 

function App() {
  return (
    // <Router> ativa a navegação sem recarregamento (Single Page Application)
    <Router>
      <div>
        
        <nav className="navbar navbar-expand navbar-dark bg-dark">
          <div className="container">
            <span className="navbar-brand">Meu Currículo</span>
            <div className="navbar-nav">
              <Link className="nav-link" to="/">Início</Link>
              <Link className="nav-link" to="/sobre">Sobre</Link>
              <Link className="nav-link" to="/experiencia">Experiência</Link>
              <Link className="nav-link" to="/projetos">Projetos</Link>
              <Link className="nav-link" to="/contato">Contato</Link>
            </div>
          </div>
        </nav>

        {/* Rotas definição*/}
        <div className="container mt-3">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/experiencia" element={<Experiencia />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

// Exporta o componente App para que o arquivo main.jsx consiga renderizar a aplicação inteira
export default App;
