/*const moto = prompt("Qual é sua moto? ");
const placa = prompt("Qual é sua placa?");
const kmatual = prompt("Qual é o KM atual da moto?");

 alert(
  `sua moto é: ${moto} A placa da moto é : ${placa} E o KM dela estar: ${kmatual}`,
);

! = negação

&& = E - precisar ter as 2 pendecias para ser true(verdadeiro)

|| = ou - precisa ser umas das pendencias para ser true(verdadeiro)

*/

const inputMoto = document.getElementById("inputMoto");
const inputPlaca = document.getElementById("inputPlaca");
const inputKm = document.getElementById("inputKm");

const modalMoto = document.getElementById("modalMoto");
const btnConfig = document.getElementById("btn-config-motor");

btnConfig.addEventListener("click", abrir);

function abrir() {
  modalMoto.classList.remove("hidden");
}

function registro() {
  if (moto && placa && kmatual) {
  }
}
