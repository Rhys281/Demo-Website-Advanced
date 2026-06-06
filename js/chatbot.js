/* ============================================================
   VoltMaster Electric — Volt AI Chat Assistant
   ============================================================ */
(function () {

  const KB = {
    greetings: {
      p: ['hello','hi','hey',"g'day",'howdy','good morning','good afternoon','good evening','sup'],
      r: ["G'day! I'm **Volt** ⚡, VoltMaster's virtual assistant.\n\nI can help with quotes, services, emergency info, service areas, and more. What can I help you with today?"]
    },
    emergency: {
      p: ['emergency','urgent','asap','power out','blackout','sparks','burning','smoke','no power','danger','tripped','electrocuted','electric shock'],
      r: ["🚨 **ELECTRICAL EMERGENCY?**\n\nCall us **RIGHT NOW** — we're available 24/7:\n\n📞 **0123 456 789**\n\nTypical response time: **45 minutes** across Greater Brisbane. Don't wait — electrical hazards are life-threatening!"]
    },
    services: {
      p: ['service','what do you do','offer','provide','can you','do you','types of work','specialise'],
      r: ["We offer a complete range of electrical services:\n\n⚡ **Residential** — wiring, repairs, power points\n🏢 **Commercial** — fit-outs, maintenance\n🚨 **Emergency 24/7** — rapid response\n🔌 **Switchboards** — upgrades & compliance\n☀️ **Solar & EV** — panels, battery, chargers\n💡 **Lighting** — design & smart home\n🔒 **Safety Testing** — RCDs, smoke alarms\n📡 **Data & NBN** — cabling, TV antennas\n\nWant details on any of these?"]
    },
    pricing: {
      p: ['price','cost','how much','charge','fee','rate','expensive','cheap','affordable','budget'],
      r: ["We offer **free, no-obligation quotes** — always!\n\nAll pricing is transparent with **no hidden fees**. You receive a fixed price before any work begins.\n\n📞 Call **0123 456 789** or fill out our quote form and we'll get back within the hour!"]
    },
    quote: {
      p: ['quote','estimate','assessment','free quote','get a quote','booking'],
      r: ["Getting a free quote is super easy! 🎉\n\n1️⃣ Fill out our **quote form** on the Contact page\n2️⃣ We'll call you back within **1 hour**\n3️⃣ Receive a **fixed price** — no surprises\n\nOr call us directly: **0123 456 789**"]
    },
    location: {
      p: ['where','location','area','suburb','brisbane','service area','come to','travel','cover','reach'],
      r: ["We service all of **Greater Brisbane**, including:\n\n📍 Inner Brisbane & CBD\n📍 North Brisbane — Chermside, Aspley, Everton Park\n📍 South Brisbane — Sunnybank, Springwood, Logan\n📍 East Brisbane — Capalaba, Cleveland, Redlands\n📍 West Brisbane — Ipswich, Springfield, Kenmore\n📍 Moreton Bay region\n\nNot sure if we cover your suburb? Call us — we probably do! 😊"]
    },
    hours: {
      p: ['hours','open','available','when','weekend','saturday','sunday','after hours','public holiday','night'],
      r: ["Our hours:\n\n🕐 **Office:** Monday–Friday, 7am–5pm\n📞 **Emergency line:** 24/7, 365 days a year — including weekends & public holidays!\n\nFor after-hours emergencies call **0123 456 789** and we dispatch immediately."]
    },
    license: {
      p: ['licen','certif','qualified','insured','insurance','registered','accredited','master electrician','safe'],
      r: ["VoltMaster Electric is fully certified and covered:\n\n✅ Electrical Contractor Lic: **123456C**\n✅ Registered — **Fair Trading QLD**\n✅ **Master Electricians** Australia member\n✅ Public liability insurance\n✅ Workers compensation insurance\n✅ **12-month workmanship guarantee**\n\nYou're in completely safe hands! 🤝"]
    },
    solar: {
      p: ['solar','panel','ev','electric vehicle','charger','battery','powerwall','renewable','green energy'],
      r: ["Solar is booming in Brisbane and we love it! ☀️\n\nWe install and service:\n• Solar panel systems (residential & commercial)\n• Battery storage — Tesla Powerwall & more\n• EV home charging stations\n• Solar monitoring & optimisation\n\nAll work is **CEC-accredited** and may qualify for **QLD solar rebates**. Want a free solar assessment?"]
    },
    switchboard: {
      p: ['switchboard','meter box','fuse','circuit breaker','rcd','safety switch','fuse box','rewire'],
      r: ["Switchboard upgrades are one of our specialties! ⚡\n\nWe handle:\n• Full switchboard upgrades\n• Safety switch (RCD) installation\n• Circuit breaker replacement\n• Meter box upgrades\n• Compliance certificates\n\n⚠️ Old ceramic fuse boxes are a **fire hazard**. We offer free switchboard inspections — just give us a call!"]
    },
    residential: {
      p: ['home','house','residential','domestic','apartment','unit','reno','renovation','kitchen','bathroom','bedroom'],
      r: ["For homes we handle everything electrical:\n\n🏠 New wiring & full rewiring\n💡 Lighting installation & design\n🔌 Power point installation\n🌡️ Ceiling fan installation\n🚨 Smoke alarm installation & compliance\n🔧 Fault finding & repairs\n🏊 Pool & spa electrical\n🔒 Security & intercom systems\n\nAll work meets **AS/NZS 3000** with compliance certificates."]
    },
    commercial: {
      p: ['commercial','business','office','shop','retail','warehouse','industrial','strata','restaurant','cafe'],
      r: ["For businesses we offer:\n\n🏢 Office fit-outs & refurbishments\n🏭 Industrial & warehouse wiring\n🏪 Retail electrical fit-outs\n🔧 Preventive maintenance contracts\n📋 Electrical compliance testing\n🏗️ Construction phase electrical\n\nWe schedule work **around your business hours** to minimise disruption. 👌"]
    },
    warranty: {
      p: ['warrant','guarant','what if problem','after the job','broke after'],
      r: ["All VoltMaster work comes with a **12-month workmanship guarantee** 🛡️\n\nIf anything goes wrong with our work within that period, we fix it at **no charge**. We also pass on manufacturer warranties on all installed parts and equipment."]
    },
    contact: {
      p: ['contact','phone number','call you','email','reach you','speak to someone','talk to'],
      r: ["You can reach us anytime:\n\n📞 **Phone:** 0123 456 789\n📧 **Email:** info@voltmaster.com.au\n🌐 **Quote form:** [Visit Contact page](contact.html)\n\n📍 Serving Greater Brisbane & surrounds\n⏰ Office: Mon–Fri 7am–5pm\n🚨 Emergency: 24/7"]
    },
    thanks: {
      p: ['thank','thanks','cheers','appreciate','helpful','great job','awesome','perfect','brilliant'],
      r: [
        "No worries at all! Happy to help ⚡ Is there anything else you'd like to know?",
        "Cheers! Feel free to ask anything else — I'm here to help 😊",
        "Glad I could help! Don't hesitate to reach out if you need anything else ⚡"
      ]
    },
    bye: {
      p: ['bye','goodbye','see ya','later','that is all','done','no thanks','cya'],
      r: ["Thanks for chatting! Remember we're available 24/7 for emergencies — **0123 456 789**. Have a ripper day! ⚡"]
    }
  };

  const QR_LABELS  = ['🚨 Emergency Help', '💰 Get a Quote', '⚡ Our Services', '📍 Service Areas'];
  const QR_TOPICS  = ['emergency', 'quote', 'services', 'location'];

  function md(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
      .replace(/\n/g, '<br>');
  }

  function respond(input) {
    const low = input.toLowerCase();
    for (const key of Object.keys(KB)) {
      const { p, r } = KB[key];
      if (p.some(pat => low.includes(pat)))
        return r[Math.floor(Math.random() * r.length)];
    }
    return "Great question! For the most accurate answer, call us on **0123 456 789** or visit our [Contact page](contact.html) to submit a free quote request — we'll reply within the hour 😊";
  }

  function build() {
    // Toggle button
    const toggle = document.createElement('button');
    toggle.id = 'voltbot-toggle';
    toggle.setAttribute('aria-label','Open Volt chat assistant');
    toggle.innerHTML = '<span class="material-symbols-outlined bot-toggle-icon">bolt</span>';

    // Chat window
    const win = document.createElement('div');
    win.id = 'voltbot-window';
    win.innerHTML = `
      <div id="voltbot-header">
        <div class="bot-avatar">⚡</div>
        <div class="bot-info">
          <div class="bot-name">Volt — AI Assistant</div>
          <div class="bot-status"><span class="status-dot"></span>ONLINE NOW</div>
        </div>
        <button id="voltbot-close" aria-label="Close chat"><span class="material-symbols-outlined" style="font-size:20px">close</span></button>
      </div>
      <div id="voltbot-messages"></div>
      <div id="voltbot-quick-replies"></div>
      <div id="voltbot-input-row">
        <input id="voltbot-input" type="text" placeholder="Ask me anything…" autocomplete="off" maxlength="220"/>
        <button id="voltbot-send" aria-label="Send"><span class="material-symbols-outlined">send</span></button>
      </div>`;

    document.body.appendChild(toggle);
    document.body.appendChild(win);

    const msgs  = win.querySelector('#voltbot-messages');
    const qrBox = win.querySelector('#voltbot-quick-replies');
    const input = win.querySelector('#voltbot-input');

    // Quick replies
    QR_LABELS.forEach((label, i) => {
      const btn = document.createElement('button');
      btn.className = 'qr-btn';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        addUser(label);
        qrBox.innerHTML = '';
        typing().then(() => addBot(KB[QR_TOPICS[i]].r[0]));
      });
      qrBox.appendChild(btn);
    });

    // Open / close
    const open  = () => { win.classList.add('open');  toggle.classList.add('open');  toggle.setAttribute('aria-label','Close chat'); input.focus(); };
    const close = () => { win.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-label','Open Volt chat assistant'); };
    toggle.addEventListener('click', () => win.classList.contains('open') ? close() : open());
    win.querySelector('#voltbot-close').addEventListener('click', close);

    // Send
    function send() {
      const t = input.value.trim();
      if (!t) return;
      input.value = ''; qrBox.innerHTML = '';
      addUser(t);
      typing().then(() => addBot(respond(t)));
    }
    win.querySelector('#voltbot-send').addEventListener('click', send);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

    // Message helpers
    function addBot(text) {
      const el = document.createElement('div');
      el.className = 'chat-msg bot';
      el.innerHTML = `<div class="msg-avatar-sm">⚡</div><div class="msg-bubble">${md(text)}</div>`;
      msgs.appendChild(el); msgs.scrollTop = msgs.scrollHeight;
    }
    function addUser(text) {
      const el = document.createElement('div');
      el.className = 'chat-msg user';
      el.innerHTML = `<div class="msg-avatar-sm">YOU</div><div class="msg-bubble">${text}</div>`;
      msgs.appendChild(el); msgs.scrollTop = msgs.scrollHeight;
    }
    function typing() {
      const el = document.createElement('div');
      el.className = 'chat-msg bot'; el.id = 'volt-typing';
      el.innerHTML = `<div class="msg-avatar-sm">⚡</div><div class="typing-bubble"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
      msgs.appendChild(el); msgs.scrollTop = msgs.scrollHeight;
      return new Promise(r => setTimeout(() => { el.remove(); r(); }, 800 + Math.random() * 700));
    }

    // Welcome
    setTimeout(() => addBot("G'day! I'm **Volt** ⚡, VoltMaster's virtual assistant.\n\nAsk me about our services, pricing, availability, or anything else — I'm here to help!"), 500);

    // Subtle auto-open after 10s (first visit)
    if (!sessionStorage.getItem('voltbot-opened')) {
      setTimeout(() => { if (!win.classList.contains('open')) { open(); sessionStorage.setItem('voltbot-opened','1'); } }, 10000);
    }
  }

  document.addEventListener('DOMContentLoaded', build);
})();
