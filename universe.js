// Visual state only. Calendar, entries, lyrics and opening keep their existing logic.
const cosmicCalendar = document.querySelector('.calendar-page');
const cosmicDiary = document.querySelector('.diary-page');
const cosmicHome = document.querySelector('.home');
function syncCosmicBackground() {
    document.body.classList.toggle('in-archive',
        cosmicCalendar.classList.contains('show') || cosmicDiary.classList.contains('show') ||
        cosmicHome.style.display === 'none');
}
const cosmicObserver = new MutationObserver(syncCosmicBackground);
cosmicObserver.observe(cosmicCalendar, { attributes: true, attributeFilter: ['class'] });
cosmicObserver.observe(cosmicDiary, { attributes: true, attributeFilter: ['class'] });
cosmicObserver.observe(cosmicHome, { attributes: true, attributeFilter: ['style'] });
syncCosmicBackground();
