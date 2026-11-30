/* ==========================================================================
   SEÇÃO "COMO ATUAMOS"  (Maurício)
   Faz os cartões aparecerem suavemente quando o visitante rola até eles.
   ========================================================================== */

// 1) Avisa o CSS que o JavaScript está funcionando.
//    Só assim os cartões começam escondidos (se o JS falhar, eles continuam visíveis).
document.documentElement.classList.add("js-animacao");

// 2) Pega só os cartões que estão dentro da seção "atuacao"
const cartoes = document.querySelectorAll(".atuacao .cartao");

// 3) Função que mostra um cartão (adiciona a classe "visivel")
function mostrarCartao(cartao) {
  cartao.classList.add("visivel");      
}

// 4) Navegador muito antigo, sem o "vigia" de rolagem: mostra tudo de uma vez
if (!("IntersectionObserver" in window)) {
  cartoes.forEach(mostrarCartao);
} else {
  // 5) O "vigia" avisa quando um elemento entra na tela
  const vigia = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          mostrarCartao(entrada.target);
          vigia.unobserve(entrada.target); // já apareceu, pode parar de vigiar
        }
      });
    },
    { threshold: 0.2 } // dispara quando 20% do cartão estiver visível
  );

  // 6) Observa cada cartão, com um pequeno atraso entre eles
  cartoes.forEach((cartao, indice) => {
    cartao.style.transitionDelay = `${indice * 120}ms`;
    vigia.observe(cartao);
  });
}