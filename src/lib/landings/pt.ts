import type { LandingPack } from './types'

const pack: LandingPack = {
  lang: 'pt',
  ogLocale: 'pt_BR',
  home: 'Início',
  related: 'Mais cantinhos para estudar',
  timer: {
    pomodoro: 'Pomodoro', stopwatch: 'Cronômetro', countdown: 'Contagem regressiva',
    focus: 'Foco', shortBreak: 'Pausa curta', longBreak: 'Pausa longa',
    start: 'Começar', pause: 'Pausar', resume: 'Continuar', reset: 'Zerar', skip: 'Pular', stopAlarm: 'Parar alarme', timeUp: 'Acabou o tempo!',
    minutes: 'min', scene: 'Cenário',
    scenes: { room: 'Quarto lofi', city: 'Varanda anime', rain: 'Cantinho de estudo', beach: 'Praia ao luar', cat: 'Gatinho estudioso' },
    sounds: 'Sons', rain: 'Chuva', cafe: 'Cafeteria', fire: 'Lareira', lofi: 'Música lofi', volume: 'Volume',
    subject: 'O que você está estudando?', subjectPlaceholder: 'ex.: Biologia, capítulo 4',
    save: 'Salvar sessão', today: 'Hoje', empty: 'As sessões concluídas aparecem aqui.', clear: 'Limpar',
    openRoom: 'Abrir a sala completa', fullscreen: 'Tela cheia',
  },
  pages: [
    {
      kind: 'pomodoro',
      path: '/pt/pomodoro-online',
      metaTitle: 'Pomodoro Online Grátis: Timer Fofo com Cenários de Anime',
      metaDesc: 'Timer Pomodoro online grátis, sem cadastro: 25 minutos de foco, 5 de pausa, alarme, cenários de anime e um gatinho que estuda junto com você.',
      crumb: 'Pomodoro online',
      h1: 'Pomodoro online',
      tagline: 'Um timer fofo para tirar a matéria do lugar',
      intro: 'A matéria acumulou e você não sabe por onde começar? Escolha uma coisa só e aperte “Começar”. São 25 minutos de foco e 5 de pausa, direto no navegador, sem cadastro. E tem um gatinho fazendo companhia.',
      sections: [
        {
          h2: 'O gatinho que segue o Pomodoro',
          body: [
            'No cenário “Gatinho estudioso”, ele estuda enquanto você está no foco e dorme quando chega a pausa. É um desenho simples, mas dá um certo peso na consciência pegar o celular com ele ali, concentrado.',
            'Prefere outra coisa? Tem uma varanda de anime no fim da tarde, um quarto lofi, um cantinho de estudo e uma praia ao luar. Coloque em tela cheia e deixe o timer num canto da mesa.',
          ],
        },
        {
          h2: 'O método em um minuto',
          body: [
            'Foco de 25 minutos, pausa de 5. Depois de quatro rodadas, uma pausa maior, de 15. Durante o foco, uma tarefa só. Durante a pausa, nada de matéria.',
            'A pausa faz parte do método, então não pule só porque está rendendo. Levante, beba água, olhe pela janela. Rede social costuma engolir os 5 minutos e mais uns 20.',
          ],
        },
        {
          h2: 'Do ENEM ao concurso: como dividir o tempo',
          body: [
            'Para revisar fórmulas, fazer flashcards ou resolver questões curtas, 25 minutos resolvem bem. Para redação, lei seca ou uma lista pesada de física, mude o foco para 45 ou 50 minutos e evite parar no meio do raciocínio.',
            'Vai fazer simulado? Use a contagem regressiva para treinar um bloco da prova com tempo marcado. Quer descobrir quanto demora para escrever uma redação inteira? Ligue o cronômetro e escreva sem pressa. Na próxima, você já sabe quanto tempo reservar.',
          ],
        },
      ],
      stepsTitle: 'Comece agora',
      steps: [
        { title: 'Diga o que vai estudar', desc: 'Por exemplo: “Química, 10 questões de estequiometria”.' },
        { title: 'Monte o clima', desc: 'Escolha o cenário e, se quiser, ligue chuva, cafeteria ou lareira.' },
        { title: 'Aperte “Começar”', desc: 'O alarme toca no fim, mesmo com a aba em segundo plano.' },
      ],
      faqTitle: 'Perguntas sobre o timer',
      faq: [
        { q: 'Preciso baixar ou pagar alguma coisa?', a: 'Não. O timer é grátis e abre no navegador, sem conta.' },
        { q: 'Dá para mudar o tempo do Pomodoro?', a: 'Dá. O foco pode ter 25, 45 ou 50 minutos. A contagem regressiva tem outras opções, de 15 minutos a 2 horas.' },
        { q: 'O alarme toca se eu estiver em outra aba?', a: 'Toca. Só não feche a aba do timer nem deixe o aparelho no mudo.' },
        { q: 'A música lofi tem anúncio?', a: 'Pode ter, porque ela vem de uma transmissão do YouTube. Os sons de chuva, cafeteria e lareira são criados no próprio navegador.' },
        { q: 'Onde ficam as sessões que terminei?', a: 'Na lista “Hoje”, com o nome da matéria. Ela fica salva só no aparelho que você está usando.' },
      ],
      closing: 'Um Pomodoro já é melhor do que nenhum. Bora para o primeiro?',
      cta: 'Abrir a sala completa',
    },
    {
      kind: 'withme',
      path: '/pt/estude-comigo',
      metaTitle: 'Estude Comigo: Cronômetro de Estudos com Música Lofi',
      metaDesc: 'Estude comigo sem câmera e sem cadastro: cronômetro de estudos, chuva, cafeteria e música lofi numa tela tranquila, para você ou para a dupla.',
      crumb: 'Estude comigo',
      h1: 'Estude comigo',
      tagline: 'Para quem estuda em casa e sente falta de companhia',
      intro: 'Casa em silêncio, caderno aberto e aquela vontade de fazer qualquer outra coisa. Se você já colocou um vídeo de “estude comigo” só para ter alguém por perto, esta página é para você. O clima é parecido, e o tempo é o seu.',
      sections: [
        {
          h2: 'Companhia sem conversa',
          body: [
            'Tem gente que rende mais na biblioteca, mesmo sem falar com ninguém. É o barulhinho de página, a xícara na mesa ao lado, a sensação de que aquela é a hora de estudar.',
            'Aqui você monta algo parecido: som de cafeteria, chuva na janela, luz de quarto lofi. Não há pessoas ao vivo do outro lado. Há um lugar calmo, sempre igual, que espera você voltar amanhã.',
          ],
        },
        {
          h2: 'Um cronômetro de estudos que não apressa',
          body: [
            'Nem todo mundo gosta de ouvir alarme a cada 25 minutos. No modo cronômetro, o tempo só vai contando. Você estuda até onde der, salva a sessão e vê o registro em “Hoje”.',
            'Para quem trabalha o dia todo e estuda à noite, isso faz diferença. Em vez de se cobrar quatro horas que não existem, você olha para os 40 minutos que fez de verdade.',
          ],
        },
        {
          h2: 'Chame a sua dupla de estudos',
          body: [
            'Sua amiga do cursinho mudou de cidade? Na sala completa, escolha o cenário e os sons e mande o link para ela. As duas telas abrem com a mesma configuração.',
            'Os timers são separados, cada pessoa inicia o seu. O jeito é combinar pelo celular: “começa às oito, a gente se fala às nove”. Nesse meio-tempo, cada pessoa cuida da própria matéria, e contar depois o que fez já ajuda a não desistir.',
          ],
        },
        {
          h2: 'Para os dias sem vontade',
          body: [
            'Combine consigo mesmo só o começo: abrir a página, ligar a chuva e ler um parágrafo. Se depois disso quiser parar, tudo bem.',
            'Na maioria das vezes, o mais chato era sentar. E, se hoje foi pouco mesmo, amanhã você tenta de novo.',
          ],
        },
      ],
      stepsTitle: 'Puxe uma cadeira',
      steps: [
        { title: 'Escolha onde quer estar', desc: 'Varanda no fim da tarde, praia à noite ou mesa com o gatinho.' },
        { title: 'Ligue um som baixinho', desc: 'Chuva para ler, cafeteria para fazer exercícios, lofi para passar a limpo.' },
        { title: 'Deixe o tempo correr', desc: 'Cronômetro para ir com calma ou Pomodoro para ter pausas marcadas.' },
      ],
      faqTitle: 'Dúvidas comuns',
      faq: [
        { q: 'Tem alguém estudando ao vivo comigo?', a: 'Não. Não há chat nem chamada de vídeo. É uma sala tranquila na sua tela, ou a mesma configuração aberta por você e por um amigo, cada um com o seu timer.' },
        { q: 'Preciso ligar a câmera ou o microfone?', a: 'Não. Ninguém vê nem ouve você.' },
        { q: 'Como mando a minha sala para um amigo?', a: 'Abra a sala completa, monte o cenário e os sons e compartilhe o link. Não precisa criar conta.' },
        { q: 'O que mais tem na sala completa?', a: 'Lista de tarefas, mais cenários e sons e a sequência de dias estudados.' },
      ],
      closing: 'Pega o caderno e senta aqui. A gente começa devagar.',
      cta: 'Entrar e estudar',
    },
  ],
}

export default pack
