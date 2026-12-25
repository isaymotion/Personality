/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'ptt:v1:',
  restore: ['lastCh'],   // the tour opens Chapter 1; put the reader's own chapter back on Home afterwards
  quick: ['around', 'chapters', 'review', 'compare', 'display', 'backup'],
  topics: [
    {
      id: 'chapters', title: 'Study a chapter', summary: 'Read, flashcards, quiz and more',
      body: [
        'Tap **Chapters** and pick one. Each chapter has a row of buttons at the top:',
        { list: ['**Read**: a summary of the chapter, section by section.', '**Key terms** and **High-yield**: what to remember.', '**Flashcards** and **Quiz**: test yourself.', '**Look-alikes**, **Diagrams**, **Trainers**, **Explain it** and **Case lens**: more ways to practice.'] },
        'Slide the row sideways to see all of them. In Read, **Jump to a section** takes you straight to one part, and dotted words show their definition when you tap them.',
        'Tap **Mark as read** at the end of a section to keep track of where you are.'
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar [data-tab="chapters"]', { sel: ['#sidenav a[href="#/chapters"]'] }], title: 'Pick a chapter', text: 'All 19 chapters are here, with your progress in each one.' },
        { quick: true, at: '#/ch/1', target: 'main .toolbar', title: 'Everything for one chapter', text: 'Read the summary, then test yourself with flashcards and a quiz. Slide this row sideways for more.' },
        { at: '#/ch/1', target: ['main .jump summary', 'main .jumpnav--side', { sel: 'main .card--intro', text: 'Just below this summary, the Jump to a section box takes you straight to the part you need.' }], title: 'Jump to a section', text: 'Go straight to the part you need instead of scrolling.' },
        { at: '#/ch/1', target: 'main [data-listen-ch]', title: 'Listen instead', text: 'The chapter is read to you, section by section. Tap Voice in the player to choose the voice and speed. Present and Summary sheet are beside it.' }
      ]
    },
    {
      id: 'review', title: 'Review with flashcards', summary: 'A few cards a day, spaced for you',
      body: [
        'Tap **Review** for today’s cards from every chapter. Cards that are due come first, then new ones. You get 20 new cards a day unless you change it in **Study plan**.',
        { steps: ['Read the question and answer it in your head.', 'Tap the card, or **Show answer**.', 'Rate yourself honestly: **Again**, **Hard**, **Good** or **Easy**.'] },
        '**Again** brings the card back soon. The others push it further into the future.'
      ],
      tour: [
        { quick: true, at: '#/review', target: ['#fc:not(.is-flipped)', { sel: '#fc', look: true }, { sel: 'main h1', look: true, title: 'You are up to date', text: 'No cards are due right now. When they are, they show up here.' }], title: 'Today’s cards', text: 'Answer in your head first, then check.', act: 'Tap the card to flip it.', try: true },
        { quick: true, at: '#/review', target: ['main .rate', '#fc', 'main h1'], title: 'Rate how well you knew it', text: 'Again brings the card back soon. Good and Easy save it for later, so you spend time on what you don’t know yet.' }
      ]
    },
    {
      id: 'compare', title: 'Compare the theorists', summary: 'Side by side, look-alikes and a match game',
      body: [
        'Tap **Compare** when the theories start to blur together.',
        { list: ['**Head-to-head**: two or three theories, aspect by aspect.', '**Look-alikes**: ideas that are easy to confuse, and how to tell them apart.', '**Humanity compass** and **Theory scorecard**: how each theory stands on the book’s six dimensions and six criteria.', '**Match game**: a quick ten-round warm-up.', '**Running case**: one patient seen through each theory. The case is made up for practice.'] }
      ],
      tour: [
        { quick: true, at: '#/compare', target: 'main a[href="#/versus"]', title: 'Compare theories', text: 'Put two or three side by side. The other cards here help you tell similar ideas apart.' },
        { at: '#/compare', target: 'main a[href="#/match"]', title: 'Play a quick round', text: 'Match ideas to their perspective or theorist. Good for a short break.' },
        { at: '#/compare', target: 'main a[href="#/case"]', title: 'One patient, every theorist', text: 'Write your own formulation first, then see how each theory explains the same case.' }
      ]
    },
    {
      id: 'exam', title: 'Test yourself', summary: 'Quizzes, applied questions and timed exams',
      body: [
        '**Quiz** in the menu gives you board-style questions from every chapter, explained as you go. **Missed only** repeats the ones you got wrong.',
        '**Applied** asks you to tell the theories apart: a short description or a made-up situation, and four theorists to choose from. These are original practice questions, best once you have read several chapters.',
        'For something closer to the real thing, open **Exam mode** from Home. You choose the chapters, the type of questions (**Chapter**, **Applied** or **Both**) and how many, and see your score only after you submit.'
      ],
      tour: [
        { at: '#/quiz', target: 'main a[href="#/quiz/applied"]', title: 'Tell the theories apart', text: 'Practice questions that compare theorists. New ones come first, 20 at a time.' },
        { at: '#/quiz', target: 'main a[href="#/quiz/missed"]', title: 'Go back to what you missed', text: 'Questions you get wrong are kept here, so you can try them again.' },
        { home: true, target: 'main a[href="#/exam"]', title: 'Take a timed exam', text: 'A mixed exam with no answers until you submit, then a breakdown by chapter and topic.' }
      ]
    },
    {
      id: 'plan', title: 'Plan and track', summary: 'Study plan, progress and notes',
      body: [
        'On Home, **Study plan** lets you set a target date and spreads the chapters up to it. **Progress** shows how far you are and your weak areas.',
        'Under each section in Read you can tap **Bookmark** or **Add note**. Find them again under **Notes and bookmarks** in the menu.'
      ],
      tour: [
        { home: true, target: 'main a[href="#/plan"]', title: 'Set a target date', text: 'The app gives each chapter a finish-by date.' },
        { home: true, target: 'main a[href="#/progress"]', title: 'See how far you are', text: 'Your chapters, study streak and weak areas.' }
      ]
    }
  ]
};
