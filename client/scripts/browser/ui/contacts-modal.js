/**
 * Initialize contacts modal functionality
 */
export function initContactsModal() {
  const modal = document.getElementById('contactsModal');
  const openButton = document.getElementById('openContactsModal');
  const closeButton = document.getElementById('closeContactsModal');
  const addressButton = modal?.querySelector('[data-contact-copy-address]');
  const addressText = addressButton?.querySelector('[data-contact-text="addressShort"]');
  const copyStatus = modal?.querySelector('[data-address-copy-status]');
  const addressButtonLabel = addressButton?.getAttribute('aria-label') || '';
  const root = document.documentElement;
  let copyFeedbackTimer = null;

  if (!modal || !openButton || !closeButton) {
    console.warn('Contacts modal elements not found');
    return;
  }

  const resetCopyFeedback = () => {
    if (copyFeedbackTimer !== null) {
      window.clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = null;
    }

    if (addressText) {
      addressText.hidden = false;
    }
    if (copyStatus) {
      copyStatus.hidden = true;
      copyStatus.textContent = '';
    }
    if (addressButton) {
      addressButton.setAttribute('aria-label', addressButtonLabel);
    }
  };

  const showCopyFeedback = (message) => {
    if (!addressText || !copyStatus || !addressButton) {
      return;
    }

    if (copyFeedbackTimer !== null) {
      window.clearTimeout(copyFeedbackTimer);
    }
    addressText.hidden = true;
    copyStatus.textContent = message;
    copyStatus.hidden = false;
    addressButton.setAttribute('aria-label', message);
    copyFeedbackTimer = window.setTimeout(resetCopyFeedback, 1000);
  };

  const openModal = () => {
    modal.classList.add('active');
    root.classList.add('modal-open');
    document.body.classList.add('modal-open');
    resetCopyFeedback();
  };

  const closeModal = () => {
    modal.classList.remove('active');
    root.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  };

  // Open modal when button is clicked
  openButton.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });

  // Close modal when close button is clicked
  closeButton.addEventListener('click', () => {
    closeModal();
  });

  // Close modal when clicking outside of modal content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  addressButton?.addEventListener('click', async (event) => {
    event.preventDefault();
    event.stopPropagation();

    const address = addressText?.textContent.trim() || '';
    if (!address) {
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(address);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = address;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        let copied;
        try {
          textArea.select();
          copied = document.execCommand('copy');
        } finally {
          textArea.remove();
        }
        if (!copied) {
          throw new Error('Clipboard copy command was rejected');
        }
      }

      showCopyFeedback(root.lang === 'en' ? 'Address copied' : 'Адрес скопирован');
    } catch (error) {
      console.error('[contacts-modal] failed to copy address', error);
      showCopyFeedback(root.lang === 'en'
        ? 'Could not copy address'
        : 'Не удалось скопировать адрес');
    }
  });

  // Close modal when clicking on contact links (they will handle navigation)
  const contactLinks = modal.querySelectorAll('a.contact-link');
  contactLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href') || '';
      // Don't close immediately for tel: and mailto: links, let them handle naturally
      if (!href.startsWith('tel:') && !href.startsWith('mailto:')) {
        closeModal();
      }
    });
  });
}
