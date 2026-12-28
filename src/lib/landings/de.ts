import type { LandingPack } from './types'

const pack: LandingPack = {
  lang: 'de',
  ogLocale: 'de_DE',
  home: 'Startseite',
  related: 'Mehr zum Lernen',
  timer: {
    pomodoro: 'Pomodoro', stopwatch: 'Stoppuhr', countdown: 'Countdown',
    focus: 'Fokus', shortBreak: 'Kurze Pause', longBreak: 'Lange Pause',
    start: 'Start', pause: 'Pause', resume: 'Weiter', reset: 'Zurücksetzen', skip: 'Überspringen', stopAlarm: 'Alarm aus', timeUp: 'Zeit ist um!',
    minutes: 'Min.', scene: 'Szene',
    scenes: { room: 'Lofi-Zimmer', city: 'Anime-Balkon', rain: 'Lernecke', beach: 'Strand im Mondlicht', cat: 'Lernkatze' },
    sounds: 'Geräusche', rain: 'Regen', cafe: 'Café', fire: 'Kamin', lofi: 'Lofi-Musik', volume: 'Lautstärke',
    subject: 'Was lernst du gerade?', subjectPlaceholder: 'z. B. Bio, Kapitel 4',
    save: 'Sitzung speichern', today: 'Heute', empty: 'Fertige Sitzungen erscheinen hier.', clear: 'Leeren',
    openRoom: 'Ganzen Lernraum öffnen', fullscreen: 'Vollbild',
  },
  pages: [
    {
      kind: 'pomodoro',
      path: '/de/pomodoro-timer-online',
      metaTitle: 'Pomodoro Timer online: kostenlos und im Anime-Look',
      metaDesc: 'Kostenloser Pomodoro Timer für den Browser: 25 Minuten lernen, 5 Minuten Pause, mit Alarm, Anime-Szenen und einer Lernkatze. Ohne Anmeldung.',
      crumb: 'Pomodoro Timer',
      h1: 'Pomodoro Timer online',
      tagline: 'Ein Lerntimer, den man gern anschaut',
      intro: 'Du brauchst einen Timer und willst nicht erst eine App einrichten? Hier ist er. Auf Start klicken, 25 Minuten arbeiten, 5 Minuten Pause machen. Im Hintergrund wartet auf Wunsch ein Anime-Balkon in der Dämmerung oder eine Katze, die mitlernt.',
      sections: [
        {
          h2: 'Drei Uhren für drei Situationen',
          body: [
            'Der Pomodoro-Modus wechselt zwischen Fokus und Pause. Nach vier Runden gibt es 15 Minuten am Stück frei. Das passt zu Karteikarten, Übungsblättern und allem, was du schon länger vor dir herschiebst.',
            'Mit dem Countdown übst du unter Prüfungsbedingungen: 90 Minuten einstellen, Handy weg, alte Abituraufgaben raus. Die Stoppuhr läuft einfach mit, wenn du wissen willst, wie lange du wirklich an einem Kapitel sitzt.',
          ],
        },
        {
          h2: 'Warum ausgerechnet eine Tomate?',
          body: [
            '„Pomodoro“ ist Italienisch und heißt Tomate. Francesco Cirillo, der Erfinder der Methode, stoppte seine Lernzeit als Student mit einer Küchenuhr in Tomatenform. Daher der Name.',
            'Die Idee dahinter ist schlicht: Die Zeit steht fest, also musst du nicht ständig entscheiden, ob du noch weitermachst. Bis zum Klingeln gibt es nur diese eine Aufgabe. Danach ist wirklich Pause, auch wenn der Absatz noch nicht fertig ist.',
          ],
        },
        {
          h2: 'Anime-Szenen und eine Katze mit Arbeitsmoral',
          body: [
            'Fünf Hintergründe stehen zur Wahl: Lofi-Zimmer, Anime-Balkon, Lernecke, Strand im Mondlicht und die Lernkatze. Die Katze ist gezeichnet, ziemlich niedlich und hält sich an den Plan. In der Fokuszeit lernt sie, in der Pause schläft sie.',
            'Dazu kannst du Regen, Café oder Kamin einschalten. Im Vollbild wird aus dem zweiten Monitor eine ruhige Uhr für den Schreibtisch.',
          ],
        },
        {
          h2: 'Welche Länge passt zu dir?',
          body: [
            '25 Minuten sind ein guter Anfang, gerade an zähen Tagen. Für Hausarbeiten, Programmieraufgaben oder juristische Fälle ist das oft zu kurz, weil du dich erst hineindenken musst. Stell dann auf 45 oder 50 Minuten um.',
            'Plane lieber wenige Runden und schaff sie. Vier ehrliche Pomodoros nach der Schule oder Vorlesung sind ein ordentlicher Nachmittag.',
          ],
        },
      ],
      stepsTitle: 'In drei Schritten zur ersten Runde',
      steps: [
        { title: 'Thema eintragen', desc: 'So klein wie möglich, zum Beispiel „Bio, Zellatmung zusammenfassen“.' },
        { title: 'Länge wählen', desc: '25, 45 oder 50 Minuten. Im Zweifel 25.' },
        { title: 'Start klicken', desc: 'Der Alarm meldet sich am Ende, auch wenn der Tab im Hintergrund liegt.' },
      ],
      faqTitle: 'Fragen zum Timer',
      faq: [
        { q: 'Kostet der Timer etwas?', a: 'Nein. Du brauchst auch kein Konto. Seite öffnen reicht.' },
        { q: 'Höre ich den Alarm, wenn ich in einem anderen Tab arbeite?', a: 'Ja. Lass den Tab mit dem Timer offen und den Ton an.' },
        { q: 'Wo sehe ich, was ich geschafft habe?', a: 'Unter „Heute“ stehen deine fertigen Sitzungen mit Thema. Die Liste bleibt nur auf diesem Gerät.' },
        { q: 'Ist die Lofi-Musik werbefrei?', a: 'Das können wir nicht versprechen. Sie kommt als Stream von YouTube, dort kann Werbung laufen. Regen, Café und Kamin erzeugt dein Browser selbst.' },
      ],
      closing: 'Such dir die Aufgabe aus, die am meisten nervt, und gib ihr 25 Minuten.',
      cta: 'Ganzen Lernraum öffnen',
    },
    {
      kind: 'withme',
      path: '/de/study-with-me',
      metaTitle: 'Study with me: gemeinsam lernen mit Lofi und Timer',
      metaDesc: 'Study with me zum Selbermachen: ruhige Szene, Regen oder Lofi-Musik und ein Lerntimer. Allein oder mit Freunden, ohne Kamera und ohne Konto.',
      crumb: 'Study with me',
      h1: 'Study with me: lernen, ohne sich allein zu fühlen',
      tagline: 'Für lange Abende am Schreibtisch',
      intro: 'In der Bibliothek lernt es sich leichter, weil ringsum alle still arbeiten. Zu Hause fehlt das. Da rufen die Küche, das Bett und sowieso das Handy. Hier bekommst du ein bisschen Bibliotheksstimmung zurück, ohne aus dem Haus zu müssen.',
      sections: [
        {
          h2: 'Was dich hier erwartet',
          body: [
            'Eine Szene, ein Timer, leise Geräusche. Niemand redet, niemand schaut zu. Wenn du magst, sitzt eine gezeichnete Katze mit am Tisch, lernt in deiner Fokuszeit und schläft in deiner Pause.',
            'Echte Menschen sind nicht live dabei, das sagen wir lieber gleich. Es geht um das Gefühl, dass gerade Lernzeit ist und nicht irgendein Abend vor dem Laptop.',
          ],
        },
        {
          h2: 'Gemeinsam lernen, jeder am eigenen Schreibtisch',
          body: [
            'Deine Lerngruppe wohnt in drei verschiedenen Städten? Richte im großen Lernraum Szene und Geräusche ein und verschick den Link. Wer ihn öffnet, bekommt dieselbe Einrichtung.',
            'Die Timer laufen getrennt, jeder startet den eigenen. Macht also eine Uhrzeit aus: „Um sechs geht es los, um sieben kurz schreiben.“ So eine kleine Verabredung sagt man nicht so leicht ab wie einen Vorsatz.',
          ],
        },
        {
          h2: 'Ein Abend in der Klausurenphase',
          body: [
            '18 Uhr: Café-Geräusche an, eine Runde Karteikarten zum Warmwerden. Danach zwei längere Blöcke für die Altklausur. In den Pausen aufstehen, Fenster auf, Tee nachfüllen.',
            'Gegen 21 Uhr noch einmal auf die Liste unter „Heute“ schauen. Dort steht schwarz auf weiß, was du geschafft hast. Das hilft gegen den Gedanken, man habe wieder nichts getan. Dann Laptop zu, morgen geht es weiter.',
          ],
        },
        {
          h2: 'Wenn du gar nicht erst anfängst',
          body: [
            'Mach es dir lächerlich leicht. Seite öffnen, Regen an, Buch aufschlagen. Noch nichts lernen, nur sitzen. Meistens liest man dann doch die erste Zeile.',
            'Nimm jeden Tag dieselbe Szene. Nach einer Weile gehört das Bild zum Lernen dazu wie der Stammplatz in der Bib.',
          ],
        },
      ],
      stepsTitle: 'So richtest du dich ein',
      steps: [
        { title: 'Platz schaffen', desc: 'Nur das Buch für jetzt auf den Tisch. Der Rest kommt auf den Boden.' },
        { title: 'Stimmung wählen', desc: 'Lernecke mit Regen oder Lofi-Zimmer mit Musik, wie es dir gefällt.' },
        { title: 'Timer starten', desc: 'Pomodoro mit festen Pausen oder Stoppuhr, wenn du im Fluss bleiben willst.' },
      ],
      faqTitle: 'Gut zu wissen',
      faq: [
        { q: 'Sehe ich andere Leute beim Lernen?', a: 'Nein. Es gibt weder Videochat noch Chat. „Study with me“ heißt hier: ein ruhiger Raum auf deinem Bildschirm, oder derselbe Raum bei dir und bei Freunden.' },
        { q: 'Laufen unsere Timer synchron?', a: 'Nein, der Link teilt nur die Einrichtung. Startet einfach zur verabredeten Zeit.' },
        { q: 'Was ist der Unterschied zu einem Study-with-me-Video?', a: 'Du bestimmst Länge, Pausen, Bild und Geräusche. Ein Video läuft in seinem eigenen Tempo weiter.' },
        { q: 'Erfährt jemand, was ich lerne?', a: 'Dein Thema und die Liste „Heute“ bleiben auf deinem Gerät. Ein Konto gibt es hier nicht.' },
      ],
      closing: 'Setz dich dazu. Die Katze hat schon angefangen.',
      cta: 'Jetzt loslernen',
    },
  ],
}

export default pack
