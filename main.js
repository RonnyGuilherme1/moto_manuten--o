const moto = prompt("Qual é sua moto? ");
const placa = prompt("Qual é sua placa?");
const kmatual = prompt("Qual é o KM atual da moto?");

/* alert(
  `sua moto é: ${moto} A placa da moto é : ${placa} E o KM dela estar: ${kmatual}`,
);
*/

document.getElementById("mymotorcycle").textContent = moto;
document.getElementById("myplate").textContent = placa;
document.getElementById("km").textContent = kmatual;
