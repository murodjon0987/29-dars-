const API_URL = "http://localhost:3000/Carts";
let container = document.getElementById("container");
console.log(container);

async function getProducts() {
  let data = await fetch(API_URL)
    .then((res) => res.json())
    .then((data) => displayPro(data));
}
getProducts();

function displayPro(data) {
  data.forEach((pro) => {
    let card = document.createElement("div");
    let title = document.createElement("h2");
    let image = document.createElement("img");
    let sarlavha = document.createElement("p");
    let price = document.createElement("mark");
    let button = document.createElement('button')

    sarlavha.textContent = pro.sarlavha;
    price.textContent = pro.price;
    image.setAttribute("src", pro.image);
    title.textContent = pro.title;
    button.textContent = pro.button

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(sarlavha);
    card.appendChild(price);
    card.appendChild(button)
    container.appendChild(card);

    card.classList.add("card");

   

  });
}
