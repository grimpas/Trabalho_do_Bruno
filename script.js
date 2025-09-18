function calcular(sinal) {
  const num1 = document.getElementById("num1").value;
  const num2 = document.getElementById("num2").value;
  document.getElementById("resultado").innerHTML =
    "Resultado: " + eval(num1 + sinal + num2);
}
