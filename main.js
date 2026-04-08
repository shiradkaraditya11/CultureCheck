// ============================================
// SASSY CULTURE CHECK — main.js
// ============================================

// ---- QUESTION BANKS ----

const QUESTIONS_PRIORITY = [
  {
    q: "When did you last change how your team works — not because of a crisis, but because something better came along?",
    o: ["We haven't, really", "Maybe once, ages ago", "A few times in the past year", "It's ongoing — we iterate constantly"]
  },
  {
    q: "Does your leadership see AI and new technology as an opportunity — or quietly hope it doesn't disrupt them?",
    o: ["They're hoping it passes", "It makes them nervous", "They're exploring, cautiously", "They're actively building for it"]
  },
  {
    q: "Can an employee suggest a radically new way of doing things — and actually have it heard?",
    o: ["Not a chance", "Theoretically yes, practically no", "Sometimes, if they push hard enough", "Always — we love that energy"]
  },
  {
    q: "How quickly does your organisation adapt when the market shifts under its feet?",
    o: ["We're usually last to know", "We react — but slowly", "We respond within a few months", "We try to stay ahead of it"]
  },
  {
    q: "Are your people growing in their roles — or just executing the same things on repeat?",
    o: ["Mostly just executing", "We talk about growth, rarely act", "Some growth is happening", "It's a genuine commitment"]
  },
  {
    q: "Is your culture something a sharp 25-year-old would call modern — or quietly cringe at?",
    o: ["They'd cringe, honestly", "Probably a mixed reaction", "Mostly fine with some awkward bits", "They'd actually be impressed"]
  },
  {
    q: "How often do people in your company have real conversations about the future — not just this quarter?",
    o: ["Almost never", "Once a year in an offsite", "Quarterly, roughly", "It's part of how we think daily"]
  },
  {
    q: "Do your employees feel like they're building something new — or maintaining something old?",
    o: ["Definitely maintaining", "More maintenance than building", "A decent mix of both", "Genuinely building something"]
  }
];

const QUESTIONS_OTHER = [
  {
    q: "Does your company feel like it's ahead of the curve — or still catching up to where the world was 3 years ago?",
    o: ["Way behind", "Catching up, slowly", "About even with the times", "Ahead of most"]
  },
  {
    q: "When new tools or ways of working emerge, how does your company respond?",
    o: ["They ignore it", "They resist it", "They try — eventually", "They're usually early adopters"]
  },
  {
    q: "Are you actually growing your skills by being at this company?",
    o: ["No — I'm stagnating", "Very slowly", "Somewhat", "Significantly and consistently"]
  },
  {
    q: "Does your company's culture feel alive and evolving — or like it peaked around 2015?",
    o: ["Peaked in 2015, maybe earlier", "It feels pretty stagnant", "It's slowly changing", "It feels genuinely alive"]
  },
  {
    q: "When leadership talks about the future, does it feel real — or like corporate wallpaper?",
    o: ["Corporate wallpaper", "There's vision but it feels hollow", "Mixed — some leaders are great", "Real excitement you can actually feel"]
  },
  {
    q: "Do decisions get made close to where the work happens — or stuck waiting for someone upstairs?",
    o: ["Stuck in approval chains", "Everything takes forever", "Reasonable turnaround", "Fast and close to the ground"]
  },
  {
    q: "Would a bright new hire feel inspired by your culture after week one — or quietly let down?",
    o: ["Quietly let down", "A bit underwhelmed", "Neutral to positive", "Genuinely inspired"]
  },
  {
    q: "Honestly — does your company feel like 2025, or like it's cosplaying 2012?",
    o: ["Cosplaying 2012, hard", "Somewhere in between", "Getting close to current", "Fully in the present"]
  }
];

// ---- VERDICT COPY ----

const VERDICTS = [
  {
    maxScore: 8,
    tier: "low",
    title: "Stuck in the past. And the clock is ticking.",
    body: "Your culture is running on old code. The way things get done, decisions get made, and people get heard hasn't kept up with the world. Your people feel it — even if they haven't said it yet. The exit conversations will be uncomfortable. Awareness is step one. The question is what happens after it."
  },
  {
    maxScore: 16,
    tier: "mid",
    title: "Good intentions. Real execution gap.",
    body: "There are genuine green shoots here — but between what your culture says it is and what people actually experience day-to-day, there's a gap. Not fatal. Not even close. But wide enough that your best people notice it. The question isn't whether to change — it's how fast you're willing to move."
  },
  {
    maxScore: 24,
    tier: "high",
    title: "Your culture is alive. Now protect it.",
    body: "You're doing something genuinely rare — building a place where people feel the present and can see the future. Don't take it for granted. Culture erodes quietly, always at the edges first. Keep listening. Keep adapting. The organisations that stay ahead never stop questioning themselves."
  }
];

// ---- STATE ----

let roleType  = '';
let questions = [];
let qIndex    = 0;
let scores    = [];

// ---- NAVIGATION ----

function goToPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- ROLE SELECTION ----

function pickRole(el) {
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  roleType = el.dataset.type;
  document.getElementById('btn-role').disabled = false;

  const note = document.getElementById('context-note');
  note.textContent = roleType === 'priority'
    ? "You'll answer as a culture-builder. Expect pointed questions about decisions, systems, and leadership signals."
    : "You'll answer from your own lived experience inside the organisation.";
  note.style.display = 'block';
}

function beginQuestions() {
  questions = roleType === 'priority' ? QUESTIONS_PRIORITY : QUESTIONS_OTHER;
  qIndex  = 0;
  scores  = [];
  renderQuestion();
  goToPage('question');
}

// ---- QUESTION RENDERING ----

function renderQuestion() {
  const q = questions[qIndex];

  document.getElementById('q-number').textContent = 'QUESTION ' + (qIndex + 1) + ' OF 8';
  document.getElementById('q-text').textContent   = q.q;
  document.getElementById('btn-next').disabled    = true;

  const pct = Math.round(((qIndex + 1) / 10) * 100);
  document.getElementById('progress-q').style.width = pct + '%';

  const container = document.getElementById('q-options');
  container.innerHTML = '';

  q.o.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = text;
    btn.onclick     = () => {
      document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      btn.dataset.score = i;
      document.getElementById('btn-next').disabled = false;
    };
    container.appendChild(btn);
  });
}

function advance() {
  const selected = document.querySelector('.option-btn.selected');
  if (!selected) return;

  scores.push(parseInt(selected.dataset.score));
  qIndex++;

  if (qIndex < 8) {
    renderQuestion();
  } else {
    showResult();
  }
}

// ---- RESULT ----

function showResult() {
  const total = scores.reduce((sum, s) => sum + s, 0);
  const pct   = Math.round((total / 24) * 100);

  document.getElementById('score-total').textContent = total + ' / 24';
  document.getElementById('score-pct').textContent   = pct + '%';

  const verdict = VERDICTS.find(v => total <= v.maxScore);

  const card = document.getElementById('verdict-card');
  card.className = 'verdict-card ' + verdict.tier;

  const scoreEl = document.getElementById('verdict-score');
  scoreEl.textContent = pct + '%';
  scoreEl.className   = 'verdict-score ' + verdict.tier;

  document.getElementById('verdict-title').textContent = verdict.title;
  document.getElementById('verdict-body').textContent  = verdict.body;

  const fill = document.getElementById('score-fill');
  fill.className = 'score-fill ' + verdict.tier;

  goToPage('result');
  setTimeout(() => { fill.style.width = pct + '%'; }, 300);
}

// ---- RESET ----

function reset() {
  roleType  = '';
  questions = [];
  qIndex    = 0;
  scores    = [];

  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('btn-role').disabled      = true;
  document.getElementById('context-note').style.display = 'none';

  goToPage('intro');
}
