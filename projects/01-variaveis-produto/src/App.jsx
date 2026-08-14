import './App.css'

function App() {
  // Declarando variáveis com os dados do produto
  const nomeProduto = "IPHONE 17 pro max";
  const descricaoProduto = "Celular com tela AMOLED de 6.2 polegadas, 256GB de armazenamento e câmera de 100MP.";
  const marcaProduto = "Iphone";
  const precoProduto = 7999.99;

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ color: "#2c3e50", borderBottom: "2px solid #3498db", paddingBottom: "10px" }}>
        🛒 Dados do Produto
      </h1>
      
      <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
        <p><strong>📱 Nome:</strong> {nomeProduto}</p>
        <p><strong>📝 Descrição:</strong> {descricaoProduto}</p>
        <p><strong>🏷️ Marca:</strong> {marcaProduto}</p>
        <p><strong>💰 Preço:</strong> R$ {precoProduto.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default App
