# NightRide Shuttle Booking Prototype (Hi-Fi, Intentionally Inaccessible)

This high‑fidelity mobile web prototype is designed for an HCI accessibility lesson. It deliberately contains **multiple accessibility issues** to provoke discussion, auditing practice, and remediation exercises.

> IMPORTANT: Do **not** ship this code. It is intentionally flawed for teaching purposes.

## How to Run
Open `index.html` in a browser (mobile viewport recommended or use responsive design mode).

## Visible Features (Sighted Mouse/Touch User)
- Large night campus hero image with faint texture overlay.
- Low-contrast heading text: “Book your ride now!” (white with transparency on a busy background).
- Unlabeled `?` help icon (no text alternative or label explaining its purpose).
- Two text fields relying solely on placeholder text that disappears when typing (no persistent visible label).
- Colored status circles (red / yellow / green) under pickup field with no legend or explanation.
- Flashing numeric countdown (15 seconds) that updates visually and flashes red.
- Tiny checkbox for terms; only the “click here” portion is a link that opens a new tab unexpectedly.
- “Request ride” appears only after both fields contain any text; implemented as a non-focusable `<div>` styled as a button.
- Footer with very small links: Contact us | Privacy | Accessibility.

## Intentional Accessibility Issues
| Category | Issue | Why It’s Problematic |
|----------|-------|----------------------|
| Text Contrast | Heading has insufficient contrast over complex image | Users with low vision or in bright conditions may struggle to read it (WCAG 1.4.3). |
| Missing Labels | Inputs have no `<label>` elements; placeholders vanish on input | Screen readers announce generic “Edit text” and cognitive load increases. Placeholders aren’t a substitute for labels. |
| Ambiguous Icons | Help `?` has no accessible name | Assistive tech cannot convey its purpose. |
| Color Reliance | Status circles use color only, no text/ARIA | Users with color vision deficiency and SR users receive no information (WCAG 1.4.1). |
| Dynamic Content | Countdown updates without `aria-live` | Screen reader users are not informed of time changes; potential loss of critical timing info. |
| Keyboard Inaccessibility | “Request ride” is a `<div>` without `tabindex` or role | Not reachable or operable via keyboard (WCAG 2.1.1). |
| Focus Management | Script forces focus jump from help icon back to footer | Breaks expected tab sequence; disorienting (WCAG 2.4.3). |
| Link Behavior | Terms link opens new tab silently | Unexpected context change; users may think content disappeared (WCAG 3.2.5 advisory). |
| Hit Targets | Tiny checkbox and small footer text | Motor / low vision users may struggle to activate/read them (WCAG Target Size AAA advisory). |
| Alt Text | Hero image has meaningless `alt="image"` | Conveys no informative context; decorative or contextual intent unclear. |
| Visual Cue Only | Button only appears visually after input; no announcement of new control | Screen reader users may not know it became available. |

## Discussion Prompts
1. Which issues violate WCAG Level A vs AA? Prioritize fixes.
2. How would you redesign the status circles to be inclusive (legend, text, ARIA, shapes)?
3. What ARIA (if any) would be appropriate for the countdown timer? Why might `aria-live="polite"` or `assertive` matter?
4. Should the “Request ride” control be a `<button>`? What minimal changes restore keyboard + SR access?
5. How to notify users a link opens a new tab without creating noise?
6. How could focus order be repaired? Consider document source order, tabindex removal, and logical grouping.

## Suggested Remediation Tasks (For Students)
- Add semantic `<label>` elements tied with `for` attributes.
- Replace the request `<div>` with a `<button>`; ensure enabling/disabling state is conveyed.
- Provide an accessible legend for stop status (text + non-color affordances + ARIA descriptions).
- Improve contrast (adjust overlay/foreground color per WCAG). Use tooling (e.g., axe, Lighthouse).
- Add `aria-live="polite"` region for countdown or rethink timed requirement entirely.
- Announce newly appearing interactive elements (consider progressive disclosure patterns).
- Remove focus hijacking code and let natural tab order flow.
- Provide meaningful alt text or mark as purely decorative with empty alt if context unnecessary.
- Warn users before opening a new tab (inline text or icon + accessible label). Consider `rel="noopener"`.

## Deliberate Code Choices
- No ARIA roles on custom button to keep it inaccessible.
- Tabindex values used to distort normal navigation.
- Countdown re-writes text without live region.
- Click handler only (no key events) for the button `<div>`.

## Ethical Note
This prototype intentionally degrades accessibility. Always pair exercises like this with guidance on proper inclusive design and remediation patterns.

## License
Educational use only. © 2025 NightRide Prototype (Teaching Sample).
