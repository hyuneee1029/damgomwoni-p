const AREA_TABS = [
  { area: "계교", label: "계열교양" },
  { area: "교선", label: "교양선택" },
  { area: "교필", label: "교양필수" },
  { area: "전선", label: "전공선택" },
  { area: "전필", label: "전공필수" },
  { area: "복수전공", label: "복수전공" },
  { area: "일교", label: "일반교양" }
];
const MANUAL_AREAS = ["일교", "교선", "복수전공"];
const GRADUATION_TOTAL = 120;
const DOUBLE_MAJOR_REQUIRED = 30;
const GRADUATION_AREAS = [
  { area: "계교", required: 12 },
  { area: "교선", required: 11 },
  { area: "교필", required: 13 },
  { area: "전선", required: 30 },
  { area: "전필", required: 18 },
  { area: "복수전공", required: DOUBLE_MAJOR_REQUIRED }
];
const REQUIRED_COURSES = [
  { courseId: "internal-007", courseName: "행정학개론" },
  { courseId: "internal-015", courseName: "인사행정론" },
  { courseId: "internal-018", courseName: "조직론" },
  { courseId: "internal-022", courseName: "재무행정론" },
  { courseId: "internal-024", courseName: "지방행정론" },
  { courseId: "internal-031", courseName: "P-실무프로젝트" }
];

const COURSES_2024 = [
  { id: "internal-001", 이수구분: "교필", 교과목명: "College English 1", 학점: "1" },
  { id: "internal-002", 이수구분: "교선", 교과목명: "[융합]융합교양", 학점: "2" },
  { id: "internal-003", 이수구분: "교선", 교과목명: "[융합]융합교양", 학점: "3" },
  { id: "internal-004", 이수구분: "교필", 교과목명: "인문사회글쓰기", 학점: "2" },
  { id: "internal-005", 이수구분: "교필", 교과목명: "인성세미나", 학점: "1" },
  { id: "internal-006", 이수구분: "계교", 교과목명: "한국사연습", 학점: "3" },
  { id: "internal-007", 이수구분: "전필", 교과목명: "행정학개론", 학점: "3" },
  { id: "internal-008", 이수구분: "교필", 교과목명: "College English 2", 학점: "1" },
  { id: "internal-009", 이수구분: "교선", 교과목명: "[기초]인성과리더십", 학점: "2" },
  { id: "internal-010", 이수구분: "계교", 교과목명: "경제학원론", 학점: "3" },
  { id: "internal-011", 이수구분: "계교", 교과목명: "정치학개론", 학점: "3" },
  { id: "internal-012", 이수구분: "교필", 교과목명: "창의 NTree", 학점: "1" },
  { id: "internal-013", 이수구분: "교필", 교과목명: "AI 중심세상", 학점: "2" },
  { id: "internal-014", 이수구분: "교필", 교과목명: "사회봉사", 학점: "0" },
  { id: "internal-015", 이수구분: "전필", 교과목명: "인사행정론", 학점: "3" },
  { id: "internal-016", 이수구분: "계교", 교과목명: "정책학원론", 학점: "3" },
  { id: "internal-017", 이수구분: "전선", 교과목명: "제도와 거버넌스", 학점: "3" },
  { id: "internal-018", 이수구분: "전필", 교과목명: "조직론", 학점: "3" },
  { id: "internal-019", 이수구분: "전선", 교과목명: "행정법 총론", 학점: "3" },
  { id: "internal-020", 이수구분: "교필", 교과목명: "AI 프로그래밍입문", 학점: "2" },
  { id: "internal-021", 이수구분: "전선", 교과목명: "공공인재개발론", 학점: "3" },
  { id: "internal-022", 이수구분: "전필", 교과목명: "재무행정론", 학점: "3" },
  { id: "internal-023", 이수구분: "전선", 교과목명: "정부회계학", 학점: "3" },
  { id: "internal-024", 이수구분: "전필", 교과목명: "지방행정론", 학점: "3" },
  { id: "internal-025", 이수구분: "전선", 교과목명: "현대행정이론", 학점: "3" },
  { id: "internal-026", 이수구분: "전선", 교과목명: "복지행정론", 학점: "3" },
  { id: "internal-027", 이수구분: "전선", 교과목명: "재정학", 학점: "3" },
  { id: "internal-028", 이수구분: "전선", 교과목명: "정부간관계론", 학점: "3" },
  { id: "internal-029", 이수구분: "전선", 교과목명: "정책형성 및 집행론", 학점: "3" },
  { id: "internal-030", 이수구분: "전선", 교과목명: "행정조사방법론", 학점: "3" },
  { id: "internal-031", 이수구분: "전필", 교과목명: "P-실무프로젝트", 학점: "3" },
  { id: "internal-032", 이수구분: "전선", 교과목명: "공기업론", 학점: "3" },
  { id: "internal-033", 이수구분: "전선", 교과목명: "조직행태론", 학점: "3" },
  { id: "internal-034", 이수구분: "전선", 교과목명: "지방자치론", 학점: "3" },
  { id: "internal-035", 이수구분: "교필", 교과목명: "취·창업 진로세미나", 학점: "1" },
  { id: "internal-036", 이수구분: "전선", 교과목명: "한국정부론", 학점: "3" },
  { id: "internal-037", 이수구분: "전선", 교과목명: "행정통계학", 학점: "3" },
  { id: "internal-038", 이수구분: "전선", 교과목명: "공공윤리와 리더십", 학점: "3" },
  { id: "internal-039", 이수구분: "전선", 교과목명: "과학기술공공관리론", 학점: "3" },
  { id: "internal-040", 이수구분: "전선", 교과목명: "지방자치세미나", 학점: "3" },
  { id: "internal-041", 이수구분: "전선", 교과목명: "행정개혁론", 학점: "3" },
  { id: "internal-042", 이수구분: "전선", 교과목명: "AI 활용 행정사례세미나", 학점: "3" },
  { id: "internal-043", 이수구분: "전선", 교과목명: "공공데이터관리론", 학점: "3" },
  { id: "internal-044", 이수구분: "전선", 교과목명: "복지정책세미나", 학점: "3" },
  { id: "internal-045", 이수구분: "전선", 교과목명: "정책분석평가론", 학점: "3" },
  { id: "internal-046", 이수구분: "전선", 교과목명: "지역개발론", 학점: "3" }
];

const yearScreen = document.getElementById("year-screen");
const yearSelect = document.getElementById("admission-year");
const statusMessage = document.getElementById("status-message");
const courseForm = document.getElementById("course-form");
const areaSelect = document.getElementById("course-area");
const areaTabs = document.getElementById("area-tabs");
const registeredList = document.getElementById("registered-list");
const registeredCount = document.getElementById("registered-count");
const toggleRegisteredButton = document.getElementById("toggle-registered");
const nameSelectRow = document.getElementById("course-name-select-row");
const courseMulti = document.getElementById("course-multi");
const courseMultiToggle = document.getElementById("course-multi-toggle");
const courseMenu = document.getElementById("course-multi-menu");
const courseChips = document.getElementById("course-chips");
const nameInputRow = document.getElementById("course-name-input-row");
const nameInput = document.getElementById("course-name-input");
const creditsRow = document.getElementById("course-credits-row");
const creditsInput = document.getElementById("course-credits");
const addButton = document.getElementById("add-course");
const formError = document.getElementById("form-error");
const courseFieldset = document.getElementById("course-fieldset");
const registeredWrap = document.getElementById("registered-wrap");
const registeredPanel = document.getElementById("registered-panel");
const registeredEmpty = document.getElementById("registered-empty");
const registeredTable = document.getElementById("registered-table");
const registeredBody = document.getElementById("registered-body");
const graduationPanel = document.getElementById("graduation-panel");
const gradEarned = document.getElementById("grad-earned");
const gradRequired = document.getElementById("grad-required");
const gradRate = document.getElementById("grad-rate");
const gradRemainingValue = document.getElementById("grad-remaining-value");
const gradTotalGauge = document.getElementById("grad-total-gauge");
const gradTotalFill = document.getElementById("grad-total-fill");
const gradBadge = document.getElementById("grad-badge");
const gradTotalCondition = document.getElementById("grad-total-condition");
const gradAreaCondition = document.getElementById("grad-area-condition");
const gradCourseCondition = document.getElementById("grad-course-condition");
const requiredCourseList = document.getElementById("required-course-list");
const areaCards = document.getElementById("area-cards");
const gradAreaBody = document.getElementById("grad-area-body");
const doubleMajorInput = document.getElementById("double-major");

const registeredCourses = [];
let doubleMajorSelected = false;
let registeredListExpanded = true;
let selectedCourseIds = [];
let catalogForArea = [];
let courseMenuOpen = false;
let selectedListArea = "전체";
const YEAR_AREA_LABELS = {
  2023: { 교필: "기초교양", 교선: "융합교양", 계교: "계열교양" },
  2024: { 교필: "기초교양", 교선: "융합교양", 계교: "계열교양" },
  2025: { 교필: "기초교양", 교선: "융합교양", 계교: "계열교양" },
  2026: { 교필: "공통필수", 교선: "공통선택", 계교: "계열기초" }
};
const DESIGNATED_AREA_CODES = ["교필", "교선", "계교", "전필", "전선"];
let customCourseSeq = 1;
let catalogRequest = 0;
let loadedYear = "";
let yearCatalog = [];
let yearRequirements = null;

function isManualArea(area) {
  return MANUAL_AREAS.indexOf(area) !== -1;
}

function createCustomCourseId() {
  let courseId = "";
  const usedIds = {};

  COURSES_2024.forEach(function (course) {
    usedIds[course.id] = true;
  });
  yearCatalog.forEach(function (course) {
    usedIds[course.id] = true;
  });
  registeredCourses.forEach(function (item) {
    usedIds[item.courseId] = true;
  });

  do {
    courseId = "custom-" + String(customCourseSeq).padStart(3, "0");
    customCourseSeq += 1;
  } while (usedIds[courseId]);

  return courseId;
}

function parseCredits(value) {
  const text = String(value).trim();
  if (!/^\d+(\.\d+)?$/.test(text)) {
    return null;
  }

  const credits = Number(text);
  if (!Number.isFinite(credits) || credits < 0) {
    return null;
  }

  return credits;
}

function roundCredits(value) {
  return Math.round(value * 100) / 100;
}

function normalizeCredits(value) {
  if (typeof value === "number") {
    if (!Number.isFinite(value) || value <= 0) {
      return 0;
    }
    return roundCredits(value);
  }

  const text = String(value == null ? "" : value).trim();
  if (!/^\d+(\.\d+)?$/.test(text)) {
    return 0;
  }

  const credits = Number(text);
  if (!Number.isFinite(credits) || credits <= 0) {
    return 0;
  }

  return roundCredits(credits);
}

function formatCredits(value) {
  const credits = roundCredits(value);
  if (!Number.isFinite(credits)) {
    return "0";
  }
  return String(credits);
}

function formatRate(earned, required) {
  if (!(required > 0)) {
    return "0";
  }
  const rate = Math.round((earned / required) * 1000) / 10;
  return String(rate);
}

function shortageOf(required, earned) {
  return roundCredits(Math.max(0, required - earned));
}

function isRequiredCourseCompleted(courses, required) {
  return courses.some(function (item) {
    return isSameStudentCourse(item, {
      courseId: required.courseId,
      courseName: required.courseName,
      originalName: required.courseName
    });
  });
}

function calculateGraduation(courses, doubleMajor, requirements) {
  const graduationAreas = requirements.areas.concat([
    { area: "복수전공", required: requirements.doubleMajorCredits }
  ]);
  const earnedByArea = {};
  graduationAreas.forEach(function (item) {
    earnedByArea[item.area] = 0;
  });

  let undesignatedEarned = 0;
  const list = Array.isArray(courses) ? courses : [];

  list.forEach(function (course) {
    if (!course || typeof course !== "object") {
      return;
    }

    const credits = normalizeCredits(course.credits);
    const category = String(course.category == null ? "" : course.category).trim();
    if (Object.prototype.hasOwnProperty.call(earnedByArea, category)) {
      earnedByArea[category] = roundCredits(earnedByArea[category] + credits);
      return;
    }

    undesignatedEarned = roundCredits(undesignatedEarned + credits);
  });

  const areas = graduationAreas.map(function (item) {
    const applies = item.area !== "복수전공" || Boolean(doubleMajor);
    const earned = earnedByArea[item.area];
    return {
      area: item.area,
      required: applies ? item.required : 0,
      earned: earned,
      shortage: applies ? shortageOf(item.required, earned) : 0,
      met: !applies || earned >= item.required,
      applies: applies
    };
  });

  const designatedEarned = roundCredits(
    graduationAreas.reduce(function (sum, item) {
      return sum + earnedByArea[item.area];
    }, 0)
  );
  const totalEarned = roundCredits(designatedEarned + undesignatedEarned);
  const areasMet = areas.every(function (area) {
    return area.met;
  });
  const requiredCourses = REQUIRED_COURSES.map(function (required) {
    return {
      courseId: required.courseId,
      courseName: required.courseName,
      met: isRequiredCourseCompleted(list, required)
    };
  });
  const requiredCompleted = requiredCourses.filter(function (course) {
    return course.met;
  }).length;
  const requiredMet = requiredCompleted >= REQUIRED_COURSES.length;
  const totalMet = totalEarned >= requirements.totalCredits;

  return {
    totalRequired: requirements.totalCredits,
    totalEarned: totalEarned,
    totalMet: totalMet,
    areas: areas,
    areasMet: areasMet,
    doubleMajor: Boolean(doubleMajor),
    requiredCourses: requiredCourses,
    requiredCompleted: requiredCompleted,
    requiredTotal: REQUIRED_COURSES.length,
    requiredMet: requiredMet,
    graduated: totalMet && areasMet && requiredMet
  };
}

function syncAreaTabs(area) {
  Array.prototype.forEach.call(areaTabs.querySelectorAll(".area-tab"), function (button) {
    const selected = button.getAttribute("data-area") === area;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-selected", String(selected));
  });
}

function areaLabel(area) {
  if (yearRequirements && yearRequirements.labels && yearRequirements.labels[area]) {
    return yearRequirements.labels[area];
  }
  const matched = AREA_TABS.find(function (item) {
    return item.area === area;
  });
  return matched ? matched.label : area;
}

function refreshAreaLabels() {
  Array.prototype.forEach.call(areaSelect.options, function (option) {
    if (option.value) {
      option.textContent = areaLabel(option.value);
    }
  });
  Array.prototype.forEach.call(areaTabs.querySelectorAll(".area-tab"), function (button) {
    const area = button.getAttribute("data-area");
    if (area && area !== "전체") {
      button.textContent = areaLabel(area);
    }
  });
}

function selectListArea(area) {
  selectedListArea = area;
  syncAreaTabs(area);
  renderRegisteredCourses();
}

function fillAreaOptions() {
  AREA_TABS.forEach(function (item) {
    const option = document.createElement("option");
    option.value = item.area;
    option.textContent = item.label;
    areaSelect.appendChild(option);
  });

  [{ area: "전체", label: "전체" }].concat(AREA_TABS).forEach(function (item) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "area-tab";
    button.setAttribute("role", "tab");
    button.setAttribute("data-area", item.area);
    button.setAttribute("aria-selected", "false");
    button.textContent = item.label;
    button.addEventListener("click", function () {
      if (selectedListArea === item.area) {
        return;
      }
      selectListArea(item.area);
    });
    areaTabs.appendChild(button);
  });
  syncAreaTabs(selectedListArea);
}

function setCourseMenuOpen(open) {
  courseMenuOpen = open && !courseMultiToggle.disabled;
  courseMenu.hidden = !courseMenuOpen;
  courseMultiToggle.setAttribute("aria-expanded", String(courseMenuOpen));
}

function renderCourseChips() {
  courseChips.innerHTML = "";
  selectedCourseIds.forEach(function (courseId) {
    const course = catalogForArea.find(function (item) {
      return item.courseId === courseId;
    });
    if (!course) {
      return;
    }

    const chip = document.createElement("span");
    chip.className = "course-chip";
    const label = document.createElement("span");
    label.textContent = course.optionLabel;
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "course-chip-remove";
    removeButton.setAttribute("aria-label", course.optionLabel + " 선택 취소");
    removeButton.textContent = "×";
    removeButton.addEventListener("click", function (event) {
      event.stopPropagation();
      selectedCourseIds = selectedCourseIds.filter(function (id) {
        return id !== courseId;
      });
      renderCourseOptions(areaSelect.value, true);
    });
    chip.appendChild(label);
    chip.appendChild(removeButton);
    courseChips.appendChild(chip);
  });
}

function renderCourseOptions(area, keepSelection) {
  const wasOpen = courseMenuOpen;
  catalogForArea = [];
  courseMenu.innerHTML = "";

  if (!area) {
    selectedCourseIds = [];
    courseMultiToggle.disabled = true;
    courseMultiToggle.textContent = "과목명을 선택하세요";
    renderCourseChips();
    setCourseMenuOpen(false);
    return;
  }

  const courses = getStudentCourses().filter(function (course) {
    return course.category === area;
  });
  const nameCounts = {};
  courses.forEach(function (course) {
    nameCounts[course.displayName] = (nameCounts[course.displayName] || 0) + 1;
  });

  catalogForArea = courses.map(function (course) {
    return {
      courseId: course.courseId,
      category: course.category,
      courseName: course.courseName,
      originalName: course.originalName,
      displayName: course.displayName,
      credits: course.credits,
      optionLabel:
        nameCounts[course.displayName] > 1
          ? course.displayName + " (" + course.credits + "학점)"
          : course.displayName
    };
  });

  if (!keepSelection) {
    selectedCourseIds = [];
  } else {
    selectedCourseIds = selectedCourseIds.filter(function (courseId) {
      const course = catalogForArea.find(function (item) {
        return item.courseId === courseId;
      });
      return course && !isCourseRegistered(course);
    });
  }

  courseMultiToggle.disabled = catalogForArea.length === 0;
  courseMultiToggle.textContent = "과목명을 선택하세요";

  catalogForArea.forEach(function (course) {
    const registered = isCourseRegistered(course);
    const selected = selectedCourseIds.indexOf(course.courseId) !== -1;
    const option = document.createElement("button");
    option.type = "button";
    option.className = "multi-option" + (selected ? " is-selected" : "") + (registered ? " is-registered" : "");
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(selected));
    option.disabled = registered;

    const mark = document.createElement("span");
    mark.className = "multi-option-mark";
    mark.textContent = selected ? "✓" : "";
    const text = document.createElement("span");
    text.textContent = registered ? course.optionLabel + " (등록됨)" : course.optionLabel;
    option.appendChild(mark);
    option.appendChild(text);
    option.addEventListener("click", function (event) {
      event.stopPropagation();
      if (registered) {
        return;
      }
      if (selectedCourseIds.indexOf(course.courseId) === -1) {
        selectedCourseIds.push(course.courseId);
      } else {
        selectedCourseIds = selectedCourseIds.filter(function (id) {
          return id !== course.courseId;
        });
      }
      renderCourseOptions(area, true);
    });
    courseMenu.appendChild(option);
  });

  renderCourseChips();
  setCourseMenuOpen(wasOpen);
}

function resetCourseSelect() {
  renderCourseOptions("", false);
}

function showError(message) {
  formError.hidden = false;
  formError.textContent = message;
}

function clearError() {
  formError.hidden = true;
  formError.textContent = "";
}

function removeCourse(courseId) {
  const index = registeredCourses.findIndex(function (item) {
    return item.courseId === courseId;
  });
  if (index === -1) {
    return;
  }

  registeredCourses.splice(index, 1);
  clearError();
  renderRegisteredCourses();
  if (areaSelect.value && !isManualArea(areaSelect.value)) {
    renderCourseOptions(areaSelect.value, true);
  }
}

function areaDisplayOrder(category) {
  const index = AREA_TABS.findIndex(function (item) {
    return item.area === category;
  });
  return index === -1 ? AREA_TABS.length : index;
}

function coursesGroupedByArea() {
  return registeredCourses
    .map(function (item, index) {
      return { item: item, index: index };
    })
    .sort(function (a, b) {
      const areaDiff = areaDisplayOrder(a.item.category) - areaDisplayOrder(b.item.category);
      if (areaDiff !== 0) {
        return areaDiff;
      }
      return a.index - b.index;
    })
    .map(function (entry) {
      return entry.item;
    });
}

function renderRegisteredCourses() {
  const visibleCourses =
    selectedListArea === "전체"
      ? coursesGroupedByArea()
      : registeredCourses.filter(function (item) {
          return item.category === selectedListArea;
        });

  registeredBody.innerHTML = "";
  if (registeredListExpanded && visibleCourses.length > 0) {
    registeredCount.hidden = false;
    registeredCount.textContent = "(" + visibleCourses.length + ")";
  } else {
    registeredCount.hidden = true;
    registeredCount.textContent = "";
  }
  registeredPanel.hidden = !registeredListExpanded;
  registeredWrap.classList.toggle("is-collapsed", !registeredListExpanded);
  toggleRegisteredButton.textContent = registeredListExpanded ? "숨기기" : "펼치기";
  toggleRegisteredButton.setAttribute("aria-expanded", String(registeredListExpanded));

  if (visibleCourses.length === 0) {
    registeredEmpty.hidden = false;
    registeredTable.hidden = true;
    renderGraduation();
    return;
  }

  registeredEmpty.hidden = true;
  registeredTable.hidden = false;

  visibleCourses.forEach(function (item) {
    const row = document.createElement("tr");
    const categoryCell = document.createElement("td");
    const nameCell = document.createElement("td");
    const creditCell = document.createElement("td");
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    categoryCell.textContent = areaLabel(item.category);
    nameCell.textContent = resolveRegisteredCourseName(item);
    creditCell.textContent = String(item.credits);
    deleteButton.type = "button";
    deleteButton.className = "delete-course";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", function () {
      removeCourse(item.courseId);
    });
    actionCell.appendChild(deleteButton);
    row.appendChild(categoryCell);
    row.appendChild(nameCell);
    row.appendChild(creditCell);
    row.appendChild(actionCell);
    registeredBody.appendChild(row);
  });

  renderGraduation();
}

function addManualCourse(category, admissionYear) {
  const courseName = nameInput.value.trim();
  const credits = parseCredits(creditsInput.value);

  if (!courseName && credits === null) {
    showError("과목명과 취득 학점을 입력하세요.");
    return;
  }

  if (!courseName) {
    showError("과목명을 입력하세요.");
    return;
  }

  if (credits === null) {
    showError("취득 학점은 0 이상의 숫자로 입력하세요.");
    return;
  }

  const alreadyRegistered = registeredCourses.some(function (item) {
    return isSameStudentCourse(item, { courseId: "", courseName: courseName, originalName: courseName });
  });

  if (alreadyRegistered) {
    showError("이미 등록한 과목입니다.");
    return;
  }

  registeredCourses.push({
    admissionYear: admissionYear,
    courseId: createCustomCourseId(),
    category: category,
    courseName: courseName,
    credits: credits
  });

  nameInput.value = "";
  creditsInput.value = "";
  clearError();
  renderRegisteredCourses();
}

function addCourse() {
  if (loadedYear === "" || loadedYear !== yearSelect.value || !yearRequirements) {
    return;
  }

  const category = areaSelect.value;
  const admissionYear = Number(loadedYear);

  if (!category) {
    showError("이수구분을 선택하세요.");
    return;
  }

  if (isManualArea(category)) {
    addManualCourse(category, admissionYear);
    return;
  }

  if (selectedCourseIds.length === 0) {
    showError("과목을 선택하세요.");
    return;
  }

  const selectedCourses = selectedCourseIds
    .map(function (courseId) {
      return catalogForArea.find(function (course) {
        return course.courseId === courseId && course.category === category;
      });
    })
    .filter(function (course) {
      return Boolean(course);
    });

  if (selectedCourses.length === 0) {
    showError("선택한 과목이 해당 영역에 속하지 않습니다.");
    return;
  }

  const freshCourses = [];
  const duplicatedCourses = [];
  selectedCourses.forEach(function (course) {
    const alreadyRegistered = registeredCourses.some(function (item) {
      return isSameStudentCourse(item, course);
    });
    if (alreadyRegistered) {
      duplicatedCourses.push(course);
      return;
    }
    freshCourses.push(course);
  });

  freshCourses.forEach(function (catalogCourse) {
    registeredCourses.push({
      admissionYear: admissionYear,
      courseId: catalogCourse.courseId,
      category: catalogCourse.category,
      courseName: catalogCourse.courseName,
      credits: catalogCourse.credits
    });
  });

  selectedCourseIds = [];
  setCourseMenuOpen(false);
  renderCourseOptions(category, true);
  renderRegisteredCourses();

  if (duplicatedCourses.length > 0 && freshCourses.length > 0) {
    showError(
      "이미 등록된 과목은 제외했습니다: " +
        duplicatedCourses
          .map(function (course) {
            return course.optionLabel;
          })
          .join(", ")
    );
    return;
  }

  if (duplicatedCourses.length > 0) {
    showError("이미 등록한 과목입니다.");
    return;
  }

  clearError();
}

function updateCourseEntry(area) {
  const manual = isManualArea(area);

  nameSelectRow.hidden = manual;
  nameInputRow.hidden = !manual;
  creditsRow.hidden = !manual;
  nameInput.value = "";
  creditsInput.value = "";

  if (manual) {
    resetCourseSelect();
    nameInput.disabled = false;
    creditsInput.disabled = false;
    return;
  }

  nameInput.disabled = true;
  creditsInput.disabled = true;
  fillCourseNames(area);
}

function fillCourseNames(area) {
  renderCourseOptions(area, false);
}

function isCourseRegistered(course) {
  return registeredCourses.some(function (item) {
    return isSameStudentCourse(item, course);
  });
}

function disableCourseEntry() {
  courseFieldset.disabled = true;
  areaSelect.value = "";
  updateCourseEntry("");
  addButton.disabled = true;
}

function enableCourseEntry() {
  courseFieldset.disabled = false;
  areaSelect.disabled = false;
  addButton.disabled = false;
  areaSelect.value = "";
  updateCourseEntry("");
}

function setStatusState(kind, text) {
  statusMessage.hidden = false;
  statusMessage.textContent = text;
  statusMessage.classList.remove("is-loading", "is-empty", "is-error");
  statusMessage.classList.add(kind);
}

function hideStatus() {
  statusMessage.hidden = true;
  statusMessage.textContent = "";
  statusMessage.classList.remove("is-loading", "is-empty", "is-error");
}

function showPrompt() {
  courseForm.hidden = true;
  registeredWrap.hidden = true;
  graduationPanel.hidden = true;
  yearScreen.hidden = false;
  hideStatus();
  disableCourseEntry();
}

function showLoading() {
  courseForm.hidden = true;
  registeredWrap.hidden = true;
  graduationPanel.hidden = true;
  yearScreen.hidden = false;
  setStatusState("is-loading", "조회 중");
  disableCourseEntry();
}

function showNoData() {
  courseForm.hidden = false;
  registeredWrap.hidden = true;
  graduationPanel.hidden = true;
  yearScreen.hidden = false;
  setStatusState("is-empty", "데이터가 없습니다.");
  disableCourseEntry();
}

function showConnectionFailure() {
  courseForm.hidden = false;
  registeredWrap.hidden = true;
  graduationPanel.hidden = true;
  yearScreen.hidden = false;
  setStatusState("is-error", "연결에 실패했습니다.");
  disableCourseEntry();
}

function showCourseForm() {
  hideStatus();
  yearScreen.hidden = false;
  courseForm.hidden = false;
  registeredWrap.hidden = false;
  graduationPanel.hidden = false;
  enableCourseEntry();
  renderRegisteredCourses();
}

function gaugePercent(earned, required) {
  if (!(required > 0)) {
    return earned > 0 ? 100 : 0;
  }
  return Math.min(100, (earned / required) * 100);
}

function setGauge(gauge, fill, earned, required, label, met) {
  const percent = gaugePercent(earned, required);
  gauge.setAttribute("aria-valuemin", "0");
  gauge.setAttribute("aria-valuemax", String(required));
  gauge.setAttribute("aria-valuenow", formatCredits(earned));
  gauge.setAttribute("aria-label", label);
  fill.style.width = percent + "%";
  fill.classList.toggle("is-met", met);
}

function setStatus(element, met) {
  element.classList.toggle("status-met", met);
  element.classList.toggle("status-unmet", !met);
}

function appendJudgmentRow(tbody, values, met, isTotal, neutral) {
  const row = document.createElement("tr");
  if (isTotal) {
    row.className = "is-total";
  }

  values.forEach(function (value, index) {
    const cell = document.createElement("td");
    cell.textContent = value;
    if (index === values.length - 1) {
      cell.className = neutral ? "status-na" : met ? "status-met" : "status-unmet";
    }
    row.appendChild(cell);
  });

  tbody.appendChild(row);
}

function requiredCourseLabel(course) {
  try {
    const linked = getStudentCourses().find(function (item) {
      return item.courseId === course.courseId;
    });
    if (linked && linked.displayName) {
      return linked.displayName;
    }
  } catch (error) {
    return course.courseName;
  }
  return course.courseName;
}

function renderGraduation() {
  if (graduationPanel.hidden || !yearRequirements || loadedYear !== yearSelect.value) {
    return;
  }

  const result = calculateGraduation(registeredCourses, doubleMajorSelected, yearRequirements);
  const totalLabel =
    "전체 졸업학점 " +
    formatCredits(result.totalEarned) +
    "학점 / " +
    result.totalRequired +
    "학점";

  gradEarned.textContent = formatCredits(result.totalEarned);
  gradRequired.textContent = String(result.totalRequired);
  const remainingCredits = Number(yearRequirements.remainingCredits);
  gradRemainingValue.textContent = Number.isFinite(remainingCredits)
    ? formatCredits(remainingCredits)
    : "0";
  gradRate.textContent = formatRate(result.totalEarned, result.totalRequired);
  setGauge(gradTotalGauge, gradTotalFill, result.totalEarned, result.totalRequired, totalLabel, result.totalMet);

  gradBadge.textContent = result.graduated ? "졸업요건 충족" : "졸업요건 미충족";
  setStatus(gradBadge, result.graduated);

  gradTotalCondition.textContent =
    "전체 취득학점 " + result.totalRequired + "학점 이상: " + (result.totalMet ? "충족" : "미충족");
  setStatus(gradTotalCondition, result.totalMet);

  gradAreaCondition.textContent =
    "졸업요건 지정 영역 기준학점: " + (result.areasMet ? "충족" : "미충족");
  setStatus(gradAreaCondition, result.areasMet);

  gradCourseCondition.textContent =
    "필수과목 " +
    result.requiredTotal +
    "개 이수 (" +
    result.requiredCompleted +
    "/" +
    result.requiredTotal +
    "): " +
    (result.requiredMet ? "충족" : "미충족");
  setStatus(gradCourseCondition, result.requiredMet);

  requiredCourseList.innerHTML = "";
  result.requiredCourses.forEach(function (course) {
    const item = document.createElement("li");
    item.className = course.met ? "status-met" : "status-unmet";
    item.textContent = requiredCourseLabel(course) + (course.met ? " 이수" : " 미이수");
    requiredCourseList.appendChild(item);
  });

  areaCards.innerHTML = "";
  gradAreaBody.innerHTML = "";
  result.areas.forEach(function (area) {
    const neutral = !area.applies;
    const card = document.createElement("article");
    card.className = "area-card " + (neutral ? "is-na" : area.met ? "is-met" : "is-unmet");

    const title = document.createElement("h4");
    title.className = "area-name";
    const label = areaLabel(area.area);
    title.textContent = label;

    const figures = document.createElement("p");
    figures.className = "area-figures";
    figures.textContent = neutral
      ? "취득 " + formatCredits(area.earned) + " / 기준 미적용"
      : "취득 " + formatCredits(area.earned) + " / 기준 " + formatCredits(area.required);

    const shortage = document.createElement("p");
    shortage.className = "area-shortage";
    shortage.textContent = neutral ? "부족학점 -" : "부족학점 " + formatCredits(area.shortage);

    const state = document.createElement("p");
    state.className = neutral ? "status-na" : area.met ? "status-met" : "status-unmet";
    state.textContent = neutral ? "미적용" : area.met ? "충족" : "미충족";

    const gauge = document.createElement("div");
    gauge.className = "gauge";
    const fill = document.createElement("div");
    fill.className = "gauge-fill";
    gauge.appendChild(fill);
    const gaugeRequired = area.applies ? area.required : 0;
    const gaugeLabel = neutral
      ? label + " " + formatCredits(area.earned) + "학점 / 기준 미적용"
      : label + " " + formatCredits(area.earned) + "학점 / " + formatCredits(area.required) + "학점";
    setGauge(gauge, fill, area.earned, gaugeRequired, gaugeLabel, area.applies && area.met);

    card.appendChild(title);
    card.appendChild(figures);
    card.appendChild(shortage);
    card.appendChild(gauge);
    card.appendChild(state);
    areaCards.appendChild(card);

    appendJudgmentRow(
      gradAreaBody,
      [
        label,
        neutral ? "미적용" : formatCredits(area.required),
        formatCredits(area.earned),
        neutral ? "-" : formatCredits(area.shortage),
        neutral ? "미적용" : area.met ? "충족" : "미충족"
      ],
      area.met,
      false,
      neutral
    );
  });

  const judgedAreas = result.areas.filter(function (area) {
    return area.applies;
  });
  const judgedRequired = roundCredits(
    judgedAreas.reduce(function (sum, area) {
      return sum + area.required;
    }, 0)
  );
  const judgedEarned = roundCredits(
    judgedAreas.reduce(function (sum, area) {
      return sum + area.earned;
    }, 0)
  );
  const judgedShortage = roundCredits(
    judgedAreas.reduce(function (sum, area) {
      return sum + area.shortage;
    }, 0)
  );
  appendJudgmentRow(
    gradAreaBody,
    [
      "합계",
      formatCredits(judgedRequired),
      formatCredits(judgedEarned),
      formatCredits(judgedShortage),
      result.areasMet ? "충족" : "미충족"
    ],
    result.areasMet,
    true,
    false
  );
}

function clearYearSelections() {
  registeredCourses.splice(0, registeredCourses.length);
  selectedCourseIds = [];
  selectedListArea = "전체";
  catalogForArea = [];
  clearError();
  areaSelect.value = "";
  updateCourseEntry("");
  syncAreaTabs(selectedListArea);
}

function matchesYearRequest(requestId, year) {
  return requestId === catalogRequest && yearSelect.value === String(year);
}

function publicSupabaseConfig() {
  const config = window.DAMGOM_SUPABASE || {};
  const url = String(config.url || "").replace(/\/+$/, "");
  const anonKey = String(config.anonKey || "").trim();
  return { url: url, anonKey: anonKey };
}

function isPublicReadKey(key) {
  if (key.indexOf("sb_secret_") === 0 || key.indexOf("sb_service_") === 0) {
    return false;
  }
  if (key.indexOf("sb_publishable_") === 0) {
    return true;
  }

  const parts = key.split(".");
  if (parts.length !== 3) {
    return false;
  }
  try {
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload.role === "anon";
  } catch (error) {
    return false;
  }
}

function supabaseRest(path) {
  const config = publicSupabaseConfig();
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url) || !isPublicReadKey(config.anonKey)) {
    return Promise.reject(new Error("config"));
  }

  return fetch(config.url + "/rest/v1/" + path, {
    method: "GET",
    headers: {
      apikey: config.anonKey,
      Authorization: "Bearer " + config.anonKey,
      Accept: "application/json"
    }
  }).then(function (response) {
    if (!response.ok) {
      throw new Error("http");
    }
    return response.json();
  });
}

function buildYearCourses(rows, year) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return null;
  }

  const seen = {};
  const courses = [];
  rows.forEach(function (row) {
    if (!row || Number(row.admission_year) !== year) {
      return;
    }
    const id = row.course_id;
    if (!id || seen[id]) {
      return;
    }
    const credits = Number(row.credits);
    const category = String(row.category_code || "").trim();
    const name = String(row.course_name || "").trim();
    if (!category || !name || !Number.isFinite(credits) || credits < 0) {
      return;
    }
    seen[id] = true;
    courses.push({
      id: id,
      이수구분: category,
      교과목명: name,
      학점: String(credits)
    });
  });

  return courses.length > 0 ? courses : null;
}

function buildYearRequirements(headerRows, areaRows, year) {
  if (!Array.isArray(headerRows) || headerRows.length !== 1 || !Array.isArray(areaRows)) {
    return null;
  }

  const header = headerRows[0];
  if (!header || Number(header.admission_year) !== year) {
    return null;
  }

  const totalCredits = Number(header.total_credits);
  const doubleMajorCredits = Number(header.double_major_credits);
  if (!Number.isFinite(totalCredits) || totalCredits < 0) {
    return null;
  }
  if (!Number.isFinite(doubleMajorCredits) || doubleMajorCredits < 0) {
    return null;
  }

  const byCode = {};
  for (let index = 0; index < areaRows.length; index += 1) {
    const row = areaRows[index];
    if (!row || Number(row.admission_year) !== year) {
      return null;
    }
    const code = String(row.category_code || "").trim();
    if (DESIGNATED_AREA_CODES.indexOf(code) === -1) {
      continue;
    }
    if (byCode[code]) {
      return null;
    }
    const required = Number(row.required_credits);
    if (!Number.isFinite(required) || required < 0) {
      return null;
    }
    byCode[code] = { area: code, required: required };
  }

  const complete = DESIGNATED_AREA_CODES.every(function (code) {
    return Boolean(byCode[code]);
  });
  if (!complete) {
    return null;
  }

  const expected = YEAR_AREA_LABELS[year] || {};
  const labels = {};
  DESIGNATED_AREA_CODES.forEach(function (code) {
    if (expected[code]) {
      labels[code] = expected[code];
    }
  });

  return {
    admissionYear: year,
    totalCredits: totalCredits,
    remainingCredits: Number(header.remaining_credits),
    doubleMajorCredits: doubleMajorCredits,
    areas: DESIGNATED_AREA_CODES.map(function (code) {
      return byCode[code];
    }),
    labels: labels
  };
}

function discardYearData() {
  yearCatalog = [];
  yearRequirements = null;
  loadedYear = "";
  refreshAreaLabels();
}

function loadAdmissionYear(year) {
  const requestId = ++catalogRequest;
  const numericYear = Number(year);
  discardYearData();
  clearYearSelections();
  showLoading();

  const yearFilter = "admission_year=eq." + encodeURIComponent(String(numericYear));
  Promise.all([
    supabaseRest(
      "curriculum_rows?" +
        yearFilter +
        "&select=admission_year,course_id,category_code,course_name,credits"
    ),
    supabaseRest(
      "graduation_requirements?" +
        yearFilter +
        "&select=admission_year,total_credits,designated_credits,remaining_credits,major_elective_credits,double_major_credits"
    ),
    supabaseRest(
      "graduation_area_requirements?" +
        yearFilter +
        "&select=admission_year,category_code,area_label,required_credits"
    )
  ])
    .then(function (results) {
      if (!matchesYearRequest(requestId, numericYear)) {
        return;
      }
      const courses = buildYearCourses(results[0], numericYear);
      const requirements = buildYearRequirements(results[1], results[2], numericYear);
      if (!courses || !requirements) {
        discardYearData();
        showNoData();
        failPendingStudentRecord();
        return;
      }
      yearCatalog = courses;
      yearRequirements = requirements;
      loadedYear = String(numericYear);
      refreshAreaLabels();
      showCourseForm();
      applyPendingStudentRecord();
    })
    .catch(function () {
      if (!matchesYearRequest(requestId, numericYear)) {
        return;
      }
      discardYearData();
      showConnectionFailure();
      failPendingStudentRecord();
    });
}

yearSelect.addEventListener("change", function () {
  const year = yearSelect.value;
  clearError();

  if (!year) {
    catalogRequest += 1;
    discardYearData();
    clearYearSelections();
    showPrompt();
    return;
  }

  loadAdmissionYear(year);
});

areaSelect.addEventListener("change", function () {
  clearError();
  updateCourseEntry(areaSelect.value);
});

courseMultiToggle.addEventListener("click", function () {
  if (courseMultiToggle.disabled) {
    return;
  }
  setCourseMenuOpen(!courseMenuOpen);
});

document.addEventListener("click", function (event) {
  if (!courseMulti.contains(event.target)) {
    setCourseMenuOpen(false);
  }
});

toggleRegisteredButton.addEventListener("click", function () {
  registeredListExpanded = !registeredListExpanded;
  if (registeredListExpanded) {
    selectListArea("전체");
    return;
  }
  renderRegisteredCourses();
});

addButton.addEventListener("click", addCourse);

doubleMajorInput.addEventListener("change", function () {
  doubleMajorSelected = doubleMajorInput.checked;
  renderGraduation();
});

fillAreaOptions();
renderRegisteredCourses();
showPrompt();

const ADMIN_STORAGE_KEY = "courseNameMatches";
const ADMIN_CATEGORIES = ["전필", "전선", "교필", "교선", "계교"];
const STORED_ADMIN_CATEGORIES = ["전필", "전선", "교필", "교선", "계교", "일교", "복수전공"];
const ADMIN_GRADES = ["1학년", "2학년", "3학년", "4학년", "전체 학년"];

const content = document.querySelector(".content");
const studentView = document.getElementById("student-view");
const adminView = document.getElementById("admin-view");
const showStudentButton = document.getElementById("show-student");
const showAdminButton = document.getElementById("show-admin");
const adminFormTitle = document.getElementById("admin-form-title");
const adminOriginalSelect = document.getElementById("admin-original");
const adminChangedInput = document.getElementById("admin-changed");
const adminCategorySelect = document.getElementById("admin-category");
const adminCreditsInput = document.getElementById("admin-credits");
const adminGradeSelect = document.getElementById("admin-grade");
const adminSaveButton = document.getElementById("admin-save");
const adminCancelButton = document.getElementById("admin-cancel");
const adminError = document.getElementById("admin-error");
const adminEmpty = document.getElementById("admin-empty");
const adminTable = document.getElementById("admin-table");
const adminBody = document.getElementById("admin-body");

let adminRecords = [];
let adminNextSeq = 1;
let editingAdminId = "";

function isValidAdminRecord(record) {
  if (!record || typeof record !== "object") {
    return false;
  }

  return (
    typeof record.id === "string" &&
    record.id !== "" &&
    typeof record.originalCourseId === "string" &&
    typeof record.originalName === "string" &&
    typeof record.changedName === "string" &&
    record.changedName.trim() !== "" &&
    STORED_ADMIN_CATEGORIES.indexOf(record.category) !== -1 &&
    Number.isInteger(record.credits) &&
    record.credits >= 0 &&
    ADMIN_GRADES.indexOf(record.grade) !== -1
  );
}

function loadAdminState() {
  const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
  if (raw === null) {
    adminRecords = [];
    adminNextSeq = 1;
    saveAdminState();
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    const records = parsed && Array.isArray(parsed.records) ? parsed.records : [];
    adminRecords = records.filter(isValidAdminRecord);
    let maxSeq = 0;
    adminRecords.forEach(function (record) {
      const matched = /^match-(\d+)$/.exec(record.id);
      if (matched) {
        maxSeq = Math.max(maxSeq, Number(matched[1]));
      }
    });
    const storedSeq = parsed && Number.isInteger(parsed.nextSeq) ? parsed.nextSeq : 1;
    adminNextSeq = Math.max(storedSeq, maxSeq + 1);
  } catch (error) {
    adminRecords = [];
    adminNextSeq = 1;
  }
}

function saveAdminState() {
  localStorage.setItem(
    ADMIN_STORAGE_KEY,
    JSON.stringify({
      nextSeq: adminNextSeq,
      records: adminRecords
    })
  );
}

function createAdminId() {
  let courseId = "";
  const usedIds = {};
  adminRecords.forEach(function (record) {
    usedIds[record.id] = true;
  });

  do {
    courseId = "match-" + String(adminNextSeq).padStart(3, "0");
    adminNextSeq += 1;
  } while (usedIds[courseId]);

  return courseId;
}

function formatLinkedCourseName(changedName, originalName) {
  if (originalName) {
    return changedName + " (←" + originalName + ")";
  }
  return changedName;
}

function formatAdminCourseName(record) {
  return formatLinkedCourseName(record.changedName, record.originalName);
}

function getStudentCourses() {
  const linkByCourseId = {};
  const addedCourses = [];

  adminRecords.forEach(function (record) {
    const catalogCourse = yearCatalog.find(function (course) {
      return course.id === record.originalCourseId;
    });
    if (catalogCourse) {
      linkByCourseId[catalogCourse.id] = record;
      return;
    }
    addedCourses.push(record);
  });

  const courses = yearCatalog.map(function (course) {
    const link = linkByCourseId[course.id];
    if (!link) {
      return {
        courseId: course.id,
        category: course.이수구분,
        courseName: course.교과목명,
        originalName: "",
        displayName: course.교과목명,
        credits: course.학점
      };
    }

    const originalName = link.originalName || course.교과목명;
    return {
      courseId: course.id,
      category: link.category,
      courseName: link.changedName,
      originalName: originalName,
      displayName: formatLinkedCourseName(link.changedName, originalName),
      credits: course.학점
    };
  });

  addedCourses.forEach(function (record) {
    courses.push({
      courseId: record.id,
      category: record.category,
      courseName: record.changedName,
      originalName: record.originalName,
      displayName: formatLinkedCourseName(record.changedName, record.originalName),
      credits: String(record.credits)
    });
  });

  return courses;
}

function findLinkedStudentCourse(item) {
  const courses = getStudentCourses();
  const byId = courses.find(function (course) {
    return course.courseId === item.courseId;
  });
  if (byId) {
    return byId;
  }

  const courseName = String(item.courseName).trim();
  return courses.find(function (course) {
    return courseName !== "" && (course.courseName === courseName || course.originalName === courseName);
  });
}

function resolveRegisteredCourseName(item) {
  const linked = findLinkedStudentCourse(item);
  if (linked) {
    return linked.displayName;
  }
  return item.courseName;
}

function isSameStudentCourse(item, course) {
  if (course.courseId && item.courseId === course.courseId) {
    return true;
  }

  const itemNames = [String(item.courseName || "").trim()];
  const linked = findLinkedStudentCourse(item);
  if (linked) {
    if (course.courseId && linked.courseId === course.courseId) {
      return true;
    }
    itemNames.push(String(linked.courseName || "").trim(), String(linked.originalName || "").trim());
  }

  return [course.courseName, course.originalName].some(function (name) {
    const text = String(name || "").trim();
    return text !== "" && itemNames.indexOf(text) !== -1;
  });
}

function refreshStudentCourseList() {
  const selectedArea = areaSelect.value;
  if (selectedArea && !isManualArea(selectedArea) && !courseFieldset.disabled) {
    renderCourseOptions(selectedArea, true);
  }
  if (registeredCourses.length > 0) {
    renderRegisteredCourses();
  } else {
    renderGraduation();
  }
}

function showAdminError(message) {
  adminError.hidden = false;
  adminError.textContent = message;
}

function clearAdminError() {
  adminError.hidden = true;
  adminError.textContent = "";
}

function fillAdminSelects() {
  ADMIN_CATEGORIES.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    adminCategorySelect.appendChild(option);
  });

  ADMIN_GRADES.forEach(function (grade) {
    const option = document.createElement("option");
    option.value = grade;
    option.textContent = grade;
    adminGradeSelect.appendChild(option);
  });

  const nameCounts = {};
  COURSES_2024.forEach(function (course) {
    nameCounts[course.교과목명] = (nameCounts[course.교과목명] || 0) + 1;
  });

  COURSES_2024.forEach(function (course) {
    const option = document.createElement("option");
    option.value = course.id;
    option.textContent =
      nameCounts[course.교과목명] > 1
        ? course.교과목명 + " (" + course.학점 + "학점)"
        : course.교과목명;
    adminOriginalSelect.appendChild(option);
  });
}

function setAdminCategoryOptions(selectedCategory) {
  Array.prototype.forEach.call(
    adminCategorySelect.querySelectorAll("option[data-legacy]"),
    function (option) {
      option.remove();
    }
  );

  if (
    selectedCategory &&
    ADMIN_CATEGORIES.indexOf(selectedCategory) === -1 &&
    STORED_ADMIN_CATEGORIES.indexOf(selectedCategory) !== -1
  ) {
    const option = document.createElement("option");
    option.value = selectedCategory;
    option.textContent = selectedCategory;
    option.setAttribute("data-legacy", "true");
    adminCategorySelect.appendChild(option);
  }

  adminCategorySelect.value = selectedCategory || "";
}

function isSelectableAdminCategory(category) {
  if (ADMIN_CATEGORIES.indexOf(category) !== -1) {
    return true;
  }
  if (!editingAdminId) {
    return false;
  }

  const current = adminRecords.find(function (record) {
    return record.id === editingAdminId;
  });
  return Boolean(
    current &&
      current.category === category &&
      STORED_ADMIN_CATEGORIES.indexOf(category) !== -1
  );
}

function resetAdminForm() {
  editingAdminId = "";
  adminFormTitle.textContent = "교과목 등록";
  adminSaveButton.textContent = "등록하기";
  adminCancelButton.hidden = true;
  adminOriginalSelect.value = "";
  adminChangedInput.value = "";
  setAdminCategoryOptions("");
  adminCreditsInput.value = "";
  adminGradeSelect.value = "";
  clearAdminError();
}

function parseAdminCredits(value) {
  const text = String(value).trim();
  if (!/^\d+$/.test(text)) {
    return null;
  }

  const credits = Number(text);
  if (!Number.isInteger(credits) || credits < 0) {
    return null;
  }

  return credits;
}

function readAdminForm() {
  const originalCourseId = adminOriginalSelect.value;
  let originalName = "";

  if (originalCourseId) {
    const course = COURSES_2024.find(function (item) {
      return item.id === originalCourseId;
    });
    if (!course) {
      showAdminError("선택한 기존 과목을 찾을 수 없습니다.");
      return null;
    }
    originalName = course.교과목명;
  }

  const changedName = adminChangedInput.value.trim();
  if (!changedName) {
    showAdminError("변경된(현행) 과목명을 입력하세요.");
    return null;
  }

  const category = adminCategorySelect.value;
  if (!isSelectableAdminCategory(category)) {
    showAdminError("이수구분을 선택하세요.");
    return null;
  }

  const credits = parseAdminCredits(adminCreditsInput.value);
  if (credits === null) {
    showAdminError("학점은 0 이상의 정수로 입력하세요.");
    return null;
  }

  const grade = adminGradeSelect.value;
  if (ADMIN_GRADES.indexOf(grade) === -1) {
    showAdminError("학년을 선택하세요.");
    return null;
  }

  return {
    originalCourseId: originalCourseId,
    originalName: originalName,
    changedName: changedName,
    category: category,
    credits: credits,
    grade: grade
  };
}

function renderAdminRecords() {
  adminBody.innerHTML = "";

  if (adminRecords.length === 0) {
    adminEmpty.hidden = false;
    adminTable.hidden = true;
    return;
  }

  adminEmpty.hidden = true;
  adminTable.hidden = false;

  adminRecords.forEach(function (record) {
    const row = document.createElement("tr");
    const idCell = document.createElement("td");
    const nameCell = document.createElement("td");
    const categoryCell = document.createElement("td");
    const creditCell = document.createElement("td");
    const gradeCell = document.createElement("td");
    const actionCell = document.createElement("td");
    const actions = document.createElement("div");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    idCell.textContent = record.id;
    nameCell.textContent = formatAdminCourseName(record);
    categoryCell.textContent = record.category;
    creditCell.textContent = String(record.credits);
    gradeCell.textContent = record.grade;

    editButton.type = "button";
    editButton.className = "edit-course";
    editButton.textContent = "수정";
    editButton.addEventListener("click", function () {
      startAdminEdit(record.id);
    });

    deleteButton.type = "button";
    deleteButton.className = "delete-course";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", function () {
      deleteAdminRecord(record.id);
    });

    actions.className = "admin-actions";
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);
    actionCell.appendChild(actions);
    row.appendChild(idCell);
    row.appendChild(nameCell);
    row.appendChild(categoryCell);
    row.appendChild(creditCell);
    row.appendChild(gradeCell);
    row.appendChild(actionCell);
    adminBody.appendChild(row);
  });
}

function startAdminEdit(recordId) {
  const record = adminRecords.find(function (item) {
    return item.id === recordId;
  });
  if (!record) {
    return;
  }

  editingAdminId = record.id;
  adminFormTitle.textContent = "교과목 수정";
  adminSaveButton.textContent = "수정하기";
  adminCancelButton.hidden = false;
  adminOriginalSelect.value = originalOptionExists(record.originalCourseId)
    ? record.originalCourseId
    : "";
  adminChangedInput.value = record.changedName;
  setAdminCategoryOptions(record.category);
  adminCreditsInput.value = String(record.credits);
  adminGradeSelect.value = record.grade;
  clearAdminError();
  adminChangedInput.focus();
}

function originalOptionExists(courseId) {
  if (!courseId) {
    return false;
  }
  return Array.prototype.some.call(adminOriginalSelect.options, function (option) {
    return option.value === courseId;
  });
}

function deleteAdminRecord(recordId) {
  const nextRecords = adminRecords.filter(function (record) {
    return record.id !== recordId;
  });
  if (nextRecords.length === adminRecords.length) {
    return;
  }

  adminRecords = nextRecords;
  if (editingAdminId === recordId) {
    resetAdminForm();
  }
  saveAdminState();
  renderAdminRecords();
  refreshStudentCourseList();
}

function saveAdminForm() {
  const formValue = readAdminForm();
  if (!formValue) {
    return;
  }

  if (editingAdminId) {
    const index = adminRecords.findIndex(function (record) {
      return record.id === editingAdminId;
    });
    if (index === -1) {
      showAdminError("수정할 과목을 찾을 수 없습니다.");
      return;
    }

    adminRecords[index] = {
      id: editingAdminId,
      originalCourseId: formValue.originalCourseId,
      originalName: formValue.originalName,
      changedName: formValue.changedName,
      category: formValue.category,
      credits: formValue.credits,
      grade: formValue.grade
    };
  } else {
    adminRecords.push({
      id: createAdminId(),
      originalCourseId: formValue.originalCourseId,
      originalName: formValue.originalName,
      changedName: formValue.changedName,
      category: formValue.category,
      credits: formValue.credits,
      grade: formValue.grade
    });
  }

  saveAdminState();
  resetAdminForm();
  renderAdminRecords();
  refreshStudentCourseList();
}

function isCurrentAdmin() {
  const auth = window.DAMGOM_AUTH;
  const user = auth && auth.currentUser;
  return Boolean(user && user.uid === ADMIN_UID);
}

function setView(view) {
  if (view === "admin" && !isCurrentAdmin()) {
    view = "student";
  }
  const isAdmin = view === "admin";
  studentView.hidden = isAdmin;
  adminView.hidden = !isAdmin;
  content.classList.toggle("is-admin", isAdmin);
  showStudentButton.classList.toggle("is-active", !isAdmin);
  showAdminButton.classList.toggle("is-active", isAdmin);
  showStudentButton.setAttribute("aria-pressed", String(!isAdmin));
  showAdminButton.setAttribute("aria-pressed", String(isAdmin));
  if (!isAdmin) {
    refreshStudentCourseList();
  }
}

showStudentButton.addEventListener("click", function () {
  setView("student");
});

showAdminButton.addEventListener("click", function () {
  setView("admin");
});

adminSaveButton.addEventListener("click", saveAdminForm);
adminCancelButton.addEventListener("click", resetAdminForm);

fillAdminSelects();
loadAdminState();
renderAdminRecords();
setView("student");

const ADMIN_AUTH_EMAIL = "pa-admin@pa-graduation-checker.local";
const ADMIN_UID = "AIhdCoofqzWwD1SkpAiQk4MLnWO2";

const loginView = document.getElementById("login-view");
const topActions = document.getElementById("top-actions");
const viewTabs = document.getElementById("view-tabs");
const sessionUser = document.getElementById("session-user");
const logoutButton = document.getElementById("logout-button");
const guestEnterButton = document.getElementById("guest-enter");
const googleLoginButton = document.getElementById("google-login");
const showAdminLoginButton = document.getElementById("show-admin-login");
const adminLoginForm = document.getElementById("admin-login-form");
const adminLoginIdInput = document.getElementById("admin-login-id");
const adminLoginPasswordInput = document.getElementById("admin-login-password");
const adminLoginSubmit = document.getElementById("admin-login-submit");
const loginError = document.getElementById("login-error");

let sessionMode = "";
let loginBusy = false;
let loginErrorHold = "";

function showLoginError(message) {
  loginError.hidden = false;
  loginError.textContent = message;
}

function clearLoginError() {
  loginError.hidden = true;
  loginError.textContent = "";
}

function setLoginBusy(busy) {
  loginBusy = busy;
  guestEnterButton.disabled = busy;
  googleLoginButton.disabled = busy;
  showAdminLoginButton.disabled = busy;
  adminLoginSubmit.disabled = busy;
  adminLoginIdInput.disabled = busy;
  adminLoginPasswordInput.disabled = busy;
}

function sessionLabel(mode) {
  const auth = window.DAMGOM_AUTH;
  const user = auth && auth.currentUser;
  if (mode === "admin") {
    return "관리자";
  }
  if (mode === "google" && user) {
    return user.displayName || user.email || "Google 계정";
  }
  return "비회원";
}

function showLoginScreen() {
  sessionMode = "";
  adminLoginPasswordInput.value = "";
  sessionUser.textContent = "";
  loginView.hidden = false;
  topActions.hidden = true;
  viewTabs.hidden = true;
  studentView.hidden = true;
  adminView.hidden = true;
  showAdminButton.hidden = true;
  showStudentButton.hidden = true;
  content.classList.remove("is-admin");
  showStudentButton.classList.add("is-active");
  showStudentButton.setAttribute("aria-pressed", "true");
  showAdminButton.classList.remove("is-active");
  showAdminButton.setAttribute("aria-pressed", "false");
}

function showApp(mode) {
  const opening = !loginView.hidden || (studentView.hidden && adminView.hidden);
  sessionMode = mode;
  logoutButton.textContent = sessionMode === "guest" ? "로그인" : "로그아웃";
  loginView.hidden = true;
  topActions.hidden = false;
  viewTabs.hidden = mode !== "admin";
  sessionUser.textContent = sessionLabel(mode);
  showAdminButton.hidden = mode !== "admin";
  showStudentButton.hidden = mode !== "admin";
  clearLoginError();
  adminLoginPasswordInput.value = "";
  if (opening) {
    setView(mode === "admin" ? "admin" : "student");
  } else if (mode !== "admin" && !adminView.hidden) {
    setView("student");
  }
}

function loginErrorMessage(error) {
  const code = error && error.code ? error.code : "";
  if (
    code === "auth/invalid-credential" ||
    code === "auth/wrong-password" ||
    code === "auth/user-not-found" ||
    code === "auth/invalid-email"
  ) {
    return "아이디 또는 비밀번호가 올바르지 않습니다.";
  }
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return "로그인 창이 닫혔습니다.";
  }
  if (code === "auth/popup-blocked") {
    return "브라우저가 로그인 팝업을 차단했습니다.";
  }
  if (code === "auth/unauthorized-domain") {
    return "이 주소에서는 Google 로그인을 사용할 수 없습니다.";
  }
  if (code === "auth/network-request-failed") {
    return "네트워크 연결을 확인해 주세요.";
  }
  if (code === "auth/operation-not-allowed") {
    return "이 로그인 방식이 활성화되어 있지 않습니다.";
  }
  return "로그인에 실패했습니다.";
}

function adminEmailFromLoginId(loginId) {
  const id = String(loginId || "").trim().toLowerCase();
  if (!id) {
    return "";
  }
  if (id.indexOf("@") === -1) {
    return id + "@pa-graduation-checker.local";
  }
  return id;
}

const saveRecordButton = document.getElementById("save-record");
const saveStatus = document.getElementById("save-status");

let guestDraft = null;
let pendingRecord = null;
let studentRecordUid = "";
let activeRecordLoad = 0;

function showSaveStatus(message, ok) {
  saveStatus.hidden = false;
  saveStatus.textContent = message;
  saveStatus.classList.toggle("is-success", ok === true);
  saveStatus.classList.toggle("is-error", ok !== true);
}

function clearSaveStatus() {
  saveStatus.hidden = true;
  saveStatus.textContent = "";
  saveStatus.classList.remove("is-success", "is-error");
}

function copyRegisteredCourse(item) {
  return {
    admissionYear: item.admissionYear,
    courseId: item.courseId,
    category: item.category,
    courseName: item.courseName,
    credits: item.credits
  };
}

function cloneCourses(list) {
  return (list || []).map(copyRegisteredCourse);
}

function normalizeStoredYear(value) {
  const year = Number(value);
  if (year === 2023 || year === 2024 || year === 2025 || year === 2026) {
    return String(year);
  }
  return "";
}

function sanitizeStoredCourses(list) {
  if (!Array.isArray(list)) {
    return null;
  }
  const courses = [];
  list.forEach(function (item) {
    if (!item || typeof item.courseId !== "string" || item.courseId === "") {
      return;
    }
    if (typeof item.category !== "string" || typeof item.courseName !== "string") {
      return;
    }
    if (typeof item.credits !== "number" && typeof item.credits !== "string") {
      return;
    }
    const course = {
      courseId: item.courseId,
      category: item.category,
      courseName: item.courseName,
      credits: item.credits
    };
    const year = Number(item.admissionYear);
    if (Number.isFinite(year)) {
      course.admissionYear = year;
    }
    courses.push(course);
  });
  return courses;
}

function parkGuestDraft() {
  guestDraft = {
    admissionYear: yearSelect.value,
    registeredCourses: cloneCourses(registeredCourses),
    doubleMajorSelected: doubleMajorSelected
  };
}

function clearVisibleStudentRecord() {
  pendingRecord = null;
  registeredCourses.splice(0, registeredCourses.length);
  doubleMajorSelected = false;
  doubleMajorInput.checked = false;
  selectedCourseIds = [];
  catalogRequest += 1;
  discardYearData();
  yearSelect.value = "";
  showPrompt();
  renderRegisteredCourses();
}

function resetGraduationDisplay() {
  gradEarned.textContent = "0";
  gradRequired.textContent = "120";
  gradRate.textContent = "0";
  gradRemainingValue.textContent = "0";
  gradBadge.textContent = "졸업요건 미충족";
  setStatus(gradBadge, false);
  gradTotalCondition.textContent = "전체 취득학점 120학점 이상: 미충족";
  setStatus(gradTotalCondition, false);
  gradAreaCondition.textContent = "졸업요건 지정 영역 기준학점: 미충족";
  setStatus(gradAreaCondition, false);
  gradCourseCondition.textContent = "필수과목 6개 이수 (0/6): 미충족";
  setStatus(gradCourseCondition, false);
  requiredCourseList.innerHTML = "";
  areaCards.innerHTML = "";
  gradAreaBody.innerHTML = "";
  setGauge(
    gradTotalGauge,
    gradTotalFill,
    0,
    120,
    "전체 졸업학점 0학점 / 120학점",
    false
  );
}

function applyPendingStudentRecord() {
  if (!pendingRecord || String(pendingRecord.admissionYear) !== loadedYear) {
    return;
  }
  const record = pendingRecord;
  pendingRecord = null;
  registeredCourses.splice(0, registeredCourses.length);
  record.registeredCourses.forEach(function (item) {
    registeredCourses.push(item);
  });
  doubleMajorSelected = record.doubleMajorSelected === true;
  doubleMajorInput.checked = doubleMajorSelected;
  renderRegisteredCourses();
  if (sessionMode === "google") {
    showSaveStatus("저장한 이수내역을 불러왔습니다.", true);
  }
}

function failPendingStudentRecord() {
  if (!pendingRecord) {
    return;
  }
  pendingRecord = null;
  if (sessionMode === "google") {
    studentRecordUid = "";
    showSaveStatus("입학연도 교육과정을 불러오지 못해 이수내역을 표시하지 못했습니다.", false);
  }
}

function restoreRecord(record) {
  const year = normalizeStoredYear(record.admissionYear);
  pendingRecord = {
    admissionYear: year,
    registeredCourses: cloneCourses(record.registeredCourses),
    doubleMajorSelected: record.doubleMajorSelected === true
  };
  if (!year) {
    pendingRecord = null;
    clearVisibleStudentRecord();
    return;
  }
  if (loadedYear === year && yearRequirements) {
    applyPendingStudentRecord();
    return;
  }
  yearSelect.value = year;
  yearSelect.dispatchEvent(new Event("change"));
}

function currentGoogleStudent() {
  const auth = window.DAMGOM_AUTH;
  const user = auth && auth.currentUser;
  if (!user || sessionMode !== "google" || user.uid === ADMIN_UID) {
    return null;
  }
  const providers = user.providerData || [];
  const googleUser = providers.some(function (provider) {
    return provider && provider.providerId === "google.com";
  });
  return googleUser ? user : null;
}

function matchesStudentLoad(loadId, uid) {
  const auth = window.DAMGOM_AUTH;
  const current = auth && auth.currentUser;
  return loadId === activeRecordLoad &&
    sessionMode === "google" &&
    Boolean(current && current.uid === uid);
}

function loadStudentRecord(uid) {
  const db = window.DAMGOM_FIRESTORE;
  const loadId = ++activeRecordLoad;
  studentRecordUid = "";
  clearVisibleStudentRecord();
  clearSaveStatus();
  if (!db || !uid) {
    showSaveStatus("이수내역을 불러올 수 없습니다.", false);
    return;
  }
  showSaveStatus("이수내역을 불러오는 중입니다.", true);
  db.collection("students").doc(uid).get().then(function (snapshot) {
    if (!matchesStudentLoad(loadId, uid)) {
      return;
    }
    const data = snapshot.exists ? snapshot.data() || {} : null;
    if (data && !Array.isArray(data.registeredCourses)) {
      showSaveStatus("저장된 이수내역 형식이 올바르지 않습니다.", false);
      return;
    }
    const courses = data ? sanitizeStoredCourses(data.registeredCourses) : [];
    if (!data) {
      studentRecordUid = uid;
      showSaveStatus("저장된 이수내역이 없습니다.", true);
      return;
    }
    if (!normalizeStoredYear(data.admissionYear)) {
      if (courses.length > 0) {
        showSaveStatus("저장된 입학연도가 올바르지 않아 이수내역을 표시하지 못했습니다.", false);
        return;
      }
      studentRecordUid = uid;
      doubleMajorSelected = data.doubleMajorSelected === true;
      doubleMajorInput.checked = doubleMajorSelected;
      showSaveStatus("저장된 이수내역이 없습니다.", true);
      return;
    }
    studentRecordUid = uid;
    restoreRecord({
      admissionYear: data.admissionYear,
      registeredCourses: courses,
      doubleMajorSelected: data.doubleMajorSelected === true
    });
  }).catch(function (error) {
    if (!matchesStudentLoad(loadId, uid)) {
      return;
    }
    console.error(error);
    const code = error && error.code ? String(error.code) : "";
    showSaveStatus(
      "이수내역을 불러오지 못했습니다." + (code ? " (" + code + ")" : ""),
      false
    );
  });
}

function saveStudentRecord() {
  const user = currentGoogleStudent();
  if (!user) {
    showSaveStatus("로그인한 학생만 이수내역을 저장할 수 있습니다.", false);
    return;
  }
  if (studentRecordUid !== user.uid) {
    showSaveStatus("이수내역을 불러온 뒤에 저장할 수 있습니다.", false);
    return;
  }
  const db = window.DAMGOM_FIRESTORE;
  if (!db || typeof firebase === "undefined" || !firebase.firestore) {
    showSaveStatus("저장 기능을 사용할 수 없습니다.", false);
    return;
  }
  const year = normalizeStoredYear(yearSelect.value);
  saveRecordButton.disabled = true;
  db.collection("students").doc(user.uid).set({
    admissionYear: year ? Number(year) : null,
    registeredCourses: cloneCourses(registeredCourses),
    doubleMajorSelected: doubleMajorSelected === true,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }).then(function () {
    saveRecordButton.disabled = false;
    showSaveStatus("이수내역을 저장했습니다.", true);
  }).catch(function (error) {
    saveRecordButton.disabled = false;
    console.error(error);
    const code = error && error.code ? String(error.code) : "";
    showSaveStatus(
      "이수내역을 저장하지 못했습니다." + (code ? " (" + code + ")" : ""),
      false
    );
  });
}

function enterGuest() {
  if (loginBusy) {
    return;
  }
  clearLoginError();
  activeRecordLoad += 1;
  studentRecordUid = "";
  clearSaveStatus();
  clearVisibleStudentRecord();
  showApp("guest");
  if (guestDraft) {
    restoreRecord(guestDraft);
  }
}

function loginWithGoogle() {
  const auth = window.DAMGOM_AUTH;
  if (!auth || typeof firebase === "undefined" || !firebase.auth || loginBusy) {
    showLoginError("로그인 기능을 사용할 수 없습니다.");
    return;
  }
  clearLoginError();
  setLoginBusy(true);
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider).then(function () {
    setLoginBusy(false);
  }).catch(function (error) {
    var code = error && error.code ? String(error.code) : "";
    var message = error && error.message ? String(error.message) : "";
    message = message.replace(/apiKey=[^&\s]+/gi, "apiKey=(hidden)");
    message = message.replace(/AIza[0-9A-Za-z_-]+/g, "(hidden)");
    setLoginBusy(false);
    console.error(error);
    showLoginError(
      "로그인에 실패했습니다." +
        (code ? " (" + code + ")" : " (code 없음)") +
        (message ? " " + message : "")
    );
  });
}

function loginAsAdmin(event) {
  event.preventDefault();
  const auth = window.DAMGOM_AUTH;
  const loginId = adminLoginIdInput.value;
  const password = adminLoginPasswordInput.value;
  if (!auth || loginBusy) {
    showLoginError("로그인 기능을 사용할 수 없습니다.");
    return;
  }
  if (!String(loginId).trim() || !password) {
    showLoginError("아이디와 비밀번호를 입력하세요.");
    return;
  }
  if (adminEmailFromLoginId(loginId) !== ADMIN_AUTH_EMAIL) {
    adminLoginPasswordInput.value = "";
    showLoginError("관리자 아이디가 올바르지 않습니다.");
    return;
  }
  clearLoginError();
  setLoginBusy(true);
  auth.signInWithEmailAndPassword(ADMIN_AUTH_EMAIL, password).then(function (result) {
    adminLoginPasswordInput.value = "";
    const user = result && result.user;
    if (!user || user.uid !== ADMIN_UID) {
      loginErrorHold = "관리자 권한이 없는 계정입니다.";
      return auth.signOut();
    }
  }).catch(function (error) {
    adminLoginPasswordInput.value = "";
    if (loginErrorHold) {
      showLoginError(loginErrorHold);
      loginErrorHold = "";
      return;
    }
    showLoginError(loginErrorMessage(error));
  }).then(function () {
    setLoginBusy(false);
  });
}

function logout() {
  const auth = window.DAMGOM_AUTH;
  if (sessionMode === "guest") {
    guestDraft = null;
    activeRecordLoad += 1;
    studentRecordUid = "";
    clearSaveStatus();
    clearError();
    selectedListArea = "전체";
    clearVisibleStudentRecord();
    syncAreaTabs(selectedListArea);
    resetGraduationDisplay();
  } else {
    activeRecordLoad += 1;
    studentRecordUid = "";
    clearVisibleStudentRecord();
    clearSaveStatus();
  }
  adminLoginPasswordInput.value = "";
  clearLoginError();
  sessionMode = "";
  if (auth && auth.currentUser) {
    auth.signOut().catch(function () {
      showLoginScreen();
    });
    return;
  }
  showLoginScreen();
}

function applyAuthUser(user) {
  if (!user) {
    if (sessionMode === "guest") {
      return;
    }
    showLoginScreen();
    if (loginErrorHold) {
      showLoginError(loginErrorHold);
      loginErrorHold = "";
    }
    return;
  }
  if (user.uid === ADMIN_UID) {
    showApp("admin");
    return;
  }
  const providers = user.providerData || [];
  const googleUser = providers.some(function (provider) {
    return provider && provider.providerId === "google.com";
  });
  if (googleUser) {
    if (sessionMode === "guest") {
      parkGuestDraft();
    }
    showApp("google");
    if (studentRecordUid !== user.uid) {
      loadStudentRecord(user.uid);
    }
    return;
  }
  loginErrorHold = "관리자 권한이 없는 계정입니다.";
  if (window.DAMGOM_AUTH) {
    window.DAMGOM_AUTH.signOut();
  }
}

guestEnterButton.addEventListener("click", enterGuest);
googleLoginButton.addEventListener("click", loginWithGoogle);
showAdminLoginButton.addEventListener("click", function () {
  adminLoginForm.hidden = !adminLoginForm.hidden;
  clearLoginError();
  if (!adminLoginForm.hidden) {
    adminLoginIdInput.focus();
  }
});
adminLoginForm.addEventListener("submit", loginAsAdmin);
logoutButton.addEventListener("click", logout);
saveRecordButton.addEventListener("click", saveStudentRecord);

showLoginScreen();

if (window.DAMGOM_AUTH) {
  window.DAMGOM_AUTH.onAuthStateChanged(applyAuthUser);
} else {
  showLoginError("로그인 기능을 사용할 수 없습니다.");
}
