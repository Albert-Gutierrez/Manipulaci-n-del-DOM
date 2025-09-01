//MANIPULACION DE ESTILOS DE UN ELEMENTO UNICO
const estiloColor = document.getElementById('estilo-unico');

estiloColor.style.color = "white";
estiloColor.style.background = "blue";
estiloColor.style.textAlign = "center";

//CAMBIAR ESTILOS A ELEMENTOS MULTIPLES TENIENDO EN CUNETA SU CONTENEDOR PADRE
const cajaEstilos = document.querySelectorAll('#estilos .caja');
cajaEstilos.forEach((caja, index) => {
    caja.style.border = "2px dashed blue";
});

//MANIPILACION DE CLASES
estiloColor.classList.add("active");
