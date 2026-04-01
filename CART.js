document.querySelectorAll(".add-to-cart").forEach( button => {
    button.addEventListener("click", function (){

        const productBox = this.closest(".product-container");
        const productImg = productBox.querySelector("img").src;
        const productName= productBox.querySelector(".product-name").textContent;
        const productPrice= productBox.querySelector(".price").textContent;
        

        let cartlist = JSON.parse(localStorage.getItem("cartlist")) || [];

        cartlist.push({ productImg,  productName, productPrice});

        localStorage.setItem("cartlist", JSON.stringify(cartlist));

        alert("Added to cart");
    });
});


const cart = document.getElementById("cart");

let cartlist = JSON.parse(localStorage.getItem("cartlist")) || [];

if (cartlist.length === 0)
{
    cart.innerHTML ="<p> EMPTY </P>";
}
else
{
    cartlist.forEach(item =>{
        cart.innerHTML +=`
            <div class="cart-style">
              <img src="${item.productImg}" alt="" class="product-img">
              <button class="remove-Button"> REMOVE</button>
                <h2>
                    ${item.productName}
                </h2>
                  <span class="price-display">
                    Price: ${item.productPrice}
                  </span>
                 
                
                
            </div> 


        `;
    }); 
}







  document.querySelectorAll(".remove-Button").forEach(button => {
            button.addEventListener("click", function () {

                const index = this.dataset.index; 

                cartlist.splice(index, 1);
                localStorage.setItem("cartlist", JSON.stringify(cartlist)); 

                location.reload(); 
            });
        });
    

    const TotalPrice=document.getElementById("Total-price");
    let total=0;
        cartlist.forEach(item => {
            let price = item.productPrice.replace(/[^0-9]/g, "");
            total += parseInt(price);
        });

        if (TotalPrice) {
            TotalPrice.textContent = `Total: PHP ${total.toLocaleString()}`;
        }
    


const buyNow = document.getElementById("buy-button");

buyNow.addEventListener("click", function (){
    if (cartlist.length === 0)
    {
    alert("Cart Empty")
    }
    else
    {
        alert("Thank you for buying")
    }
    
})
