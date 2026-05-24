const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const contactForm = document.querySelector('[data-contact-form]');
const contactStatus = document.querySelector('[data-contact-status]');

if (contactForm && contactStatus) {
  if (contactForm.dataset.directSubmit === 'true') {
    contactStatus.textContent = 'Your enquiry will be sent directly to our email inbox.';
  } else {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const name = formData.get('name')?.toString().trim() || 'Client';
      const email = formData.get('email')?.toString().trim() || '';
      const phone = formData.get('phone')?.toString().trim() || '';
      const company = formData.get('company')?.toString().trim() || '';
      const service = formData.get('service')?.toString().trim() || '';
      const details = formData.get('details')?.toString().trim() || '';

      const subject = `Enquiry from ${name}`;
      const body = [
        `Name: ${name}`,
        email ? `Email: ${email}` : '',
        phone ? `Phone: ${phone}` : '',
        company ? `Company: ${company}` : '',
        service ? `Service Needed: ${service}` : '',
        '',
        details,
      ]
        .filter(Boolean)
        .join('\n');

      window.location.href = `mailto:info@mqsengineers.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      contactStatus.textContent = 'Your email app is opening with the enquiry details.';
      contactForm.reset();
    });
  }
}

const whatsappBot = document.querySelector('[data-whatsapp-bot]');

if (whatsappBot) {
  const chatLog = whatsappBot.querySelector('[data-chat-log]');
  const optionButtons = whatsappBot.querySelectorAll('[data-bot-option]');
  const detailsInput = whatsappBot.querySelector('[data-bot-details]');
  const sendButton = whatsappBot.querySelector('[data-bot-send]');
  const statusEl = whatsappBot.querySelector('[data-bot-status]');

  const templates = {
    quote: 'I would like a free quote for industrial services from MQ&S Engineers.',
    maintenance: 'I need urgent maintenance or troubleshooting support for my industrial site.',
    cnc: 'I need support related to CNC laser machine work and would like to discuss the requirements.',
    painting: 'I need painting or finishing support for an industrial or commercial project.',
  };

  let selectedTopic = 'quote';

  function addBubble(text, type = 'bot') {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${type}`;
    bubble.textContent = text;
    chatLog.appendChild(bubble);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function updateChoice(button) {
    optionButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    selectedTopic = button.dataset.botOption;
    addBubble(`Selected: ${button.textContent}`, 'user');
    addBubble('Great. Add any specific project details below and send it to WhatsApp.', 'bot');
  }

  function buildMessage() {
    const details = detailsInput.value.trim();
    const baseMessage = templates[selectedTopic] || templates.quote;

    if (!details) {
      return baseMessage;
    }

    return `${baseMessage}\n\nAdditional details:\n${details}`;
  }

  function sendToWhatsApp() {
    const message = buildMessage();
    const phone = '919831214861';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    statusEl.textContent = 'Opening WhatsApp with your prepared message.';
  }

  optionButtons.forEach((button) => {
    button.addEventListener('click', () => updateChoice(button));
  });

  sendButton.addEventListener('click', sendToWhatsApp);

  updateChoice(optionButtons[0]);
}
