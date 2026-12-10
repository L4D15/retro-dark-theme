# 4.1.0

-   General: Ship the fonts with the theme instead of loading them from Google Fonts, so nothing comes from outside the Foundry server.
-   General: Set titles and headings in VT323, an old terminal's pixel font, and journal text in IBM Plex Mono, at the size and spacing of the Retro - Mothership sheet descriptions.
-   General: Scanlines, glow and chromatic aberration each go from on/off to Off, Subtle or Strong, Strong by default. Players who had turned one off keep it off. The moving effects stop for players whose system asks to reduce motion.
-   Interface: Gray window borders and scrollbars, and a deeper window shadow.
-   Interface: Mark the selected entry in lists (setting categories, journal pages, combatants) with a bar on its left.
-   Interface: Gray toggles in the scene controls, square scene navigation and hotbar slots, and dashed empty hotbar slots.
-   Interface: Buttons in Blinker, letter-spaced, so long labels fit on one line.
-   Interface: Setting hints upright and with more line spacing, instead of slanted and crowded.
-   Journals: Titles on black in a brighter red, readable at a glance, and more space around headings.
-   Chat: Gray message borders, more space between messages, and the delete button only on the message under the mouse.

# 4.0.0

-   General: The Mothership sheets, chat cards and dialogs move to their own module, [Retro - Mothership](https://github.com/L4D15/retro-mothership), so this theme only styles the Foundry interface and can be combined with the system modules or replaced by another UI theme. Game Masters of Mothership worlds get a notice to install it.
-   General: The accent color settings move to Retro - Mothership, as they only applied to the system sheets.
-   Journals: Body text in Allo at the Foundry default size, brighter and with more line spacing, for easier reading.
-   Journals: Add read aloud, information, tip and warning callouts, marked by a small icon, to the text editor, under Format > Custom > Callouts.

# 3.4.0

-   General: Add a per-player accent color setting, which can tint just the highlights or whole Mothership sheets.
-   Mothership: Group character and NPC sheets into framed panels with plain labels.
-   Mothership: Show a placeholder line in empty item lists and wrap long item names.
-   Mothership: Fit item sheets to their content.
-   Mothership: Restyle the add-crew button, checkboxes and scrollbars in sheets.

# 3.3.0

-   General: Add Spanish translation.
-   Mothership: Open items from their name in sheet lists, with a button to send them to chat.
-   Mothership: Roll attack damage on demand from a button in the attack card, showing the wound effect once rolled.
-   Mothership: Fold the weapon description in attack cards and fit description tables to the chat.
-   Mothership: Fix styling issues in chat cards and roll dialogs.

# 3.2.0

-   Mothership: Color the advantage and disadvantage buttons in roll dialogs.
-   Mothership: Hide the flavor text added to successful checks, which has no game effect.
-   Mothership: Restyle the character generator to match the character sheet layout.
-   Mothership: Show character generator results once their Dice So Nice animation ends.

# 3.1.0

-   General: Update theme for Foundry v14.
-   General: Add module settings to turn off the scanlines, glow and chromatic aberration effects.
-   Chat: Restyle chat messages as terminal panels with the speaker portrait.
-   Chat: Color roll outcomes (success, failure and criticals).
-   Chat: Fix roll table draw descriptions being too dark to read.
-   Mothership: Update for Mothership 0.6.1.
-   Mothership: Style every system window consistently with the sheets.

# 3.0.0

-   General: Rename module to Retro Dark Theme (new module id `retro-dark-theme`).
-   General: Change default fonts and enable CSS hot reloading for development.
-   General: Releases are now built and published automatically by GitHub Actions.
-   Mothership: Restyle character sheet (header, stats, saves, attributes, tabs, lists and skill training).
-   Mothership: Restyle NPC sheet (responsive header, description, weapons and special abilities).
-   Mothership: Style armor and item sheets.
-   Mothership: Fix sheets rescaling or duplicating fixes when several sheets are open.

# 1.0.0

-   General: Initial release.
