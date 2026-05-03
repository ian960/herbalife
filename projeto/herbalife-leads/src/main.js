import './style.css'
import { renderChat } from './components/chat/main.js'

const app = document.querySelector('#app')

function renderLanding() {
  app.innerHTML = `
    <!-- NAVBAR -->
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand">
          <h1>Herbalife</h1>
        </div>
      </div>
    </nav>

    <!-- CARROSSEL -->

    <section class="carousel">
      <div class="carousel-track">
        
        <div class="card">
          <img src="/fotos/emagrecer.jpg" alt="Emagrecimento">
          <div class="card-content">
            <h3>Emagrecimento</h3>
            <p class="card-description">Perca peso de forma saudável e sustentável com uma nutrição equilibrada. Nossos produtos combinam vitaminas, minerais e proteínas essenciais para acelerar o metabolismo, reduzir a fome e manter a energia durante o processo.</p>
 
          </div>
        </div>

        <div class="card">
          <img src="/fotos/energia.jpg" alt="Energia">
          <div class="card-content">
            <h3>Energia</h3>
            <p class="card-description">Mais disposição e vitalidade todos os dias. Com nutrientes de alta absorção, seus níveis de energia aumentam naturalmente, melhorando a resistência, foco mental e desempenho em atividades cotidianas.</p>
 
          </div>
        </div>

        <div class="card">
          <img src="/fotos/forte.jpg" alt="Ganho de massa">
          <div class="card-content">
            <h3>Ganho de Massa Muscular</h3>
            <p class="card-description">Ganhe peso de forma saudável com proteína de alto valor biológico. Nossos suplementos nutricionais potencializam o crescimento muscular, promovem recuperação rápida após treinos e aumentam a força progressivamente.</p>
 
          </div>
        </div>

      </div>
    </section>

    <!-- HERO -->
    <section class="landing">
      <div class="container">
        <h1>Descubra o plano ideal para seu corpo</h1>
        <p>Responda algumas perguntas e receba sua recomendação personalizada</p>
        <button id="start">Começar agora</button>
      </div>
    </section>

    <!-- SOBRE -->
    <section class="about">
      <div class="about-box">
        <h2>Sobre a Herbalife</h2>
        <p>
          Empresa global líder em nutrição, focada em emagrecimento saudável, 
          aumento de energia e bem-estar. Milhares de pessoas já transformaram 
          sua vida com nossos produtos de alta qualidade.
        </p>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
      <p>© 2026 Herbalife - Todos os direitos reservados</p>
    </footer>
  `

  // Evento do botão
  document.getElementById('start').addEventListener('click', () => {
    renderChat(app)
  })
}

// Iniciar
renderLanding()