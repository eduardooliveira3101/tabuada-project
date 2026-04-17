const listaTabuada = document.querySelector("#lista-tabuada");
const inputTabuada = document.querySelector("#numero");

const btnTabuada = document.querySelector("#adicionar");

inputTabuada.oninput = () => {
  const regex = /\D+/g;
  value = inputTabuada.value.replace(regex, "");
  inputTabuada.value = value;
};

btnTabuada.addEventListener("click", () => {
  let value = inputTabuada.value;

  let number = 1;

  for (number; number <= 10; number++) {
    let calc = value * number;

    const result = document.createElement("div");
    result.classList.add("result");

    result.textContent = `${value} x ${number} = ${calc}`;

    listaTabuada.append(result);
  }

  inputTabuada.value = "";

  //;
});
