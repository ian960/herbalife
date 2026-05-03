import './style.css'

export function renderChat(app) {
  // Criar overlay
  const overlay = document.createElement('div')
  overlay.className = 'chat-overlay'
  
  // Adicionar modal com chat
  overlay.innerHTML = `
  <div class="chat-modal">
    <div class="chat-container">
      
      <div class="chat-header">
        <span>Assistente Herbal</span>
        <button id="close">✕</button>
      </div>

      <div class="chat-messages" id="messages"></div>

      <div class="chat-options" id="options"></div>

    </div>
  </div>
  `

  // Adicionar overlay ao app (não substitui, apenas adiciona por cima)
  app.appendChild(overlay)

  const messages = document.querySelector('#messages')
  const options = document.querySelector('#options')
  const close = document.querySelector('#close')
  const chatOverlay = document.querySelector('.chat-overlay')

  let step = 0
  let data = {}

  close.onclick = () => {
    chatOverlay.remove()
  }

  function addMessage(text, type) {
    const msg = document.createElement('div')
    msg.className = type
    msg.innerText = text
    messages.appendChild(msg)
    messages.scrollTop = messages.scrollHeight
  }

  function clearOptions() {
    options.innerHTML = ''
  }

  function nextStep() {
    step++

    if (step === 1) {
      addMessage('Qual seu objetivo?', 'bot')

      options.innerHTML = `
        <button class="option">Emagrecer</button>
        <button class="option">Ganhar massa</button>
      `

      document.querySelectorAll('.option').forEach(btn => {
        btn.onclick = () => {
          data.objetivo = btn.innerText
          addMessage(data.objetivo, 'user')
          clearOptions()
          nextStep()
        }
      })
    }

    else if (step === 2) {
      addMessage('Qual seu peso (kg)?', 'bot')

      options.innerHTML = `
        <input id="peso" type="number" placeholder="Ex: 70" />
        <button id="next">Continuar</button>
      `

      document.querySelector('#next').onclick = () => {
        const v = document.querySelector('#peso').value
        if (!v) return
        data.peso = v
        addMessage(v + ' kg', 'user')
        clearOptions()
        nextStep()
      }
    }

    else if (step === 3) {
      addMessage('Qual sua altura (cm)?', 'bot')

      options.innerHTML = `
        <input id="altura" type="number" placeholder="Ex: 175" />
        <button id="next">Continuar</button>
      `

      document.querySelector('#next').onclick = () => {
        const v = document.querySelector('#altura').value
        if (!v) return
        data.altura = v
        addMessage(v + ' cm', 'user')
        clearOptions()
        nextStep()
      }
    }

    else if (step === 4) {
      addMessage('Quantos dias você treina por semana?', 'bot')

      options.innerHTML = `
        <div class="slider-container">
          <div class="slider-track" id="track">
            <div class="slider-fill" id="fill"></div>

            ${[0,1,2,3,4,5,6,7].map((n,i)=>`
              <div class="slider-mark" style="left:${(i/7)*100}%">${n}</div>
            `).join('')}

            <div class="slider-thumb" id="thumb"></div>
          </div>
        </div>

        <button id="next">Continuar</button>
      `

      const track = document.getElementById('track')
      const thumb = document.getElementById('thumb')
      const fill = document.getElementById('fill')

      let value = 0
      let dragging = false

      function update(x) {
        const rect = track.getBoundingClientRect()
        let pos = x - rect.left
        pos = Math.max(0, Math.min(pos, rect.width))

        value = Math.round((pos / rect.width) * 7)
        const px = (value / 7) * rect.width

        thumb.style.left = px + 'px'
        fill.style.width = px + 'px'
      }

      thumb.onmousedown = () => dragging = true
      document.onmouseup = () => dragging = false
      document.onmousemove = e => dragging && update(e.clientX)
      track.onclick = e => update(e.clientX)

      document.querySelector('#next').onclick = () => {
        data.dias = value
        addMessage(value + ' dias', 'user')
        clearOptions()
        nextStep()
      }
    }

    else if (step === 5) {
      addMessage('Qual seu nome?', 'bot')

      options.innerHTML = `
        <input id="nome" type="text" placeholder="Ex: João Silva" />
        <button id="next">Continuar</button>
      `

      document.querySelector('#next').onclick = () => {
        const v = document.querySelector('#nome').value.trim()
        if (!v) return
        data.nome = v
        addMessage(v, 'user')
        clearOptions()
        nextStep()
      }
    }

    else if (step === 6) {
      addMessage('Qual seu email?', 'bot')

      options.innerHTML = `
        <input id="email" type="email" placeholder="Ex: joao@email.com" />
        <button id="next">Continuar</button>
      `

      document.querySelector('#next').onclick = () => {
        const v = document.querySelector('#email').value.trim()
        if (!v || !v.includes('@')) {
          alert('Por favor, insira um email válido')
          return
        }
        data.email = v
        addMessage(v, 'user')
        clearOptions()
        nextStep()
      }
    }

    else if (step === 7) {
      addMessage('Qual seu número WhatsApp com DDD? (Ex: 11999999999)', 'bot')

      options.innerHTML = `
        <input id="whatsapp" type="number" placeholder="Ex: 11999999999" />
        <button id="next">Continuar</button>
      `

      document.querySelector('#next').onclick = () => {
        const v = document.querySelector('#whatsapp').value.trim()
        if (!v || v.length < 11) {
          alert('Por favor, insira um número válido com DDD')
          return
        }
        data.whatsapp = v
        addMessage(v, 'user')
        clearOptions()
        nextStep()
      }
    }

    else if (step === 8) {
      // Calcular IMC
      const alturaM = data.altura / 100
      const imc = (data.peso / (alturaM * alturaM)).toFixed(1)
      data.imc = imc

      let categoriaImc = ''
      let planoDetalhado = ''

      if (imc < 18.5) {
        categoriaImc = 'Abaixo do Peso'
        planoDetalhado = 'Plano Ganho de Massa com Nutrição Intensiva - Proteína Premium + Vitaminas'
      } else if (imc < 25) {
        categoriaImc = 'Peso Normal'
        planoDetalhado = 'Plano Manutenção Fitness - Nutrição Balanceada + Termogênicos'
      } else if (imc < 30) {
        categoriaImc = 'Sobrepeso'
        planoDetalhado = 'Plano Emagrecimento Rápido - Suplementos Termogênicos + Controle Calórico'
      } else {
        categoriaImc = 'Obeso'
        planoDetalhado = 'Plano Transformação Total - Emagrecimento Profissional + Acompanhamento Nutritivo'
      }

      addMessage(`Seu IMC: ${imc} kg/m² (${categoriaImc})`, 'bot')
      addMessage(`Plano recomendado: ${planoDetalhado}`, 'bot')
      addMessage('Clique no botão abaixo para confirmar com nossos consultores!', 'bot')

      const mensagemWhatsapp = encodeURIComponent(
        `Olá! Meu nome é ${data.nome}, email: ${data.email}\n\n` +
        `Meus dados:\n` +
        `• Objetivo: ${data.objetivo}\n` +
        `• Peso: ${data.peso} kg\n` +
        `• Altura: ${data.altura} cm\n` +
        `• IMC: ${imc}\n` +
        `• Dias de treino: ${data.dias}\n\n` +
        `Plano recomendado: ${planoDetalhado}\n\n` +
        `Gostaria de mais informações sobre este plano!`
      )

      options.innerHTML = `
        <a href="https://wa.me/5511999999999?text=${mensagemWhatsapp}" target="_blank">
          <button class="option" style="width: 100%;">📱 Enviar pelo WhatsApp</button>
        </a>
      `
    }
  }

  nextStep()
}