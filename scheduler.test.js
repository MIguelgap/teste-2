<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SO Process Race</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="hero">
    <nav>
      <strong>SO Process Race</strong>
      <span>Sistemas Operacionais</span>
    </nav>

    <section class="hero-content">
      <div>
        <p class="tag">Simulador visual de escalonamento</p>
        <h1>Corrida de Processos da CPU</h1>
        <p>
          Projeto web funcional que demonstra como o sistema operacional organiza processos
          usando FCFS, SJF, Prioridade e Round Robin.
        </p>
        <a href="#simulador" class="button">Iniciar simulação</a>
      </div>

      <div class="cpu-card">
        <div class="cpu-top"></div>
        <div class="cpu-core">CPU</div>
        <div class="cpu-pins"></div>
      </div>
    </section>
  </header>

  <main id="simulador">
    <section class="panel">
      <div class="panel-title">
        <h2>Configuração da simulação</h2>
        <p>Escolha o algoritmo e visualize a linha do tempo de execução.</p>
      </div>

      <div class="controls">
        <label>
          Algoritmo
          <select id="algorithm">
            <option value="rr">Round Robin</option>
            <option value="fcfs">FCFS</option>
            <option value="sjf">SJF</option>
            <option value="priority">Prioridade</option>
          </select>
        </label>

        <label>
          Quantum
          <input id="quantum" type="number" min="1" value="2" />
        </label>

        <button id="simulate">Simular</button>
      </div>
    </section>

    <section class="grid">
      <article class="panel">
        <h2>Processos</h2>
        <div id="process-list" class="process-list"></div>
      </article>

      <article class="panel">
        <h2>Resultado</h2>
        <div id="summary" class="summary"></div>
      </article>
    </section>

    <section class="panel">
      <h2>Pista de execução</h2>
      <p class="muted">
        Cada bloco representa um intervalo de tempo em que a CPU executou um processo.
      </p>
      <div id="timeline" class="timeline"></div>
    </section>

    <section class="panel">
      <h2>Explicação para apresentação</h2>
      <p>
        O objetivo do projeto é transformar um conceito teórico de Sistemas Operacionais
        em uma simulação visual. O usuário escolhe um algoritmo, o servidor calcula a ordem
        de execução e a página mostra a linha do tempo, tempo médio de espera,
        tempo médio de retorno e uso da CPU.
      </p>
    </section>
  </main>

  <footer>
    Desenvolvido para apresentação acadêmica de Sistemas Operacionais.
  </footer>

  <script src="./app.js"></script>
</body>
</html>
