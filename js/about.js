// 학과안내 쪽: 진로 카드, SM-CDR, S자 연혁, 왼쪽 메뉴로 내용 바꾸기

// ---------- 졸업 후 진로 카드 ----------
function renderCareers() {
  const list = document.getElementById("career-list");
  if (!list) return;

  careers.forEach(function (career) {
    const item = document.createElement("li");
    item.className = "career-card";

    const field = document.createElement("h3");
    field.className = "career-field";
    field.textContent = career.field;

    const text = document.createElement("p");
    text.textContent = career.text;

    item.append(field, text);
    list.appendChild(item);
  });
}

// ---------- SM-CDR 진로 경로 ----------
function renderCdr() {
  const list = document.getElementById("cdr-list");
  if (!list) return;
  cdrPaths.forEach(function (path, i) {
    const item = document.createElement("li");
    item.className = "cdr-card";
    const num = document.createElement("span");
    num.className = "cdr-num";
    num.setAttribute("aria-hidden", "true");
    num.textContent = String(i + 1).padStart(2, "0");
    item.append(num, document.createTextNode(path));
    list.appendChild(item);
  });
}

// ---------- S자 연혁: 한 줄에 4개, 줄마다 방향을 바꿈 ----------
// 화면에서는 1줄은 왼쪽→오른쪽, 2줄은 오른쪽→왼쪽으로 보이지만
// HTML 순서는 언제나 오래된 것부터라서 화면 읽기 프로그램은 시간 순서대로 읽는다.
function renderTimeline() {
  const timeline = document.getElementById("timeline");
  if (!timeline) return;

  const perRow = 4;
  for (let start = 0; start < deptHistory.length; start += perRow) {
    const rowEvents = deptHistory.slice(start, start + perRow);
    const rowIndex = start / perRow;

    const row = document.createElement("li");
    row.className = "timeline-row" + (rowIndex % 2 === 1 ? " is-reverse" : "");
    if (start + perRow >= deptHistory.length) row.classList.add("is-last");
    row.style.setProperty("--n", rowEvents.length);

    const items = document.createElement("ol");
    items.className = "timeline-items";

    rowEvents.forEach(function (event, i) {
      const item = document.createElement("li");
      item.className = "timeline-item";
      if (start + i === deptHistory.length - 1) item.classList.add("is-latest");

      const date = document.createElement("span");
      date.className = "timeline-date";
      date.textContent = event.date;

      const text = document.createElement("span");
      text.className = "timeline-text";
      text.textContent = event.text;

      item.append(date, text);
      items.appendChild(item);
    });

    row.appendChild(items);
    timeline.appendChild(row);
  }
}

// ---------- 왼쪽 메뉴: 누른 항목의 내용만 오른쪽에 보여 주기 ----------
// 처음 들어오면 학과장 인사말만 보인다. 왼쪽 메뉴를 누르면 주소 끝이 #goals 처럼 바뀌고,
// 그 주소에 맞는 구역 하나만 보인다. (뒤로 가기, 주소 공유도 그대로 된다)
// 자바스크립트가 꺼져 있으면 모든 구역이 차례로 다 보이고 메뉴는 그 위치로 이동한다.
function setupSideNav() {
  const links = Array.from(document.querySelectorAll('.side-nav a[href^="#"]'));
  const sections = links
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);
  if (!sections.length) return;

  const content = document.querySelector(".page-content");

  function show(moveToTop) {
    const wanted = document.getElementById(location.hash.slice(1));
    const current = sections.includes(wanted) ? wanted : sections[0];

    sections.forEach(function (section) {
      section.hidden = section !== current;
    });
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + current.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });

    // 메뉴를 눌렀을 때 내용이 화면 위쪽에서 시작하도록 맞춘다
    if (moveToTop && content) {
      const top = content.getBoundingClientRect().top + window.scrollY - 100;
      if (window.scrollY > top) window.scrollTo({ top: top });
    }
  }

  window.addEventListener("hashchange", function () { show(true); });
  show(false);
}

renderCareers();
renderCdr();
renderTimeline();
setupSideNav();
