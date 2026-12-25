import type { LocalLanding } from './types'

// The English timer cluster. Each page answers a different search with a different default
// scene and mode; keep the copy distinct when editing (near-duplicates would hurt all four).
type Page = Omit<LocalLanding, 'kind'>

export const ANIME_POMODORO: Page = {
  path: '/anime-pomodoro-timer',
  metaTitle: 'Anime Pomodoro Timer: Free, with Lofi & Rain Sounds',
  metaDesc: 'A free anime Pomodoro timer that runs in your browser: a twilight balcony or lofi bedroom scene, 25/5 cycles, rain sounds and a log of what you studied.',
  crumb: 'Anime Pomodoro Timer',
  h1: 'Anime Pomodoro Timer',
  tagline: 'Pick a scene, press Start, study for one episode’s worth of time.',
  intro: 'This is a full Pomodoro timer drawn over anime-style scenes: a balcony with lanterns at twilight, a lofi bedroom at night, a quiet study nook. It counts 25 minutes of focus, rings softly, then gives you a five-minute break. Nothing to install and no account.',
  sections: [
    {
      h2: 'Why an anime scene helps you start',
      body: [
        'The hardest part of studying is usually the first two minutes. A blank countdown does nothing to make those minutes nicer. A scene you like looking at gives you a reason to open the page, and once it is open the Start button is right there.',
        'It also works as a signal. If the balcony at dusk only ever appears when you are working, seeing it starts to mean “we are working now”. Keep one scene for one kind of task and let the habit build.',
        'What it should not do is compete with your textbook. The scenes here stay still and dark behind the numbers, so there is nothing to follow. If you want a moving background, the full study room has animated versions.',
      ],
    },
    {
      h2: 'Pomodoro or Animedoro?',
      body: [
        'Animedoro is a popular twist on the method: study for 40 to 60 minutes, then watch one episode of about 20 minutes as the break. It suits long, absorbing work such as essays or problem sets, and it is easy to look forward to.',
        'To run it here, choose the 45 or 50 minute focus length. When the bell rings, press “Stop alarm”, then use the Countdown tab for your episode so the break has an end. That last part matters: one episode turning into four is how the evening disappears.',
        'Classic 25/5 is better when you are tired, when the task is dull, or when you keep avoiding it. Agreeing to 25 minutes is easy. Agreeing to an hour is not.',
      ],
    },
    {
      h2: 'Setting it up the way you like',
      body: [
        'Below the timer you can switch the scene and add rain, café murmur or a fireplace. These sounds are made in your browser, so they start instantly and never loop with an audible seam. The lofi button opens a live YouTube stream if you prefer music.',
        'Type what you are studying before you start. Each finished session is added to today’s list with its length, so by the evening you can see that chemistry got three rounds and English got none.',
        'If you want your own to-do list, more scenes and a daily streak, open the full room. It carries the same timer in a larger space.',
      ],
    },
  ],
  stepsTitle: 'How to use it',
  steps: [
    { title: 'Choose a scene', desc: 'Balcony, bedroom, study nook, beach, or the cat that naps on your breaks.' },
    { title: 'Name the task', desc: '“Kanji, unit 6” beats “study”. It is saved with the session.' },
    { title: 'Press Start', desc: 'The bell rings after 25 minutes, even if you are in another tab.' },
  ],
  faqTitle: 'Questions',
  faq: [
    { q: 'Is this anime Pomodoro timer free?', a: 'Yes. There is no account, trial or paid version.' },
    { q: 'Can I use my own anime wallpaper?', a: 'On this page you choose from five scenes. In the full study room you can paste a link to your own background video.' },
    { q: 'Will it ring if I switch tabs or lock my phone?', a: 'It rings in a background tab on a computer. Phones may pause a browser when the screen locks, so keep the screen on for a session you can’t miss.' },
    { q: 'Where are my sessions saved?', a: 'Only in this browser, and the list on this page starts fresh each day. Nothing is sent to us.' },
    { q: 'Are these characters from a real anime?', a: 'No. The scenes are original artwork in an anime style.' },
  ],
  closing: 'One round is enough to begin.',
  cta: 'Open the full study room',
}

export const CUTE_POMODORO: Page = {
  path: '/cute-pomodoro-timer',
  metaTitle: 'Cute Pomodoro Timer with a Study Cat, Free Online',
  metaDesc: 'A cute Pomodoro timer with a little cat that reads while you focus and naps on your breaks. Free, no sign-up, with rain and fireplace sounds.',
  crumb: 'Cute Pomodoro Timer',
  h1: 'Cute Pomodoro Timer',
  tagline: 'A small cat studies with you. When you rest, it sleeps.',
  intro: 'Press Start and the cat opens its book. After 25 minutes a soft chime rings, the cat hops, and then it naps through your five-minute break. It is a proper Pomodoro timer underneath: adjustable focus length, long breaks after four rounds and a list of what you finished today.',
  sections: [
    {
      h2: 'A timer that is kind to you',
      body: [
        'Some productivity apps punish you. A tree dies, a streak breaks, a red number appears. That works for some people and makes others close the app for good.',
        'The cat does not mind. Pause and it waits. Skip a round and it carries on. If you only manage one session today, it read one chapter with you, and that is the whole story.',
        'The cat’s nap has a job, too. Breaks are the part of the method people drop first. Watching something else rest is a gentle reminder to look away from the screen, drink some water and stretch.',
      ],
    },
    {
      h2: 'Small rounds for low-energy days',
      body: [
        'Pick one tiny task and one round. “Read two pages” or “sort the notes for Monday” is plenty. When the bell rings you are allowed to stop, and quite often you won’t want to.',
        'On better days, switch to 45 or 50 minutes. After the fourth round the timer offers a 15-minute break instead of five, which is a good moment for food or a short walk.',
        'Studying with a younger brother or sister, or a child who hates homework? Agree on the rule out loud: while the cat reads, we read. When it sleeps, we play.',
      ],
    },
    {
      h2: 'Make the page cosy',
      body: [
        'Turn on the fireplace and a little rain for a winter-evening feeling, or café sounds if silence makes you restless. The volume slider controls them together.',
        'Full screen hides everything except the cat, the time and the buttons. It looks good on a tablet leaning against your books.',
        'Bored of the purple room? The scene picker also has a lofi bedroom, an anime balcony, a study nook and a beach at night. The cat will be there when you come back.',
      ],
    },
  ],
  stepsTitle: 'Three steps',
  steps: [
    { title: 'Write one small task', desc: 'Make it something you could finish in 25 minutes.' },
    { title: 'Start, and leave your phone', desc: 'The cat is reading. You can too.' },
    { title: 'Nap time', desc: 'When the bell rings, take the break properly. Then go again.' },
  ],
  faqTitle: 'Little questions',
  faq: [
    { q: 'Does the cat do anything else?', a: 'It blinks, breathes, reads, celebrates when a round ends and sleeps during breaks. If your device is set to reduce motion, it sits still.' },
    { q: 'Can I change 25 minutes?', a: 'Yes: 25, 45 or 50 minutes of focus. For any other length, use the Countdown tab or the full study room.' },
    { q: 'Is it free, and do I need an app?', a: 'It is free and it is just a web page. On a phone you can add it to your home screen from the browser menu.' },
    { q: 'Can I put it in Notion?', a: 'The full room can be embedded in Notion as a widget with a Pomodoro timer. See the Notion Pomodoro widget page for the steps.' },
  ],
  closing: 'The cat has saved you a seat.',
  cta: 'Open the full study room',
}

export const AESTHETIC_POMODORO: Page = {
  path: '/aesthetic-pomodoro-timer',
  metaTitle: 'Aesthetic Pomodoro Timer: Full Screen, Free Online',
  metaDesc: 'A calm, aesthetic Pomodoro timer for your desk or second monitor. Five scenes, full-screen mode, soft chime and ambient sound. Free, no account.',
  crumb: 'Aesthetic Pomodoro Timer',
  h1: 'Aesthetic Pomodoro Timer',
  tagline: 'Big quiet numbers over a scene you won’t get tired of.',
  intro: 'Made to be left open. Put it full screen on a second monitor, an old tablet or the TV during a study session, and you get a clear countdown, a soft chime and a background that suits your desk.',
  sections: [
    {
      h2: 'What makes a timer look good for hours',
      body: [
        'Most pretty timers are designed for a screenshot. Leave them open for an afternoon and the problems show: thin type you can’t read from a metre away, a bright background at midnight, an animation you keep glancing at.',
        'Here the numbers are large, heavy and evenly spaced, so digits don’t jump as they change. The picture behind them is darkened enough to read against. Nothing moves except the time.',
        'The controls sit close together and stay out of the way. You need one button most of the day.',
      ],
    },
    {
      h2: 'Match the scene to your desk',
      body: [
        'Warm lamp, wooden desk, paper notes: try the study nook or the lofi bedroom. Both are amber and brown, and they sit well next to a lamp of around 2700K.',
        'Cool light, white desk, late night: the moonlit beach is mostly blue and dark, which is easier on the eyes in a dim room. The twilight balcony is the middle option, purple with small warm lights.',
        'For sound, add one layer and stop there. Rain works with every scene. A fireplace belongs in the warm ones.',
      ],
    },
    {
      h2: 'For study videos and shared screens',
      body: [
        'If you film your desk or run a silent study call, a full-screen timer in the frame tells everyone where the session is. Use 50-minute rounds with a 10-minute gap, which is easy for viewers to follow.',
        'Recording? Leave the lofi stream off and use the rain or café sound instead. Those are generated by the page and are not a music track. The lofi button plays a YouTube stream that belongs to its channel.',
      ],
    },
  ],
  stepsTitle: 'Set it up once',
  steps: [
    { title: 'Pick the scene', desc: 'Warm for lamps, blue for late nights.' },
    { title: 'Go full screen', desc: 'Press Full screen under the timer. Esc brings you back.' },
    { title: 'Run your rounds', desc: 'Four rounds, then a long break. The dots under the time keep count.' },
  ],
  faqTitle: 'Good to know',
  faq: [
    { q: 'Can I use it on an iPad or a second monitor?', a: 'Yes. It is a web page, so any modern browser works. Turn off auto-lock on the tablet for long sessions.' },
    { q: 'Can I change the alarm?', a: 'This page uses one gentle chime. The minute-timer pages let you choose a bell, digital beep, chime or gong.' },
    { q: 'Are there moving backgrounds?', a: 'Yes, in the full study room: the same scenes and several more as slow, looping video.' },
    { q: 'Does it cost anything?', a: 'No. Every scene, sound and timer length is free.' },
  ],
  closing: 'Leave it open. It looks better the longer you work.',
  cta: 'See the animated version',
}

export const STUDY_TIMER: Page = {
  path: '/study-timer',
  metaTitle: 'Study Timer: Stopwatch & Pomodoro by Subject, Free',
  metaDesc: 'A free online study timer. Count up with a stopwatch, count down, or run Pomodoro rounds, name the subject and see how long you studied today.',
  crumb: 'Study Timer',
  h1: 'Study Timer',
  tagline: 'Name the subject, start the clock, see where today went.',
  intro: 'Three timers in one place. The stopwatch counts how long you really study, the countdown keeps a mock exam honest, and Pomodoro splits the work into rounds. Whatever you finish goes into today’s list with its subject.',
  sections: [
    {
      h2: 'Stopwatch, countdown or Pomodoro?',
      body: [
        'Use the stopwatch when you want a true number. Start it when you open the book, pause it when you pick up your phone, and save it at the end. Many people find they sat at the desk for three hours and studied for one and a half. That is useful to know, and not a reason to feel bad.',
        'Use the countdown for anything with a limit: a 60-minute past paper, a 90-minute essay, 30 minutes of vocabulary before dinner. It teaches you what an hour of exam time feels like.',
        'Use Pomodoro when starting is the problem. A round is short enough to agree to, and the breaks stop you fading halfway through the evening.',
      ],
    },
    {
      h2: 'Track by subject, not by hour',
      body: [
        '“I studied four hours” hides a lot. Four hours of the subject you like and none of the one you fear looks the same in the total. Write the subject in the box before each session and the list shows the split.',
        'A simple way to use it: before you begin, decide how many sessions each subject gets today. Three maths, two history, one language. Start with the one you want to skip.',
        'The list on this page is for today only and lives in your browser. If you want weekly charts and a 90-day view, the full study room records its Pomodoro sessions to a dashboard, also without an account.',
      ],
    },
    {
      h2: 'How long should a session be?',
      body: [
        'Long enough to get somewhere, short enough that you still remember the beginning. For memorising, 25 minutes is comfortable. For problem sets and writing, 45 to 50 minutes lets you finish a thought.',
        'Take the break away from the screen. Scrolling fills the same space in your head that you are trying to empty.',
        'If you notice you have read a paragraph three times, the session is over, whatever the clock says. Stop, walk around, and start a new one.',
      ],
    },
  ],
  stepsTitle: 'A study session, start to finish',
  steps: [
    { title: 'Write the subject', desc: '“Biology: cell respiration”, not just “biology”.' },
    { title: 'Choose the clock', desc: 'Stopwatch to measure, Countdown for a limit, Pomodoro to get going.' },
    { title: 'Check the list', desc: 'Before bed, look at the split and pick tomorrow’s first subject.' },
  ],
  faqTitle: 'Study timer FAQ',
  faq: [
    { q: 'Does the stopwatch keep counting if I change tabs?', a: 'Yes. It works from the start time, so it stays correct even when the browser slows down background tabs.' },
    { q: 'How do I save a stopwatch session?', a: 'Press Pause, then “Save to log”. Sessions under one minute are not saved.' },
    { q: 'Can I track several subjects in one day?', a: 'Yes. Change the text in the subject box before each session. Every entry keeps its own subject and length.' },
    { q: 'Is my study time private?', a: 'Yes. The list is stored in your browser only. Clearing site data, or switching devices, removes it.' },
    { q: 'Can I listen to something while the timer runs?', a: 'Yes. Rain, café and fireplace sounds are under the timer, along with a lofi stream from YouTube.' },
  ],
  closing: 'Pick the subject you have been avoiding. Give it one session.',
  cta: 'Open the full study room',
}
