// theme: switch between light and dark mode
const lightThemeButton = document.getElementById('light-theme-button');
const darkThemeButton = document.getElementById('dark-theme-button');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');

if(savedTheme === "dark" ){
    root.classList.add('dark');
}

lightThemeButton.addEventListener('click', () => {
    root.classList.remove('dark');
    localStorage.setItem("theme", "light"); 
});

darkThemeButton.addEventListener('click', () => {
    root.classList.add('dark');
    localStorage.setItem("theme", "dark");
});