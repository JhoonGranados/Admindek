/*
 * Admindek - Admin Panel Template
 * Author: Jhoon Granados
 */
(function () {
    'use strict';

    const MOBILE_BREAKPOINT = 992;
    const COLLAPSED_KEY = 'admindek.sidebarCollapsed';

    let navController = null;
    let resizeFrame = 0;

    /* ------------------------------------------------------------------
     * Helpers
     * ------------------------------------------------------------------ */
    const storage = {
        get(key) {
            try { return window.localStorage.getItem(key); } catch (e) { return null; }
        },
        set(key, value) {
            try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
        }
    };

    const isMobile = () => window.innerWidth <= MOBILE_BREAKPOINT;

    function closeMobileSidebar() {
        const sidebar = document.querySelector('.admin-sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        if (sidebar) sidebar.classList.remove('show');
        if (overlay) overlay.classList.remove('show');
    }

    function applyCollapsedState() {
        const sidebar = document.querySelector('.admin-sidebar');
        // The collapsed (icon-only) mode only exists on desktop widths.
        const collapsed = storage.get(COLLAPSED_KEY) === '1' && !isMobile();
        if (sidebar) sidebar.classList.toggle('collapsed', collapsed);
        document.body.classList.toggle('sidebar-collapsed', collapsed);
    }

    const THEME_KEY = 'admindek.theme';
    const darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function currentTheme() {
        return document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
    }

    function updateThemeIcon() {
        const btn = document.querySelector('[data-widget="theme"]');
        if (!btn) return;
        const dark = currentTheme() === 'dark';
        const icon = btn.querySelector('i');
        if (icon) {
            icon.classList.toggle('bi-sun', dark);
            icon.classList.toggle('bi-moon-stars', !dark);
        }
        btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
        btn.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
    }

    function setTheme(theme, persist) {
        document.documentElement.setAttribute('data-bs-theme', theme);
        if (persist) storage.set(THEME_KEY, theme);
        updateThemeIcon();
    }

    function updateFullscreenIcon() {
        const icon = document.querySelector('[data-widget="fullscreen"] i');
        if (!icon) return;
        const active = !!document.fullscreenElement;
        icon.classList.toggle('bi-fullscreen-exit', active);
        icon.classList.toggle('bi-arrows-fullscreen', !active);
    }

    /* ------------------------------------------------------------------
     * Layout initialisation (runs on first load and after every SPA swap)
     * ------------------------------------------------------------------ */
    function initLayout() {
        const sidebar = document.querySelector('.admin-sidebar');
        const overlay = document.querySelector('.sidebar-overlay');

        applyCollapsedState();

        const sidebarToggle = document.getElementById('sidebarToggle');
        if (sidebarToggle) {
            sidebarToggle.onclick = (e) => {
                e.preventDefault();
                if (!sidebar) return;
                const open = sidebar.classList.toggle('show');
                if (overlay) overlay.classList.toggle('show', open && isMobile());
                sidebarToggle.setAttribute('aria-expanded', String(open));
            };
        }

        if (overlay) overlay.onclick = closeMobileSidebar;

        const sidebarCollapse = document.getElementById('sidebarCollapse');
        if (sidebarCollapse) {
            sidebarCollapse.onclick = (e) => {
                e.preventDefault();
                const collapsed = !document.body.classList.contains('sidebar-collapsed');
                storage.set(COLLAPSED_KEY, collapsed ? '1' : '0');
                applyCollapsedState();
                sidebarCollapse.setAttribute('aria-expanded', String(!collapsed));
            };
        }

        if (window.bootstrap && bootstrap.Tooltip) {
            document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
                bootstrap.Tooltip.getOrCreateInstance(el);
            });
        }

        if (typeof TomSelect !== 'undefined') {
            document.querySelectorAll('.form-select').forEach((el) => {
                if (!el.tomselect) {
                    new TomSelect(el, {
                        plugins: ['dropdown_input'],
                        controlInput: '<input>',
                        sortField: { field: 'text', direction: 'asc' }
                    });
                }
            });
        }

        const fullscreenBtn = document.querySelector('[data-widget="fullscreen"]');
        if (fullscreenBtn) {
            fullscreenBtn.onclick = (e) => {
                e.preventDefault();
                const request = document.fullscreenElement
                    ? document.exitFullscreen && document.exitFullscreen()
                    : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
                if (request && request.catch) request.catch(() => { /* blocked by browser */ });
            };
            updateFullscreenIcon();
        }

        const themeBtn = document.querySelector('[data-widget="theme"]');
        if (themeBtn) {
            themeBtn.onclick = (e) => {
                e.preventDefault();
                setTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
            };
            updateThemeIcon();
        }
    }

    /* ------------------------------------------------------------------
     * SPA navigation
     * ------------------------------------------------------------------ */
    const LAYOUT_PARTS = ['.admin-sidebar', '.admin-header', '.admin-content', '.admin-footer'];

    function loadStylesheet(href) {
        return new Promise((resolve) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            link.onload = link.onerror = () => resolve();
            document.head.appendChild(link);
        });
    }

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Failed to load ' + src));
            document.body.appendChild(script);
        });
    }

    /**
     * Loads the stylesheets and scripts the target page needs but the
     * current document does not have yet (e.g. DataTables, TomSelect).
     */
    async function syncAssets(doc, baseUrl) {
        const abs = (url) => new URL(url, baseUrl).href;

        const loadedCss = new Set([...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href));
        const cssJobs = [...doc.querySelectorAll('link[rel="stylesheet"][href]')]
            .map((l) => abs(l.getAttribute('href')))
            .filter((href) => !loadedCss.has(href))
            .map(loadStylesheet);
        await Promise.all(cssJobs);

        const loadedJs = new Set([...document.querySelectorAll('script[src]')].map((s) => s.src));
        const scripts = [...doc.querySelectorAll('script')];
        const inline = [];
        // External scripts must load in order (e.g. jQuery before DataTables).
        for (const s of scripts) {
            const src = s.getAttribute('src');
            if (!src) {
                inline.push(s.textContent);
                continue;
            }
            const url = abs(src);
            if (!loadedJs.has(url)) {
                await loadScript(url);
                loadedJs.add(url);
            }
        }
        return inline;
    }

    function runInlineScripts(sources) {
        sources.forEach((code) => {
            if (!code.trim()) return;
            const script = document.createElement('script');
            script.textContent = code;
            document.body.appendChild(script);
            script.remove();
        });
    }

    async function loadContent(url, push = true) {
        const target = new URL(url, window.location.href);

        if (navController) navController.abort();
        navController = new AbortController();
        const { signal } = navController;

        document.body.classList.add('is-loading');
        try {
            const response = await fetch(target.href, { signal });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const doc = new DOMParser().parseFromString(await response.text(), 'text/html');

            // Pages without the admin layout (login, register...) need a real load.
            if (!doc.querySelector('.admin-content') || !document.querySelector('.admin-content')) {
                window.location.href = target.href;
                return;
            }

            const inlineScripts = await syncAssets(doc, target.href);
            if (signal.aborted) return;

            // Update the URL *before* swapping so relative src/href in the
            // new markup resolve against the new page location.
            if (push) window.history.pushState({ url: target.href }, doc.title, target.href);

            document.querySelectorAll('.tooltip, .popover').forEach((el) => el.remove());
            closeMobileSidebar();

            LAYOUT_PARTS.forEach((selector) => {
                const next = doc.querySelector(selector);
                const current = document.querySelector(selector);
                if (next && current) current.replaceWith(document.importNode(next, true));
            });

            document.title = doc.title;
            initLayout();
            runInlineScripts(inlineScripts);

            if (push) window.scrollTo(0, 0);
        } catch (error) {
            if (error.name === 'AbortError') return;
            window.location.href = target.href;
        } finally {
            if (!signal.aborted) document.body.classList.remove('is-loading');
        }
    }

    function shouldHandleLink(link, e) {
        if (e.defaultPrevented || e.button !== 0) return false;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
        if (link.hasAttribute('download') || link.hasAttribute('data-bs-toggle')) return false;
        if (link.hasAttribute('data-no-spa')) return false;

        const targetAttr = link.getAttribute('target');
        if (targetAttr && targetAttr !== '_self') return false;

        const href = link.getAttribute('href');
        if (!href || href.startsWith('#')) return false;

        let url;
        try { url = new URL(href, window.location.href); } catch (err) { return false; }
        if (url.origin !== window.location.origin) return false;
        if (url.protocol === 'file:') return false; // fetch() is blocked on file://

        return url.pathname.endsWith('.html') || url.pathname.endsWith('/');
    }

    /* ------------------------------------------------------------------
     * Delete confirmation
     * ------------------------------------------------------------------ */
    function confirmDelete() {
        if (typeof Swal === 'undefined') {
            window.confirm("Are you sure? You won't be able to revert this!");
            return;
        }
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            customClass: {
                confirmButton: 'btn btn-primary me-2',
                cancelButton: 'btn btn-danger'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: 'Deleted!',
                    text: 'Your file has been deleted.',
                    icon: 'success',
                    customClass: { confirmButton: 'btn btn-primary' },
                    buttonsStyling: false
                });
            }
        });
    }

    /* ------------------------------------------------------------------
     * Global listeners (registered once)
     * ------------------------------------------------------------------ */
    document.addEventListener('DOMContentLoaded', () => {
        initLayout();
        window.history.replaceState({ url: window.location.href }, document.title, window.location.href);
    });

    document.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.btn-delete');
        if (deleteBtn) {
            e.preventDefault();
            confirmDelete();
            return;
        }

        const link = e.target.closest('a[href]');
        if (link && shouldHandleLink(link, e)) {
            e.preventDefault();
            loadContent(link.href);
        }
    });

    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.url) loadContent(e.state.url, false);
    });

    document.addEventListener('fullscreenchange', updateFullscreenIcon);

    // Follow the OS theme while the user hasn't picked one explicitly.
    if (darkQuery && darkQuery.addEventListener) {
        darkQuery.addEventListener('change', (e) => {
            if (!storage.get(THEME_KEY)) setTheme(e.matches ? 'dark' : 'light', false);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileSidebar();
    });

    window.addEventListener('resize', () => {
        if (resizeFrame) return;
        resizeFrame = window.requestAnimationFrame(() => {
            resizeFrame = 0;
            if (!isMobile()) {
                const overlay = document.querySelector('.sidebar-overlay');
                if (overlay) overlay.classList.remove('show');
            }
            applyCollapsedState();
        });
    });

    // Public API
    window.Admindek = { initLayout, loadContent, setTheme };
})();
