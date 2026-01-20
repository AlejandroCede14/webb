//1.Mensaje de Contacto
function mostrarMensaje(){
    alert("Gracias por contactar a Helados Cedeño 🍦. Pronto responderemos tu mensaje.");
}

//2.Resaltar Página Activa del Menú
const enlaces=document.querySelectorAll("nav a");

enlaces.forEach(enlace =>{
    if(enlace.href===window.location.href){
        enlace.Style.backgroundColor="#ff5d8f";
        enlace.Style.color="white";
        enlace.Style.padding="5px 10px";
        enlace.Style.borderRadius="5px";
    }
});

//3.Mostrar Información del Producto Seleccionado
function mostarProducto(sabor){
    alert("Has seleccionado helado de " +sabor+". Elaborado con ingredientes naturales.");
}

//4.Saludo Dinámico Según la Hora
const hora=new Date().getHours();
let saludo="";

if(hora<12){
    saludo="Buenos días";
}else if(hora<18){
    saludo="Buenas tardes";
}else{
    saludo="Buenas noches";
}

console.log(saludo +", bienvenido a Helados Cedeño 🍦");