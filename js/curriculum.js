// 교육과정 쪽: 학년별 교육과정 탭

// ======================================================
// 1. 학년별 교육과정 탭: 학년마다 과목과 학점 합계 계산
// ======================================================
function sumCredits(courses) {
  return courses.reduce(function (total, c) { return total + c.credit; }, 0);
}

function makeTermTable(grade, term, courses) {
  const wrap = document.createElement("div");
  wrap.className = "term-block";

  const table = document.createElement("table");
  table.className = "course-table";

  const caption = document.createElement("caption");
  caption.textContent = grade + "학년 " + term + "학기 (" + courses.length + "과목 · " + sumCredits(courses) + "학점)";
  table.appendChild(caption);

  const thead = document.createElement("thead");
  thead.innerHTML = '<tr><th scope="col">이수구분</th><th scope="col">과목명</th><th scope="col">학점</th></tr>';
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  courses.forEach(function (course) {
    const row = document.createElement("tr");

    const typeCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "type-badge type-" + course.type;
    badge.textContent = course.type;
    typeCell.appendChild(badge);

    const nameCell = document.createElement("td");
    nameCell.textContent = course.name;

    const creditCell = document.createElement("td");
    creditCell.className = "num";
    creditCell.textContent = course.credit;

    row.append(typeCell, nameCell, creditCell);
    tbody.appendChild(row);
  });
  table.appendChild(tbody);

  wrap.appendChild(table);
  return wrap;
}

function setupCurriculum() {
  const tablist = document.getElementById("grade-tabs");
  const panels = document.getElementById("grade-panels");
  if (!tablist || !panels) return;

  Object.keys(curriculum).forEach(function (grade) {
    const courses = curriculum[grade];

    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "tab";
    tab.id = "grade-tab-" + grade;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "grade-panel-" + grade);
    tab.textContent = grade + "학년";
    tablist.appendChild(tab);

    const panel = document.createElement("div");
    panel.className = "tab-panel";
    panel.id = "grade-panel-" + grade;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;

    const summary = document.createElement("p");
    summary.className = "credit-summary";
    summary.innerHTML =
      "<strong>" + grade + "학년</strong> 과목 <strong>" + courses.length + "</strong>개 · 학점 합계 <strong>" +
      sumCredits(courses) + "</strong>학점";
    panel.appendChild(summary);

    const terms = document.createElement("div");
    terms.className = "term-grid";
    [1, 2].forEach(function (term) {
      const termCourses = courses.filter(function (c) { return c.term === term; });
      terms.appendChild(makeTermTable(grade, term, termCourses));
    });
    panel.appendChild(terms);

    panels.appendChild(panel);
  });

  const select = setupTabs(tablist);
  select(tablist.querySelector('[role="tab"]'), false);
}

setupCurriculum();
