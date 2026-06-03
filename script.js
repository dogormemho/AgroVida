/* ============================================================
   AgroVida — script.js
   Responsável por:
     1. Lógica completa do quiz (perguntas, respostas, pontuação)
     2. Animações de entrada via IntersectionObserver
   ============================================================ */

'use strict';

/* ────────────────────────────────────────────────
   BANCO DE PERGUNTAS
   Cada objeto tem: pergunta, array de 4 opções,
   índice da opção correta (0-3) e explicação.
──────────────────────────────────────────────── */
const perguntas = [
  {
    pergunta: 'O que é agricultura sustentável?',
    opcoes: [
      'Produção agrícola que esgota os recursos naturais para maximizar lucros.',
      'Um modelo de produção que atende às necessidades atuais sem comprometer as gerações futuras.',
      'Agricultura que utiliza exclusivamente máquinas pesadas e agroquímicos.',
      'Método que proíbe completamente o uso de qualquer tecnologia no campo.'
    ],
    correta: 1,
    explicacao: 'A agricultura sustentável busca produzir alimentos de forma responsável, preservando os recursos naturais para as futuras gerações.'
  },
  {
    pergunta: 'Qual técnica de irrigação é considerada a mais eficiente no uso da água?',
    opcoes: [
      'Irrigação por inundação.',
      'Irrigação por aspersão convencional.',
      'Irrigação por gotejamento.',
      'Irrigação por pivô central de alta vazão.'
    ],
    correta: 2,
    explicacao: 'A irrigação por gotejamento entrega água diretamente às raízes, reduzindo perdas por evaporação e escoamento superficial.'
  },
  {
    pergunta: 'O que é compostagem?',
    opcoes: [
      'Queima controlada de resíduos agrícolas para gerar energia.',
      'Processo de decomposição de matéria orgânica para produção de adubo natural.',
      'Técnica de armazenamento a frio de alimentos perecíveis.',
      'Método de irrigação que usa água residual tratada.'
    ],
    correta: 1,
    explicacao: 'A compostagem transforma resíduos orgânicos em adubo natural rico em nutrientes, melhorando a qualidade do solo.'
  },
  {
    pergunta: 'Qual prática ajuda a preservar as nascentes de rios?',
    opcoes: [
      'Desmatamento das áreas ao redor das nascentes.',
      'Pavimentação do solo próximo às fontes d\'água.',
      'Manutenção de mata ciliar ao longo das margens de rios e nascentes.',
      'Uso intensivo de agrotóxicos nas proximidades dos cursos d\'água.'
    ],
    correta: 2,
    explicacao: 'A mata ciliar protege as margens dos rios, evita erosão, filtra poluentes e garante a regularidade da vazão das nascentes.'
  },
  {
    pergunta: 'O que é segurança alimentar?',
    opcoes: [
      'Garantia de que todas as pessoas têm acesso a alimentos suficientes, seguros e nutritivos.',
      'Sistema de vigilância contra adulteração de alimentos industrializados.',
      'Uso exclusivo de alimentos processados e embalados.',
      'Proibição da importação de alimentos de outros países.'
    ],
    correta: 0,
    explicacao: 'Segurança alimentar significa que todas as pessoas, em todos os momentos, têm acesso físico e econômico a alimentos suficientes e nutritivos.'
  },
  {
    pergunta: 'Qual é o principal benefício do plantio de árvores nativas em propriedades rurais?',
    opcoes: [
      'Aumentar o consumo de água no solo.',
      'Reduzir a biodiversidade local.',
      'Contribuir para a recuperação de ecossistemas, sequestrar carbono e atrair polinizadores.',
      'Impedir a entrada de luz solar nas lavouras próximas.'
    ],
    correta: 2,
    explicacao: 'Árvores nativas recuperam ecossistemas, sequestram carbono da atmosfera, protegem o solo e atraem insetos polinizadores essenciais para a produção agrícola.'
  },
  {
    pergunta: 'O que é rotação de culturas?',
    opcoes: [
      'Plantar a mesma cultura repetidamente no mesmo local por décadas.',
      'Alternar diferentes tipos de culturas em uma mesma área ao longo dos ciclos agrícolas.',
      'Girar mecanicamente as plantas para garantir incidência uniforme de sol.',
      'Exportar cultivos para diferentes regiões do país.'
    ],
    correta: 1,
    explicacao: 'A rotação de culturas melhora a fertilidade do solo, reduz pragas e doenças e diminui a necessidade de fertilizantes químicos.'
  },
  {
    pergunta: 'Qual atitude contribui diretamente para reduzir o desperdício de alimentos?',
    opcoes: [
      'Comprar grandes quantidades de alimentos sem planejamento.',
      'Descartar alimentos com imperfeições estéticas sem consumi-los.',
      'Planejar as refeições da semana e armazenar corretamente os alimentos.',
      'Depender exclusivamente de alimentos processados com longa validade.'
    ],
    correta: 2,
    explicacao: 'Planejar refeições e armazenar bem os alimentos reduz desperdício, economiza dinheiro e diminui o lixo orgânico destinado a aterros.'
  },
  {
    pergunta: 'Por que a biodiversidade é importante para a agricultura?',
    opcoes: [
      'Porque aumenta a necessidade de pesticidas para controlar pragas.',
      'Porque polinizadores, predadores naturais e microrganismos do solo são fundamentais para a produção agrícola.',
      'Porque reduz a variedade de alimentos disponíveis para os consumidores.',
      'Porque dificulta o crescimento de plantas cultivadas.'
    ],
    correta: 1,
    explicacao: 'A biodiversidade fornece serviços ecossistêmicos essenciais como polinização, controle natural de pragas e manutenção da fertilidade do solo.'
  },
  {
    pergunta: 'O que caracteriza uma agrofloresta?',
    opcoes: [
      'Sistema exclusivo de criação de animais em confinamento.',
      'Monocultura de grande escala com alto uso de insumos químicos.',
      'Sistema que integra árvores, arbustos e culturas agrícolas na mesma área, imitando a estrutura de uma floresta.',
      'Técnica de irrigação subterrânea para culturas de alto valor.'
    ],
    correta: 2,
    explicacao: 'Agroflorestas combinam espécies arbóreas com cultivos e, em alguns casos, animais, promovendo biodiversidade, produção diversificada e regeneração do solo.'
  }
];

/* ────────────────────────────────────────────────
   ESTADO DO QUIZ
──────────────────────────────────────────────── */
let indiceAtual  = 0;  // pergunta atual
let pontuacao    = 0;  // acertos
let respondida   = false; // evita múltiplos cliques

/* ────────────────────────────────────────────────
   REFERÊNCIAS AO DOM
──────────────────────────────────────────────── */
const elStart         = document.getElementById('quiz-start');
const elQuestionArea  = document.getElementById('quiz-question-area');
const elResult        = document.getElementById('quiz-result');
const elQuestionText  = document.getElementById('question-text');
const elOptions       = document.getElementById('quiz-options');
const elFeedback      = document.getElementById('quiz-feedback');
const elFeedbackText  = document.getElementById('feedback-text');
const elBtnNext       = document.getElementById('btn-next');
const elProgressFill  = document.getElementById('progress-fill');
const elProgressLabel = document.getElementById('progress-label');
const elResultIcon    = document.getElementById('result-icon');
const elResultScore   = document.getElementById('result-score');
const elResultMsg     = document.getElementById('result-msg');
const elResultBar     = document.getElementById('result-bar');

/* ────────────────────────────────────────────────
   FUNÇÕES PÚBLICAS (chamadas pelo HTML via onclick)
──────────────────────────────────────────────── */

/**
 * Inicia o quiz: esconde a tela inicial e mostra a primeira pergunta.
 */
function iniciarQuiz() {
  indiceAtual = 0;
  pontuacao   = 0;
  respondida  = false;

  elStart.style.display         = 'none';
  elResult.hidden               = true;
  elQuestionArea.hidden         = false;

  renderizarPergunta();
}

/**
 * Avança para a próxima pergunta ou exibe o resultado final.
 */
function proximaPergunta() {
  indiceAtual++;

  if (indiceAtual < perguntas.length) {
    renderizarPergunta();
  } else {
    mostrarResultado();
  }
}

/**
 * Reinicia o quiz do zero.
 */
function reiniciarQuiz() {
  elResult.hidden       = true;
  elQuestionArea.hidden = true;
  elStart.style.display = '';

  // Rola suavemente até a seção do quiz
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
}

/* ────────────────────────────────────────────────
   FUNÇÕES INTERNAS
──────────────────────────────────────────────── */

/**
 * Renderiza a pergunta atual com suas opções e atualiza a barra de progresso.
 */
function renderizarPergunta() {
  respondida = false;
  elFeedback.hidden = true;
  elFeedback.className = 'quiz__feedback';
  elBtnNext.hidden = true;

  const q = perguntas[indiceAtual];

  // Barra de progresso
  const pct = ((indiceAtual) / perguntas.length) * 100;
  elProgressFill.style.width = pct + '%';
  elProgressLabel.textContent = `Pergunta ${indiceAtual + 1} de ${perguntas.length}`;

  // Texto da pergunta
  elQuestionText.textContent = `${indiceAtual + 1}. ${q.pergunta}`;

  // Gera botões de opção
  const letras = ['A', 'B', 'C', 'D'];
  elOptions.innerHTML = '';

  q.opcoes.forEach((opcao, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz__option';
    btn.type = 'button';
    btn.setAttribute('aria-label', `Opção ${letras[i]}: ${opcao}`);
    btn.innerHTML = `
      <span class="option-letter" aria-hidden="true">${letras[i]}</span>
      <span>${opcao}</span>
    `;
    btn.addEventListener('click', () => verificarResposta(i));
    elOptions.appendChild(btn);
  });
}

/**
 * Verifica se a opção clicada está correta, fornece feedback visual e habilita o avanço.
 * @param {number} indiceEscolhido - Índice da opção selecionada pelo usuário.
 */
function verificarResposta(indiceEscolhido) {
  // Impede responder mais de uma vez por pergunta
  if (respondida) return;
  respondida = true;

  const q = perguntas[indiceAtual];
  const botoesOpcao = elOptions.querySelectorAll('.quiz__option');
  const acertou = indiceEscolhido === q.correta;

  // Desabilita todos os botões
  botoesOpcao.forEach(btn => { btn.disabled = true; });

  // Destaca a opção correta e a incorreta (se houver)
  botoesOpcao[q.correta].classList.add('correta');

  if (acertou) {
    pontuacao++;
  } else {
    botoesOpcao[indiceEscolhido].classList.add('incorreta');
  }

  // Exibe mensagem de feedback
  elFeedbackText.textContent = acertou
    ? `✅ Correto! ${q.explicacao}`
    : `❌ Errado. ${q.explicacao}`;

  elFeedback.className = `quiz__feedback ${acertou ? 'feedback--ok' : 'feedback--err'}`;
  elFeedback.hidden = false;

  // Rótulo do botão de avançar
  const ultimaPergunta = indiceAtual === perguntas.length - 1;
  elBtnNext.textContent = ultimaPergunta ? 'Ver Resultado 🏁' : 'Próxima Pergunta →';
  elBtnNext.hidden = false;
}

/**
 * Exibe a tela de resultado com pontuação, barra animada e mensagem de desempenho.
 */
function mostrarResultado() {
  elQuestionArea.hidden = true;
  elResult.hidden = false;

  // Ícone e mensagem de desempenho conforme acertos
  let icone, mensagem;

  if (pontuacao <= 4) {
    icone    = '🌱';
    mensagem = 'Continue aprendendo!';
  } else if (pontuacao <= 7) {
    icone    = '🌿';
    mensagem = 'Bom trabalho!';
  } else {
    icone    = '🌳';
    mensagem = 'Excelente conhecimento sobre sustentabilidade!';
  }

  elResultIcon.textContent  = icone;
  elResultScore.textContent = `Você acertou ${pontuacao} de ${perguntas.length}`;
  elResultMsg.textContent   = mensagem;

  // Barra de resultado animada
  const pct = (pontuacao / perguntas.length) * 100;
  elResultBar.style.width = '0%';

  // Aguarda um frame para a transição CSS funcionar corretamente
  requestAnimationFrame(() => {
    setTimeout(() => {
      elResultBar.style.width = pct + '%';
    }, 80);
  });

  // Atualiza barra de progresso para 100%
  elProgressFill.style.width    = '100%';
  elProgressLabel.textContent   = 'Concluído!';
}

/* ────────────────────────────────────────────────
   ANIMAÇÕES DE ENTRADA POR SCROLL
   Utiliza IntersectionObserver para revelar cards
   quando entram no viewport.
──────────────────────────────────────────────── */
function inicializarAnimacoes() {
  // Verifica suporte ao IntersectionObserver
  if (!('IntersectionObserver' in window)) {
    // Fallback: torna todos os elementos visíveis imediatamente
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Adiciona delay escalonado para cards em sequência
          const delay = i * 80;
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          observer.unobserve(entry.target); // para de observar após animar
        }
      });
    },
    {
      threshold: 0.12,       // aciona quando 12% do elemento está visível
      rootMargin: '0px 0px -40px 0px'
    }
  );

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

/* ────────────────────────────────────────────────
   NAVEGAÇÃO SUAVE — destaca link ativo
──────────────────────────────────────────────── */
function inicializarNavAtiva() {
  const links   = document.querySelectorAll('.nav__link');
  const secoes  = document.querySelectorAll('section[id]');

  if (!('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach(link => {
            link.classList.toggle(
              'nav__link--active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  secoes.forEach(s => obs.observe(s));
}

/* ────────────────────────────────────────────────
   INICIALIZAÇÃO
──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  inicializarAnimacoes();
  inicializarNavAtiva();
});
