/* Main entry point for the application - renders the root React component */
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './main.css'

/**
 * Trava contra a tradução automática do navegador.
 *
 * O Chrome (e o Google Tradutor) envolvem nós de texto em <font> quando decide
 * traduzir uma página. O React perde a referência desses nós e estoura
 * "NotFoundError: Falha ao executar 'removeChild' em 'Node'" — é a tela
 * "Algo não funcionou como esperado" que o usuário viu.
 *
 * O index.html já traz lang="pt-BR" e translate="no"; isto aqui é o reforço em
 * runtime, para o caso de a tradução ser aplicada antes de a página terminar de
 * carregar (acontece com o Chrome em algumas versões).
 */
function travarTraducaoAutomatica() {
  document.documentElement.setAttribute('translate', 'no')
  document.documentElement.classList.add('notranslate')
  document.body?.classList.add('notranslate')

  const root = document.getElementById('root')
  if (root) {
    root.setAttribute('translate', 'no')
    root.classList.add('notranslate')
  }
}

travarTraducaoAutomatica()

// Reforço por 60s: a tradução pode ser aplicada depois do primeiro render
// (ex.: quando o Chrome termina de carregar o dicionário). A cada segundo,
// removemos class="translated-*" e o atributo translate que o tradutor insere.
const inicio = Date.now()
const vigilante = window.setInterval(() => {
  travarTraducaoAutomatica()

  document
    .querySelectorAll('html[class*="translated-"], body[class*="translated-"]')
    .forEach((el) => {
      el.classList.forEach((c) => {
        if (c.startsWith('translated-')) el.classList.remove(c)
      })
    })

  if (Date.now() - inicio > 60000) window.clearInterval(vigilante)
}, 1000)

// @skip-protected: Do not remove. Required for React rendering.
createRoot(document.getElementById('root')!).render(<App />)
