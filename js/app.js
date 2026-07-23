// Rocket Pizza

document.addEventListener("DOMContentLoaded", () => {

console.log("Rocket Pizza iniciada");

const botonesAgregar =
document.querySelectorAll(".agregar");

botonesAgregar.forEach((boton)=>{

boton.addEventListener("click",()=>{

alert("Producto agregado correctamente 🍕");

});

});

});