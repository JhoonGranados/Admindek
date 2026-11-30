# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-11-29

### Added
- Dark mode with a header toggle. The choice is persisted, the OS preference is used by default, and a pre-paint script avoids a light flash on load.
- Design tokens in `custom.css` for colors, typography (`--ad-font-size`), spacing/density, radius and shadows, mapped onto Bootstrap 5.3 variables.
- SPA navigation now loads each page's missing stylesheets and scripts (jQuery, DataTables, TomSelect, SweetAlert2) in order and runs its inline scripts.
- Loading progress bar, scroll-to-top and a content fade-in on navigation.
- Closing the mobile sidebar with the `Esc` key.
- `data-no-spa` attribute to opt a link out of SPA navigation.
- Global `window.Admindek` API (`initLayout`, `loadContent`, `setTheme`).
- ARIA labels on the sidebar, fullscreen and theme buttons, visible keyboard focus, and `prefers-reduced-motion` support.

### Changed
- Redesigned UI: indigo palette, *Inter* font in the admin pages, gradient stat cards, a refined sidebar (soft active state, rotating chevrons, collapsed flyouts) and a translucent header.
- Uniform 14px body text across the layout.
- More compact layout: smaller header and sidebar, and tighter cards, tables, forms and grid gutters.
- `custom.js` is wrapped in an IIFE and no longer leaks globals.

### Fixed
- SPA navigation to DataTables and Advanced Elements left the plugins uninitialized.
- Login and register links changed the URL but kept showing the dashboard.
- Relative image and link paths resolved against the previous page after navigation.
- The back button did nothing when returning to the first visited page.
- The sidebar collapsed state got out of sync after navigation. It is now persisted.
- The fullscreen icon stopped updating after navigation, and a blocked fullscreen request no longer throws an unhandled rejection.
- The mobile overlay stayed open after navigating.
- Ctrl/Cmd-click, `download`, `target` and cross-origin links are no longer hijacked.
- Delete buttons on `products.html` failed because SweetAlert2 was not loaded. There is now a `confirm()` fallback.
- Inputs and unchecked checkboxes were hard to see in dark mode.

## [1.0.0]

- Initial release.

[1.1.0]: https://github.com/JhoonGranados/Admindek/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/JhoonGranados/Admindek/releases/tag/v1.0.0
