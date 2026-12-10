(function () {
    'use strict';

    const CONFIG = {
        brand: 'SWITCH COMPAGNIE',
        website: 'switchcompagnie.eu',
        devToolsThreshold: 160,
        devToolsInterval: 1000
    };

    let devToolsState = false;

    function guardMessage() {
        console.log(
            '%c SWITCH COMPAGNIE %c PROTECTION ACTIVE ',
            'background:#ff0066;color:#fff;font-weight:900;font-size:14px;padding:8px 14px;border-radius:5px 0 0 5px;',
            'background:#18181b;color:#ff0066;font-weight:900;font-size:14px;padding:8px 14px;border-radius:0 5px 5px 0;'
        );

        console.log(
            '%c⚡ SÉCURITÉ & PROPRIÉTÉ INTELLECTUELLE',
            'color:#ff0066;font-weight:900;font-size:12px;'
        );

        console.log(
            '%cCe site, son identité visuelle, son contenu et ses développements\n' +
            'sont la propriété de Switch Compagnie.\n\n' +
            'Toute reproduction, copie, modification, extraction ou\n' +
            'utilisation non autorisée est strictement interdite.\n\n' +
            '© Switch Compagnie - switchcompagnie.eu',
            'color:#aaa;font-size:12px;line-height:1.6;'
        );

        console.log(
            '%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            'color:#ff0066;'
        );

        console.log(
            '%cSWITCH COMPAGNIE%c - Digital • Création • Innovation',
            'color:#ff0066;font-weight:900;',
            'color:#888;'
        );
    }

    function showDevToolsWarning() {
        console.warn(
            '%c⚠ OUTILS DE DÉVELOPPEMENT DÉTECTÉS',
            'color:#ff0066;font-weight:900;font-size:13px;'
        );

        console.warn(
            '%cLes ressources de ce site sont protégées par Switch Compagnie.',
            'color:#aaa;font-size:12px;'
        );
    }

    function detectDevTools() {
        const widthDiff = window.outerWidth - window.innerWidth;
        const heightDiff = window.outerHeight - window.innerHeight;

        const opened =
        widthDiff > CONFIG.devToolsThreshold ||
        heightDiff > CONFIG.devToolsThreshold;

        if (opened && !devToolsState) {
            devToolsState = true;
            showDevToolsWarning();
        }

        if (!opened) {
            devToolsState = false;
        }
    }

    function isEditableElement(element) {
        return (
            element instanceof HTMLInputElement ||
            element instanceof HTMLTextAreaElement ||
            element instanceof HTMLSelectElement ||
            element instanceof HTMLElement &&
            element.isContentEditable
        );
    }

    function blockContextMenu(event) {
        event.preventDefault();
    }

    function blockSelection(event) {
        if (!isEditableElement(event.target)) {
            event.preventDefault();
        }
    }

    function blockCopy(event) {
        if (!isEditableElement(event.target)) {
            event.preventDefault();
        }
    }

    function blockCut(event) {
        if (!isEditableElement(event.target)) {
            event.preventDefault();
        }
    }

    function blockDrag(event) {
        event.preventDefault();
    }

    function blockKeyboardShortcuts(event) {
        const key = event.key ? event.key.toLowerCase() : '';
        const modifier = event.ctrlKey || event.metaKey;

        if (event.key === 'F12') {
            event.preventDefault();
            guardMessage();
            return;
        }

        if (
            modifier &&
            event.shiftKey &&
            ['i', 'j', 'c'].includes(key)
        ) {
            event.preventDefault();
            guardMessage();
            return;
        }

        if (
            modifier &&
            ['u', 's', 'p'].includes(key)
        ) {
            if (!isEditableElement(event.target)) {
                event.preventDefault();
                guardMessage();
            }
            return;
        }

        if (
            modifier &&
            key === 'a' &&
            !isEditableElement(event.target)
        ) {
            event.preventDefault();
            return;
        }

        if (
            modifier &&
            key === 'c' &&
            !isEditableElement(event.target)
        ) {
            event.preventDefault();
        }
    }

    function initialize() {
        guardMessage();

        document.addEventListener('contextmenu', blockContextMenu);
        document.addEventListener('selectstart', blockSelection);
        document.addEventListener('copy', blockCopy);
        document.addEventListener('cut', blockCut);
        document.addEventListener('dragstart', blockDrag);
        document.addEventListener('keydown', blockKeyboardShortcuts);

        setInterval(detectDevTools, CONFIG.devToolsInterval);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();
