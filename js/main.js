// 모든 쪽 공통 기능 + 메인 쪽 공지 카드

// ---------- 1. 모바일 메뉴 열고 닫기 ----------
function setupMenu() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!button || !nav) return;

  const label = button.querySelector(".sr-only");

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    if (label) label.textContent = open ? "메뉴 닫기" : "메뉴 열기";
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  // Esc 키로 닫기
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });

  // 화면이 넓어지면 열린 상태를 풀어 준다
  window.matchMedia("(min-width: 768px)").addEventListener("change", function (e) {
    if (e.matches) setOpen(false);
  });
}

// ---------- 2. TOP 버튼: 조금 내려가면 보이기 ----------
function setupTopButton() {
  const topButton = document.getElementById("top-button");
  if (!topButton) return;

  function update() {
    topButton.classList.toggle("is-visible", window.scrollY > 300);
  }
  window.addEventListener("scroll", update, { passive: true });
  update();

  // 머리글(#top)은 화면 위에 붙어 있어서(sticky) 브라우저가 "이미 보인다"고 여기고
  // 움직이지 않는 페이지가 있다. 그래서 눌렀을 때 직접 맨 위(0)로 올린다.
  topButton.addEventListener("click", function (e) {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // 주소 끝(#news 등)은 그대로 둔다. 커뮤니티 쪽은 그 값으로 고른 탭을 기억한다.
  });
}

// ---------- 3. 공지 마감 표시 ----------
// "2026-12-17" 같은 글자를 그 날짜의 자정(내 컴퓨터 시간) Date로 바꾼다
function toDate(text) {
  const [y, m, d] = text.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// 오늘과 마감일을 비교해 { label, kind } 를 돌려준다
function deadlineStatus(deadline, today) {
  if (!deadline) return null;
  const msPerDay = 24 * 60 * 60 * 1000;
  const daysLeft = Math.round((toDate(deadline) - today) / msPerDay);
  if (daysLeft < 0) return { label: "마감", kind: "closed" };
  if (daysLeft === 0) return { label: "오늘 마감", kind: "today" };
  return { label: "D-" + daysLeft, kind: "open" };
}

function formatDate(text) {
  return text.replaceAll("-", ".");
}

// ---------- 4. 메인: 학과공지 최신 4개 ----------
function renderNotices() {
  const list = document.getElementById("notice-list");
  if (!list || typeof notices === "undefined") return;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // 날짜가 최근인 것부터 4개
  const latest = [...notices]
    .sort(function (a, b) { return b.date.localeCompare(a.date); })
    .slice(0, 4);

  latest.forEach(function (notice) {
    const item = document.createElement("li");
    const card = document.createElement("a");
    card.className = "notice-card";
    card.href = "notice.html";

    const meta = document.createElement("span");
    meta.className = "notice-meta";

    const category = document.createElement("span");
    category.className = "notice-category";
    category.textContent = notice.category;
    meta.appendChild(category);

    const status = deadlineStatus(notice.deadline, today);
    if (status) {
      const badge = document.createElement("span");
      badge.className = "notice-badge notice-badge--" + status.kind;
      badge.textContent = status.label;
      meta.appendChild(badge);
      if (status.kind === "closed") card.classList.add("is-closed");
    }

    const title = document.createElement("span");
    title.className = "notice-title";
    title.textContent = notice.title;

    const time = document.createElement("time");
    time.className = "notice-date";
    time.dateTime = notice.date;
    time.textContent = formatDate(notice.date);

    card.append(meta, title, time);
    item.appendChild(card);
    list.appendChild(item);
  });
}

// ---------- 5. 지금 보고 있는 쪽의 메뉴에 표시 ----------
function markCurrentNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(function (link) {
    if (link.getAttribute("href") === page) link.setAttribute("aria-current", "page");
  });
}

// ---------- 6. 탭 (학사안내 학년 탭, 커뮤니티 탭에서 같이 씀) ----------
// tablist 안의 role="tab" 버튼마다 aria-controls로 보여 줄 패널 id를 적어 둔다.
// 버튼을 누르거나 ← → Home End 키로 고른다. 고른 버튼을 onSelect(button)로 알려 준다.
function setupTabs(tablist, onSelect) {
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

  function select(tab, moveFocus) {
    tabs.forEach(function (t) {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) tab.focus();
    if (onSelect) onSelect(tab);
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { select(tab, false); });
    tab.addEventListener("keydown", function (event) {
      let next = null;
      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === "Home") next = tabs[0];
      if (event.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        select(next, true);
      }
    });
  });

  return select;
}

// 오늘 날짜 Date (시각은 0시)
function todayDate() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// ---------- 7. 주소에 #구역 이 있으면, JS가 내용을 다 채운 뒤 그 구역으로 다시 맞춘다 ----------
// (JS로 넣는 내용 때문에 처음 이동한 위치가 어긋나는 것을 막음)
window.addEventListener("load", function () {
  if (!location.hash) return;
  const target = document.getElementById(location.hash.slice(1));
  if (target && target.tagName !== "BUTTON") target.scrollIntoView({ behavior: "auto" });
});

setupMenu();
setupTopButton();
markCurrentNav();
renderNotices();
