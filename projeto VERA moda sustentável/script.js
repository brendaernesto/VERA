let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function adicionarAoCarrinho(nome, preco) {
  carrinho.push({ nome, preco });
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  alert("Produto adicionado à sacola 🌿");
}

function carregarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const totalEl = document.getElementById("total");
  if (!lista) return;

  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach((item, index) => {
    total += item.preco;
    lista.innerHTML += `
      <div>
        ${item.nome} - R$ ${item.preco}
        <button onclick="removerItem(${index})">Remover</button>
      </div>
    `;
  });

  totalEl.innerText = "Total: R$ " + total;
}

function removerItem(index) {
  carrinho.splice(index, 1);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  carregarCarrinho();
}

window.onload = carregarCarrinho;