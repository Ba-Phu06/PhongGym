let cachedDisplayTransition;

function canTransitionDisplay() {
  if (cachedDisplayTransition !== undefined) return cachedDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

export async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((animation) => animation.finished)),
        new Promise((resolve) => setTimeout(resolve, 2000)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }

  dialog.close();
}

function attachBackdropFallback(dialog) {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const insideContent =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;

    if (!insideContent) {
      closeTopLayer(dialog);
    }
  });
}

export function initDialog(dialog) {
  if (!dialog) return;

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  attachBackdropFallback(dialog);

  dialog.querySelectorAll('[data-close-dialog]').forEach((button) => {
    button.addEventListener('click', () => closeTopLayer(dialog));
  });
}

export function openVisitDialog(options = {}) {
  const dialog = document.getElementById('visit-dialog');
  if (!dialog) return;

  const slotSelect = dialog.querySelector('[name="slot"]');
  const planSelect = dialog.querySelector('[name="plan"]');

  if (options.slot && slotSelect) {
    const match = [...slotSelect.options].find((opt) => opt.value === options.slot);
    if (match) slotSelect.value = options.slot;
  }

  if (options.plan && planSelect) {
    const match = [...planSelect.options].find((opt) => opt.value === options.plan);
    if (match) planSelect.value = options.plan;
  }

  dialog.removeAttribute('data-closing');
  if (!dialog.open) {
    dialog.showModal();
  }
}
