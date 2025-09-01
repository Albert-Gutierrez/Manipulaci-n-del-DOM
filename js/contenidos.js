const cajaUnica = document.getElementById('caja-unica');
const titulo2 = document.querySelector('#tituloEstilos');

//cambiar contenido a elementos unicos
cajaUnica.innerText = "Cambio en el texto #1 con innerText"
cajaUnica.innerHTML = "cambio en el texto #2 con inerHTML"
cajaUnica.textContent = "cambio en el texto #3 con textContent"
//cambiamos el titulo de la seccion estilos en su h2
titulo2.innerText = "Manipulacion de estilos css y clases"


//CAMBIAR CONTENIDOS A ELEMENTOS MULTIPLES
const cajas =document.querySelectorAll('.caja-contenidos');

cajas.forEach((caja, index) => {
    caja.textContent = "Caja multiple número  " + index;
    caja.style.color = "blue";
    caja.style.fontSize = "30px";
    caja.style.textAlign = "right";
});