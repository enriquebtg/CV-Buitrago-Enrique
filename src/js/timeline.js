/* =============================================
   Modal — Fullscreen place-detail modals
   Handles open/close, keyboard navigation, body scroll lock
   ============================================= */

(function initModals() {
    'use strict';

    const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

    /**
     * Opens a modal by id, locks body scroll, traps focus
     * @param {string} modalId - The id of the modal element
     */
    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        modal.setAttribute('aria-hidden', 'false');

        /* Focus the close button for keyboard users */
        const closeButton = modal.querySelector('.modal__close');
        if (closeButton) {
            closeButton.focus();
        }
    }

    /**
     * Closes the currently active modal, restores body scroll
     * @param {HTMLElement} modal - The modal element to close
     */
    function closeModal(modal) {
        if (!modal) return;

        modal.classList.remove('active');
        document.body.style.overflow = '';
        modal.setAttribute('aria-hidden', 'true');

        /* Return focus to the card that opened this modal */
        const trigger = document.querySelector(`[data-modal="${modal.id}"]`);
        if (trigger) {
            trigger.focus();
        }
    }

    /**
     * Closes all active modals (safety function)
     */
    function closeAllModals() {
        document.querySelectorAll('.modal.active').forEach(function (modal) {
            closeModal(modal);
        });
    }

    /* ── Event: Place card clicks ── */
    document.querySelectorAll('.place-card[data-modal]').forEach(function (card) {
        card.addEventListener('click', function () {
            const modalId = this.getAttribute('data-modal');
            openModal(modalId);
        });
    });

    /* ── Event: Close button clicks ── */
    document.querySelectorAll('.modal__close').forEach(function (button) {
        button.addEventListener('click', function () {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });

    /* ── Event: Click outside content (on overlay) ── */
    document.querySelectorAll('.modal').forEach(function (modal) {
        modal.addEventListener('click', function (event) {
            /* Close only if clicking the modal backdrop itself, not its children */
            if (event.target === modal) {
                closeModal(modal);
            }
        });

        /* Initialize aria-hidden */
        modal.setAttribute('aria-hidden', 'true');
    });

    /* ── Event: Escape key to close ── */
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeAllModals();
        }
    });
})();
