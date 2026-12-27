const handleToggleButtonClick = (e) => {
  e.preventDefault();
  e.stopPropagation();
  toggleDrawer(); // Shared with /tdi and #tdi-fab (includes 200ms debounce)
};

let leftBarRetryTimer = null;

const hasFontAwesome = () => {
  try {
    const probe = document.createElement('i');
    probe.className = 'fa-solid fa-tent';
    probe.style.cssText = 'position:absolute;opacity:0;pointer-events:none;';
    document.body.appendChild(probe);
    const fontFamily = window.getComputedStyle(probe).fontFamily || '';
    probe.remove();
    return /font\s*awesome/i.test(fontFamily);
  } catch {
    return true;
  }
};

const injectLeftSendFormButton = () => {
  const leftForm = document.getElementById('leftSendForm');
  if (!leftForm) return false;

  let openBtn = document.getElementById('tdi-open-btn');
  if (!openBtn) {
    openBtn = document.createElement('div');
    openBtn.id = 'tdi-open-btn';
    openBtn.className = 'fa-solid fa-tent interactable';
    openBtn.title = isOpen ? 'Close Total Drama Island' : 'Open Total Drama Island';
    openBtn.setAttribute('role', 'button');
    openBtn.setAttribute('tabindex', '0');
    openBtn.setAttribute('aria-label', 'Toggle Total Drama Island');
    if (!hasFontAwesome()) {
      openBtn.classList.add('tdi-no-fa');
    }
    leftForm.appendChild(openBtn);
  }

  openBtn.onclick = handleToggleButtonClick;
  openBtn.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleToggleButtonClick(e);
    }
  };
  syncOpenButtonState();
  return true;
};

if (!injectLeftSendFormButton()) {
  let attempts = 0;
  const maxAttempts = 20;
  leftBarRetryTimer = window.setInterval(() => {
    attempts += 1;
    if (injectLeftSendFormButton() || attempts >= maxAttempts) {
      window.clearInterval(leftBarRetryTimer);
      leftBarRetryTimer = null;
    }
  }, 300);
}

// Auto-initialize: mount UI & inject #tdi-open-btn FIRST, then isolate /tdi registration
if (typeof window !== 'undefined' && !window.__TDI_SKIP_AUTO_INIT__) {
  const boot = () => {
    initTdiExtension({ autoOpen: false });

    try {
      Promise.resolve(registerTdiSlashCommand()).catch((err) => {
        console.warn('[TDI] Slash command registration failed safely:', err);
      });
    } catch (err) {
      console.warn('[TDI] Slash command registration error caught safely:', err);
    }
  };
  if (typeof window.jQuery === 'function') {
    window.jQuery(boot);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}
