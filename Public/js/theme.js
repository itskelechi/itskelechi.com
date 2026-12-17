function detectTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
}


function toggleMode(mode) {
    const theme = document.getElementById("theme");
    const themeFolders = {
        light: {
            folder: "LightMode",
            css: "style.css"
        },
        dark: {
            folder: "DarkMode",
            css: "gothStyle.css"
        },
        // arte: {
        //     folder: "ArteMode",
        //     css: "arteStyle.css"
        // },
        // punk: {
        //     folder: "PunkMode",
        //     css: "punkStyle.css"
        // }
    };
    const { folder, css } = themeFolders[mode];
    theme.href = `/css/${css}`;

    document.documentElement.dataset.mode = mode;
    document.documentElement.dataset.theme = mode;

    //update mode toggle button
    document.querySelectorAll("[data-mode-button]").forEach(button => {
        const isActive = button.dataset.modeButton === mode;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });

    localStorage.setItem('theme', mode);
    
    //update mode
    document.querySelectorAll("[data-theme-image]").forEach(img => {
        const relPath = img.dataset.relativePath;
        if (!relPath) return;
        img.src = `/SiteImages/${folder}/${relPath}`
    });

    document.querySelectorAll("[data-theme-prj-image]").forEach(img => {
        const relPath = img.dataset.relativePath;
        if (!relPath) return;
        img.src = `/SiteImages/portfolio/projects/${folder}/${relPath}`
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const currTheme = savedTheme || detectTheme();
    console.log("Current Theme: "+currTheme)
    toggleMode(currTheme);
});