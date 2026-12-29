{
  // Hero network: skills on the left feed through a hidden layer into the portrait.
  const inputs = ['Java', 'REST APIs', 'MySQL', 'Python', 'C#', 'TestNG'];
  const inX = 128, midX = 212;
  const ins = inputs.map((name, i) => ({ name, y: 50 + i * 84 }));
  const mids = [92, 176, 260, 344, 428];
  const curve = (x1, y1, x2, y2) => {
    const m = (x1 + x2) / 2;
    return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
  };
  const target = y => 260 + (y - 260) * 0.55;
  const links = [];
  ins.forEach(a => mids.forEach(y => links.push(curve(inX, a.y, midX, y))));
  mids.forEach(y => links.push(curve(midX, y, 330, target(y))));
  document.getElementById('links').innerHTML = links.map(d => `<path d="${d}"/>`).join('');
  document.getElementById('nodes').innerHTML =
    ins.map(a => `<text x="${inX - 16}" y="${a.y + 6}" text-anchor="end">${a.name}</text><circle cx="${inX}" cy="${a.y}" r="7" fill="#fff"/>`).join('') +
    mids.map(y => `<circle cx="${midX}" cy="${y}" r="9" fill="var(--blue)" stroke="#fff" stroke-width="2"/>`).join('');
  document.getElementById('signals').innerHTML = ins.map((a, i) => {
    const y = mids[(i * 2) % mids.length];
    const d = curve(inX, a.y, midX, y) + curve(midX, y, 330, target(y)).replace(/^M\S+ [^C]+/, '');
    return `<circle r="5" fill="#ffb547"><animateMotion dur="3.6s" begin="${-i * 0.6}s" repeatCount="indefinite" path="${d}"/></circle>`;
  }).join('');

  // CV assistant: keyword matching only. First matching entry wins.
  const answers = [
    [/spring|micro.?services?/i, 'My backend stack is Java 21 and Spring Boot, with microservices architecture and REST APIs.'],
    [/\baws\b|\bs3\b|lambda|cloud|devops|ci\s*\/?\s*cd|github actions|pipeline|deploy|hosting|vercel|railway/i, 'I use AWS infrastructure, including S3 and Lambda, and Vercel and Railway for hosting and deployment. For CI/CD, I use GitHub Actions.'],
    [/java.?21|java version|version of java/i, 'I work with Java 21.'],
    [/resume|\bcv\b|download/i, 'You can download my resume as a PDF from the button at the top of the page or in the contact section.'],
    [/github(?! copilot)|gmail/i, 'My GitHub is github.com/iqrajunaid2001, and my email is iqrajunaid.dev@gmail.com.'],
    [/sql|database|postgres|redis|\bdata\b(?! science)/i, 'I write and tune SQL, and work with MySQL, PostgreSQL, Redis and other NoSQL databases: relational schema design, joins, indexing and stored procedures.'],
    [/\bai\b|claude|cursor|copilot|assisted/i, 'I use AI coding tools: Claude, Cursor and GitHub Copilot.'],
    [/machine learning|data science|python/i, 'I know Python, and hold certificates in Introduction to Data Science with Python and Programming for Everybody with Python. My professional work so far has been in Java backend engineering.'],
    [/c#|\.net|stewart|intern/i, 'As a Software Engineering Intern at Stewart Pakistan, June to September 2022, I built features in C# and .NET, wrote SQL queries and tested features before handover.'],
    [/test|debug|quality|\bqa\b/i, 'I cover backend logic with automated tests in TestNG. I also do unit and integration testing, test data preparation and defect triage.'],
    [/fintech|payment|card|transaction|i2c|java\b|\bapis?\b|back.?end|experience|work|job/i, 'I spent August 2023 to March 2026 at i2c, promoted from Associate to Software Engineer within six months. I built and maintained Java backend services and REST integrations for card issuing and payment processing.'],
    [/agile|scrum|jira|\bgit\b/i, 'I use Git, GitHub and Jira, and work in Agile and Scrum teams.'],
    [/stud|degree|education|universit|gpa|scholar|teach/i, 'I have a BS in Software Engineering from PUCIT, 2019 to 2023, with a CGPA of 3.85 out of 4.00 and a merit scholarship. I also worked as a teaching assistant across four courses.'],
    [/certif|course/i, 'My certifications are Introduction to Data Science with Python, Programming for Everybody with Python, and C for Everyone.'],
    [/skill|stack|tech|language|tool|javascript|html|css/i, 'Java 21, Python, JavaScript, SQL, HTML, CSS, C# and .NET; Spring Boot, microservices and REST APIs; MySQL, PostgreSQL, NoSQL and Redis; AWS (S3, Lambda), Vercel and Railway; CI/CD with GitHub Actions; TestNG, Git, GitHub and Jira; plus Claude, Cursor and GitHub Copilot.'],
    [/contact|email|phone|number|call|hire|reach|linkedin|availab|where|locat|based|lahore/i, 'I am based in Lahore, Pakistan. Email iqrajunaid.dev@gmail.com, call +92 309 4125771, or find me at linkedin.com/in/iqrajunaid and github.com/iqrajunaid2001.']
  ];
  const fallback = 'I don’t have an answer for that one. Try asking about Java, payments, databases, testing or education, or email me at iqrajunaid.dev@gmail.com.';
  const log = document.getElementById('log');
  const say = (text, who) => {
    const p = document.createElement('p');
    p.className = who;
    p.textContent = text;
    log.append(p);
    log.scrollTop = log.scrollHeight;
  };
  const ask = q => {
    say(q, 'q');
    const hit = answers.find(([pattern]) => pattern.test(q));
    say(hit ? hit[1] : fallback, 'a');
  };
  const chips = document.getElementById('chips');
  ['Which databases do you use?', 'How do you test APIs?', 'Which AI tools do you use?', 'Do you know Python?', 'What did you study?', 'How can I contact you?'].forEach(q => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = q;
    b.addEventListener('click', () => ask(q));
    chips.append(b);
  });
  const input = document.getElementById('question');
  document.getElementById('form').addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    ask(q);
  });
  ask('What have you built in fintech?');

  // Footer backdrop: the same network, larger and quieter.
  const cols = [[40, 5], [300, 4], [560, 5]].map(([x, n]) => Array.from({ length: n }, (_, i) => [x, (i + 0.5) * 500 / n]));
  const pairs = [0, 1].flatMap(c => cols[c].flatMap(a => cols[c + 1].map(b => curve(...a, ...b))));
  document.getElementById('footnet').innerHTML =
    pairs.map(d => `<path d="${d}" fill="none" stroke="#8c99ff"/>`).join('') +
    cols.flat().map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#8c99ff"/>`).join('');

  // Copy email. The textarea route covers browsers and plain-http pages without the clipboard API.
  const copyText = async text => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      t.style.cssText = 'position:fixed;opacity:0';
      document.body.append(t);
      t.select();
      const ok = document.execCommand('copy');
      t.remove();
      return ok;
    }
  };
  document.querySelectorAll('[data-copy]').forEach(b => {
    const label = b.querySelector('span');
    let timer;
    b.addEventListener('click', async () => {
      const ok = await copyText(b.dataset.copy);
      b.focus();
      b.classList.toggle('done', ok);
      label.textContent = ok ? 'Copied' : 'Try again';
      document.getElementById('copied').textContent = ok ? 'Email address copied' : 'Could not copy the email address';
      clearTimeout(timer);
      timer = setTimeout(() => {
        b.classList.remove('done');
        label.textContent = 'Copy';
        document.getElementById('copied').textContent = '';
      }, 2000);
    });
  });

  // Theme switch. Follows the system until the visitor picks one.
  const root = document.documentElement;
  const toggle = document.getElementById('theme');
  const setTheme = t => {
    root.dataset.theme = t;
    toggle.setAttribute('aria-pressed', t === 'dark');
  };
  const saved = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
  setTheme(root.dataset.theme);
  toggle.addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(t);
    try { localStorage.setItem('theme', t); } catch {}
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!saved()) setTheme(e.matches ? 'dark' : 'light');
  });
}
