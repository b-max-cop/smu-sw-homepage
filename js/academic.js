// 학사안내 쪽: 학사일정 캘린더

// ======================================================
// 1. 학사일정 캘린더
//    - 날짜 칸마다 그날 일정을 전부 넣는다 ("+더보기" 없음, 칸이 아래로 늘어남)
//    - 달 양쪽 화살표, 아래 버튼으로 이전/다음 달
//    - 연도 고르면 그 해의 같은 달로 바로 이동
// ======================================================
const calendarState = (function () {
  const today = todayDate();
  return { year: today.getFullYear(), month: today.getMonth() }; // month: 0~11
})();

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

// 일정마다 색 번호를 하나씩 붙여서 여러 날에 걸쳐도 같은 색으로 보이게 한다
schedule.forEach(function (event, i) { event.color = i % 6; });

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

// 그 날에 걸쳐 있는 일정 전부
function eventsOn(day) {
  return schedule.filter(function (event) {
    return toDate(event.start) <= day && day <= toDate(event.end);
  });
}

function setupYearSelect() {
  const select = document.getElementById("cal-year");
  const years = schedule.flatMap(function (e) {
    return [toDate(e.start).getFullYear(), toDate(e.end).getFullYear()];
  });
  years.push(todayDate().getFullYear());
  const first = Math.min.apply(null, years) - 1;
  const last = Math.max.apply(null, years) + 1;

  for (let y = first; y <= last; y++) {
    const option = document.createElement("option");
    option.value = y;
    option.textContent = y + "년";
    select.appendChild(option);
  }

  select.addEventListener("change", function () {
    calendarState.year = Number(select.value);
    renderCalendar();
  });
}

function moveMonth(step) {
  const d = new Date(calendarState.year, calendarState.month + step, 1);
  calendarState.year = d.getFullYear();
  calendarState.month = d.getMonth();
  renderCalendar();
}

function renderCalendar() {
  const { year, month } = calendarState;
  const body = document.getElementById("cal-body");
  const select = document.getElementById("cal-year");
  const today = todayDate();

  // 고를 수 있는 연도 범위 밖으로 가면 선택 상자에 그 연도를 더한다
  if (!select.querySelector('option[value="' + year + '"]')) {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year + "년";
    const options = Array.from(select.options);
    const after = options.find(function (o) { return Number(o.value) > year; });
    select.insertBefore(option, after || null);
  }
  select.value = String(year);

  document.getElementById("cal-month").textContent = (month + 1) + "월";
  document.getElementById("cal-caption").textContent = year + "년 " + (month + 1) + "월 학사일정";

  const prev = new Date(year, month - 1, 1);
  const next = new Date(year, month + 1, 1);
  document.getElementById("cal-prev-text").textContent = "← " + (prev.getMonth() + 1) + "월";
  document.getElementById("cal-next-text").textContent = (next.getMonth() + 1) + "월 →";

  body.innerHTML = "";

  // 달력 첫 칸: 그 달 1일이 있는 주의 일요일
  const firstDay = new Date(year, month, 1);
  const start = new Date(year, month, 1 - firstDay.getDay());
  let monthHasEvent = false;

  for (let week = 0; week < 6; week++) {
    const weekStart = new Date(start.getFullYear(), start.getMonth(), start.getDate() + week * 7);
    if (week > 0 && weekStart.getMonth() !== month) break; // 다음 달로 넘어간 주는 그리지 않음

    const row = document.createElement("tr");
    for (let i = 0; i < 7; i++) {
      const day = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i);
      const inMonth = day.getMonth() === month;
      const events = eventsOn(day);

      const cell = document.createElement("td");
      cell.className = "cal-day";
      if (!inMonth) cell.classList.add("is-other");
      if (i === 0) cell.classList.add("is-sun");
      if (i === 6) cell.classList.add("is-sat");
      if (sameDay(day, today)) cell.classList.add("is-today");
      if (events.length === 0) cell.classList.add("is-empty");

      const num = document.createElement("span");
      num.className = "cal-date";
      num.textContent = day.getDate();
      cell.appendChild(num);

      // 좁은 화면(목록 모양)에서만 보이는 "월·요일" 글자
      const label = document.createElement("span");
      label.className = "cal-date-label";
      label.textContent = (day.getMonth() + 1) + "월 " + day.getDate() + "일 (" + WEEKDAYS[i] + ")";
      cell.appendChild(label);

      if (sameDay(day, today)) {
        const badge = document.createElement("span");
        badge.className = "cal-today-badge";
        badge.textContent = "오늘";
        cell.appendChild(badge);
      }

      if (events.length) {
        if (inMonth) monthHasEvent = true;
        const list = document.createElement("ul");
        list.className = "cal-events";
        events.forEach(function (event) {
          const item = document.createElement("li");
          item.className = "cal-event cal-event--" + event.color;
          item.textContent = event.title;
          if (event.start !== event.end) {
            item.title = event.title + " (" + event.start.slice(5).replace("-", "/") + " ~ " + event.end.slice(5).replace("-", "/") + ")";
          }
          list.appendChild(item);
        });
        cell.appendChild(list);
      }

      row.appendChild(cell);
    }
    body.appendChild(row);
  }

  document.getElementById("cal-empty").hidden = monthHasEvent;
}

function setupCalendar() {
  if (!document.getElementById("cal-body")) return;
  setupYearSelect();

  document.querySelectorAll(".calendar [data-move]").forEach(function (button) {
    button.addEventListener("click", function () {
      moveMonth(Number(button.dataset.move));
    });
  });

  document.getElementById("cal-today").addEventListener("click", function () {
    const today = todayDate();
    calendarState.year = today.getFullYear();
    calendarState.month = today.getMonth();
    renderCalendar();
  });

  renderCalendar();
}

setupCalendar();
