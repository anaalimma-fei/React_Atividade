// src/components/DadosUsuario.jsx
// Componente que exibe os dados de um usuário

function DadosUsuario() {
  // Variáveis com os dados do usuário
  const nome = "Ana p";
  const sobrenome = "Limma";
  const email = "ana.limma@email.com";
  const sexo = "Feminino";
  const idade = 25;

  return (
    <div style={{ 
      backgroundColor: "#e8f4f8", 
      padding: "25px", 
      borderRadius: "12px",
      border: "1px solid #b8d4e3",
      marginTop: "20px"
    }}>
      <h2 style={{ color: "#2980b9", marginBottom: "15px" }}>Informações Pessoais</h2>
      
      <p><strong>📝 Nome:</strong> {nome}</p>
      <p><strong>📝 Sobrenome:</strong> {sobrenome}</p>
      <p><strong>📧 E-mail:</strong> {email}</p>
      <p><strong>⚧ Sexo:</strong> {sexo}</p>
      <p><strong>🎂 Idade:</strong> {idade} anos</p>
    </div>
  );
}

export default DadosUsuario;