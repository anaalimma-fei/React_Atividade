// src/components/Carro.jsx
// Componente que retorna uma lista de 5 celulares iPhone

function Carro() {
  // Array com os dados de 5 iPhones
  const listaCarros = [
    {
      id: 1,
      nome: "iPhone 17 Pro Max",
      modelo: "2025",
      marca: "Apple",
      preco: 7999.00
    },
    {
      id: 2,
      nome: "iPhone 15 Pro",
      modelo: "2024",
      marca: "Apple",
      preco: 6999.00
    },
    {
      id: 3,
      nome: "iPhone 15",
      modelo: "2024",
      marca: "Apple",
      preco: 5999.00
    },
    {
      id: 4,
      nome: "iPhone 14 Pro",
      modelo: "2023",
      marca: "Apple",
      preco: 6999.00
    },
    {
      id: 5,
      nome: "iPhone 14",
      modelo: "2023",
      marca: "Apple",
      preco: 4999.00
    }
  ];

  return (
    <div>
      {/* Renderizando a lista de iPhones com .map() */}
      {listaCarros.map((carro) => (
        <div 
          key={carro.id}
          style={{ 
            backgroundColor: "#f3e5f5", 
            padding: "20px", 
            borderRadius: "10px",
            border: "2px solid #ce93d8",
            marginTop: "15px",
            marginBottom: "15px"
          }}
        >
          <h2 style={{ color: "#7b1fa2", marginBottom: "10px" }}>
            📱 {carro.nome}
          </h2>
          <p><strong>📅 Modelo:</strong> {carro.modelo}</p>
          <p><strong>🏭 Marca:</strong> {carro.marca}</p>
          <p><strong>💰 Preço:</strong> R$ {carro.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>
      ))}
    </div>
  );
}

export default Carro;