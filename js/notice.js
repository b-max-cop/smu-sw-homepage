// 커뮤니티 쪽: 게시판 탭과 목록, 공지 마감 표시

// 글 목록 한 줄: [분류] 제목 ......... 날짜 / 상태
function renderBoard(listId, posts, label) {
  const list = document.getElementById(listId);
  if (!list) return;
  const today = todayDate();

  // 최신 글이 위로
  const sorted = [...posts].sort(function (a, b) { return b.date.localeCompare(a.date); });

  sorted.forEach(function (post, i) {
    const item = document.createElement("li");
    item.className = "board-item";

    const num = document.createElement("span");
    num.className = "board-num";
    num.setAttribute("aria-hidden", "true");
    num.textContent = String(sorted.length - i).padStart(2, "0");

    const tag = document.createElement("span");
    tag.className = "board-tag";
    tag.textContent = post.category || label;

    const title = document.createElement("span");
    title.className = "board-title";
    title.textContent = post.title;

    const side = document.createElement("span");
    side.className = "board-side";

    const status = deadlineStatus(post.deadline, today);
    if (status) {
      const badge = document.createElement("span");
      badge.className = "notice-badge notice-badge--" + status.kind;
      badge.textContent = status.label;
      side.appendChild(badge);
      if (status.kind === "closed") item.classList.add("is-closed");
    }

    const time = document.createElement("time");
    time.className = "board-date";
    time.dateTime = post.date;
    time.textContent = formatDate(post.date);
    side.appendChild(time);

    item.append(num, tag, title, side);
    list.appendChild(item);
  });
}

function renderExhibitions() {
  const list = document.getElementById("list-exhibition");
  if (!list) return;

  exhibitions.forEach(function (ex) {
    const item = document.createElement("li");
    item.className = "exhibition-card";

    const year = document.createElement("span");
    year.className = "exhibition-year";
    year.textContent = ex.year;

    const title = document.createElement("h3");
    title.className = "exhibition-title";
    title.textContent = ex.title;

    const time = document.createElement("time");
    time.className = "board-date";
    time.dateTime = ex.date;
    time.textContent = formatDate(ex.date);

    item.append(year, title, time);

    if (ex.text) {
      const text = document.createElement("p");
      text.textContent = ex.text;
      item.appendChild(text);
    }
    if (ex.link) {
      const link = document.createElement("a");
      link.className = "more-link";
      link.href = ex.link;
      link.target = "_blank";
      link.rel = "noopener";
      link.innerHTML = '전시 공간 열기 <span aria-hidden="true">↗</span><span class="sr-only">(새 창)</span>';
      item.appendChild(link);
    }
    list.appendChild(item);
  });
}

function setupBoardTabs() {
  const tablist = document.getElementById("board-tabs");
  if (!tablist) return;

  // 탭을 고르면 주소 끝(#news 등)도 바꿔서, 그 주소로 바로 들어올 수 있게 한다
  const select = setupTabs(tablist, function (tab) {
    history.replaceState(null, "", "#" + tab.dataset.hash);
  });

  // 주소 끝(#news 등)에 맞는 탭을 보여 준다. 주소는 바꾸지 않고 표시만 한다
  function showFromHash() {
    const fromHash = tablist.querySelector('[data-hash="' + location.hash.slice(1) + '"]');
    const current = fromHash || tablist.querySelector('[role="tab"]');
    tablist.querySelectorAll('[role="tab"]').forEach(function (t) {
      const on = t === current;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }

  showFromHash();
  window.addEventListener("hashchange", showFromHash);
  return select;
}

renderBoard("list-notice", notices, "학과");
renderBoard("list-news", news, "소식");
renderBoard("list-jobs", jobs, "취업·공모");
renderExhibitions();
setupBoardTabs();
