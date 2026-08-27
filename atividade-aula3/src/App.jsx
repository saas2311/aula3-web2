import ProdutoCard from "./ProdutoCard"
import "./App.css"

function App() {
  const produtos = [
    {
      id: 1,
      nome: "Controle Gamer Pro",
      descricao: "O controle perfeito para suas gameplays épicas!",
      preco: 299.99,
      disponivel: true
    },
    {
      id: 2,
      nome: "Teclado Mecânico RGB",
      descricao: "Para digitar e jogar com estilo e precisão.",
      preco: 450.00,
      disponivel: false
    },
    {
      id: 3,
      nome: "Mouse Gamer Ultraleve",
      descricao: "Precisão e velocidade para dominar qualquer partida.",
      preco: 180.50,
      disponivel: true
    },
    {
      id: 4,
      nome: "Headset Imersivo 7.1",
      descricao: "Ouça cada passo do inimigo e mergulhe no jogo.",
      preco: 350.00,
      disponivel: true
    }
  ]

  return (
    <>
      <header>
        <h1>Minha Loja Gamer</h1>
        <p>Produtos para melhorar sua experiência nos jogos</p>
      </header>

      <main>
        <h2>Nossos Produtos</h2>

        <div className="produtos">
          {produtos.map((produto) => (
            <ProdutoCard
              key={produto.id}
              nome={produto.nome}
              descricao={produto.descricao}
              preco={produto.preco}
              disponivel={produto.disponivel}
            />
          ))}
        </div>
      </main>
    </>
  )
}

export default App