// Seleciona todos os cartões de postagem da página (eventos em múltiplos elementos)
const todosOsPosts = document.querySelectorAll('.post-card');

// Percorre cada post individualmente para configurar sua própria interação
todosOsPosts.forEach((post) => {
  const botaoCurtir = post.querySelector('.btn-curtir');
  const elementoNumero = post.querySelector('.contador-numero');
  const statusDestaque = post.querySelector('.status-destaque');

  // Lê o valor inicial de curtidas definido no atributo HTML
  let totalLikes = Number(post.dataset.likesIniciais) || 0;
  let jaCurtiu = false;

  // Função com lógica condicional para verificar se o post atingiu destaque
  function atualizarDestaque() {
    if (totalLikes >= 10) {
      statusDestaque.textContent = '★ Artigo em destaque na turma!';
    } else {
      statusDestaque.textContent = '';
    }
  }

  // Verifica o estado inicial assim que a página carrega
  atualizarDestaque();

  // Escuta o evento de clique no botão de cada postagem
  botaoCurtir.addEventListener('click', () => {
    // Lógica condicional de alternância (curtir / descurtir de forma transparente)
    if (!jaCurtiu) {
      totalLikes += 1;
      jaCurtiu = true;
      botaoCurtir.textContent = 'Curtido ✓';
      botaoCurtir.classList.add('curtido');
      botaoCurtir.setAttribute('aria-pressed', 'true');
    } else {
      totalLikes -= 1;
      jaCurtiu = false;
      botaoCurtir.textContent = 'Curtir';
      botaoCurtir.classList.remove('curtido');
      botaoCurtir.setAttribute('aria-pressed', 'false');
    }

    // Atualiza o número na tela (manipulação do DOM)
    elementoNumero.textContent = totalLikes;

    // Reavalia se o artigo entrou ou saiu do status de destaque
    atualizarDestaque();
  });
});
