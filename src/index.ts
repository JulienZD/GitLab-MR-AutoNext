declare global {
  interface Window {
    observer?: MutationObserver;
  }
}

if (window.observer) {
  window.observer.disconnect();
}

const attachedCheckboxes = new Set();

function addListenerToViewedCheckbox(checkbox: HTMLInputElement) {
  if (attachedCheckboxes.has(checkbox)) {
    return;
  }

  attachedCheckboxes.add(checkbox);

  checkbox.addEventListener('change', (event) => {
    if ((event.target as any).checked) {
      (document.querySelector('[data-testid="gl-pagination-next"]') as HTMLButtonElement)?.click();
    }
  });
}

function findMarkAsViewedCheckbox() {
  return document.querySelector('[data-testid="fileReviewCheckbox"]') as HTMLInputElement | null;
}

const observer = new MutationObserver((mutationsList) => {
  for (const mutation of mutationsList) {
    if (mutation.type === 'childList') {
      setupCheckboxListener();
    }
  }
});

// Attach to global window object to prevent double initialization
window.observer = observer;

function setupCheckboxListener() {
  const checkbox = findMarkAsViewedCheckbox();
  if (!checkbox) {
    return;
  }

  addListenerToViewedCheckbox(checkbox);
}

observer.observe(document.body, { childList: true, subtree: true });

setupCheckboxListener();

window.addEventListener('keyup', (event) => {
  if (event.key !== 'v') {
    return;
  }
  if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
    return;
  }

  const checkbox = findMarkAsViewedCheckbox();
  if (!checkbox) {
    return;
  }

  checkbox.setAttribute('checked', 'checked');
  checkbox.dispatchEvent(new Event('change'));
});
