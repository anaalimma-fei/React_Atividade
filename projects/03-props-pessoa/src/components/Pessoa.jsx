// src/components/Pessoa.jsx
// Componente que recebe dados via Props

function Pessoa(props) {
  return (
    <div style={{ 
      backgroundColor: "#fff3e0", 
      padding: "20px", 
      borderRadius: "12px",
      border: "2px solid #ffcc80",
      marginTop: "20px",
      marginBottom: "20px"
    }}>
      <h2 style={{ color: "#e65100", marginBottom: "15px" }}>👤 {props.nome}</h2>
      
      <p><strong>🎂 Idade:</strong> {props.idade} anos</p>
      <p><strong>🏙️ Cidade:</strong> {props.cidade}</p>
      <p><strong>📍 Endereço:</strong> {props.endereco}</p>
    </div>
  );
}

export default Pessoa;