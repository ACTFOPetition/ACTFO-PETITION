import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#home" aria-label="ACTFO home">
      <span class="brand-mark">◎</span>
      <span class="brand-name">ACTFO</span>
      <span class="brand-divider"></span>
      <span class="brand-tag">AMERICA,<br>CHILL THE<br>FUCK OUT.</span>
    </a>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
    <nav class="nav">
      <a href="#home">Home</a>
      <a href="#petition">Sign the Petition</a>
      <a href="#global">Global Support</a>
      <a href="#about">About</a>
      <a class="nav-cta" href="#petition">SIGN NOW</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="stars"></div>
      <div class="earth">
        <div class="earth-glow"></div>
        <div class="earth-surface"></div>
      </div>
      <div class="hero-content">
        <p class="eyebrow"><span></span> A GLOBAL CALL FOR COMMON SENSE <span></span></p>
        <h1>AMERICA,<br><em>CHILL THE FUCK OUT.</em></h1>
        <p class="motto"><span></span> One Planet. One Message. <span></span></p>
        <p class="intro">A global petition calling on President Donald Trump to choose diplomacy over confrontation, cooperation over conflict, and peace over escalation.</p>
        <p class="intro intro-emphasis">In other words, Mr. President: Chill the fuck out.</p>
        <div class="counter-wrap">
          <div class="counter-line"><span class="pen-icon">✍</span><strong id="count">—</strong><span>signatures</span></div>
          <div class="progress-row"><div class="progress"><span id="progress-fill"></span></div><small>1,000,000 goal</small></div>
        </div>
        <a class="primary-button" href="#petition">SIGN THE PETITION <span>→</span></a>
        <p class="open-line">OPEN TO EVERYONE. EVERY COUNTRY. EVERY VOICE.</p>
      </div>
      <div class="scroll-hint">SCROLL TO EXPLORE <span>↓</span></div>
    </section>

    <section class="petition-section section" id="petition">
      <div class="section-copy">
        <p class="section-kicker">YOUR VOICE MATTERS</p>
        <h2>MAKE YOUR<br><em>POSITION CLEAR.</em></h2>
        <p>Peace, stability and cooperation should never be taken for granted. Add your name to this global message calling for restraint and diplomacy.</p>
        <div class="privacy-note"><span>◇</span><div><b>Your details stay private.</b><br>Your email address is used to prevent duplicate signatures. It is not shown publicly.</div></div>
      </div>
      <form id="petition-form" class="petition-form">
        <div class="form-heading"><span>01 / ADD YOUR VOICE</span><h3>Sign the petition</h3></div>
        <label for="full_name">Full name</label>
        <input id="full_name" name="full_name" autocomplete="name" maxlength="120" required placeholder="Your full name">
        <label for="email">Email address</label>
        <input id="email" name="email" type="email" autocomplete="email" maxlength="254" required placeholder="you@example.com">
        <label for="country">Country or territory</label>
        <input id="country" name="country" autocomplete="country-name" maxlength="100" required placeholder="Where are you signing from?">
        <label class="consent"><input type="checkbox" id="consent" required><span>I support the message of this petition and agree to submit my signature.</span></label>
        <button class="submit-button" type="submit"><span>SUBMIT MY SIGNATURE</span><span>→</span></button>
        <p class="form-message" id="form-message" role="status" aria-live="polite"></p>
        <p class="form-footnote">One signature per email address. Your email will not be displayed publicly.</p>
      </form>
    </section>

    <section class="global-section section" id="global">
      <p class="section-kicker">ONE PLANET. ONE MESSAGE.</p>
      <h2>FROM EVERY CORNER<br>OF THE <em>WORLD.</em></h2>
      <p>Every country. Every background. Every voice. This petition is open to people everywhere who believe that diplomacy and international cooperation matter.</p>
      <div class="world-stat"><strong id="count-secondary">—</strong><span>people have added their voice</span></div>
    </section>

    <section class="about-section section" id="about">
      <div><p class="section-kicker">WHY ACTFO</p><h2>LESS ESCALATION.<br><em>MORE DIPLOMACY.</em></h2></div>
      <p>ACTFO — America, Chill the Fuck Out — is a public call for restraint, responsibility and international cooperation. The message is direct by design: decisions made by governments affect people everywhere. The world needs dialogue, not unnecessary escalation.</p>
    </section>
  </main>
  <footer>
    <a class="footer-brand" href="#home">ACTFO</a>
    <span>ONE PLANET. ONE MESSAGE.</span>
    <a href="#petition">SIGN THE PETITION ↑</a>
    <div class="footer-details">
      <section class="footer-contact" aria-labelledby="footer-contact-heading">
        <h2 id="footer-contact-heading">Contact us</h2>
        <p>Questions, feedback or media inquiries? Get in touch with us.</p>
        <a class="footer-email" href="mailto:AmericaChillTheFuckOut@protonmail.com">AmericaChillTheFuckOut@protonmail.com</a>
      </section>
      <section aria-labelledby="footer-support-heading">
        <h2 id="footer-support-heading">Support ACTFO</h2>
        <p>Voluntary contributions are welcome.</p>
        <a class="footer-donate" href="https://paypal.me/ACTFO" target="_blank" rel="noopener">Donate with PayPal</a>
      </section>
    </div>
  </footer>
`;

const countEl = document.querySelector<HTMLElement>("#count")!;
const countSecondary = document.querySelector<HTMLElement>("#count-secondary")!;
const progressFill = document.querySelector<HTMLElement>("#progress-fill")!;
const form = document.querySelector<HTMLFormElement>("#petition-form")!;
const message = document.querySelector<HTMLElement>("#form-message")!;
const submitButton = form.querySelector<HTMLButtonElement>("button[type=submit]")!;

function displayCount(value: number) {
  const safe = Math.max(0, Number(value) || 0);
  const formatted = new Intl.NumberFormat("en-US").format(safe);
  countEl.textContent = formatted;
  countSecondary.textContent = formatted;
  progressFill.style.width = `${Math.min(100, (safe / 1_000_000) * 100)}%`;
}

async function loadCount() {
  try {
    const response = await fetch("/.netlify/functions/signature-count");
    if (!response.ok) throw new Error("Count unavailable");
    const data = await response.json();
    displayCount(data.count);
  } catch {
    countEl.textContent = "—";
    countSecondary.textContent = "—";
  }
}
loadCount();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  message.className = "form-message";
  submitButton.disabled = true;
  submitButton.innerHTML = "<span>SUBMITTING…</span><span>↗</span>";

  const payload = {
    full_name: (form.elements.namedItem("full_name") as HTMLInputElement).value,
    email: (form.elements.namedItem("email") as HTMLInputElement).value,
    country: (form.elements.namedItem("country") as HTMLInputElement).value,
    consent: (document.querySelector<HTMLInputElement>("#consent")!).checked
  };

  try {
    const response = await fetch("/.netlify/functions/signature-submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    message.textContent = "Thank you. Your signature has been added.";
    message.classList.add("success");
    form.reset();
    if (typeof data.count === "number") displayCount(data.count);
    else await loadCount();
  } catch (error) {
    message.textContent = error instanceof Error ? error.message : "Could not submit your signature.";
    message.classList.add("error");
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = "<span>SUBMIT MY SIGNATURE</span><span>→</span>";
  }
});

const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle")!;
const nav = document.querySelector<HTMLElement>(".nav")!;
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
