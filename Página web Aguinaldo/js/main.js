// Escucha cuando se envía el formulario
document.getElementById("formAguinaldo").addEventListener("submit", function(e){
  e.preventDefault();

 // aqui obtengo los valores de los inputs
  const nombre = document.getElementById("nombre").value;
  const sueldo = parseFloat(document.getElementById("sueldo").value);
  const meses = parseInt(document.getElementById("meses").value);

// aqui calcule los  años completos y meses sobrantes
  const anios = Math.floor(meses / 12);
  const mesesSobrantes = meses % 12;

  // Extra por años (máx 10000)
  let extra = anios * 2000;
  if(extra > 10000) extra = 10000;

  // Extra por meses sobrantes
  const extraMeses = mesesSobrantes * 100;
   // calculo el Aguinaldo total
  const aguinaldo = sueldo + extra + extraMeses;
  const total = aguinaldo;

  // Mostrar resultado en pantalla
  const resultadoDiv = document.getElementById("resultado");
  resultadoDiv.classList.remove("d-none");
  resultadoDiv.innerHTML = `
    <strong>Empleado:</strong> ${nombre} <br>
    <strong>Aguinaldo:</strong> $${aguinaldo.toLocaleString()} <br>
    <strong>Total a pagar:</strong> $${total.toLocaleString()}
  `;
});
