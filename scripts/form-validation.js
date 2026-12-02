const flaggedFields = new WeakSet();
const announcedFields = new WeakSet();
const dirtyState = new WeakMap();

let announcerEl = null;
let announceTimer = null;
let lastAnnouncedField = null;

function ensureAnnouncer() {
  if (announcerEl) return announcerEl;
  announcerEl = document.createElement('div');
  announcerEl.setAttribute('aria-live', 'polite');
  announcerEl.className = 'visually-hidden';
  document.body.append(announcerEl);
  return announcerEl;
}

function linkError(field, shown) {
  const errorId = field.dataset.error;
  if (!errorId) return;
  const ids = (field.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
  else field.removeAttribute('aria-describedby');
}

function spokenText(node) {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    n.replaceWith(`${n.getAttribute('aria-label')}: `);
  });
  return copy.textContent.replace(/\s+/g, ' ').trim();
}

function announceError(field) {
  const errorNode = document.getElementById(field.dataset.error);
  if (!errorNode) return;
  const announcer = ensureAnnouncer();
  const label = field.labels?.[0] ? `${spokenText(field.labels[0])}: ` : '';
  clearTimeout(announceTimer);
  announcer.textContent = '';
  lastAnnouncedField = field;
  announceTimer = setTimeout(() => {
    announcer.textContent = label + spokenText(errorNode);
  }, 500);
}

function syncAria(field, announce = false) {
  if (!field.matches?.('input, select, textarea')) return;
  const isInvalid = CSS.supports('selector(:user-invalid)')
    ? field.matches(':user-invalid')
    : field.classList.contains('user-invalid-fallback');

  if (isInvalid) {
    if (announce && !announcedFields.has(field)) {
      announceError(field);
      announcedFields.add(field);
    }
    field.setAttribute('aria-invalid', 'true');
    linkError(field, true);
    flaggedFields.add(field);
  } else if (flaggedFields.has(field) || field.getAttribute('aria-invalid') !== 'true') {
    field.setAttribute('aria-invalid', 'false');
    linkError(field, false);
    flaggedFields.delete(field);
    announcedFields.delete(field);
    if (lastAnnouncedField === field && announcerEl) {
      clearTimeout(announceTimer);
      announcerEl.textContent = '';
    }
  }
}

function initUserInvalidFallback(form) {
  if (CSS.supports('selector(:user-invalid)')) return;
  const updateFallback = (field) => {
    const valid = field.validity.valid;
    field.classList.toggle('user-invalid-fallback', !valid);
    field.classList.toggle('user-valid-fallback', valid);
    syncAria(field, true);
  };
  form.addEventListener('invalid', (e) => {
    dirtyState.set(e.target, { interacted: true, blurred: true });
    updateFallback(e.target);
  }, true);
  form.addEventListener('blur', (e) => {
    const state = dirtyState.get(e.target) || { interacted: false, blurred: false };
    state.blurred = true;
    dirtyState.set(e.target, state);
    if (state.interacted) updateFallback(e.target);
  }, true);
  form.addEventListener('input', (e) => {
    const state = dirtyState.get(e.target) || { interacted: false, blurred: false };
    state.interacted = true;
    dirtyState.set(e.target, state);
    if (state.blurred) updateFallback(e.target);
  });
}

function showFormStatus(statusEl, message, isError = false) {
  statusEl.hidden = false;
  statusEl.classList.toggle('is-error', isError);
  statusEl.textContent = message;
}

async function handleVisitSubmit(form, submitBtn, statusEl) {
  const formData = new FormData(form);
  const guestName = String(formData.get('fullName') || '').trim();
  const slot = String(formData.get('slot') || '').trim();
  const plan = String(formData.get('plan') || '').trim();
  const originalLabel = submitBtn.textContent;

  submitBtn.disabled = true;
  submitBtn.setAttribute('aria-busy', 'true');
  submitBtn.textContent = 'Đang ghi nhận lịch hẹn...';
  showFormStatus(statusEl, 'Đang kiểm tra suất tham quan còn trống tại cơ sở Mỹ An...');

  try {
    await new Promise((resolve) => setTimeout(resolve, 650));
    const refCode = `LG-${Math.floor(1000 + Math.random() * 9000)}`;
    showFormStatus(
      statusEl,
      `Đã ghi nhận lịch tham quan riêng cho ${guestName} (mã ${refCode}) vào khung ${slot}, hạng quan tâm: ${plan}. Quản lý cơ sở tại 38 An Thượng 4 sẽ liên hệ xác nhận trong 15 phút.`
    );
    form.reset();
  } catch {
    showFormStatus(
      statusEl,
      'Chưa thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc gọi trực tiếp 0236 398 4210.',
      true
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.removeAttribute('aria-busy');
    submitBtn.textContent = originalLabel;
  }
}

export function initVisitForm(form) {
  if (!form) return;
  ensureAnnouncer();
  initUserInvalidFallback(form);

  const controls = form.querySelectorAll('input, select, textarea');
  controls.forEach((field) => field.setAttribute('aria-invalid', 'false'));

  form.addEventListener('blur', (e) => syncAria(e.target, true), true);
  form.addEventListener('change', (e) => syncAria(e.target, true), true);
  form.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
  });
  form.addEventListener('invalid', (e) => {
    announcedFields.add(e.target);
    syncAria(e.target);
  }, true);
  form.addEventListener('reset', () => {
    setTimeout(() => controls.forEach((field) => {
      field.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      syncAria(field);
    }));
  });

  const submitBtn = form.querySelector('button[type="submit"]');
  const statusEl = form.querySelector('[data-form-status]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    handleVisitSubmit(form, submitBtn, statusEl);
  });
}
