// ==========================================
// 1. PESCA DOS ELEMENTOS DO HTML (DOM)
// ==========================================
const jogador = document.getElementById("nomeJogador");
const estrela = document.getElementById("estrelasJogador");
const adcionar = document.getElementById("btnAdicionar");
const btnSortear = document.getElementById("btnSortear");
const selectQtdTimes = document.getElementById("qtdTimes");
const btnLimpar = document.getElementById("btnLimpar");
const mensagemAviso = document.getElementById("mensagemAviso");

// ==========================================
// 2. FUNÇÃO DE AVISO MODERNO NA TELA (Sem Alert!)
// ==========================================
function mostrarAviso(texto) {
  mensagemAviso.innerText = texto;
  mensagemAviso.classList.add("ativo"); // Faz o card descer bonito

  // Espera 3 segundos e recolhe o card sozinho:
  setTimeout(() => {
    mensagemAviso.classList.remove("ativo");
  }, 3000);
}

// ==========================================
// 3. BANCO DE DADOS (localStorage)
// ==========================================
let listaDeJogadores = JSON.parse(localStorage.getItem("jogadoresPelada")) || [];

// ==========================================
// 4. FUNÇÃO QUE DESENHA OS CONFIRMADOS NA TELA
// ==========================================
function atualizarTela() {
  const listaHtml = document.getElementById("listaJogadores");
  const totalJogadores = document.getElementById("totalJogadores");

  listaHtml.innerHTML = "";
  totalJogadores.innerText = listaDeJogadores.length;

  listaDeJogadores.forEach((j) => {
    listaHtml.innerHTML += `
      <li class="player-item">
        <span>⚽ ${j.nome}</span>
        <span>${"⭐".repeat(j.estrelas)}</span>
      </li>
    `;
  });
}

// Carrega os jogadores já salvos na primeira vez que abre:
atualizarTela();

// ==========================================
// 5. VIGIA DO BOTÃO "+ ADICIONAR"
// ==========================================
adcionar.addEventListener("click", () => {
  const nome = jogador.value.trim();
  const qtdEstrelas = Number(estrela.value);

  // Trava do Fantasminha com o aviso moderno:
  if (nome === "") {
    mostrarAviso("👻 Quem vai jogar, o fantasminha camarada? Digite o nome seu bocó!");
    return;
  }

  // Guarda na lista:
  listaDeJogadores.push({ nome: nome, estrelas: qtdEstrelas });

  // Salva no banco de dados do navegador:
  localStorage.setItem("jogadoresPelada", JSON.stringify(listaDeJogadores));

  // Limpa o campo e foca nele:
  jogador.value = "";
  jogador.focus();

  // Atualiza a lista na tela:
  atualizarTela();
});

// ==========================================
// 6. VIGIA DO BOTÃO "⚖️ SORTEAR TIMES"
// ==========================================
btnSortear.addEventListener("click", () => {
  const qtdTimes = Number(selectQtdTimes.value);

  // Trava se tiver pouco jogador usando o aviso moderno:
  if (listaDeJogadores.length < qtdTimes) {
    mostrarAviso("⚠️ Pouco jogador pra muito time! Adicione mais gente!");
    return;
  }

  // Ordena do melhor para o pior (mais estrelas para menos estrelas):
  const jogadoresOrdenados = [...listaDeJogadores].sort((a, b) => b.estrelas - a.estrelas);

  // Cria as gavetas vazias para cada time:
  let times = [];
  for (let i = 0; i < qtdTimes; i++) {
    times.push({
      nome: `Time ${i + 1}`,
      jogadores: [],
      totalEstrelas: 0
    });
  }

  // Distribui os jogadores equilibrando os craques (estilo cobra):
  jogadoresOrdenados.forEach((j, index) => {
    const timeIndex = index % qtdTimes;
    times[timeIndex].jogadores.push(j);
    times[timeIndex].totalEstrelas += j.estrelas;
  });

  // Desenha os times formados na tela:
  desenharTimes(times);
});

// ==========================================
// 7. FUNÇÃO QUE DESENHA OS TIMES NA TELA
// ==========================================
function desenharTimes(times) {
  const grade = document.getElementById("gradeTimes");
  grade.innerHTML = "";

  times.forEach((time) => {
    let jogadoresHtml = "";
    time.jogadores.forEach((j) => {
      jogadoresHtml += `<li>⚽ ${j.nome} (${"⭐".repeat(j.estrelas)})</li>`;
    });

    grade.innerHTML += `
      <div class="card time-card">
        <h3>${time.nome}</h3>
        <span class="badge">${time.totalEstrelas} Estrelas Totais</span>
        <ul class="player-list">
          ${jogadoresHtml}
        </ul>
      </div>
    `;
  });
}

// ==========================================
// 8. VIGIA DO BOTÃO "LIMPAR LISTA"
// ==========================================
btnLimpar.addEventListener("click", () => {
  if (listaDeJogadores.length === 0) {
    mostrarAviso("A lista já está vazia!");
    return;
  }

  listaDeJogadores = [];
  localStorage.removeItem("jogadoresPelada");
  atualizarTela();
  document.getElementById("gradeTimes").innerHTML = "";
  mostrarAviso("🗑️ Lista apagada com sucesso!");
});