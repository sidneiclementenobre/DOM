console.log("funcionando");

// selecionando elementos através do DOM
// get.ElementById - pegar elemento por id
//document.getElementById("titulo").textContent = "Olá javascript!";

const paragrafo = document.querySelector(".p");
console.log(paragrafo);

const botao = document.querySelector("#btn");
console.log(botao);

const selecionando = document.querySelector(".seletor");
console.log(selecionando);

// querySelector() O primeiro elemento buscado
// querySelectorAll() - todos os elementos
// getElementById - elemento pelo id
// getElementByClassName - todos pela mesma class
// getElementByTagName() todos pela mesma tag

// Modificar elementos

// função - é um bloco de código que você pode reutilizar para executar uma tarefa.

// estrutura de uma função:
/*
function nomeDaFuncao() {
    código a ser executado
}*/

function mudarTitulo() {
  const titulo = document.getElementById("filme");
  titulo.textContent = "Criatura Voraz";
}

function mostrarAlerta() {
  let msg = document.getElementById("mensagem");
  console.log(msg);

  msg.innerHTML = `
  <h2>Atenção</h2>
  <p>Essa é a mensagem de alerta</p>
  `;
}

function estilizar() {
  const p = document.getElementById("paragrafo");
  p.style.color = "green";
  p.style.backgroundColor = "gold";
  p.style.borderRadius = "20px";
  p.style.padding = "10px";
  p.style.textAlign = "center";
}

// addEventListener serve para ouvir eventos
// click, teclas, mouse, scroll
// elemento.addEventListener("evento", function);
const btn = document.getElementById("meuBotao");
btn.addEventListener("click", function () {
  alert("Você clicou no botão");
  btn.textContent = "Obrigado por clicar!";
  btn.style.backgroundColor = "blue";
  btn.style.color = "yellow";
});
