let listaNumerosSorteados = [];
let intentos = 0;
let numeroSecreto = 0;
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
  let elementoHTML = document.querySelector(elemento);
  elementoHTML.innerHTML = texto;
  
  return;
}