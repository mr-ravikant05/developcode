/* ============================================
   DEVLPCODE — PAGE-SPECIFIC JAVASCRIPT
   Each function auto-runs only if its
   required elements exist on the page.
   ============================================ */

// ============================================
// INDEX.JS — Homepage
// ============================================
// (Counter + reveal handled by global.js)
// No extra JS needed for homepage

// ============================================
// PRICING.JS — Pricing toggle cards
// ============================================
(function initPricing() {
  const grid = document.getElementById('pricingGrid');
  const btnProject = document.getElementById('toggleProject');
  const btnRetainer = document.getElementById('toggleRetainer');
  if (!grid || !btnProject || !btnRetainer) return;

  const plans = {
    project: [
      {
        name: 'Starter', price: '₹49,999', period: 'per project',
        desc: 'Perfect for small businesses, landing pages & MVPs',
        popular: false, cta: 'Get Started', ctaClass: 'btn-ghost-dark',
        features: [
          'Source code handover', '15-day post-launch support', '2 design revisions',
          'Mobile responsive', 'Basic SEO', 'REST API integration', 'Up to 5 pages', 'Email support',
          { text: 'Dedicated PM', off: true }, { text: 'Custom design', off: true }
        ]
      },
      {
        name: 'Professional', price: '₹1,49,999', period: 'per project',
        desc: 'Ideal for growing startups and full-stack web apps',
        popular: true, cta: 'Start Building', ctaClass: 'btn-primary',
        features: [
          'Source code handover', '30-day post-launch support', '5 design revisions',
          'Dedicated project manager', 'Custom UI/UX design', 'Advanced API integrations',
          'CMS integration', 'Mobile responsive', 'Full SEO optimization', 'Priority email & WhatsApp'
        ]
      },
      {
        name: 'Enterprise', price: 'Custom', period: 'quoted per scope',
        desc: 'Large platforms, complex integrations & long-term partnerships',
        popular: false, cta: "Let's Talk", ctaClass: 'btn-ghost-dark',
        features: [
          'Source code handover', '90-day post-launch support', 'Unlimited revisions',
          'Senior dedicated PM', 'Custom design system', 'All integrations included',
          'Microservices architecture', '24/7 monitoring setup', 'SLA-backed delivery', 'Direct CTO access'
        ]
      }
    ],
    retainer: [
      {
        name: 'Basic', price: '₹24,999', period: 'per month',
        desc: 'Maintenance, bug fixes & minor feature additions',
        popular: false, cta: 'Get Started', ctaClass: 'btn-ghost-dark',
        features: [
          '20 dev hours/month', 'Bug fixes & patches', 'Minor feature updates',
          'Monthly reporting', 'Response within 24hrs', 'Code reviews',
          'Basic monitoring', 'Email support',
          { text: 'Dedicated PM', off: true }, { text: 'Design work', off: true }
        ]
      },
      {
        name: 'Growth', price: '₹59,999', period: 'per month',
        desc: 'Active development, PM, and design in one bundle',
        popular: true, cta: 'Start Growing', ctaClass: 'btn-primary',
        features: [
          '60 dev hours/month', 'Active feature development', 'Dedicated project manager',
          'UI/UX design support', 'Weekly sprint reviews', 'Priority support',
          'Performance monitoring', 'WhatsApp + email support', 'Monthly roadmap planning', 'Dedicated Slack channel'
        ]
      },
      {
        name: 'Scale', price: 'Custom', period: 'per month',
        desc: 'Dedicated team embed — like hiring your own engineering team',
        popular: false, cta: "Let's Talk", ctaClass: 'btn-ghost-dark',
        features: [
          'Full dedicated team', 'Unlimited development hours', 'Senior tech lead included',
          'Product strategy support', 'Daily standups', 'Custom SLA',
          'Infra management', '24/7 on-call support', 'Investor-ready reporting', 'Board-level updates'
        ]
      }
    ]
  };

  function renderCards(type) {
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(8px)';

    setTimeout(() => {
      grid.innerHTML = '';
      plans[type].forEach(p => {
        const card = document.createElement('div');
        card.className = 'price-card' + (p.popular ? ' popular' : '');

        const featHtml = p.features.map(f => {
          if (typeof f === 'object' && f.off) {
            return `<div class="feature off"><span class="feat-icon off-icon">—</span>${f.text}</div>`;
          }
          return `<div class="feature"><span class="feat-icon on">✓</span>${f}</div>`;
        }).join('');

        card.innerHTML = `
          ${p.popular ? '<span class="popular-badge">MOST POPULAR</span>' : ''}
          <div class="plan-name">${p.name}</div>
          <div class="plan-price">${p.price === 'Custom' ? '<span>Custom</span>' : p.price}</div>
          <div class="plan-period">${p.period}</div>
          <div class="plan-desc">${p.desc}</div>
          <div class="plan-divider"></div>
          <div class="features">${featHtml}</div>
          <a href="contact.html" class="btn ${p.ctaClass} plan-cta">${p.cta}</a>
        `;
        grid.appendChild(card);
      });

      grid.style.transition = 'opacity 0.3s, transform 0.3s';
      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
    }, 150);
  }

  renderCards('project');

  btnProject.addEventListener('click', function () {
    this.classList.add('active');
    btnRetainer.classList.remove('active');
    renderCards('project');
  });

  btnRetainer.addEventListener('click', function () {
    this.classList.add('active');
    btnProject.classList.remove('active');
    renderCards('retainer');
  });
})();

// ============================================
// CONTACT.JS — Form validation & submit
// ============================================
(function initContactForm() {
  const submitBtn = document.getElementById('submitBtn');
  if (!submitBtn) return;

  window.handleSubmit = function () {
    const name = document.getElementById('fname');
    const email = document.getElementById('femail');
    const nameErr = document.getElementById('nameErr');
    const emailErr = document.getElementById('emailErr');

    let valid = true;
    nameErr.style.display = 'none';
    emailErr.style.display = 'none';
    name.classList.remove('error');
    email.classList.remove('error');

    if (!name.value.trim()) {
      nameErr.style.display = 'block';
      name.classList.add('error');
      valid = false;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRe.test(email.value)) {
      emailErr.style.display = 'block';
      email.classList.add('error');
      valid = false;
    }
    if (!valid) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    setTimeout(() => {
      submitBtn.textContent = '✓ Message Sent!';
      submitBtn.classList.add('success');
      document.getElementById('successMsg').classList.add('show');
    }, 1400);
  };
})();

// ============================================
// BLOG.JS — Newsletter subscribe
// ============================================
(function initNewsletter() {
  const subscribeBtn = document.querySelector('.subscribe-btn');
  if (!subscribeBtn) return;

  window.handleSubscribe = function () {
    const input = document.getElementById('subEmail');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!input || !input.value || !emailRe.test(input.value)) {
      if (input) input.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.3)';
      return;
    }

    const form = document.getElementById('subscribeForm');
    const fine = document.querySelector('.subscribe-fine');
    const success = document.getElementById('subSuccess');

    if (form) form.style.display = 'none';
    if (fine) fine.style.display = 'none';
    if (success) success.classList.add('show');
  };
})();
