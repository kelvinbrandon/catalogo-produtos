
import "./produtoCard.css";

function ProdutoCard({ nome, preco, descricao }) {
  return (
    <div className="produto-card">
      <h2>{nome}</h2>

      <p className="preco">
        R$ {Number(preco).toFixed(2)}
      </p>

      <p>{descricao}</p>
    </div>
  );
}

export default ProdutoCard;
