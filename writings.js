// Separate views keep the original calendar month and diary position intact.
const writingList = document.querySelector(".writings-page");
const longreadPage = document.querySelector(".longread-page");
function setWritingView(page, visible) {
    page.inert = !visible;
    page.classList.toggle("show", visible);
}
function openWritingList() {
    cancelPageTurn();
    setWritingView(calendarPage, false);
    setWritingView(diaryPage, false);
    setWritingView(longreadPage, false);
    setWritingView(writingList, true);
}
document.querySelector(".writings-entry").addEventListener("click", openWritingList);
document.querySelector(".writings-back").addEventListener("click", function () {
    restoreCalendar();
    setWritingView(writingList, false);
    setWritingView(longreadPage, false);
    document.querySelector(".writings-entry").focus({preventScroll:true});
});
document.querySelector(".longread-back").addEventListener("click", function () {
    openWritingList();
    document.querySelector(".writings-grid button").focus({preventScroll:true});
});
articles.forEach(function (article, index) {
    const button = document.createElement("button");
    button.className = "writing-card";
    button.type = "button";
    const number = document.createElement("span");
    number.textContent = String(index + 1).padStart(2,"0");
    const title = document.createElement("strong");
    title.textContent = article.title;
    const status = document.createElement("small");
    status.textContent = article.draft ? "待收录 · 查看阅读模板 ↗" : "阅读全文 ↗";
    button.append(number,title,status);
    button.addEventListener("click", function () {
        longreadPage.querySelector("h2").textContent = article.title;
        const body = longreadPage.querySelector(".longread-content");
        body.replaceChildren();
        if (!article.paragraphs.length) {
            const note = document.createElement("p");
            note.className = "article-placeholder";
            note.textContent = "正文尚未收录。这里为长文章保留完整的阅读空间，等你把文字带来。";
            body.appendChild(note);
        } else article.paragraphs.forEach(function (text) {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            body.appendChild(paragraph);
        });
        longreadPage.scrollTop = 0;
        setWritingView(writingList,false);
        setWritingView(longreadPage,true);
        longreadPage.querySelector("h2").focus({preventScroll:true});
    });
    document.querySelector(".writings-grid").appendChild(button);
});
