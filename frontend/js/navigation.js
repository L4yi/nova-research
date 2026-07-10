// Shared Navigation and Theme Management
document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Management Sync
    const theme = localStorage.getItem('nova-theme') || 'light';
    applyTheme(theme);

    // Sync theme options panel selectors if they exist on the current page
    const themeOptions = document.querySelectorAll('.theme-option');
    if (themeOptions.length > 0) {
        themeOptions.forEach(opt => {
            opt.classList.remove('active');
            if (opt.getAttribute('data-theme-val') === theme) {
                opt.classList.add('active');
            }
            opt.addEventListener('click', () => {
                const val = opt.getAttribute('data-theme-val');
                themeOptions.forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                localStorage.setItem('nova-theme', val);
                applyTheme(val);
                showToast(`Theme changed to ${val}`);
            });
        });
    }

    // Toggle via Header Icon Button
    const headerToggleBtn = document.getElementById('theme-toggle');
    if (headerToggleBtn) {
        headerToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const target = current === 'dark' ? 'light' : 'dark';
            localStorage.setItem('nova-theme', target);
            applyTheme(target);
            
            // Re-sync appearance selectors if they are on settings page
            if (themeOptions.length > 0) {
                themeOptions.forEach(opt => {
                    opt.classList.remove('active');
                    if (opt.getAttribute('data-theme-val') === target) {
                        opt.classList.add('active');
                    }
                });
            }
            showToast(`Theme changed to ${target}`);
        });
    }

    function applyTheme(themeVal) {
        const html = document.documentElement;
        const icon = document.getElementById('theme-icon');
        
        let actualTheme = themeVal;
        if (themeVal === 'auto') {
            actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        
        html.setAttribute('data-theme', actualTheme);
        
        if (icon) {
            if (actualTheme === 'dark') {
                icon.setAttribute('data-lucide', 'sun');
            } else {
                icon.setAttribute('data-lucide', 'moon');
            }
            if (window.lucide) lucide.createIcons();
        }
    }

    // OS preference change hook
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        const currentStored = localStorage.getItem('nova-theme');
        if (currentStored === 'auto') {
            applyTheme('auto');
        }
    });

    // 2. Active Sidebar Nav Matching
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);
    
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-item');
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if (page === href) {
            link.classList.add('active');
        } else if (page === '' && href === 'index.html') {
            link.classList.add('active');
        } else if (page.startsWith('settings') && href === 'settings.html') {
            link.classList.add('active');
        }
    });

    // 3. Lucide icons loader
    if (window.lucide) {
        lucide.createIcons();
    }

    // Helper Toast
    function showToast(message) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast toast-success';
        toast.innerHTML = `
            <i data-lucide="check-circle-2"></i>
            <span class="toast-message">${message}</span>
        `;
        document.body.appendChild(toast);

        if (window.lucide) lucide.createIcons();

        setTimeout(() => {
            toast.style.animation = 'slideUp 0.3s reverse forwards';
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }
});
