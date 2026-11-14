// ==========================================
// Jerry · Selected lyric fragments
// All words come from the lyrics you supplied.
// Same month / date always shows the same selection.
// Edit these lists without changing diaries.js.
// ==========================================

// January → December. Two fragments per calendar, never a wall of lyrics.
const archiveLyrics = [
    ["I'm so in love\nthat I might stop breathing", "We were somewhere else", "drift"],
    ["You were the one\nthat I loved", "Don't need another metaphor, it's simple enough", "fold"],
    ["Dreams of your hair\nand your stare", "I was taken by the view", "orbit"],
    ["Sit quiet by my side\nin the shade", "Like we were somewhere else", "drift"],
    ["Drew a map\non your bedroom ceiling", "I wanna transport you", "fold"],
    ["And I felt you\nand I held you for a while", "It hits different 'cause it's you", "orbit"],
    ["Like we were\nin Paris", "My love, we were in Paris", "drift"],
    ["In the good in the world,\nyou once believed in me", "Bet I could still melt your world", "fold"],
    ["A wrinkle in time\nlike the crease by your eyes", "I was taken by the view", "orbit"],
    ["Romance is not dead\nif you keep it just yours", "It hits different 'cause it's you", "orbit"],
    ["Sit quiet by my side\nin the shade", "We were somewhere else", "fold"],
    ["Let the only flashing lights\nbe the tower at midnight", "My love, we were in Paris", "drift"]
];

// A sequence of marginal notes, counted from October 6, 2026.
const entryLyrics = [
    ["It hits different\n'cause it's you", "I was taken by the view"],
    ["Sit quiet by my side\nin the shade", "Like we were somewhere else"],
    ["I'm so in love\nthat I might stop breathing", "We were somewhere else"],
    ["You were the one\nthat I loved", "Don't need another metaphor, it's simple enough"],
    ["Drew a map\non your bedroom ceiling", "Like we were in Paris"],
    ["A wrinkle in time\nlike the crease by your eyes", "And I felt you and I held you for a while"],
    ["I wanna transport you", "To somewhere the culture's clever"],
    ["Romance is not dead\nif you keep it just yours", "Privacy sign on the door"],
    ["Dreams of your hair\nand your stare", "Bet I could still melt your world"],
    ["Confess my truth in\nswooping, sloping, cursive letters", "It hits different this time"],
    ["I was taken\nby the view", "Like we were somewhere else"],
    ["And I felt you\nand I held you for a while", "It hits different 'cause it's you"],
    ["In the good in the world,\nyou once believed in me", "My love, we were in Paris"],
    ["Let the only flashing lights\nbe the tower at midnight", "We were somewhere else"],
    ["I wanna brainwash you\ninto loving me forever", "Romance is not dead if you keep it just yours"],
    ["Like we were\nin Paris", "I was taken by the view"],
    ["It hits different\nthis time", "'Cause it's you"],
    ["Swooping, sloping,\ncursive letters", "Confess my truth in"],
    ["My love,\nwe were in Paris", "Yes, we were somewhere else"],
    ["Sit quiet by my side", "And not the kind that's thrown"]
];

function updateArchiveLyrics(year, month) {
    const note = document.querySelector(".archive-inscription");
    if (!note) return;
    const [quote, whisper, treatment] = archiveLyrics[month];
    note.querySelector("blockquote").textContent = quote;
    note.dataset.treatment = treatment;
    document.querySelector(".calendar-note").textContent = whisper;
}

function updateEntryLyrics(dateKey) {
    const note = document.querySelector(".entry-marginalia");
    if (!note) return;
    // UTC arithmetic keeps the day number consistent through daylight-saving changes.
    const days = Math.round((Date.parse(dateKey + "T00:00:00Z") - Date.UTC(2026, 9, 6)) / 86400000);
    const index = ((days % entryLyrics.length) + entryLyrics.length) % entryLyrics.length;
    const [quote, whisper] = entryLyrics[index];
    note.querySelector("blockquote").textContent = quote;
    note.dataset.treatment = ["orbit", "fold", "drift"][index % 3];
    note.querySelector(".marginalia-mark").textContent = ["✳", "○", "+"][index % 3];
    document.querySelector(".entry-coda").textContent = whisper;
}
