// ==========================================
// Jerry · Website Logic
// ==========================================


// ---------- 页面元素 ----------

const openButton = document.querySelector(".open-button");
const home = document.querySelector(".home");

const calendarPage = document.querySelector(".calendar-page");
const daysContainer = document.querySelector(".days");

const currentMonthTitle = document.querySelector(".current-month");
const currentYearTitle = document.querySelector(".current-year");

const prevMonthButton = document.querySelector(".prev-month");
const nextMonthButton = document.querySelector(".next-month");

const diaryPage = document.querySelector(".diary-page");
const backButton = document.querySelector(".back-button");

const diaryDate = document.querySelector(".diary-date");
const diaryTitle = document.querySelector(".diary-title");
const diaryContent = document.querySelector(".diary-content");


// ==========================================
// 当前显示月份
//
// JavaScript 中月份从 0 开始：
// January = 0
// February = 1
// ...
// October = 9
// ==========================================

let currentYear = 2026;
let currentMonth = 9;


// ==========================================
// 月份英文名称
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

const jerryBeginning = new Date("2026-10-06T00:00:00");


// ==========================================
// OPEN
// 首页 → 日历
// ==========================================

openButton.addEventListener("click", function () {

    // 首页开始淡出
    home.classList.add("leave");


    setTimeout(function () {

        // 隐藏首页
        home.style.display = "none";


        // 自动生成当前月份
        renderCalendar();


        // 显示日历
        calendarPage.classList.add("show");

    }, 800);

});


// ==========================================
// 自动生成日历
// ==========================================

function renderCalendar() {

    // 清空上一个月份
    daysContainer.innerHTML = "";


    // ---------- 显示月份和年份 ----------

    currentMonthTitle.textContent =
        monthNames[currentMonth];

    currentYearTitle.textContent =
        currentYear;


    // ======================================
    // 计算这个月第一天是星期几
    // ======================================

    const firstDay = new Date(
        currentYear,
        currentMonth,
        1
    ).getDay();


    // ======================================
    // 计算这个月一共有多少天
    // ======================================

    const totalDays = new Date(
        currentYear,
        currentMonth + 1,
        0
    ).getDate();


    // ======================================
    // 月初空白格
    // ======================================

    for (let i = 0; i < firstDay; i++) {

        const emptyDay =
            document.createElement("span");

        daysContainer.appendChild(emptyDay);

    }


    // ======================================
    // 创建这个月的每一天
    // ======================================

    for (
        let dayNumber = 1;
        dayNumber <= totalDays;
        dayNumber++
    ) {

        // 创建日期
        const day =
            document.createElement("span");


        // 显示数字
        day.textContent = dayNumber;


        // ==================================
        // 把月份变成两位数字
        //
        // 9 → 09
        // 10 → 10
        // ==================================

        const formattedMonth =
            String(currentMonth + 1)
                .padStart(2, "0");


        // ==================================
        // 把日期变成两位数字
        //
        // 6 → 06
        // 15 → 15
        // ==================================

        const formattedDay =
            String(dayNumber)
                .padStart(2, "0");


        // ==================================
        // 组合完整日期
        //
        // 例如：
        // 2026-10-06
        // ==================================

        const dateKey =
            `${currentYear}-${formattedMonth}-${formattedDay}`;


        // 当前这个日期
        const thisDate =
            new Date(dateKey + "T00:00:00");


        // ==================================
        // Jerry 出现以前的日期
        // 变得更暗
        // ==================================

        if (thisDate < jerryBeginning) {

            day.classList.add("before-jerry");

        }


        // ==================================
        // 检查这一天是否存在于 diaries.js
        // ==================================

        if (diaries[dateKey]) {

            const diary = diaries[dateKey];


            // ==================================
            // 判断这一天是不是“待填写模板”
            //
            // 如果正文里还有：
            //
            // 今日内容待填写。
            //
            // 那么就认为这一天还没有真正写。
            // ==================================

            const isPlaceholder =
                diary.content.includes(
                    "今日内容待填写。"
                );


            // ==================================
            // 只有真正写完的日记
            // 才会点亮日期
            // ==================================

            if (!isPlaceholder) {

                day.classList.add("diary-day");


                // ==============================
                // 10 月 6 日
                // Jerry 故事真正开始的地方
                // ==============================

                if (dateKey === "2026-10-06") {

                    day.classList.add("first-day");

                }


                // ==============================
                // 点击日期
                // 打开对应日记
                // ==============================

                day.addEventListener(
                    "click",
                    function () {

                        openDiary(dateKey);

                    }
                );

            }

        }


        // 最后把这一天加入日历
        daysContainer.appendChild(day);

    }

}


// ==========================================
// 上一个月
// ==========================================

prevMonthButton.addEventListener(
    "click",
    function () {

        currentMonth--;


        // 如果从 January 再往前
        // 就进入上一年的 December

        if (currentMonth < 0) {

            currentMonth = 11;

            currentYear--;

        }


        // 重新生成日历
        renderCalendar();

    }
);


// ==========================================
// 下一个月
// ==========================================

nextMonthButton.addEventListener(
    "click",
    function () {

        currentMonth++;


        // 如果从 December 再往后
        // 就进入下一年的 January

        if (currentMonth > 11) {

            currentMonth = 0;

            currentYear++;

        }


        // 重新生成日历
        renderCalendar();

    }
);


// ==========================================
// 打开某一天的日记
// ==========================================

function openDiary(dateKey) {

    // 获取这一天的日记
    const diary = diaries[dateKey];


    // ======================================
    // 把日期转换成英文
    //
    // 例如：
    // OCTOBER 06, 2026
    // ======================================

    const date =
        new Date(dateKey + "T00:00:00");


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


    // 显示日期
    diaryDate.textContent =
        formattedDate;


    // 显示标题
    diaryTitle.textContent =
        diary.title;


    // ======================================
    // 清空上一篇文章
    // ======================================

    diaryContent.innerHTML = "";


    // ======================================
    // 按照换行拆分正文
    // ======================================

    const paragraphs =
        diary.content
            .trim()
            .split("\n")
            .filter(function (paragraph) {

                return paragraph.trim() !== "";

            });


    // ======================================
    // 自动把每一段变成 <p>
    // ======================================

    paragraphs.forEach(
        function (paragraph) {

            const p =
                document.createElement("p");


            p.textContent =
                paragraph.trim();


            diaryContent.appendChild(p);

        }
    );


    // ======================================
    // 日历淡出
    // ======================================

    calendarPage.classList.remove("show");


    // ======================================
    // 日记出现
    // ======================================

    setTimeout(function () {

        diaryPage.classList.add("show");

    }, 500);

}


// ==========================================
// BACK
// 日记 → 日历
// ==========================================

backButton.addEventListener(
    "click",
    function () {

        // 日记淡出
        diaryPage.classList.remove("show");


        setTimeout(function () {

            // 日历重新出现
            calendarPage.classList.add("show");

        }, 500);

    }
);