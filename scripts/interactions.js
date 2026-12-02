import { MEMBERSHIP_TIERS, SCHEDULE_WINDOWS, SPACES } from './data.js';

export function initHeaderScrollFallback() {
  const supportsScrollTimeline = CSS.supports(
    '(animation-timeline: scroll()) and (animation-range: 0% 100%)'
  );
  if (supportsScrollTimeline) return;

  const header = document.querySelector('.site-header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

export function initSpaceTabs() {
  const tablist = document.getElementById('space-tablist');
  const panelsRoot = document.getElementById('space-panels');
  if (!tablist || !panelsRoot) return;

  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = [...panelsRoot.querySelectorAll('[role="tabpanel"]')];

  const activateTab = (targetTab, shouldFocus = false) => {
    const activeId = targetTab.dataset.space;
    tabs.forEach((tab) => {
      const selected = tab === targetTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.space !== activeId;
    });
    if (shouldFocus) targetTab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });
}

function renderScheduleSlots(container, windowKey, onSelectSlot) {
  const group = SCHEDULE_WINDOWS[windowKey];
  if (!group) return;

  container.textContent = '';

  group.slots.forEach((slot) => {
    const ratio = Math.min(1, slot.booked / slot.max);
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'schedule-row';
    row.setAttribute('aria-label', `Chọn lịch tham quan khung ${slot.time}, hiện có ${slot.booked} trên ${slot.max} hội viên`);

    const timeEl = document.createElement('span');
    timeEl.className = 'tabular';
    timeEl.style.fontWeight = '600';
    timeEl.textContent = slot.time;

    const noteWrap = document.createElement('span');
    noteWrap.className = 'slot-bar-col';
    const noteText = document.createElement('span');
    noteText.className = 'slot-note muted';
    noteText.textContent = slot.note;
    const meter = document.createElement('span');
    meter.className = 'slot-meter';
    meter.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('span');
    fill.className = 'slot-meter-fill';
    fill.style.display = 'block';
    fill.style.transform = `scaleX(${ratio})`;
    meter.append(fill);
    noteWrap.append(noteText, meter);

    const countEl = document.createElement('span');
    countEl.className = 'tabular slot-note';
    countEl.textContent = `${slot.booked} / ${slot.max} hội viên`;

    const actionEl = document.createElement('span');
    actionEl.className = 'slot-cta';
    actionEl.textContent = 'Đặt giờ này';

    row.append(timeEl, noteWrap, countEl, actionEl);
    row.addEventListener('click', () => onSelectSlot(slot.time));
    container.append(row);
  });
}

export function initScheduleExplorer(onSelectSlot) {
  const control = document.getElementById('schedule-filter');
  const list = document.getElementById('schedule-list');
  if (!control || !list) return;

  const buttons = [...control.querySelectorAll('[role="radio"]')];

  const selectWindow = (targetButton) => {
    const key = targetButton.dataset.window;
    buttons.forEach((btn) => {
      const checked = btn === targetButton;
      btn.setAttribute('aria-checked', String(checked));
      btn.tabIndex = checked ? 0 : -1;
    });
    renderScheduleSlots(list, key, onSelectSlot);
  };

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => selectWindow(button));
    button.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + buttons.length) % buttons.length;
      if (nextIndex !== null) {
        event.preventDefault();
        selectWindow(buttons[nextIndex]);
        buttons[nextIndex].focus();
      }
    });
  });

  renderScheduleSlots(list, 'morning', onSelectSlot);
}

export function initMembershipSection(onOpenBooking) {
  const billingToggle = document.getElementById('billing-quarterly');
  const bookingCta = document.getElementById('membership-cta');
  const tierNodes = document.querySelectorAll('[data-tier-id]');
  if (!billingToggle || !bookingCta) return;

  const updatePrices = () => {
    const isQuarterly = billingToggle.checked;
    tierNodes.forEach((node) => {
      const tier = MEMBERSHIP_TIERS.find((item) => item.id === node.dataset.tierId);
      if (!tier) return;
      const priceEl = node.querySelector('[data-tier-price]');
      const unitEl = node.querySelector('[data-tier-unit]');
      if (priceEl) priceEl.textContent = isQuarterly ? tier.quarterly : tier.monthly;
      if (unitEl) unitEl.textContent = isQuarterly ? 'mỗi tháng khi đóng theo quý' : 'mỗi tháng, không ràng buộc dài hạn';
    });
  };

  billingToggle.addEventListener('change', updatePrices);
  updatePrices();

  bookingCta.addEventListener('click', () => {
    const checked = document.querySelector('input[name="selectedTier"]:checked');
    const tier = MEMBERSHIP_TIERS.find((item) => item.id === checked?.value);
    onOpenBooking({ plan: tier ? tier.name : 'Toàn thời gian' });
  });
}

export function populateSpacePanels() {
  const container = document.getElementById('space-panels');
  if (!container) return;

  SPACES.forEach((space, index) => {
    const panel = document.createElement('div');
    panel.className = 'space-panel editorial-split';
    panel.id = `panel-${space.id}`;
    panel.dataset.space = space.id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${space.id}`);
    if (index > 0) panel.hidden = true;

    const media = document.createElement('div');
    media.className = 'space-media';
    const img = document.createElement('img');
    img.src = space.image;
    img.alt = space.alt;
    img.width = 1200;
    img.height = 800;
    img.loading = 'lazy';
    if (index > 0) img.setAttribute('fetchpriority', 'low');
    media.append(img);

    const copy = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = space.title;
    const desc = document.createElement('p');
    desc.className = 'muted prose';
    desc.style.marginTop = '0.75rem';
    desc.textContent = space.description;

    const list = document.createElement('ul');
    list.className = 'space-details-list';
    space.details.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      list.append(li);
    });

    copy.append(heading, desc, list);
    panel.append(media, copy);
    container.append(panel);
  });
}
