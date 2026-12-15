var year = new Date().getFullYear();
var copy = document.getElementById('copyright')
copy.innerHTML = `&copy; ${year} Kelechi Ariwodo. All Rights Reserved.`;

var lastUpdated = document.lastModified;
var dateTime = lastUpdated.split(' ');
var date = dateTime[0];

var time = formatTime(lastUpdated);

var element = document.getElementById("last");
element.innerHTML = "<smaller>Last Updated: <p>"+ time + "</p> </smaller><p>"+ date;

function formatTime(d) {
    const date = new Date (d);
    console.log (date);

    const hours = date.getHours();
    const AMPM = hours >= 12? 'PM' : 'AM';
    const after12 = hours % 12 || 12;
    const mins = date.getMinutes().toString().padStart(2,'0');

    console.log(`Date: ${after12}:${mins} ${AMPM}`)
    return `${after12}:${mins} ${AMPM}`
}

function detectTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
}


function toggleMode(mode) {
    const theme = document.getElementById("theme");

    const light = document.getElementById('viewLightMode');
    const dark = document.getElementById('viewDarkMode');
    const arte = document.getElementById('viewArteMode');

    const themeFolders = {
        light: {
            folder: "LightMode",
            css: "style.css"
        },
        dark: {
            folder: "DarkMode",
            css: "gothStyle.css"
        },
        arte: {
            folder: "ArteMode",
            css: "arteStyle.css"
        },
        punk: {
            folder: "PunkMode",
            css: "punkStyle.css"
        }
    };
    const { folder, css } = themeFolders[mode];
    theme.href = `/css/${css}`;

    document.documentElement.dataset.mode = mode;
    document.documentElement.dataset.theme = mode;

    //update mode toggle button
    if (mode === 'light') {
        light.classList.add('active');
        document.documentElement.dataset.theme = 'light';
        dark.classList.remove('active');
        arte.classList.remove('active');
    } else if (mode === 'dark') {
        dark.classList.add('active')
        document.documentElement.dataset.theme = 'dark';
        light.classList.remove('active');
        arte.classList.remove('active');
    } else if (mode === 'arte') {
        arte.classList.add('active')
        document.documentElement.dataset.theme = 'arte';
        dark.classList.remove('active');
        light.classList.remove('active');
    }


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
    toggleMode(savedTheme || detectTheme());
});