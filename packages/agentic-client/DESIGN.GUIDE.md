# Guided introduction to Edgar

Extends [DESIGN.md](DESIGN.md). Implementation: `src/app/kng-guide` and the chat header trigger.

- The header “?” starts the tour manually and always restarts at the first available step. No automatic launch or persistent completion state.
- Steps highlight the actual suggestions, editor, attachment, shortcut and source controls, then navigation, context and agents. Missing/hidden targets are skipped (existing discussion, guest).
- The tour only measures the UI and changes visible mobile panes. It does not fill, send, erase, create or delete business data; existing drafts and discussions remain untouched. <!-- pragma: allowlist secret -->
- Shoelace `sl-dialog` supplies modal focus trapping, Escape handling and trigger focus restoration. Previous/next, the header close button and Terminer are available. Step text is announced and receives focus when navigating.
- Four flat token-colored overlays leave the target visible. The card uses existing type, spacing and surface tokens, without a new shadow or dependency. Its position follows target/viewport/zoom changes and remains inside the viewport. <!-- pragma: allowlist secret -->
- The three mobile panes are preserved. Each step opens its pane; closing restores the pane visible at launch. Window resizing during the tour keeps the current step in view.
- All touch controls retain compact-layout target sizing. A constrained screen can scroll the explanation card. Both light and dark themes use existing tokens.

Small-screen refinements: the navigation step targets the burger on compact layouts. The welcome list may be aligned within its scroll area to keep the highlighted choices clear; that vertical scroll position is restored on exit. Short, wide viewports use a narrower card so tab targets stay visible beside it.

The counter and title share a compact header. In short landscape layouts, the welcome step highlights one example and the input step highlights the start of the editor, leaving the explanation alongside the visible control.
