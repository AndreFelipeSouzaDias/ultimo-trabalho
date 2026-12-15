const botaoEscuro = document.getElementById("botaoEscuro");

botaoEscuro.addEventListener("click", function () {
    document.body.classList.toggle("modo-escuro");

    const modoEscuro = document.body.classList.contains("modo-escuro");

    if (modoEscuro) {
        botaoEscuro.innerHTML = '<i class="bi bi-sun-fill"></i> Modo claro';
    } else {
        botaoEscuro.innerHTML = '<i class="bi bi-moon-fill"></i> Modo escuro';
    }

    localStorage.setItem("modoEscuro", modoEscuro);
});

if (localStorage.getItem("modoEscuro") === "true") {
    document.body.classList.add("modo-escuro");
    botaoEscuro.innerHTML = '<i class="bi bi-sun-fill"></i> Modo claro';
}
