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
const formMoto = document.getElementById("formMoto"); // Selecionamos o form

// Eventos de abrir e fechar
btnConfig.addEventListener("click", abrir);
function abrir() {
  modalMoto.classList.remove("hidden");
}

const fecharModalMoto = document.getElementById("fecharModalMoto");
const cancelarModalMoto = document.getElementById("cancelarModalMoto");

fecharModalMoto.addEventListener("click", fechar);
cancelarModalMoto.addEventListener("click", fechar);

function fechar() {
  modalMoto.classList.add("hidden");
}

// Ouvir o 'submit' do formulário é melhor que o 'click' do botão
formMoto.addEventListener("submit", function (event) {
  event.preventDefault(); // Impede a página de recarregar
  salvar();
});

function salvar() {
  // Pegamos os valores atuais no momento do clique
  const nomeMoto = inputMoto.value;
  const placaMoto = inputPlaca.value;
  const kmMoto = inputKm.value;

  // Verificamos se todos estão preenchidos
  if (nomeMoto !== "" && placaMoto !== "" && kmMoto !== "") {
    // Jogando para as divs/spans do HTML
    document.getElementById("mymotorcycle").innerText = nomeMoto;
    document.getElementById("myplate").innerText = placaMoto;
    document.getElementById("km").innerText = kmMoto;
    document.getElementById("mykm").innerText = kmMoto;

    // Fecha o modal e limpa os campos
    fechar();
    formMoto.reset();
  } else {
    alert("Preencha todos os campos antes de salvar!");
  }
}
