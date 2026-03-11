 const headerEL = document.querySelector('.header');
let headerTimer;
function hideHeader() {
    headerEL.classList.add('hidden');
}
function showHeader() {
    headerEL.classList.remove('hidden');
}
document.addEventListener('mousemove', e => {
    if (e.clientY < 80) {
        showHeader();
    } else {
        clearTimeout(headerTimer);
        headerTimer = setTimeout(hideHeader, 900);
    }
});
document.addEventListener('touchstart', e => {
    if (e.touches[0].clientY < 80) showHeader();
});