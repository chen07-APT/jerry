// ==========================================
// Jerry · Website Logic
// ==========================================


// ---------- 页面元素 ----------

const openButton =
    document.querySelector(".open-button");

const home =
    document.querySelector(".home");

const calendarPage =
    document.querySelector(".calendar-page");

const daysContainer =
    document.querySelector(".days");

const currentMonthTitle =
    document.querySelector(".current-month");

const currentYearTitle =
    document.querySelector(".current-year");

const prevMonthButton =
    document.querySelector(".prev-month");

const nextMonthButton =
    document.querySelector(".next-month");

const diaryPage =
    document.querySelector(".diary-page");

const backButton =
    document.querySelector(".back-button");

const diaryDate =
    document.querySelector(".diary-date");

const diaryTitle =
    document.querySelector(".diary-title");

const diaryContent =
    document.querySelector(".diary-content");


// ==========================================
// 当前月份
// October = 9
// ==========================================

let currentYear = 2026;
let currentMonth = 9;
let currentDiaryKey = null;


// ==========================================
// 月份名称
// ==========================================

const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];


// ==========================================
// Jerry 的起点
// ==========================================

const jerryBeginning =
    new Date(
        "2026-10-06T00:00:00"
    );


// ==========================================
// OPEN
// ==========================================

openButton.addEventListener(
    "click",
    function () {

        home.inert = true;
        home.classList.add("leave");


        setTimeout(
            function () {

                home.style.display =
                    "none";


                window.scrollTo(0, 0);
                renderCalendar();
                calendarPage.inert = false;

                calendarPage.inert = false;
                calendarPage.classList.add(
                    "show"
                );

            },
            800
        );

    }
);


// ==========================================
// 生成日历
// ==========================================

function renderCalendar() {
    // The classic edition has no lyric module; its appearance stays unchanged.
    if (typeof updateArchiveNotes === "function") {
        updateArchiveNotes(currentYear, currentMonth);
    }


    daysContainer.innerHTML =
        "";


    currentMonthTitle.textContent =
        monthNames[currentMonth];


    currentYearTitle.textContent =
        currentYear;


    // 本月第一天星期几

    const firstDay =
        new Date(
            currentYear,
            currentMonth,
            1
        ).getDay();


    // 本月总天数

    const totalDays =
        new Date(
            currentYear,
            currentMonth + 1,
            0
        ).getDate();


    // ======================================
    // 月初空白
    // ======================================

    for (
        let i = 0;
        i < firstDay;
        i++
    ) {

        const emptyDay =
            document.createElement(
                "span"
            );


        daysContainer.appendChild(
            emptyDay
        );

    }


    // ======================================
    // 日期
    // ======================================

    for (
        let dayNumber = 1;
        dayNumber <= totalDays;
        dayNumber++
    ) {


        const day =
            document.createElement(
                "span"
            );


        day.textContent =
            dayNumber;


        const formattedMonth =
            String(
                currentMonth + 1
            ).padStart(
                2,
                "0"
            );


        const formattedDay =
            String(
                dayNumber
            ).padStart(
                2,
                "0"
            );


        const dateKey =
            `${currentYear}-${formattedMonth}-${formattedDay}`;


        const thisDate =
            new Date(
                dateKey +
                "T00:00:00"
            );


        // ==================================
        // Jerry 以前
        // ==================================

        if (
            thisDate <
            jerryBeginning
        ) {

            day.classList.add(
                "before-jerry"
            );

        }


        // ==================================
        // 检查日记
        // ==================================

        if (
            typeof diaries !==
            "undefined"
            &&
            diaries[dateKey]
        ) {


            const diary =
                diaries[dateKey];


            const isPlaceholder =
                diary.content.includes(
                    "今日内容待填写。"
                );


            if (
                !isPlaceholder
            ) {


                day.classList.add(
                    "diary-day"
                );


                day.setAttribute("role", "button");
                day.tabIndex = 0;
                day.setAttribute("aria-label", `${dateKey} · ${diary.title}`);
                day.addEventListener("keydown", function (event) {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        if (!pageTurnBusy) openDiary(dateKey);
                    }
                });

                // 起点

                if (
                    dateKey ===
                    "2026-10-06"
                ) {

                    day.classList.add(
                        "first-day"
                    );

                }


                day.addEventListener(
                    "click",
                    function () {

                        if (!pageTurnBusy) openDiary(dateKey);

                    }
                );

            }

        }


        daysContainer.appendChild(
            day
        );

    }

}


// ==========================================
// 上个月
// ==========================================

prevMonthButton.addEventListener("click", function () {
    turnMonth(-1);
});
nextMonthButton.addEventListener("click", function () {
    turnMonth(1);
});

function turnMonth(direction) {
    const surfaces = [
        document.querySelector(".month-title"),
        document.querySelector(".calendar"),
        document.querySelector(".archive-inscription"),
        document.querySelector(".calendar-note")
    ].filter(Boolean);
    animatePageTurn(surfaces, direction, calendarPage, function () {
        currentMonth += direction;
        if (currentMonth < 0) { currentMonth = 11; currentYear--; }
        if (currentMonth > 11) { currentMonth = 0; currentYear++; }
        renderCalendar();
    });
}


// ==========================================
// 打开日记
// ==========================================

function openDiary(
    dateKey
) {


    const diary = diaries[dateKey];
    if (!diary || diary.content.includes("今日内容待填写。")) return;
    const switchingEntry = diaryPage.classList.contains("show");
    currentDiaryKey = dateKey;
    updateDiaryNavigation();
    diaryPage.scrollTop = 0;
    calendarPage.inert = true;


    const date =
        new Date(
            dateKey +
            "T00:00:00"
        );


    // BACK returns to the month of the diary currently being read.
    currentYear = date.getFullYear();
    currentMonth = date.getMonth();

    const formattedDate =
        date
            .toLocaleDateString(
                "en-US",
                {
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                }
            )
            .toUpperCase();


    diaryDate.textContent =
        formattedDate;


    diaryTitle.textContent =
        diary.title;
    if (typeof updateEntryNotes === "function") {
        updateEntryNotes(dateKey);
    }


    diaryContent.innerHTML =
        "";


    const paragraphs =
        diary.content
            .trim()
            .split("\n")
            .filter(
                function (
                    paragraph
                ) {

                    return (
                        paragraph
                            .trim()
                        !== ""
                    );

                }
            );


    paragraphs.forEach(
        function (
            paragraph
        ) {


            const p =
                document.createElement(
                    "p"
                );


            p.textContent =
                paragraph.trim();


            const paragraphIndex = diaryContent.children.length;
            if (diary.essayParagraphs && paragraphIndex >= diary.essayParagraphs[0] && paragraphIndex < diary.essayParagraphs[1]) {
                p.classList.add("diary-essay");
            }

            diaryContent.appendChild(
                p
            );

        }
    );


    calendarPage.classList.remove(
        "show"
    );


    if (switchingEntry) {
        diaryPage.scrollTop = 0;
        diaryTitle.focus({ preventScroll: true });
        return;
    }

    diaryPage.inert = false;
    diaryPage.classList.add("show");

}


// ==========================================
// BACK
// ==========================================

backButton.addEventListener("click", restoreCalendar);

function cancelPageTurn() {
    pageTurnEpoch++;
    pageTurnAnimations.forEach(function (animation) { animation.cancel(); });
    pageTurnAnimations.clear();
    pageTurnBusy = false;
    calendarPage.removeAttribute("aria-busy");
    diaryPage.removeAttribute("aria-busy");
}
function restoreCalendar() {
    cancelPageTurn();
    try { renderCalendar(); }
    finally {
        calendarPage.inert = false;
        calendarPage.classList.add("show");
        diaryPage.inert = true;
        diaryPage.classList.remove("show");
    }
}

// ==========================================
// Opening runs once per page load, never on navigation.
// ==========================================
const intro = document.querySelector(".intro-screen");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let introSkipped = false;
// Physical SVG lengths avoid normalized dash differences in mobile renderers.
document.querySelectorAll(".signature path").forEach(function (path) {
    const length = path.getTotalLength();
    path.removeAttribute("pathLength");
    path.style.setProperty("--pen-length", String(length));
});
function startIntroExit() {
    if (intro.hidden || intro.classList.contains("intro-exiting")) return;
    beginIntroReveal();
    intro.classList.add("intro-exiting");
}

function beginIntroReveal() {
    if (!intro.hidden) document.body.classList.add("intro-revealing");
}
function finishIntro() {
    if (intro.hidden) return;
    intro.hidden = true;
    home.inert = false;
    document.body.classList.add("intro-finished");
    if (introSkipped) openButton.focus({ preventScroll: true });
}
intro.addEventListener("animationstart", function (event) {
    if (event.target === intro && event.animationName === "introExit") beginIntroReveal();
});
intro.addEventListener("animationend", function (event) {
    if (event.target === intro && event.animationName === "introExit") finishIntro();
});
document.querySelector(".intro-skip").addEventListener("click", function () {
    introSkipped = true;
    if (reducedMotion.matches) finishIntro();
    else {
        beginIntroReveal();
        intro.classList.add("intro-skipped");
    }
});
if (reducedMotion.matches) finishIntro();
reducedMotion.addEventListener("change", function (event) {
    if (event.matches) finishIntro();
});
// Fallback when a browser suppresses animation events.
// Wait for every stroke, then hold the complete dedication before fading.
const penAnimations = Array.from(document.querySelectorAll(".signature path"))
    .flatMap(function (path) { return path.getAnimations(); });
Promise.all(penAnimations.map(function (animation) {
    return animation.finished.catch(function () {});
})).then(function () {
    if (!intro.hidden && !introSkipped) setTimeout(startIntroExit, 1000);
});
setTimeout(startIntroExit, 20000);

// Return to the cover without replaying the opening.
const coverButton = document.createElement("button");
coverButton.className = "calendar-home";
coverButton.textContent = "← COVER";
calendarPage.appendChild(coverButton);
coverButton.addEventListener("click", function () {
    if (pageTurnBusy) return;
    calendarPage.classList.remove("show");
    calendarPage.inert = true;
    home.style.display = "block";
    home.inert = false;
    requestAnimationFrame(function () { home.classList.remove("leave"); });
    window.scrollTo(0, 0);
    openButton.focus({ preventScroll: true });
});

// ==========================================
// Read the previous / next completed entry.
// No placeholder dates; no wrapping at either end.
// ==========================================
function completedDiaryDates() {
    return Object.keys(diaries).filter(function (key) {
        const content = diaries[key].content;
        return typeof content === "string" && content.trim() !== "" &&
            !content.includes("今日内容待填写。");
    }).sort();
}

function updateDiaryNavigation() {
    const previous = document.querySelector(".entry-previous");
    const next = document.querySelector(".entry-next");
    if (!previous || !next) return; // Original comparison page has no new controls.
    const dates = completedDiaryDates();
    const index = dates.indexOf(currentDiaryKey);
    const previousDate = dates[index - 1];
    const nextDate = dates[index + 1];
    previous.disabled = !previousDate;
    next.disabled = !nextDate;
    previous.textContent = previousDate ? "← 上一篇 · " + previousDate : "← 已到第一篇";
    next.textContent = nextDate ? "下一篇 · " + nextDate + " →" : "已到最后一篇 →";
}

function moveDiary(direction) {
    const dates = completedDiaryDates();
    const index = dates.indexOf(currentDiaryKey);
    if (index < 0) return;
    const destination = dates[index + direction];
    if (destination) {
        animatePageTurn([document.querySelector(".diary")], direction, diaryPage, function () {
            openDiary(destination);
        });
    }
}

document.querySelector(".entry-previous")?.addEventListener("click", function () {
    moveDiary(-1);
});
document.querySelector(".entry-next")?.addEventListener("click", function () {
    moveDiary(1);
});

// ==========================================
// Page turns: old sheet recedes, new sheet settles.
// Background and navigation stay still. Ignore repeated taps during a turn.
// ==========================================
let pageTurnBusy = false;
let pageTurnEpoch = 0;
const pageTurnAnimations = new Set();
async function animatePageTurn(surfaces, direction, page, update) {
    if (pageTurnBusy) return;
    if (reducedMotion.matches || !document.querySelector(".storybook-cover") ||
        !surfaces[0] || typeof surfaces[0].animate !== "function") {
        update();
        return;
    }
    const turnEpoch = ++pageTurnEpoch;
    pageTurnBusy = true;
    page.setAttribute("aria-busy", "true");
    const narrow = window.matchMedia("(max-width: 600px)").matches;
    const angle = narrow ? 4 : 7;
    const travel = narrow ? 8 : 16;
    let updated = false;
    const active = [];
    function play(frames, duration) {
        return Promise.all(surfaces.map(function (surface) {
            const animation = surface.animate(frames, {
                duration: duration,
                easing: "cubic-bezier(.22,.61,.36,1)",
                fill: "both"
            });
            active.push(animation);
            pageTurnAnimations.add(animation);
            return animation.finished.catch(function () {});
        }));
    }
    try {
        await play([
            { opacity: 1, transform: "perspective(1200px) rotateY(0deg) translateX(0)", filter: "brightness(1)" },
            { opacity: 0, transform: `perspective(1200px) rotateY(${-direction * angle}deg) translateX(${-direction * travel}px)`, filter: "brightness(.72)" }
        ], 170);
        if (turnEpoch !== pageTurnEpoch) return;
        updated = true;
        update();
        active.forEach(function (animation) { animation.cancel(); pageTurnAnimations.delete(animation); });
        active.length = 0;
        await play([
            { opacity: 0, transform: `perspective(1200px) rotateY(${direction * angle}deg) translateX(${direction * travel}px)`, filter: "brightness(.82)" },
            { opacity: 1, transform: "perspective(1200px) rotateY(0deg) translateX(0)", filter: "brightness(1)" }
        ], 280);
    } finally {
        active.forEach(function (animation) { animation.cancel(); pageTurnAnimations.delete(animation); });
        active.forEach(function (animation) { pageTurnAnimations.delete(animation); });
        if (turnEpoch === pageTurnEpoch) {
            if (!updated) update();
            page.removeAttribute("aria-busy");
            pageTurnBusy = false;
        }
    }
}
