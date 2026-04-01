/* const products = [
  {
    id: "Pro-1",
    image: "AsusTUFGamingF15FX507ZC4-HN081WGamingLaptop_MechaGrey.webp",
    name: "Asus Tuf Gaming F15 Fx507vu-lp180w",
    price: 10000,
    ram: "16GB",
    cpu: "Ryzen 5",
    storage: "1TB SSD"
  }
  
];






const container = document.getElementById("product-container");

products.forEach(product => {
  const card = document.createElement("div");
   card.classList.add("product-card");
  

  card.innerHTML = `
   <img src="${product.image}" alt="" class="product-image">
  
   
  `;

  container.appendChild(card);
});







const containerAside = document.getElementById("product-aside");

products.forEach(product => {
  const card = document.createElement("div");
   
  

  card.innerHTML = `
   
  
    <aside id="product-aside">
          <h1 class="product-name">${product.name}</h1>
          <p>__________________________________________________________________</p>


           <h1 class="price">${product.price}</h1>
           <br><br>
          <h3>CPU: ${product.cpu}</h3>
          <h3>RAM:${product.ram}</h3>
          <h3>STORAGE: ${product.storage}</h3>
          
          <h3 style="text-align: center;"> DETAILS</h3>
          <p>___________________________________________________________________</p>
          <br>
           <p class="product-des">
            15.6-inch, FHD (1920 x 1080) 16:9, Value IPS-level, Anti-glare display, sRGB:100%, Adobe:75.35%, Refresh Rate:144Hz, G-Sync, MUX Switch + NVIDIA® Advanced Optimus
           </p>
            <br>
         
 
    </aside>
  `;

  containerAside.appendChild(card);
});
 */