const API_URL = "https://open.er-api.com/v6/latest/USD";
let tasaMXN = 0;

fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        tasaMXN = data.rates.MXN;
    })
    .catch(error => {
        console.error("Error al obtener la tasa:", error);
    });

document.getElementById("formulario").addEventListener("submit", function (e) {
    e.preventDefault();

    const dolares = parseFloat(document.getElementById("dolares").value);
    const pesos = dolares * tasaMXN;

    document.getElementById("resultado").textContent =
        "El resultado es: $" + pesos.toFixed(2) + " MXN";
});
