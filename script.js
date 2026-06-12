const pergunta = {
    texto: "Qual missão você escolheria?",
    alternativas: [
        "Explorar uma floresta",
        "Viajar para o espaço",
        "Mergulhar no oceano"
    ]
};

let areaPergunta = document.getElementById("pergunta");
let areaAlternativas = document.getElementById("alternativas");
let resultado = document.getElementById("resultado");

areaPergunta.innerHTML = `<h2>${pergunta.texto}</h2>`;

for (let alternativa of pergunta.alternativas) {

    let botao = document.createElement("button");

    botao.textContent = alternativa;

    botao.addEventListener("click", function () {

        let nome = document.getElementById("nome").value;

        if (nome === "") {
            nome = "Jogador";
        }

        resultado.textContent =
            `${nome}, sua escolha foi: ${alternativa}`;

        document.body.style.backgroundColor = "#bfdbfe";

        areaAlternativas.innerHTML = "";
    });

    areaAlternativas.appendChild(botao);
}

document.getElementById("titulo")
.addEventListener("mouseover", function () {
    this.textContent = "Boa sorte na missão!";
});

document.getElementById("titulo")
.addEventListener("mouseout", function () {
    this.textContent = "Quiz de Missões";
});
