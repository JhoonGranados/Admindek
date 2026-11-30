# Admindek - Admin Panel Template

![Admindek Preview](./admindekPreview.png)

**Admindek** is a premium, high-quality, and modern Admin Dashboard Template built on top of **Bootstrap 5**. It offers a clean, professional, and fully responsive design that works seamlessly on all major web browsers and devices.

This template is perfect for building various web applications, such as admin dashboards, project management systems, admin panels for web apps, backends for e-commerce, and more. It is designed with developer experience in mind, ensuring easy customization and integration.

Developed with ❤️ by **Jhoon Granados**.

---

## ✨ What's New in v1.1.0

- 🌙 **Dark mode** with a toggle in the header. It remembers your choice and follows the OS theme by default.
- 🎨 **Redesigned UI**: new indigo palette, *Inter* typography, gradient stat cards, refined sidebar and translucent header.
- 📐 **Compact layout** with a **uniform 14px text size**, all driven by CSS variables.
- ⚡ **More reliable SPA navigation**: page-specific plugins (DataTables, TomSelect, SweetAlert2) load automatically, the back button works, and auth pages do a full reload.
- ♿ **Accessibility**: ARIA labels on header controls, visible keyboard focus, and `prefers-reduced-motion` support.

See the full [CHANGELOG](./CHANGELOG.md).

---

## 🚀 Features

- **Built with Bootstrap 5.3**: Utilizing the latest features of the world's most popular CSS framework.
- **Light & Dark Mode**: One-click theme toggle, persisted in `localStorage`, with automatic OS preference detection and no flash on load.
- **Design Tokens**: Colors, typography, spacing, radius and shadows are defined as CSS variables, so you can re-theme the whole panel from one place.
- **Fully Responsive**: Optimized for desktops, tablets, and mobile devices.
- **Zero Dependencies (jQuery-FreeCore)**: Core layout written in pure Vanilla JavaScript. *(Note: jQuery is used only for DataTables integration)*.
- **SPA-Like Navigation**: Includes a lightweight custom script (`assets/js/custom.js`) for smooth, page-refresh-free navigation. It loads each page's extra CSS/JS on demand, keeps browser history in sync, cancels stale requests and shows a loading bar.
- **New Modules**:
  - **DataTables**: Advanced tables with sorting, searching, and pagination.
  - **Advanced Forms**: Integrated **TomSelect** for powerful dropdowns and tagging.
  - **File Uploads & Inputs**: Styled form controls.
- **Rich UI Components**: Pre-styled cards, buttons, tables, alerts, and forms.
- **Advanced Sidebar**: Collapsible sidebar with nested menus, flyout submenus in collapsed mode and a remembered collapsed state.
- **4 Unique Authentication Designs**: Login & Register pages in 4 distinct styles.
- **Integrated Plugins**:
  - **Bootstrap Icons**
  - **SweetAlert2**
  - **TomSelect**
  - **DataTables** (jQuery)
- **Google Fonts**: *Inter* for the admin panel; *Public Sans*, *Montserrat* and *Inter* across the auth page designs.

## 📂 Folder Structure

```
template-admin-panel/
├── assets/
│   ├── css/            # Bootstrap & Custom Styles
│   ├── img/            # Images & Logos
│   └── js/             # Bootstrap, Custom Logic, Plugins
├── pages/
│   ├── advanced-elements.html  # TomSelect & Advanced Forms
│   ├── general-elements.html   # Basic Inputs
│   ├── datatables.html         # DataTables Integration
│   ├── simple-tables.html      # Bootstrap Tables
│   ├── buttons-alerts.html     # UI Elements
│   ├── orders.html             # E-commerce
│   ├── products.html           # E-commerce
│   ├── users.html              # User Management
│   ├── settings.html           # Settings
│   └── ... (Auth pages)
└── index.html                  # Main Dashboard
```

## 🛠️ Getting Started

### Prerequisites

You only need a modern web browser to run this template. Serve it from a local server (for example VS Code Live Server, `npx serve .` or `python -m http.server`). When it is opened via `file://`, the SPA navigation is disabled and every link does a normal full page load.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/JhoonGranados/Admindek.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd Admindek
   ```

3. **Start a local server** and open it in your browser:
   ```bash
   npx serve .
   # or
   python -m http.server 8000
   ```

## 💻 Development Guide

### How to Create a New Page

1. **Duplicate** an existing page (e.g., `pages/users.html`).
2. **Update** the page content inside the `.admin-content` container.
3. **Add page-specific assets** (CSS in `<head>`, JS before `</body>`) just as you would on a normal page. The SPA loader detects and loads them automatically.
4. **Register** the new page in `index.html` and other sidebar menus:
   - Add a list item `<li>` with an `<a>` tag pointing to your new file.
5. **Test** the navigation. The `custom.js` script automatically handles the loading.

> 💡 To make a link do a normal full page load instead of SPA navigation, add the `data-no-spa` attribute to it.

### Customizing Styles

Modify `assets/css/custom.css`. The design tokens at the top of the file control the whole look:

```css
:root {
    /* Brand */
    --ad-primary: #4f46e5;
    --ad-primary-rgb: 79, 70, 229;

    /* Typography: one size for all body text */
    --ad-font-size: 0.875rem;

    /* Layout & density */
    --sidebar-width: 232px;
    --header-height: 52px;
    --ad-gap: 1rem;            /* space between cards / grid columns */
    --ad-card-pad-x: 1rem;
    --ad-control-pad-y: 0.3rem;
    /* ... */
}

/* Dark theme values */
[data-bs-theme="dark"] {
    --ad-primary: #818cf8;
    --ad-body-bg: #0b1120;
    /* ... */
}
```

Bootstrap's own variables (`--bs-primary`, `--bs-body-font-size`, etc.) are mapped to these tokens, so buttons, links, forms and pagination follow your palette automatically.

### JavaScript API

`custom.js` exposes a small global helper:

```js
Admindek.setTheme('dark', true);           // switch theme (true = remember the choice)
Admindek.loadContent('pages/users.html');  // navigate programmatically
Admindek.initLayout();                     // re-bind layout widgets after injecting markup
```

## 🤝 Contributing

Contributions are welcome! This project is open-source and we want to make it better together.

1. **Fork** the project on GitHub.
2. **Create** your feature branch (`git checkout -b feature/AmazingFeature`).
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`).
4. **Push** to the branch (`git push origin feature/AmazingFeature`).
5. **Open** a Pull Request.

## 📄 License

This project is open-source and available under the **MIT License**.

```text
MIT License

Copyright (c) 2026 Jhoon Granados

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👤 Author

**Jhoon Granados**

- Github: [@JhoonGranados](https://github.com/JhoonGranados)
- Portfolio: [Codigolite](https://codigolite.com)

---
*If you find this project useful, please give it a ⭐️ on GitHub!*
