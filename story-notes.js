// Original marginal notes for the storybook edition. No quotations or music references.
const seasonalNotes = [
 ["The year begins softly.\nA page waits for a day.","Even the quiet days leave a trace."],
 ["Light at the window.\nA little longer, now.","Small things, kept against the cold."],
 ["The path is changing.\nWe follow it slowly.","A new season in the margins."],
 ["Rain on the sill.\nAn unfinished sentence.","There is room for another day."],
 ["The field grows wild.\nThe pages stay open.","Nothing hurried. Nothing lost."],
 ["Long light,\nheld between pages.","The ordinary days were never empty."],
 ["A window left open.\nThe afternoon stays.","A small record of being here."],
 ["The last warm light.\nA folded corner.","Some things take time to remember."],
 ["The air turns.\nThe book goes on.","A season gathers at the edge of the page."],
 ["The light leaves early.\nSome things stay.","Some days were worth keeping."],
 ["Bare branches.\nWords that remain.","We keep the little light we have."],
 ["A house in the dusk.\nOne more page.","The year grows quiet, but not empty."]
];
function updateArchiveNotes(year, month) {
    const [note, footer] = seasonalNotes[month];
    document.querySelector('.archive-inscription blockquote').textContent = note;
    document.querySelector('.calendar-note').textContent = footer;
}
function updateEntryNotes(dateKey) {
    const fragments = ["A little of this day,\nstill here.","The small things\nwe almost missed.","Between one day\nand the next.","A sentence left\nfor another season.","An ordinary day.\nA place in the book."];
    const notes = ["Fold this day gently into the others.","There was something here worth keeping.","The page ends. The memory stays.","A small part of the world, written down.","For a moment, nothing more was needed."];
    const day = Math.round((Date.parse(dateKey+'T00:00:00Z')-Date.UTC(2026,9,6))/86400000);
    const index = ((day%fragments.length)+fragments.length)%fragments.length;
    document.querySelector('.entry-marginalia blockquote').textContent = fragments[index];
    document.querySelector('.entry-coda').textContent = notes[index];
}
document.querySelectorAll('[data-open-archive]').forEach(function (button) {
    button.addEventListener('click', function () { document.querySelector('.open-button').click(); });
});
