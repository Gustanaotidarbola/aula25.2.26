async function produtos() {
    const Res = await fetch("https://fakestoreapi.com/products")
    const Data = await Res.json();

    const container = document.querySelector(".grid")

    Data.forEach(element => {
        container.innerHTML +=
        <div class="card">
      <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9">
      <div class="card-content">
        <h3>Smartwatch Pro</h3>
        <p class="price">R$ 799,90</p>
        <button>Adicionar ao Carrinho</button>
      </div>
    </div>
        
    });

    
}