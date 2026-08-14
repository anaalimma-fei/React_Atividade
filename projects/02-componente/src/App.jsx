import './App.css'

// src/App.jsx
// Importando o componente DadosUsuario
import DadosUsuario from './components/DadosUsuario.jsx'

function App() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ color: "#2c3e50", textAlign: "center" }}>👤 Dados do Usuário</h1>
      
      {/* Usando o componente DadosUsuario */}
      <DadosUsuario />
    </div>
  );
}

export default App;