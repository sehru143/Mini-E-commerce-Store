
const search = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const sortBtn = document.getElementById("sortBtn");
const productsContainer  = document.getElementById("products");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");

 let products = [
  { id: 1, name: "Shirt", price: 800, category: "clothes" },
  { id: 2, name: "Shoes", price: 3000, category: "footwear" },
  { id: 3, name: "Watch", price: 1500, category: "accessories" },
  { id: 4, name: "Bag", price: 1200, category: "accessories" },
];
 let cart = [];
function addToCart(product) {
  cart.push(product);
  renderCart();
  showTotal();
}

function showTotal() {
   const sum = cart.reduce((s, item) => s + item.price, 0);
  total.innerText = "Total: " + sum;
}
function render(list) {
  productsContainer.innerHTML = "";
  list.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("card")
    div.innerText = product.name + " - " + product.price;
    
    const Btn = document.createElement("button");
    Btn.innerText = "Add to Cart";
    Btn.style.marginLeft = "20px";
    Btn.addEventListener("click", () => addToCart(product));
    div.appendChild(Btn);
    productsContainer.appendChild(div);
  });
}
function renderCart(){
  cartItems.innerHTML = "";

  cart.forEach(item=>{
    const div = document.createElement("div");
    div.innerText = item.name + " - " + item.price;
    cartItems.appendChild(div);
  })
}
search.addEventListener("input", () => {
  const text = search.value.toLowerCase();
  const filtered = products.filter((product) => {
    return product.name.toLowerCase().includes(text);
  });
  render(filtered);
});
sortBtn.addEventListener("click",()=>{
products.sort((a,b)=> a.price - b.price);
render(products);

})
categoryFilter.addEventListener("change",()=>{
  const value = categoryFilter.value;
  if(value ===  "all"){
    render(products)
  }else{
    const filtered = products.filter(p => p.category === value);
    render(filtered);
  }
})
render(products);


















