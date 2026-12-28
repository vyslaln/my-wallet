// theme: switch between light and dark mode
const lightThemeButton = document.getElementById('light-theme-button');
const darkThemeButton = document.getElementById('dark-theme-button');
const root = document.documentElement;

lightThemeButton.addEventListener('click', () => {
    root.classList.remove('dark');
});

darkThemeButton.addEventListener('click', () => {
    root.classList.add('dark');
});