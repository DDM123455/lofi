import type { LandingPack } from './types'

const pack: LandingPack = {
  lang: 'es',
  ogLocale: 'es_ES',
  home: 'Inicio',
  related: 'Más rincones para estudiar',
  timer: {
    pomodoro: 'Pomodoro', stopwatch: 'Cronómetro', countdown: 'Cuenta atrás',
    focus: 'Concentración', shortBreak: 'Descanso corto', longBreak: 'Descanso largo',
    start: 'Empezar', pause: 'Pausar', resume: 'Seguir', reset: 'Reiniciar', skip: 'Saltar', stopAlarm: 'Parar alarma', timeUp: '¡Se acabó el tiempo!',
    minutes: 'min', scene: 'Escena',
    scenes: { room: 'Habitación lofi', city: 'Balcón anime', rain: 'Rincón de estudio', beach: 'Playa con luna', cat: 'Gato estudioso' },
    sounds: 'Sonidos', rain: 'Lluvia', cafe: 'Cafetería', fire: 'Chimenea', lofi: 'Música lofi', volume: 'Volumen',
    subject: '¿Qué estás estudiando?', subjectPlaceholder: 'p. ej. Biología, tema 4',
    save: 'Guardar sesión', today: 'Hoy', empty: 'Aquí verás las sesiones que termines.', clear: 'Borrar',
    openRoom: 'Abrir la sala completa', fullscreen: 'Pantalla completa',
  },
  pages: [
    {
      kind: 'pomodoro',
      path: '/es/temporizador-pomodoro',
      metaTitle: 'Temporizador Pomodoro Online Gratis con Escenas Anime',
      metaDesc: 'Pomodoro online gratis y sin registro: 25 minutos de estudio, 5 de descanso, alarma y fondos anime. Con un gato que estudia mientras tú estudias.',
      crumb: 'Temporizador Pomodoro',
      h1: 'Temporizador Pomodoro online',
      tagline: '25 minutos de estudio, 5 de descanso y un gato que te acompaña',
      intro: 'Pulsa «Empezar» y ponte con lo tuyo. El temporizador cuenta 25 minutos, suena la alarma y te toca descansar. No hay que instalar nada ni crear una cuenta, y puedes elegir un fondo de estilo anime para que apetezca mirarlo.',
      sections: [
        {
          h2: 'Cómo va el método, sin complicaciones',
          body: [
            'Eliges una sola tarea. Trabajas 25 minutos sin tocar nada más. Descansas 5. A la cuarta ronda, el descanso es de 15 minutos. Eso es todo.',
            'La gracia está en que 25 minutos no asustan. «Estudiar toda la tarde» da pereza; «hacer tres problemas de física hasta que suene la alarma» se puede empezar ahora mismo.',
          ],
        },
        {
          h2: 'Un pomodoro anime, con gato incluido',
          body: [
            'Un reloj rojo sobre fondo blanco cumple, pero cansa. Aquí puedes poner el temporizador en un balcón anime al atardecer, una habitación lofi, un rincón de estudio o una playa con luna.',
            'La quinta escena es la del gato estudioso. Mientras te concentras, él también estudia. Cuando llega el descanso, se echa a dormir. Si lo ves dormido, ya sabes: levántate, bebe agua y deja los apuntes.',
          ],
        },
        {
          h2: '¿25, 45 o 50 minutos?',
          body: [
            'Empieza con 25 si te cuesta arrancar o si toca memorizar: vocabulario, fechas, fórmulas. Cambia a 45 o 50 cuando la tarea necesite carrerilla, como un comentario de texto, un tema de oposición o un problema largo de cálculo.',
            'Para un simulacro de la PAU o de un examen de admisión, usa mejor la cuenta atrás y trabaja sin pausas hasta que suene. Y si solo quieres saber cuánto tardas en un tema, está el cronómetro.',
          ],
        },
        {
          h2: 'Qué hacer cuando te interrumpen',
          body: [
            'Te acuerdas de un mensaje, de la lavadora, de otra asignatura. Apúntalo en un papel y sigue. Casi todo puede esperar a que suene la alarma.',
            'Si de verdad tienes que parar, pausa y vuelve luego. Un pomodoro partido en dos no estropea la tarde.',
          ],
        },
      ],
      stepsTitle: 'Tu primer pomodoro',
      steps: [
        { title: 'Escribe qué vas a estudiar', desc: 'Algo concreto: «Historia, tema 6» funciona mejor que «Historia».' },
        { title: 'Elige escena y sonido', desc: 'Lluvia, cafetería, chimenea o música lofi. El silencio también vale.' },
        { title: 'Empieza y olvídate del reloj', desc: 'La alarma avisa al terminar, aunque estés en otra pestaña.' },
      ],
      faqTitle: 'Dudas sobre el temporizador',
      faq: [
        { q: '¿Suena si cambio de pestaña?', a: 'Sí. La alarma suena aunque la pestaña esté en segundo plano. Déjala abierta y no quites el sonido del dispositivo.' },
        { q: '¿Puedo cambiar los 25 minutos?', a: 'Sí, la concentración puede durar 25, 45 o 50 minutos. La cuenta atrás ofrece otras duraciones, desde 15 minutos hasta 2 horas.' },
        { q: '¿Se guardan mis sesiones?', a: 'Las que terminas aparecen en «Hoy», solo en el dispositivo que estás usando. Como no hay cuenta, no se pasan del móvil al ordenador.' },
        { q: '¿La música tiene anuncios?', a: 'Puede tenerlos, porque la música lofi es una emisión de YouTube. La lluvia, la cafetería y la chimenea no dependen de YouTube: se generan en tu navegador.' },
        { q: '¿Cuánto cuesta?', a: 'Nada. Es gratis y no te pide registro.' },
      ],
      closing: 'Una tarea, 25 minutos. El gato ya ha abierto el libro.',
      cta: 'Abrir la sala completa',
    },
    {
      kind: 'withme',
      path: '/es/estudia-conmigo',
      metaTitle: 'Estudia Conmigo: Ambiente Lofi con Temporizador Gratis',
      metaDesc: '¿Te cuesta estudiar solo? Pon un ambiente de estudia conmigo con lluvia, música lofi y temporizador. Gratis, sin cámara y sin registro.',
      crumb: 'Estudia conmigo',
      h1: 'Estudia conmigo, a tu ritmo',
      tagline: 'Compañía tranquila para las tardes largas de apuntes',
      intro: 'Hay días en que lo difícil no es el temario, sino sentarse. Por eso tanta gente se pone un vídeo de «estudia conmigo»: ver que otra persona abre el libro ayuda a abrir el tuyo. Esta página busca esa misma sensación, pero con el reloj en tus manos.',
      sections: [
        {
          h2: 'Como un vídeo, pero manda tu horario',
          body: [
            'En un vídeo, el descanso llega cuando lo decide quien lo grabó. Aquí decides tú. Si llevas buen ritmo con los ejercicios, usas el cronómetro y sigues. Si hoy no hay manera, haces una ronda de 25 minutos y ya veremos.',
            'Tampoco hay un vídeo nuevo que elegir. Abres la página, pones la escena de siempre y empiezas. Que sea siempre igual también ayuda a coger la costumbre.',
          ],
        },
        {
          h2: 'Quién te acompaña',
          body: [
            'Seamos claros: al otro lado de la pantalla no hay gente conectada. Hay una habitación con luz cálida, ruido de lluvia si lo quieres, el murmullo de una cafetería y un gato dibujado que estudia cuando tú estudias.',
            'Parece poca cosa, pero se nota cuando opositas desde casa, cuando tus compañeros de piso han salido o cuando preparas los finales y todos tus amigos ya están de vacaciones.',
          ],
        },
        {
          h2: 'Quedar para estudiar a distancia',
          body: [
            'Si prefieres a alguien de verdad, queda con una amiga o un compañero de clase. En la sala completa puedes montar tu escena y tus sonidos, copiar el enlace y enviárselo. Los dos abrís el mismo ambiente.',
            'Cada cual lleva su propio temporizador, que no se sincroniza. Acordad una hora por mensaje, empezad a la vez y contaos en el descanso qué habéis hecho.',
          ],
        },
      ],
      stepsTitle: 'Prepara tu rincón',
      steps: [
        { title: 'Pon una luz que te guste', desc: 'De noche, la playa con luna. Para un domingo de lluvia, la habitación lofi.' },
        { title: 'Baja el volumen', desc: 'Lo justo para tapar la calle y seguir oyendo tus pensamientos.' },
        { title: 'Di en voz alta qué toca', desc: 'Escríbelo también en el temporizador y dale a «Empezar».' },
      ],
      faqTitle: 'Antes de sentarte',
      faq: [
        { q: '¿Hay otras personas estudiando en directo?', a: 'No. No hay videollamada ni chat. Es un ambiente tranquilo en tu propia pantalla, o el mismo ambiente que abrís una amiga y tú, cada cual en su casa.' },
        { q: '¿Tengo que encender la cámara?', a: 'No, nunca. Puedes estudiar en pijama y con la mesa hecha un desastre.' },
        { q: '¿Sirve si no me gusta el Pomodoro?', a: 'Sí. Usa el cronómetro para estudiar sin cortes y guarda la sesión al acabar. La verás en la lista de «Hoy».' },
        { q: '¿Qué tiene la sala completa que no esté aquí?', a: 'Una lista de tareas, más escenas y sonidos, rachas y el enlace para compartir tu ambiente. También es gratis.' },
      ],
      closing: 'Abre los apuntes por donde los dejaste. Yo pongo la lluvia.',
      cta: 'Entrar a estudiar',
    },
  ],
}

export default pack
