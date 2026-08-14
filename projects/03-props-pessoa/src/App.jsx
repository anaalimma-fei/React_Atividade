import './App.css'
import Pessoa from './components/Pessoa.jsx'

function App() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ color: "#2c3e50", textAlign: "center" }}>🧑 Dados da Pessoa</h1>
      
      {/* Passando dados via props para o componente Pessoa */}
      <Pessoa 
        nome="Ana Limma" 
        idade={18} 
        cidade="São Paulo" 
        endereco="Rua das Flores, 123 - Centro" 
      />
      
    </div>
  );
}

export default App;