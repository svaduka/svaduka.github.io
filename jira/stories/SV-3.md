# SV-3 — Deliver and validate the mobile portfolio experience

**Epic:** [SV-1 — Portfolio delivery and governance](../epics/SV-1.md)

**Status:** In review

As a visitor using a phone, I want the portfolio to be easy to browse and read on the same URL so I can explore the homepage and publications without zooming or horizontal scrolling.

## Acceptance criteria

- The homepage, portrait, content pages, and publication layouts fit at 320, 375, and 430 CSS pixels without horizontal scrolling.
- The mobile menu and theme toggle are easy to tap and work with keyboard navigation.
- Text remains readable, and publication diagrams fit the screen or scroll within their own container.
- Verify the deployed site in iOS Safari and Android Chrome, using devices or browser emulation, and record the results in the pull request.

## Validation

Chromium viewport checks passed at 320, 375, and 430 CSS pixels on Home, Architecture, and the FGAC article. Verified opening the menu, closing it with the keyboard, toggling the theme, and rendering the diagram without page overflow. iOS Safari and Android Chrome device checks remain pending.

The theme control uses one pill-shaped switch on mobile and desktop. Verified keyboard activation and persistence across reloads in Chromium.
