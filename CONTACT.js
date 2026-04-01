const button = document.getElementById("submit");
const email = document.getElementById("Email");
const password = document.getElementById("Password");
const text = document.getElementById("text");

button.addEventListener("click", function (){
   if(email.length && password.length && text.length === 0)
   {
    alert("Please add your information");
   }
   else
   {
    alert("Thank You For Contacting Us")
    
   }

});