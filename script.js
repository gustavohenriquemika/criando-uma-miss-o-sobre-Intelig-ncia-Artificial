// Estrutura com todas as fases e caminhos da história
const fases = {
    inicio: {
        texto: "Qual missão você escolheria?",
        alternativas: [
            { texto: "Explorar uma floresta", proximo: "floresta" },
            { texto: "Viajar para o espaço", proximo: "espaco" },
            { texto: "Mergulhar no oceano", proximo: "oceano" }
        ]
    },
    floresta: {
        texto: "Você entrou na floresta e encontrou uma IA antiga em um totem oculto. O que você faz?",
        alternativas: [
            { texto: "Tentar ativar a IA para decifrar dados", proximo: "fim_vitoria" },
            { texto: "Ignorar o totem e voltar para a base", proximo: "fim_derrota" }
        ]
    },
    espaco: {
        texto: "Sua nave detectou um sinal de rádio gerado por robôs autônomos em Marte. Qual o plano?",
        alternativas: [
            { texto: "Fazer o download dos dados do sinal", proximo: "fim_vitoria" },
            { texto: "Mudar a rota para evitar riscos", proximo: "fim_derrota" }
        ]
    },
    oceano: {
        texto: "No fundo do oceano, você descobre um laboratório que estuda corais usando uma IA. O que fará?",
        alternativas: [
            { texto: "Ajudar a IA a calibrar os sensores", proximo: "fim_vitoria" },
            { texto: "Coletar amostras sem falar com a IA", proximo: "fim_derrota" }
        ]
    },
    fim_vitoria: {
        texto: "Parabéns! Sua decisão ajudou a Inteligência Artificial a evoluir de forma segura!",
        alternativas: [] 
    },
    fim_derrota: {
        texto: "Fim da missão. A oportunidade de aprender mais sobre a IA foi perdida.",
        alternativas: [] 
    }
};

// Seleção dos elementos do HTML
let areaPergunta = document.getElementById("pergunta");
let areaAlternativas = document.getElementById("alternativas");
let resultado = document.getElementById("resultado");

// Função principal que atualiza a tela com o cenário atual
function carregarFase(nomeDaFase) {
    let faseAtual = fases[nomeDaFase];
    
    // Atualiza o texto da pergunta/cenário
    areaPergunta.innerHTML = `<h2>${faseAtual.texto}</h2>`;
    
    // Limpa os botões anteriores para colocar os novos
    areaAlternativas.innerHTML = "";

    // Se a fase não tiver alternativas, chegamos ao fim da história
    if (faseAtual.alternativas.length === 0) {
        return;
    }

    // Cria um botão novo para cada alternativa do cenário
    for (let alternativa of faseAtual.alternativas) {
        let botao = document.createElement("button");
        botao.textContent = alternativa.texto;

        botao.addEventListener("click", function () {
            // Pega o nome do jogador ou define "Jogador" como padrão
            let nomeInput = document.getElementById("nome");
            let nome = nomeInput ? nomeInput.value : "";
            if (nome === "") { nome = "Jogador"; }

            // Mostra a última escolha feita abaixo
            resultado.textContent = `${nome}, sua escolha foi: ${alternativa.texto}`;
            
            // Muda o fundo para a cor azul clara solicitada no seu código original
            document.body.style.backgroundColor = "#bfdbfe";

            // Executa a função novamente passando o próximo cenário
            carregarFase(alternativa.proximo);
        });

        areaAlternativas.appendChild(botao);
    }
}

// Inicializa o jogo carregando a primeira fase da lista
carregarFase("inicio");

// Mantém os eventos de passar o mouse sobre o título do seu código original
let tituloElemento = document.getElementById("titulo");
if (tituloElemento) {
    tituloElemento.addEventListener("mouseover", function () {
        this.textContent = "Boa sorte na missão!";
    });

    tituloElemento.addEventListener("mouseout", function () {
        this.textContent = "Quiz de Missões";
    });
}
