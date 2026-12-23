/* ============================================================
   NeuroSite — AI SaaS Website Template
   ------------------------------------------------------------
   DEMO MODE: the chat below answers with canned demo replies so
   buyers can test the UI without an API key.

   >>> API HOOKUP POINT <<<
   To go live, replace demoReply() with a fetch() to YOUR backend
   (never expose an API key in front-end code). Example:

     async function aiReply(userText){
       const res = await fetch('/api/chat', {          // your server
         method:'POST',
         headers:{'Content-Type':'application/json'},
         body: JSON.stringify({ message: userText })
       });
       const data = await res.json();
       return data.reply;
     }

   On your server, call OpenAI (POST api.openai.com/v1/chat/completions)
   or Google Gemini (generativelanguage.googleapis.com) with your key
   kept in an environment variable. See documentation.html.
   ============================================================ */

// ---------- Mobile menu ----------
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open')));

// ---------- Scroll reveal ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- Animated counters ----------
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const obs = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    const start = performance.now(), dur = 1600;
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const val = target * (1 - Math.pow(1 - p, 3));
      el.textContent = (target % 1 ? val.toFixed(1) : Math.round(val).toLocaleString()) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }, { threshold: 0.4 });
  obs.observe(el);
});

// ---------- Pricing monthly / yearly toggle ----------
const priceSwitch = document.getElementById('priceSwitch');
let yearly = false;
priceSwitch.addEventListener('click', () => {
  yearly = !yearly;
  priceSwitch.classList.toggle('yearly', yearly);
  document.getElementById('lblMonthly').style.opacity = yearly ? .5 : 1;
  document.getElementById('lblYearly').style.opacity = yearly ? 1 : .5;
  document.querySelectorAll('.amount').forEach(el => {
    el.textContent = yearly ? el.dataset.yearly : el.dataset.monthly;
  });
  document.querySelectorAll('.per').forEach(el => {
    el.textContent = yearly ? '/month, billed yearly' : '/month';
  });
});

// ---------- FAQ accordion ----------
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-q span:last-child').textContent = '+';
    });
    if (!wasOpen) { item.classList.add('open'); q.querySelector('span:last-child').textContent = '−'; }
  });
});

// ---------- AI chat demo ----------
const chatBody = document.getElementById('chatBody');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const heroPrompt = document.getElementById('heroPrompt');

function addMsg(text, who) {
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
  return div;
}

// DEMO replies — replace with your API call (see hookup point at top).
function demoReply(text) {
  const t = text.toLowerCase();
  if (/(price|pricing|cost|plan)/.test(t))
    return "Our plans start free. Pro is $19/month (or $15/month billed yearly) with unlimited chats, image generation and priority speed. Team adds shared workspaces and admin controls. Scroll to Pricing to compare — this is a demo reply, connect your API to go live.";
  if (/(image|picture|photo|draw|logo)/.test(t))
    return "I can generate images from a text description — product shots, social posts, logos and illustrations. Describe what you need (style, colors, size) and I'll create it. (Demo mode: image generation activates once you connect your image API.)";
  if (/(write|blog|email|essay|caption|content)/.test(t))
    return "Happy to write that. Tell me the topic, tone and length — for example: \"a friendly 150-word email announcing our sale\". I can also rewrite, shorten or translate existing text. (Demo reply — wire your writing model via the API hookup point.)";
  if (/(voice|audio|speak|transcribe)/.test(t))
    return "With Voice AI you can transcribe meetings, generate natural voiceovers and dub videos into 30+ languages. Upload audio or paste a script to begin. (Demo mode reply.)";
  if (/(hello|hi|hey|namaste)/.test(t))
    return "Hello! I'm the NeuroSite demo assistant. Ask me about pricing, image generation, writing help or voice tools — or try one of the suggestion chips above.";
  if (/(code|app|website|build|develop)/.test(t))
    return "I can help plan and write code for apps and websites — landing pages, dashboards, chatbots like this one. Tell me what you're building and your stack, and I'll draft the first version. (Demo reply.)";
  return "Great question. In the live product I'd answer that with your connected AI model. This template is running in demo mode with sample replies — add your OpenAI or Gemini key on your backend (one hookup point, documented) and real answers start flowing here.";
}

function askAI(text) {
  const clean = text.trim();
  if (!clean) return;
  addMsg(clean, 'user');
  const typing = addMsg('', 'bot');
  typing.classList.add('typing');
  typing.innerHTML = '<i></i><i></i><i></i>';
  setTimeout(() => {
    typing.classList.remove('typing');
    typing.textContent = demoReply(clean);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 900 + Math.random() * 700);
}

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  askAI(chatInput.value);
  chatInput.value = '';
  chatInput.focus();
});

// Hero prompt + chips + tool cards all feed the chat demo
function sendToChat(text) {
  document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => askAI(text), 550);
}
document.getElementById('heroForm').addEventListener('submit', e => {
  e.preventDefault();
  if (heroPrompt.value.trim()) { sendToChat(heroPrompt.value); heroPrompt.value = ''; }
});
document.querySelectorAll('[data-prompt]').forEach(el => {
  el.addEventListener('click', () => sendToChat(el.dataset.prompt));
});

// Welcome message
addMsg("Hi, I'm your AI assistant (demo). Ask me anything — pricing, images, writing or voice — and see how the chat feels. Connect your API key to replace these sample replies with real AI answers.", 'bot');
