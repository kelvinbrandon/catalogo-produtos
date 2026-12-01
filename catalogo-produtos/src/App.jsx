
import ProdutoCard from "./components/produtoCard";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [carregando, setCarregando] = useState(true);

  const [produtos, setProdutos] = useState([
    {
      nome: "Notebook",
      preco: 3000,
      descricao: "Notebook com 16GB de RAM e 512GB SSD"
    },
    {
      nome: "Mouse",
      preco: 60,
      descricao: "Mouse óptico com 10000 DPI"
    },
    {
      nome: "Teclado",
      preco: 150,
      descricao: "Teclado mecânico com iluminação RGB"
    }
  ]);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setCarregando(false);
    }, 2000);

    return () => clearTimeout(temporizador);
  }, []);

  function adicionarProduto(evento) {
    evento.preventDefault();

    if (!nome || !preco || !descricao) {
      alert("Preencha todos os campos!");
      return;
    }

    setProdutos((produtosAtuais) => [
      ...produtosAtuais,
      {
        nome: nome,
        preco: Number(preco),
        descricao: descricao
      }
    ]);

    setNome("");
    setPreco("");
    setDescricao("");
  }

  return (
    <>
      <h1>Catálogo de Produtos</h1>

      <form onSubmit={adicionarProduto}>
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(evento) => setPreco(evento.target.value)}
        />

        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(evento) => setDescricao(evento.target.value)}
        />

        <button type="submit">Adicionar Produto</button>
      </form>

      {carregando ? (
        <p>Carregando produtos...</p>
      ) : (
        produtos.map((produto) => (
          <ProdutoCard
            key={produto.nome}
            nome={produto.nome}
            preco={produto.preco}
            descricao={produto.descricao}
          />
        ))
      )}
    </>
  );
}

export default App;
