(function () {
  var cssLink = document.querySelector('link[href$="css/style.css"]');
  var prefix = cssLink ? cssLink.getAttribute("href").replace("css/style.css", "") : "";

  var FALLBACK_KB = {
    welcomeGreetings: [
      "Hey! What's going on? Ask me anything about my boss.",
      "Hey there, how can I help today?",
      "Hi! Curious about my boss's AI red teaming or AppSec work?",
      "Hey! I'm Blue - drop a question and let's chat.",
      "What's up! Want the quick rundown on my boss or his projects?",
      "Hey visitor! Ask me about my boss's certs, tools, or recent role.",
      "Hi there! Looking for an AI security or AppSec engineer? Ask me anything!"
    ],
    suggestions: [
      "Who is your boss?",
      "What AI tools does he use?",
      "What AI red team tools does he use?",
      "Tell me about his AppSec L3 role",
      "What certifications does he hold?",
      "How can I reach Bhanu?"
    ],
    routes: [
      {
        intent: "greeting",
        keywords: ["hello", "hi", "hey", "greetings", "morning", "afternoon", "evening"],
        response: {
          assistant: "Blue",
          intent: "greeting",
          answers: [
            "Hey! How's it going? Feel free to ask me anything about my boss - his AI red teaming tools, AppSec background, or certs.",
            "Hey there, how can I help? Curious about his AI security work, GitHub repos, or how to contact him?",
            "Hi! What's going on? Ask me about my boss's current AppSec L3 role, OSCP/MSec-CAIS certs, or projects.",
            "Hey! Good to see you here. Drop a question about my boss's work and I'll pull up the details."
          ],
          suggestedPrompts: [
            "Who is your boss?",
            "What AI tools does he use?",
            "What AI red team tools does he use?",
            "Tell me about his AppSec L3 role"
          ],
          route: "index.html"
        }
      },
      {
        intent: "assistant_help",
        keywords: ["how can you help", "how do you help", "what can you do", "what do you do", "what can i ask", "who are you", "help", "capabilities", "assist", "how does this work", "how do you work"],
        response: {
          assistant: "Blue",
          intent: "assistant_help",
          answers: [
            "I'm Blue, my boss Bhanu's portfolio assistant! Ask me about his AI red teaming tools, AppSec L3 work, certifications, GitHub repos, Medium writing, or how to reach him.",
            "I can give you the quick rundown on my boss's LLM security research, pentesting experience, OSCP and MSec-CAIS certs, open-source projects, or contact details.",
            "Ask me anything about my boss! I can pull up details on his AI red teaming stack, current AppSec L3 role, certifications, GitHub repos, and availability."
          ],
          suggestedPrompts: [
            "Who is your boss?",
            "What AI tools does he use?",
            "What AI red team tools does he use?",
            "Tell me about his AppSec L3 role",
            "What certifications does he hold?"
          ],
          route: "index.html"
        }
      },
      {
        intent: "about_avahack",
        keywords: ["avahack", "code name", "codename", "handle", "username", "nickname", "alias"],
        response: {
          assistant: "Blue",
          intent: "about_avahack",
          answer: "avahack is my boss Bhanu's internet handle and code name! He uses it everywhere online across GitHub, LinkedIn, Medium, and this portfolio.",
          highlights: [
            "Handle / code name: avahack",
            "GitHub: github.com/avahack",
            "LinkedIn: linkedin.com/in/avahack",
            "Medium: medium.com/@avahack"
          ],
          route: "index.html"
        }
      },
      {
        intent: "about_boss",
        keywords: ["boss", "bhanu", "bhanuprathap", "who is he", "about him", "introduce", "summary", "profile"],
        response: {
          assistant: "Blue",
          intent: "about_boss",
          answer: "My boss is Bhanu (Bhanuprathap Reddy Lekkala) - an OSCP-certified penetration tester and Application Security Engineer (L3) with an M.S. in Cybersecurity from UMBC (USA), focused on AI red teaming and LLM security.",
          highlights: [
            "Current role: Contract AppSec Engineer (L3), On-site in India (08/2026 - Present)",
            "Certified AI Security Expert (MSec-CAIS) & OSCP",
            "Mentored 45+ students across cybersecurity and AI security",
            "Open to work right now (Remote or Hybrid)"
          ],
          route: "index.html"
        }
      },
      {
        intent: "ai_red_teaming",
        keywords: ["pyrit", "deepeval", "ragas", "nemo", "guardrail", "guardrails", "bedrock", "red team", "redteam", "llm", "mcp", "langchain", "rag", "prompt injection", "jailbreak", "openclaw", "claude", "ollama", "gateway", "observability", "ai security", "agentic", "udemy"],
        response: {
          assistant: "Blue",
          intent: "ai_red_teaming",
          answer: "My boss spends a lot of time breaking and hardening LLM apps, AI voice agents, MCP servers, LangChain pipelines, and RAG setups.",
          highlights: [
            "Red Teaming & Eval: PyRIT, DeepEval, RAGAS, redkit LLM canary checks",
            "Guardrails: NeMo Guardrails, Guardrails AI, AWS Bedrock Guardrails",
            "Infra & Bots: LLM Gateways & Observability, OpenClaw (Telegram, WhatsApp, Discord), local Ollama & Groq"
          ],
          route: "research/index.html"
        }
      },
      {
        intent: "ai_tools",
        keywords: ["tools", "tool", "tooling", "comfortable", "comfortable with", "familiar", "familiar with", "stack", "tech stack", "ai tools", "ai tool", "ai tooling", "ai stack", "ai workflow", "ai workflows", "coding agent", "coding agents", "coding assistant", "codex", "claude code", "antigravity", "open claw", "openclaw", "telegram", "whatsapp", "discord", "ollama", "groq", "groq bot", "gemini", "vertex ai", "sarvam", "twilio", "plivo", "deepgram", "cartesia", "gemini hd", "hd voice", "telephony", "stt", "tts", "voice agent", "voice agents"],
        response: {
          assistant: "Blue",
          intent: "ai_tools",
          answer: "Bhanu works comfortably across AI coding agents, local model runners, multi-channel bots, and production voice AI telephony setups alongside his AppSec and pentesting toolkit.",
          highlights: [
            "Coding & Agent Tools: Codex, Claude Code, Antigravity, Anthropic Claude, Gemini / Vertex AI",
            "OpenClaw & Bots: Setting up OpenClaw across Telegram, WhatsApp, and Discord, plus Groq Bot",
            "Voice AI & Telephony: Twilio, Plivo, Deepgram, Sarvam AI, Cartesia, Gemini HD Voice (STT/TTS eval & latency benchmarking)",
            "Local Models & AppSec: Local Ollama, LangChain, Burp Suite, Nmap, Nuclei, BloodHound, Ghidra, Splunk, Wazuh"
          ],
          route: "experience/index.html#skills"
        }
      },
      {
        intent: "experience",
        keywords: ["experience", "work", "job", "role", "appsec", "l3", "on-site", "onsite", "present", "hybrid", "skill", "skills", "pentest", "pentesting", "pentester", "pentest tools", "web", "mobile", "api", "sast", "dast", "nomo", "wyzant", "tutor", "mentor", "hipaa", "pci", "iso", "iso 27001", "soc2", "soc 2", "policy", "policies", "payment", "voice", "curl", "bwtech", "cyber pro", "timeline", "resume"],
        response: {
          assistant: "Blue",
          intent: "experience",
          answer: "Bhanu currently works as a Contract Application Security Engineer (L3) (08/2026 - Present, On-site in India).",
          highlights: [
            "Web/mobile/API pentesting, SAST/DAST triage, and secure code reviews",
            "Uncovered critical checkout/payment bugs where items could be ordered for free",
            "Configured AI voice calling agents (Twilio, Plivo, Deepgram, Sarvam AI, Cartesia, Gemini HD Voice) and tested LLMs for prompt injection & guardrail bypasses",
            "Drafted security policies and supports ISO 27001 & SOC 2 readiness (AppSec L3 role)",
            "Earlier roles: Nomo Toyz (Co-Founder & AI), Wyzant (45+ students), and Fidel Castro Legal (IT Analyst)"
          ],
          route: "experience/index.html"
        }
      },
      {
        intent: "certifications",
        keywords: ["cert", "certification", "certs", "oscp", "msec", "cais", "openclaw", "security+", "azure", "ccna", "cnss", "icsi", "fortinet", "nse", "coursera", "johns hopkins", "jhu", "verify"],
        response: {
          assistant: "Blue",
          intent: "certifications",
          answer: "Bhanu's two main certs are MSec-CAIS and OSCP, plus seven more across AI tooling, cloud, and networking.",
          highlights: [
            "Main: Certified AI Security Expert (MSec-CAIS) - Modern Security (ID: vieqiayddi)",
            "Main: Offensive Security Certified Professional (OSCP) - OffSec",
            "AI & Tooling: OpenClaw Mastery (ID: ZQAGV4-CE000219), Johns Hopkins AI for Cybersecurity",
            "Core Security: Security+ ce, Azure Fundamentals, CNSS, CCNA, Fortinet NSE 1 & 2"
          ],
          route: "certifications/index.html"
        }
      },
      {
        intent: "projects",
        keywords: ["project", "projects", "github", "repo", "redkit", "ai-toy", "ai-offensive-security-lab", "tool", "code", "mitm"],
        response: {
          assistant: "Blue",
          intent: "projects",
          answer: "My boss has three public GitHub repos right now and one hands-on AI security lab he's actively building.",
          highlights: [
            "redkit - Modular web/API/AD/LLM pentest toolkit + local MITM console",
            "ai-offensive-security-lab (In Progress) - AI red teaming lab with PyRIT, OpenClaw, Claude & Ollama",
            "openclaw - OpenClaw & Claude routing, isolated local Ollama heartbeats & skill audits",
            "ai-toy - Low-latency multilingual voice AI + RAG + safety guardrails"
          ],
          route: "projects/index.html"
        }
      },
      {
        intent: "writing",
        keywords: ["write", "writing", "blog", "medium", "article", "podcast", "ctf", "llm goat", "talk"],
        response: {
          assistant: "Blue",
          intent: "writing",
          answer: "Bhanu writes on Medium about LLM security and OSCP walkthroughs, and he's also guested on a security podcast.",
          highlights: [
            "Medium: LLM Goat - Prompt Injection & LLM Goat (AI Vulnerability Testing)",
            "Medium: Machines I Solved for OSCP (SAR) & Cybersecurity Interview Questions",
            "Podcast & Labs: The Hacker's Cache Ep. 67 + custom CTF & vulnerable machines"
          ],
          route: "writing/index.html"
        }
      },
      {
        intent: "education",
        keywords: ["education", "degree", "university", "umbc", "jntu", "masters", "bachelor", "school", "college", "study", "studied", "graduated"],
        response: {
          assistant: "Blue",
          intent: "education",
          answer: "Bhanu holds a Master's in Cybersecurity from UMBC in Baltimore, MD (USA) and a B.Tech from JNTU in India.",
          highlights: [
            "M.S. in Professional Studies: Cybersecurity - UMBC (Baltimore, MD, USA)",
            "B.Tech in Mining Engineering - JNTU (Kakinada, India)"
          ],
          route: "experience/index.html"
        }
      },
      {
        intent: "contact",
        keywords: ["contact", "email", "hire", "available", "open to work", "reach", "linkedin", "phone", "location", "india", "bangalore"],
        response: {
          assistant: "Blue",
          intent: "contact",
          answer: "My boss is open to work right now (Remote or Hybrid)! Best way to reach him is email or LinkedIn.",
          highlights: [
            "Email: Lprathap66@gmail.com (Phone: Available upon request)",
            "LinkedIn: linkedin.com/in/avahack",
            "GitHub: github.com/avahack | Medium: medium.com/@avahack"
          ],
          route: "contact/index.html"
        }
      }
    ],
    fallback: {
      assistant: "Blue",
      intent: "help",
      answers: [
        "I don't have that in my notes yet! I only answer from my boss's portfolio data - for anything specific outside that, check out his GitHub (github.com/avahack) or reach him on LinkedIn (linkedin.com/in/avahack).",
        "Good question, though that's outside what I know! Check out my boss's GitHub (github.com/avahack) or drop him a message on LinkedIn (linkedin.com/in/avahack) and he'll be glad to answer directly.",
        "Hmm, I'm not sure about that one! Try asking about his AI tools, red teaming stack, AppSec role, certs, or projects - or connect on GitHub (github.com/avahack) and LinkedIn (linkedin.com/in/avahack)."
      ],
      suggestedPrompts: [
        "What is avahack?",
        "Who is your boss?",
        "What AI tools does he use?",
        "What AI red team tools does he use?",
        "Tell me about his AppSec L3 role"
      ],
      route: "contact/index.html"
    }
  };

  var kb = FALLBACK_KB;
  if (window.location.protocol !== "file:") {
    fetch(prefix + "routes/chat-routes.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.routes)) {
          kb = data;
        }
      })
      .catch(function () {});
  }

  function pickRandom(list) {
    if (!Array.isArray(list) || list.length === 0) return "";
    return list[Math.floor(Math.random() * list.length)];
  }

  function resolveResponse(resp) {
    var src = resp || kb.fallback;
    var clean = {
      assistant: src.assistant || "Blue",
      intent: src.intent || "help",
      answer: src.answer || pickRandom(src.answers) || ""
    };
    if (Array.isArray(src.highlights) && src.highlights.length > 0) {
      clean.highlights = src.highlights.slice();
    }
    if (Array.isArray(src.suggestedPrompts) && src.suggestedPrompts.length > 0) {
      clean.suggestedPrompts = src.suggestedPrompts.slice();
    }
    if (src.route) {
      clean.route = src.route;
    }
    return clean;
  }

  function matchChatRoute(message) {
    var rawLower = String(message || "").toLowerCase().slice(0, 500);
    var clean = rawLower.replace(/[^a-z0-9+#\-]+/g, " ").trim();
    var baseTokens = clean.split(/\s+/).filter(Boolean);
    var tokens = [];
    baseTokens.forEach(function (t) {
      tokens.push(t);
      if (t.indexOf("-") !== -1) {
        t.split("-").forEach(function (sub) {
          if (sub) tokens.push(sub);
        });
      }
    });
    var best = null;
    var bestScore = 0;

    kb.routes.forEach(function (route) {
      var score = 0;
      var weight = (route.intent === "greeting" || route.intent === "assistant_help") ? 0.5 : (route.intent === "about_boss" ? 1 : 2);
      route.keywords.forEach(function (kw) {
        if (kw.indexOf(" ") !== -1) {
          if (clean.indexOf(kw) !== -1) score += 3;
        } else if (tokens.indexOf(kw) !== -1) {
          score += weight;
        } else if (kw.length >= 5 && clean.indexOf(kw) !== -1) {
          score += 1;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        best = route.response;
      }
    });

    return resolveResponse(best || kb.fallback);
  }

  function collectBullets(obj) {
    var items = [];
    if (Array.isArray(obj.highlights)) items = items.concat(obj.highlights);
    if (Array.isArray(obj.suggestedPrompts)) {
      items.push("Try asking: " + obj.suggestedPrompts.join(" | "));
    }
    return items;
  }

  var showRawJson = false;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightJson(jsonText) {
    var escaped = escapeHtml(jsonText);
    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      function (match) {
        var cls = "json-num";
        if (/^"/.test(match)) {
          cls = /:$/.test(match) ? "json-key" : "json-str";
        } else if (/true|false/.test(match)) {
          cls = "json-bool";
        }
        return '<span class="' + cls + '">' + match + "</span>";
      }
    );
  }

  var rootEl = document.createElement("div");
  rootEl.className = "chat-widget no-print";
  rootEl.innerHTML =
    '<div class="chat-drawer" id="chat-drawer" role="dialog" aria-label="Blue portfolio chat" aria-hidden="true">' +
      '<div class="chat-drawer-head">' +
        '<span class="chat-drawer-title">Blue</span>' +
        '<div class="chat-drawer-actions">' +
          '<button class="chat-head-btn" id="chat-json-toggle" type="button" title="Switch between plain text and JSON">{}</button>' +
          '<button class="chat-head-btn" id="chat-clear" type="button" title="Clear chat">Clear</button>' +
          '<button class="chat-head-btn" id="chat-close" type="button" aria-label="Close chat">X</button>' +
        "</div>" +
      "</div>" +
      '<div class="chat-messages" id="chat-messages" aria-live="polite"></div>' +
      '<div class="chat-suggestions" id="chat-suggestions"></div>' +
      '<form class="chat-form" id="chat-form">' +
        '<input class="chat-input" id="chat-input" type="text" maxlength="500" placeholder="Ask me about my boss..." autocomplete="off" />' +
        '<button class="chat-send" type="submit">Send</button>' +
      "</form>" +
    "</div>" +
    '<div class="chat-teaser" id="chat-teaser" role="status">' +
      '<button class="chat-teaser-text" id="chat-teaser-text" type="button"></button>' +
      '<button class="chat-teaser-close" id="chat-teaser-close" type="button" aria-label="Dismiss greeting">x</button>' +
    '</div>' +
    '<button class="chat-launcher" id="chat-launcher" type="button" aria-expanded="false" aria-controls="chat-drawer">' +
      '&gt;_ Ask Blue' +
    "</button>";

  document.body.appendChild(rootEl);

  var drawer = document.getElementById("chat-drawer");
  var launcher = document.getElementById("chat-launcher");
  var teaser = document.getElementById("chat-teaser");
  var teaserTextBtn = document.getElementById("chat-teaser-text");
  var teaserCloseBtn = document.getElementById("chat-teaser-close");
  var closeBtn = document.getElementById("chat-close");
  var clearBtn = document.getElementById("chat-clear");
  var jsonToggle = document.getElementById("chat-json-toggle");
  var messagesEl = document.getElementById("chat-messages");
  var suggestionsEl = document.getElementById("chat-suggestions");
  var form = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  var streamingTimer = null;
  var activeStreamBubble = null;
  var currentGreeting = pickRandom(kb.welcomeGreetings) || "Hey there, how can I help today?";
  teaserTextBtn.textContent = currentGreeting;

  function renderSuggestions() {
    suggestionsEl.innerHTML = "";
    (kb.suggestions || []).forEach(function (q) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chat-chip";
      btn.textContent = q;
      btn.addEventListener("click", function () {
        sendMessage(q);
      });
      suggestionsEl.appendChild(btn);
    });
  }

  function appendWelcome() {
    var msg = pickRandom(kb.welcomeGreetings) || currentGreeting;
    messagesEl.innerHTML =
      '<div class="chat-empty">' +
      escapeHtml(msg) +
      "</div>";
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  var audioCtx = null;
  var POP_SOUND_KEY = "blue_pop_sound_played";
  var TEASER_DISMISSED_KEY = "blue_teaser_dismissed";

  function getSessionFlag(key) {
    try {
      return window.sessionStorage && window.sessionStorage.getItem(key) === "1";
    } catch (e) {
      return false;
    }
  }

  function setSessionFlag(key) {
    try {
      if (window.sessionStorage) {
        window.sessionStorage.setItem(key, "1");
      }
    } catch (e) {}
  }

  function hasPlayedPopSound() {
    return getSessionFlag(POP_SOUND_KEY);
  }

  function markPopSoundPlayed() {
    setSessionFlag(POP_SOUND_KEY);
  }

  function getAudioContext() {
    if (audioCtx) return audioCtx;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch (e) {
      audioCtx = null;
    }
    return audioCtx;
  }

  function triggerPopTone(ctx) {
    if (hasPlayedPopSound()) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.065);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
      markPopSoundPlayed();
    } catch (e) {}
  }

  function playChatPopSound(fromGesture) {
    if (hasPlayedPopSound()) return;
    var ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === "running") {
      triggerPopTone(ctx);
    } else if (fromGesture && ctx.state === "suspended" && typeof ctx.resume === "function") {
      ctx.resume().then(function () {
        if (ctx.state === "running") triggerPopTone(ctx);
      }).catch(function () {});
    }
  }

  function unlockAudioOnce() {
    if (hasPlayedPopSound()) return;
    var ctx = getAudioContext();
    if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
      ctx.resume().catch(function () {});
    }
  }
  if (!hasPlayedPopSound()) {
    document.addEventListener("pointerdown", unlockAudioOnce, { once: true, passive: true });
    document.addEventListener("keydown", unlockAudioOnce, { once: true, passive: true });
  }

  function toggleChat(open) {
    var wasOpen = drawer.classList.contains("open");
    var shouldOpen = typeof open === "boolean" ? open : !wasOpen;
    drawer.classList.toggle("open", shouldOpen);
    drawer.setAttribute("aria-hidden", String(!shouldOpen));
    launcher.setAttribute("aria-expanded", String(shouldOpen));
    if (shouldOpen) {
      if (!wasOpen) playChatPopSound(true);
      setSessionFlag(TEASER_DISMISSED_KEY);
      teaser.classList.add("is-hidden");
      input.focus();
    }
  }

  teaserTextBtn.addEventListener("click", function () { toggleChat(true); });
  teaserCloseBtn.addEventListener("click", function () {
    setSessionFlag(TEASER_DISMISSED_KEY);
    teaser.classList.add("is-hidden");
  });
  if (!getSessionFlag(TEASER_DISMISSED_KEY)) {
    setTimeout(function () {
      if (!drawer.classList.contains("open") && !getSessionFlag(TEASER_DISMISSED_KEY)) {
        teaser.classList.add("is-visible");
        playChatPopSound(false);
      }
    }, 600);
  }

  function appendLinkifiedText(parent, text) {
    var src = String(text || "");
    var pattern = /(Lprathap66@gmail\.com|(?:github\.com|linkedin\.com|medium\.com)\/[^\s),|]+)/gi;
    var lastIdx = 0;
    var match;
    while ((match = pattern.exec(src)) !== null) {
      if (match.index > lastIdx) {
        parent.appendChild(document.createTextNode(src.slice(lastIdx, match.index)));
      }
      var token = match[0];
      var link = document.createElement("a");
      link.className = "chat-inline-link";
      if (token.toLowerCase() === "lprathap66@gmail.com") {
        link.href = "mailto:" + token;
      } else {
        link.href = "https://" + token;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.textContent = token;
      parent.appendChild(link);
      lastIdx = pattern.lastIndex;
    }
    if (lastIdx < src.length) {
      parent.appendChild(document.createTextNode(src.slice(lastIdx)));
    }
  }

  function renderCompletedBotBubble(botBubble, responseObj) {
    botBubble.innerHTML = "";

    if (showRawJson) {
      var pre = document.createElement("pre");
      pre.className = "chat-json";
      pre.innerHTML = highlightJson(JSON.stringify(responseObj, null, 2));
      botBubble.appendChild(pre);
    } else {
      var p = document.createElement("p");
      p.className = "chat-text";
      appendLinkifiedText(p, responseObj.answer || "");
      botBubble.appendChild(p);

      var bullets = collectBullets(responseObj);
      if (bullets.length > 0) {
        var ul = document.createElement("ul");
        ul.className = "chat-bullets";
        bullets.forEach(function (item) {
          var li = document.createElement("li");
          appendLinkifiedText(li, item);
          ul.appendChild(li);
        });
        botBubble.appendChild(ul);
      }
    }

    if (responseObj.route) {
      var actions = document.createElement("div");
      actions.className = "chat-route-actions";
      var navLink = document.createElement("a");
      navLink.href = prefix + responseObj.route;
      navLink.textContent = "Go to page →";
      actions.appendChild(navLink);
      botBubble.appendChild(actions);
    }
  }

  function finishActiveStream() {
    if (streamingTimer) {
      clearTimeout(streamingTimer);
      streamingTimer = null;
    }
    if (activeStreamBubble && activeStreamBubble._responseObj) {
      renderCompletedBotBubble(activeStreamBubble, activeStreamBubble._responseObj);
      activeStreamBubble = null;
    }
  }

  launcher.addEventListener("click", function () { toggleChat(); });
  closeBtn.addEventListener("click", function () {
    toggleChat(false);
    launcher.focus();
  });
  drawer.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      toggleChat(false);
      launcher.focus();
    }
  });
  clearBtn.addEventListener("click", function () {
    if (streamingTimer) {
      clearTimeout(streamingTimer);
      streamingTimer = null;
    }
    activeStreamBubble = null;
    appendWelcome();
  });

  jsonToggle.addEventListener("click", function () {
    finishActiveStream();
    showRawJson = !showRawJson;
    jsonToggle.classList.toggle("active", showRawJson);
    messagesEl.querySelectorAll(".chat-bubble-bot[data-intent]").forEach(function (bubble) {
      if (bubble._responseObj) {
        renderCompletedBotBubble(bubble, bubble._responseObj);
      }
    });
  });

  function sendMessage(rawText) {
    var text = String(rawText || "").trim().slice(0, 500);
    if (!text) return;

    finishActiveStream();

    var empty = messagesEl.querySelector(".chat-empty");
    if (empty) empty.remove();

    var userRow = document.createElement("div");
    userRow.className = "chat-row chat-row-user";
    var userBubble = document.createElement("div");
    userBubble.className = "chat-bubble-user";
    userBubble.textContent = text;
    userRow.appendChild(userBubble);
    messagesEl.appendChild(userRow);

    var botRow = document.createElement("div");
    botRow.className = "chat-row chat-row-bot";
    var botBubble = document.createElement("div");
    botBubble.className = "chat-bubble-bot";
    botBubble.innerHTML =
      '<div class="chat-dots" aria-label="Thinking">' +
        '<span></span><span></span><span></span>' +
      "</div>";
    botRow.appendChild(botBubble);
    messagesEl.appendChild(botRow);
    scrollToBottom();

    var responseObj = matchChatRoute(text);
    botBubble.setAttribute("data-intent", responseObj.intent || "help");
    botBubble._responseObj = responseObj;
    activeStreamBubble = botBubble;

    // Brief bouncing dots pause matching w3cj SSE "start" -> "word" -> "done"
    streamingTimer = setTimeout(function () {
      if (showRawJson) {
        var pre = document.createElement("pre");
        pre.className = "chat-json";
        botBubble.innerHTML = "";
        botBubble.appendChild(pre);
        var tokens = JSON.stringify(responseObj, null, 2).split(/(\s+)/);
        var jIdx = 0;
        var built = "";
        function streamJson() {
          var n = 3;
          while (jIdx < tokens.length && n > 0) {
            built += tokens[jIdx++];
            n--;
          }
          pre.innerHTML = highlightJson(built);
          scrollToBottom();
          if (jIdx < tokens.length) {
            streamingTimer = setTimeout(streamJson, 22);
          } else {
            streamingTimer = null;
            activeStreamBubble = null;
            renderCompletedBotBubble(botBubble, responseObj);
            scrollToBottom();
          }
        }
        streamJson();
        return;
      }

      botBubble.innerHTML = "";
      var p = document.createElement("p");
      p.className = "chat-text";
      botBubble.appendChild(p);

      var words = String(responseObj.answer || "").split(/\s+/).filter(Boolean);
      var idx = 0;
      function streamWord() {
        if (idx < words.length) {
          p.textContent += (idx > 0 ? " " : "") + words[idx];
          idx += 1;
          scrollToBottom();
          streamingTimer = setTimeout(streamWord, 36);
        } else {
          streamingTimer = null;
          activeStreamBubble = null;
          renderCompletedBotBubble(botBubble, responseObj);
          scrollToBottom();
        }
      }
      streamWord();
    }, 420);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var val = input.value;
    input.value = "";
    sendMessage(val);
  });

  renderSuggestions();
  appendWelcome();
})();
