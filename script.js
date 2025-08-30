const inputEL = document.querySelector(".input");
const resultadoEL = document.querySelector(".resultado");

let token;
let resultado;
const palabrasReservadas = ["if", "else"];
inputEL.addEventListener("input", (e) => {
  token = e.target.value;
  resultado = handleLexicAnalizer(token);
  resultadoEL.textContent = resultado;
});

function handleLexicAnalizer(token) {
  // reservadas
  if (palabrasReservadas.includes(token))
    return `Palabra reservada: ${token.toUpperCase()}`;
  // ID's
  if (/^[a-zA-Z_][a-zA-Z_0-9]*$/.test(token))
    return (resultado = `ID: ${token}`);
  // Numero
  if (/^\d+$/.test(token)) return `NUM: ${token}`;
  // Flotante
  if (/^\d+\.\d+$/.test(token)) return `FLOAT: ${token}`;
  // Operador
  if (/^[+\-*/]$/.test(token)) return `OPERATOR: ${token}`;

  return `Token desconocido: ${token}`;
}
