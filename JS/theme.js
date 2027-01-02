// Dark mode. Your choice is remembered; first visit follows the device setting.
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
root.classList.toggle('dark', saved ? saved === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches);

document.addEventListener('click', (event) => {
    if (!event.target.closest('.theme-toggle')) return;
    const theme = root.classList.toggle('dark') ? 'dark' : 'light';
    try { localStorage.setItem('theme', theme); } catch (e) {}
});
