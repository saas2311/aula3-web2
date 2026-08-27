function ProdutoCard({ nome, descricao, preco, disponivel }) {
  return (
    <div className="produto-card">
      <h2>{nome}</h2>

      <p>{descricao}</p>

      <p>
        <strong>Preço:</strong> R$ {preco.toFixed(2)}
      </p>

      {disponivel ? (
        <p className="disponivel">Disponível!</p>
      ) : (
        <p className="esgotado">Esgotado!</p>
      )}

      <button>Comprar</button>
    </div>
  )
}

export default ProdutoCard