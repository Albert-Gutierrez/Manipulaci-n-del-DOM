const botonFacebook = document.getElementById("btn-facebook");
const ImagenPrueba = document.querySelector("#imagen-unica");

botonFacebook.innerHTML =  '<img src="img/facebook.png">';
ImagenPrueba.setAttribute("alt", "texto alternativo agregado por JS");
botonFacebook.setAttribute('href', 'https://www.facebook.com/?locale=es_LA');
