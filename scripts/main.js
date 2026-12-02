import { closeTopLayer, initDialog, openVisitDialog } from './dialog.js';
import { initVisitForm } from './form-validation.js';
import {
  initHeaderScrollFallback,
  initMembershipSection,
  initScheduleExplorer,
  initSpaceTabs,
  populateSpacePanels,
} from './interactions.js';

function initNavigationTriggers() {
  const mobileDialog = document.getElementById('mobile-nav-dialog');
  const menuBtn = document.getElementById('menu-toggle');

  if (menuBtn && mobileDialog) {
    menuBtn.addEventListener('click', () => {
      mobileDialog.removeAttribute('data-closing');
      mobileDialog.showModal();
    });

    mobileDialog.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeTopLayer(mobileDialog));
    });
  }

  document.querySelectorAll('[data-open-visit]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (mobileDialog?.open) closeTopLayer(mobileDialog);
      openVisitDialog();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScrollFallback();
  populateSpacePanels();
  initSpaceTabs();
  initDialog(document.getElementById('visit-dialog'));
  initDialog(document.getElementById('mobile-nav-dialog'));
  initNavigationTriggers();
  initScheduleExplorer((slot) => openVisitDialog({ slot }));
  initMembershipSection((options) => openVisitDialog(options));
  initVisitForm(document.getElementById('inline-visit-form'));
  initVisitForm(document.getElementById('modal-visit-form'));
});
