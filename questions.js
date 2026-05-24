// Cada pergunta tem 4 opções ordenadas da mais humilde (score 0) à mais orgulhosa (score 3).
// A pontuação final é a soma dos scores escolhidos, normalizada de 0 a 100.
const QUESTIONS = [
  {
    text: "Alguém aponta um erro que você cometeu. Como você costuma reagir?",
    options: [
      { text: "Reconheço o erro e agradeço por ter sido avisado.",           score: 0 },
      { text: "Reconheço, mas sinto um leve desconforto por dentro.",         score: 1 },
      { text: "Reconheço só depois de refletir um pouco, no calor não consigo.", score: 2 },
      { text: "Sinto necessidade de explicar por que errei ou de mostrar o que o outro também errou.", score: 3 }
    ]
  },
  {
    text: "Um projeto em grupo dá certo. Como você fala sobre isso depois?",
    options: [
      { text: "Destaco a contribuição de cada pessoa, incluindo a minha.",    score: 0 },
      { text: "Falo do grupo em geral, sem entrar em detalhes.",               score: 1 },
      { text: "Menciono meu papel com mais ênfase, pois sinto que contribuí mais.", score: 2 },
      { text: "No fundo, sinto que o sucesso foi principalmente por causa de mim.", score: 3 }
    ]
  },
  {
    text: "Você precisa de ajuda com algo que não sabe fazer. O que passa pela sua cabeça?",
    options: [
      { text: "Peço ajuda sem hesitar — todo mundo tem lacunas.",              score: 0 },
      { text: "Peço, mas prefiro tentar sozinho antes para não parecer despreparado.", score: 1 },
      { text: "Demoro a pedir porque me incomoda depender de alguém.",         score: 2 },
      { text: "Evito pedir ao máximo — prefiro me virar a admitir que não sei.", score: 3 }
    ]
  },
  {
    text: "Você está em uma discussão e percebe que pode estar errado. O que você faz?",
    options: [
      { text: "Admito na hora e mudo de posição.",                             score: 0 },
      { text: "Admito, mas preciso de um tempo para digerir antes de falar.",  score: 1 },
      { text: "Busco algum ponto onde o outro também esteja errado antes de ceder.", score: 2 },
      { text: "Continuo defendendo minha posição — ceder parece uma derrota.", score: 3 }
    ]
  },
  {
    text: "Alguém recebe um elogio por algo que você também poderia ter feito. Como você se sente?",
    options: [
      { text: "Fico genuinamente feliz pelo reconhecimento da pessoa.",        score: 0 },
      { text: "Fico bem, mas noto um leve pensamento de 'eu teria feito igual'.", score: 1 },
      { text: "Sinto um incômodo real, mas guardo para mim.",                  score: 2 },
      { text: "Sinto vontade de comentar que eu teria feito melhor ou diferente.", score: 3 }
    ]
  },
  {
    text: "As coisas deram errado num projeto em grupo. Qual é sua primeira reação?",
    options: [
      { text: "Penso no que eu poderia ter feito diferente.",                  score: 0 },
      { text: "Analiso o que todos fizeram, incluindo eu mesmo.",               score: 1 },
      { text: "Fico aliviado quando fica claro que a culpa não foi minha.",    score: 2 },
      { text: "Sinto necessidade de deixar claro que eu não fui responsável.", score: 3 }
    ]
  },
  {
    text: "Você é escalado para uma tarefa simples e sem visibilidade. Como reage?",
    options: [
      { text: "Faço com cuidado — toda tarefa tem seu valor.",                 score: 0 },
      { text: "Faço bem-feito, mas espero que alguém note o esforço.",         score: 1 },
      { text: "Faço, mas fico pensando que estou sendo subaproveitado.",       score: 2 },
      { text: "Sinto que esse tipo de tarefa não combina com meu perfil.",     score: 3 }
    ]
  },
  {
    text: "Algo muito bom acontece na sua vida. Qual é o seu impulso inicial?",
    options: [
      { text: "Agradeço a Deus e às pessoas que me ajudaram a chegar aqui.",   score: 0 },
      { text: "Começo agradecendo, mas logo penso no esforço que coloquei.",   score: 1 },
      { text: "Penso primeiro no que trabalhei para conquistar, depois nos outros.", score: 2 },
      { text: "Sinto que conquistei por mérito próprio — foi o meu esforço que valeu.", score: 3 }
    ]
  },
  {
    text: "Alguém discorda da sua opinião na frente de outras pessoas. Como você responde?",
    options: [
      { text: "Ouço com atenção e considero seriamente que posso estar errado.", score: 0 },
      { text: "Ouço, mas fico mais na defensiva do que gostaria.",              score: 1 },
      { text: "Sinto que preciso defender minha posição para não perder credibilidade.", score: 2 },
      { text: "Fico incomodado e me concentro em rebater o argumento da pessoa.", score: 3 }
    ]
  },
  {
    text: "Você precisa se desculpar por algo. O que acontece?",
    options: [
      { text: "Peço desculpas logo que percebo o erro, sem esperar.",          score: 0 },
      { text: "Peço desculpas, mas costumo demorar alguns minutos para me preparar.", score: 1 },
      { text: "Espero ver se o outro também vai se desculpar antes de eu falar algo.", score: 2 },
      { text: "Evito pedir desculpas diretamente — prefiro demonstrar por atitudes.", score: 3 }
    ]
  }
];
