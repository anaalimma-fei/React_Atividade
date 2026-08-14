import './App.css'

// src/App.jsx
// Importando o componente Carro que renderiza uma lista
import Celulares from './components/celulares.jsx'

function App() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ color: "#2c3e50", textAlign: "center" }}> Lista de Celulares</h1>
      
      {/* Componente que renderiza a lista de carros */}
      <Celulares />
    </div>
  );
}

export default App;