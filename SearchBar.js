const products = [
  {
    id: "Pro-1",
    image: "AsusTUFGamingF15FX507ZC4-HN081WGamingLaptop_MechaGrey.webp",
    name: "Asus Tuf Gaming F15 Fx507vu-lp180w",
    price: 10000,
    ram: "16GB",
    cpu: "Ryzen 5",
    storage: "1TB SSD",
    link:"product-1A.html"
  },
  {
    id: "Pro-2",
    image: "HP 14-EP0263TU (Natural Silver).webp",
    name: "HP 14-EP0263TU (Natural Silver)",
    price: 10000,
    ram: "16GB",
    cpu: "Intel i3",
    storage: "256GB",
    link:"product-2A.html"
  },
  {
    id: "Pro-3",
    image: "shopping.webp",
    name: "ThinkPad T14s Gen 6",
    price: 60000,
    ram: "32GB",
    cpu: "Intel i5",
    storage: "512GB",
    link:"product-3B.html"
  },
  {
    id: "Pro-4",
    image: "MSI Codex R2 AI B2NVL5-445US PC.webp",
    name: "MSI Codex R2 AI B2NVL5-445US PC",
    price: 73000,
    ram: "32GB",
    cpu: "Intel Core Ultra 5",
    storage: "1TB",
   link:"product-4B.html"
  },
  {
    id: "Pro-5",
    image: "Acer TravelMAte.png",
    name: "Acer TravelMate x314-51-MG 14ʼʼ",
    price: 23000,
    ram: "16GB",
    cpu: "Intel i5",
    storage: "256GB",
   link:"product-5B.html"
  },
  {
    id: "Pro-6",
    image: "Lenovo ThinkCentre M75t Gen 5, Desktop.webp",
    name: "Lenovo ThinkCentre M75t Gen 5, Desktop",
    price: 23000,
    ram: "8GB",
    cpu: "Ryzen 5",
    storage: "512GB",
   link:"product-6B.html"
  },
  {
    id: "Pro-7",
    image: "HP 2025 Latest 15.6 FHD Business Laptop.webp",
    name: "HP 2025 Latest 15.6 FHD Business Laptop",
    price: 20000,
    ram: "16GB",
    cpu: "Ryzen 5",
    storage: "1TB SSD",
    link:"product-7B.html"
  },
  {
    id: "Pro-8",
    image: "MSI Cyborg 15 A12VF-083PH Gaming Laptop.webp",
    name: "MSI Cyborg 15 A12VF-083PH Gaming Laptop",
    price: 80000,
    ram: "8GB",
    cpu: "Intel i7",
    storage: "512GB",
    gpu: "RTX 4060",
   link:"product-8B.html"
  },
  {
    id: "Pro-9",
    image: "ASUS E1504GA-NJ651WSM.webp",
    name: "ASUS E1504GA-NJ651WSM",
    price: 23000,
    ram: "8GB",
    cpu: "Intel i3",
    storage: "512GB",
    link:"product-9B.html"
  },
  {
    id: "Pro-10",
    image: "ASUS ROG Strix GT15 G15 Intel Core i7 Gaming PC.webp",
    name: "ASUS ROG Strix GT15 G15 Intel Core i7 Gaming PC",
    price: 90000,
    ram: "62GB",
    cpu: "Intel i7",
    storage: "1TB",
    gpu: "RTX 3080",
    link:"product-10B.html"
  }
];






const container = document.getElementById("container");

products.forEach(product => {
  const card = document.createElement("div");
  

  card.innerHTML = `
    <section class="product-card">
    
    <div class="${product.id}">
       <div class="product-image-1">
        <a href="${product.link}"><img src="${product.image}" alt="" /></a>
      </div>
      <br> <br>
      <h3><a href="${product.link}"  class="text-decor">${product.name}</a></h3>
       <br>
       <li class="product" data-price="${product.price}">₱${product.price}</li>
       <li  class="text-decor"> ${product.cpu} </li>
        <li  class="text-decor"> ${product.ram} </li>
        <li  class="text-decor">STORAGE: ${product.storage} </li> 
        
      </div>
      </section> 
  `;

  container.appendChild(card);
});













const searchBar = document.getElementById("search");
const items = document.querySelectorAll(".product-card, .Pro-1, .Pro-2 .Pro-3, .Pro-4, .Pro-5, .Pro-6, .Pro-7, .Pro-8, .Pro-9, .Pro-10");

searchBar.addEventListener("keyup", () => {
  const filter = searchBar.value.toLowerCase();

  items.forEach(item => {
    const text = item.textContent.toLowerCase();

    if (text.includes(filter)) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
});







document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("price-range-up-to");
  const displayPrice = document.getElementById("price-value");
  const products = document.querySelectorAll(".product-card, .Pro-1, .Pro-2, .Pro-3, .Pro-4, .Pro-5, .Pro-6, .Pro-7, .Pro-8, .Pro-9, .Pro-10 "); 

  slider.addEventListener("input", () => {
    const maxPrice = Number(slider.value);
    displayPrice.textContent = maxPrice;

    products.forEach(product => {
      const price = Number(product.querySelector(".product").getAttribute("data-price"));
      product.style.display = price <= maxPrice ? "block" : "none";
    });
  });
});
