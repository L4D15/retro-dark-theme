import '../styles/retro-dark-theme.scss';

const MODULE_ID = 'retro-dark-theme';

/** CRT effects each player can turn off, in case they get in the way of reading. */
const CRT_EFFECTS = {
    scanlines: 'Scanlines',
    glow: 'Glow',
    aberration: 'Aberration',
};

/** Module with the retro sheets for each system, to point Game Masters to after the split. */
const SYSTEM_MODULES = {
    mosh: { id: 'retro-mothership', title: 'Retro - Mothership' },
};

Hooks.once('init', function () {
    console.log(`${MODULE_ID} | Initializing Retro Dark Theme...`);
    _registerEffectSettings();
    game.settings.register(MODULE_ID, 'systemModuleAnnounced', {
        scope: 'world',
        config: false,
        type: Boolean,
        default: false,
    });
    _forceDarkTheme();
    _registerCallouts();
});

Hooks.once('ready', function () {
    _announceSystemModule();
    console.log(`${MODULE_ID} | Retro Dark Theme initialized successfully.`);
});

/** Callout types, by the `data-callout` the styles color and give an icon to. */
const CALLOUTS = {
    read: 'Read',
    info: 'Info',
    tip: 'Tip',
    warning: 'Warning',
};

/**
 * Add the callouts to the editor, under Format > Custom > Callouts. Each one wraps the
 * selected paragraphs, or starts an empty one, in an aside the styles mark by its type.
 * The menu localizes the titles when it's drawn.
 */
function _registerCallouts() {
    CONFIG.TextEditor.inserts.push({
        action: `${MODULE_ID}-callouts`,
        title: 'RETRO_DARK_THEME.Callouts.Title',
        children: Object.entries(CALLOUTS).map(([type, key]) => ({
            action: `${MODULE_ID}-callout-${type}`,
            title: `RETRO_DARK_THEME.Callouts.${key}`,
            html: `<aside class="retro-callout" data-callout="${type}"><selection><p></p></selection></aside>`,
        })),
    });
}

/**
 * Register a client setting per CRT effect. Disabled effects are flagged with a
 * `retro-dark-theme-no-<effect>` class on the body, which the styles use to turn them off.
 */
function _registerEffectSettings() {
    for (const [effect, key] of Object.entries(CRT_EFFECTS)) {
        const toggle = (enabled) =>
            document.body.classList.toggle(`${MODULE_ID}-no-${effect}`, !enabled);

        game.settings.register(MODULE_ID, `effect.${effect}`, {
            name: `RETRO_DARK_THEME.Settings.${key}.Name`,
            hint: `RETRO_DARK_THEME.Settings.${key}.Hint`,
            scope: 'client',
            config: true,
            type: Boolean,
            default: true,
            onChange: toggle,
        });

        toggle(game.settings.get(MODULE_ID, `effect.${effect}`));
    }
}

/**
 * The system sheets used to be styled by this module and now have a module of their own.
 * Tell the Game Master once per world, when the system has one and it isn't active.
 */
function _announceSystemModule() {
    const systemModule = SYSTEM_MODULES[game.system.id];
    if (!game.user.isGM || !systemModule) return;
    if (game.modules.get(systemModule.id)?.active) return;
    if (game.settings.get(MODULE_ID, 'systemModuleAnnounced')) return;

    ui.notifications.info(
        game.i18n.format('RETRO_DARK_THEME.SystemModuleMoved', {
            system: game.system.title,
            module: systemModule.title,
        }),
        { permanent: true }
    );
    game.settings.set(MODULE_ID, 'systemModuleAnnounced', true);
}

/**
 * Foundry forces the light theme on some elements regardless of the user settings
 * (ApplicationV1 windows, chat log, notifications, chat bubbles...). Swap them to dark
 * so the core dark theme variables, which this theme builds upon, apply everywhere.
 */
function _forceDarkTheme() {
    const swap = (el) => el.classList.replace('theme-light', 'theme-dark');
    const swapTree = (root) => {
        if (!(root instanceof Element)) return;
        if (root.classList.contains('theme-light')) swap(root);
        root.querySelectorAll('.theme-light').forEach(swap);
    };

    swapTree(document.body);

    new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            if (mutation.type === 'attributes') swapTree(mutation.target);
            else mutation.addedNodes.forEach(swapTree);
        }
    }).observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class'],
    });
}

// Chat messages

Hooks.on('renderChatMessageHTML', function (message, html) {
    _addSpeakerPortrait(message, html);
});

/**
 * Show the portrait of the speaking actor next to its name in the message header.
 */
function _addSpeakerPortrait(message, html) {
    const actor = message.speakerActor;
    const sender = html.querySelector('.message-header .message-sender');
    if (!actor?.img || !sender) return;

    const portrait = document.createElement('img');
    portrait.classList.add('message-portrait');
    portrait.src = actor.img;
    portrait.alt = actor.name;
    sender.before(portrait);
}
