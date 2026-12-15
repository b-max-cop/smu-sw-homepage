// 교수소개 쪽: 명예교수, 교수 카드(가나다순), 연구 분야 필터

// 이름 첫 글자로 만든 아이콘 (사진 대신)
function makeAvatar(name, colorIndex) {
  const avatar = document.createElement("span");
  avatar.className = "avatar avatar--" + (colorIndex % 4);
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = name.charAt(0);
  return avatar;
}

function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

// ---------- 명예교수 ----------
function renderEmeritus() {
  const list = document.getElementById("emeritus-list");
  if (!list) return;

  emeritus.forEach(function (person, i) {
    const card = makeEl("li", "person-card person-card--emeritus");
    card.appendChild(makeAvatar(person.name, i + 3));

    const body = makeEl("div", "person-body");
    const name = makeEl("h3", "person-name", person.name);
    name.appendChild(makeEl("span", "person-role", "명예교수"));
    body.appendChild(name);
    body.appendChild(makeEl("p", "person-major", person.major + " · " + person.degree));
    card.appendChild(body);
    list.appendChild(card);
  });
}

// ---------- 교수 카드 ----------
function makeLabBox(labName) {
  const lab = labs[labName];
  const box = makeEl("div", "lab-box");

  const title = makeEl("p", "lab-title");
  title.appendChild(makeEl("strong", "", labName));
  title.appendChild(document.createTextNode(" 연구실 · " + lab.founded + " 설립"));
  box.appendChild(title);

  box.appendChild(makeEl("p", "lab-summary", lab.summary));

  const topics = makeEl("ul", "lab-topics");
  lab.topics.forEach(function (topic) {
    topics.appendChild(makeEl("li", "", topic));
  });
  box.appendChild(topics);
  return box;
}

function renderFaculty() {
  const list = document.getElementById("faculty-list");
  if (!list) return;

  // 가나다순 정렬
  const sorted = [...faculty].sort(function (a, b) {
    return a.name.localeCompare(b.name, "ko");
  });

  sorted.forEach(function (person, i) {
    const card = makeEl("li", "person-card");
    card.dataset.tags = person.tags.join(",");
    card.appendChild(makeAvatar(person.name, i));

    const body = makeEl("div", "person-body");

    const name = makeEl("h3", "person-name", person.name);
    name.appendChild(makeEl("span", "person-role", person.note ? "교수 · " + person.note : "교수"));
    body.appendChild(name);

    const info = makeEl("dl", "person-info");
    const rows = person.major ? [["세부전공", person.major], ["교수실", person.room]] : [["교수실", person.room]];
    rows.forEach(function (pair) {
      const row = document.createElement("div");
      row.append(makeEl("dt", "", pair[0]), makeEl("dd", "", pair[1]));
      info.appendChild(row);
    });
    body.appendChild(info);

    const tags = makeEl("ul", "tag-list");
    tags.setAttribute("aria-label", "연구 분야");
    person.tags.forEach(function (tag) {
      tags.appendChild(makeEl("li", "tag", tag));
    });
    body.appendChild(tags);

    if (person.lab && labs[person.lab]) body.appendChild(makeLabBox(person.lab));

    card.appendChild(body);
    list.appendChild(card);
  });
}

// ---------- 연구 분야 필터 ----------
function setupFilter() {
  const box = document.getElementById("filter-buttons");
  const result = document.getElementById("filter-result");
  if (!box) return;

  // 교수들의 태그를 겹치지 않게 모은다
  const allTags = [];
  faculty.forEach(function (person) {
    person.tags.forEach(function (tag) {
      if (!allTags.includes(tag)) allTags.push(tag);
    });
  });
  allTags.sort(function (a, b) { return a.localeCompare(b, "ko"); });

  const buttons = ["전체"].concat(allTags).map(function (tag) {
    const button = makeEl("button", "filter-button", tag);
    button.type = "button";
    button.dataset.tag = tag;
    button.setAttribute("aria-pressed", String(tag === "전체"));
    box.appendChild(button);
    return button;
  });

  function apply(tag) {
    let shown = 0;
    document.querySelectorAll("#faculty-list .person-card").forEach(function (card) {
      const match = tag === "전체" || card.dataset.tags.split(",").includes(tag);
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.tag === tag));
    });
    result.textContent = (tag === "전체" ? "전체 교수 " : tag + " 분야 교수 ") + shown + "명";
  }

  box.addEventListener("click", function (event) {
    const button = event.target.closest(".filter-button");
    if (button) apply(button.dataset.tag);
  });

  apply("전체");
}

renderEmeritus();
renderFaculty();
setupFilter();
