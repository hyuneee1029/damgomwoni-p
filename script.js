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
const serviceSection = document.getElementById("service-section");
const languageSection = document.getElementById("language-section");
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
const serviceActivities = [];
const languageScores = [];
const SERVICE_HOURS_REQUIRED = 30;
const SERVICE_ACTIVITY_LIMIT = 300;
const LANGUAGE_SCORE_LIMIT = 100;
const SERVICE_ACTIVITY_LIMIT_MESSAGE =
  "사회봉사 내역은 300개까지 저장할 수 있습니다. 초과한 항목을 삭제한 뒤 다시 저장하세요.";
const LANGUAGE_SCORE_LIMIT_MESSAGE =
  "어학성적은 100개까지 저장할 수 있습니다. 초과한 항목을 삭제한 뒤 다시 저장하세요.";
const LANGUAGE_TESTS = [
  { code: "toeic", label: "TOEIC" },
  { code: "toeic-speaking", label: "TOEIC Speaking" },
  { code: "toefl-ibt", label: "TOEFL (IBT)" },
  { code: "opic", label: "OPIc" },
  { code: "gtelp-2", label: "G-TELP Level 2" },
  { code: "new-teps", label: "New TEPS" },
  { code: "ielts", label: "IELTS" },
  { code: "new-hsk", label: "신HSK" }
];
const LANGUAGE_STANDARDS_2023 = {
  toeic: "750점 이상",
  "toeic-speaking": "IM3 이상",
  "toefl-ibt": "81점 이상",
  opic: "IM2 이상",
  "gtelp-2": "69점 이상",
  "new-teps": "318점 이상",
  ielts: "6.0 이상",
  "new-hsk": "3급 이상"
};
const LANGUAGE_STANDARDS_2025 = {
  toeic: "700점 이상",
  "toeic-speaking": "IM3 이상",
  "toefl-ibt": "80점 이상",
  opic: "IM2 이상",
  "gtelp-2": "65점 이상",
  "new-teps": "310점 이상",
  ielts: "6.0 이상",
  "new-hsk": "3급 이상"
};
const LANGUAGE_STANDARDS = {
  "2023": LANGUAGE_STANDARDS_2023,
  "2024": LANGUAGE_STANDARDS_2023,
  "2025": LANGUAGE_STANDARDS_2025,
  "2026": LANGUAGE_STANDARDS_2025
};
const LANGUAGE_STANDARD_PROMPT = "입학연도를 선택하면 기준이 표시됩니다.";
let serviceSeq = 1;
let languageSeq = 1;
let doubleMajorSelected = false;
let recordSaveUiReady = false;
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

const REQUIRED_CATEGORY_CODES = ["교필", "전필"];

function requiredCoursesFromCatalog(courses) {
  const seen = {};
  const list = [];
  courses.forEach(function (course) {
    if (!course || REQUIRED_CATEGORY_CODES.indexOf(course.이수구분) === -1 || !course.id || seen[course.id]) {
      return;
    }
    seen[course.id] = true;
    list.push({
      courseId: course.id,
      courseName: course.교과목명,
      category: course.이수구분
    });
  });
  list.sort(function (a, b) {
    const categoryDiff =
      REQUIRED_CATEGORY_CODES.indexOf(a.category) - REQUIRED_CATEGORY_CODES.indexOf(b.category);
    if (categoryDiff !== 0) {
      return categoryDiff;
    }
    return String(a.courseName).localeCompare(String(b.courseName), "ko");
  });
  return list;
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
  const requiredSource =
    requirements && Array.isArray(requirements.requiredCourses) ? requirements.requiredCourses : [];
  const requiredCourses = requiredSource.map(function (required) {
    return {
      courseId: required.courseId,
      courseName: required.courseName,
      met: isRequiredCourseCompleted(list, required)
    };
  });
  const requiredCompleted = requiredCourses.filter(function (course) {
    return course.met;
  }).length;
  const requiredMet = requiredCompleted >= requiredCourses.length;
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
    requiredTotal: requiredCourses.length,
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
    renderHomeCredit();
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
  renderHomeCredit();
}

const serviceNameInput = document.getElementById("service-name");
const serviceDateInput = document.getElementById("service-date");
const serviceHoursInput = document.getElementById("service-hours");
const addServiceButton = document.getElementById("add-service");
const serviceError = document.getElementById("service-error");
const serviceTotal = document.getElementById("service-total");
const serviceEmpty = document.getElementById("service-empty");
const serviceTable = document.getElementById("service-table");
const serviceBody = document.getElementById("service-body");
const gradVolunteerCondition = document.getElementById("grad-volunteer-condition");
const gradVolunteerBadge = document.getElementById("grad-volunteer-badge");
const gradVolunteerSummary = document.getElementById("grad-volunteer-summary");
const gradVolunteerEmpty = document.getElementById("grad-volunteer-empty");
const gradVolunteerTable = document.getElementById("grad-volunteer-table");
const gradVolunteerBody = document.getElementById("grad-volunteer-body");

function createServiceId() {
  const id = "service-" + serviceSeq;
  serviceSeq += 1;
  return id;
}

function noteServiceId(id) {
  const match = /^service-(\d+)$/.exec(id);
  if (!match) {
    return;
  }
  const number = Number(match[1]);
  if (number >= serviceSeq) {
    serviceSeq = number + 1;
  }
}

function totalServiceHours() {
  return roundCredits(
    serviceActivities.reduce(function (sum, item) {
      return sum + item.hours;
    }, 0)
  );
}

function showServiceError(message) {
  serviceError.hidden = false;
  serviceError.textContent = message;
}

function clearServiceError() {
  serviceError.hidden = true;
  serviceError.textContent = "";
}

function renderVolunteer() {
  const total = totalServiceHours();
  const met = total >= SERVICE_HOURS_REQUIRED;
  serviceTotal.textContent = formatCredits(total) + "시간 / " + SERVICE_HOURS_REQUIRED + "시간";
  serviceTotal.classList.toggle("status-met", met);
  serviceTotal.classList.toggle("status-unmet", !met);

  gradVolunteerCondition.textContent =
    "누적 봉사시간 " + SERVICE_HOURS_REQUIRED + "시간 이상: " + (met ? "충족" : "미충족");
  setStatus(gradVolunteerCondition, met);
  gradVolunteerBadge.textContent = met ? "충족" : "미충족";
  setStatus(gradVolunteerBadge, met);
  gradVolunteerSummary.textContent =
    "누적 " + formatCredits(total) + "시간 / " + SERVICE_HOURS_REQUIRED + "시간";
  gradVolunteerBody.innerHTML = "";
  if (serviceActivities.length === 0) {
    gradVolunteerEmpty.hidden = false;
    gradVolunteerTable.hidden = true;
  } else {
    gradVolunteerEmpty.hidden = true;
    gradVolunteerTable.hidden = false;
    serviceActivities.forEach(function (item) {
      const row = document.createElement("tr");
      [item.name, item.date, formatCredits(item.hours)].forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      gradVolunteerBody.appendChild(row);
    });
  }

  serviceBody.innerHTML = "";
  if (serviceActivities.length === 0) {
    serviceEmpty.hidden = false;
    serviceTable.hidden = true;
    return;
  }

  serviceEmpty.hidden = true;
  serviceTable.hidden = false;
  serviceActivities.forEach(function (item) {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const dateCell = document.createElement("td");
    const hoursCell = document.createElement("td");
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    nameCell.textContent = item.name;
    dateCell.textContent = item.date;
    hoursCell.textContent = formatCredits(item.hours);
    deleteButton.type = "button";
    deleteButton.className = "delete-course";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", function () {
      removeServiceActivity(item.id);
    });
    actionCell.appendChild(deleteButton);
    row.appendChild(nameCell);
    row.appendChild(dateCell);
    row.appendChild(hoursCell);
    row.appendChild(actionCell);
    serviceBody.appendChild(row);
  });
}

function addServiceActivity() {
  const name = serviceNameInput.value.trim();
  const date = serviceDateInput.value;
  const hours = parseCredits(serviceHoursInput.value);

  if (!date) {
    showServiceError("활동 날짜를 선택하세요.");
    return;
  }

  if (hours === null || hours <= 0) {
    showServiceError("봉사시간은 0보다 큰 숫자로 입력하세요.");
    return;
  }

  if (serviceActivities.length >= SERVICE_ACTIVITY_LIMIT) {
    showServiceError(SERVICE_ACTIVITY_LIMIT_MESSAGE);
    return;
  }

  serviceActivities.push({
    id: createServiceId(),
    name: name,
    date: date,
    hours: hours
  });
  serviceNameInput.value = "";
  serviceDateInput.value = "";
  serviceHoursInput.value = "";
  clearServiceError();
  renderVolunteer();
}

function removeServiceActivity(id) {
  const index = serviceActivities.findIndex(function (item) {
    return item.id === id;
  });
  if (index === -1) {
    return;
  }
  serviceActivities.splice(index, 1);
  clearServiceError();
  renderVolunteer();
}

function cloneServiceActivities(list) {
  if (!Array.isArray(list)) {
    return [];
  }
  return list.map(function (item) {
    return {
      id: item.id,
      name: item.name,
      date: item.date,
      hours: item.hours
    };
  });
}

function restoreServiceActivities(list) {
  const activities = cloneServiceActivities(list);
  serviceActivities.splice(0, serviceActivities.length);
  activities.forEach(function (item) {
    if (!item || typeof item.id !== "string" || item.id === "") {
      return;
    }
    if (typeof item.date !== "string" || item.date === "") {
      return;
    }
    const hours = typeof item.hours === "number" ? item.hours : Number(item.hours);
    if (!Number.isFinite(hours) || hours <= 0) {
      return;
    }
    noteServiceId(item.id);
    serviceActivities.push({
      id: item.id,
      name: typeof item.name === "string" ? item.name : "",
      date: item.date,
      hours: roundCredits(hours)
    });
  });
  renderVolunteer();
}

const languageTypeSelect = document.getElementById("language-type");
const languageDateInput = document.getElementById("language-date");
const languageMetInput = document.getElementById("language-met");
const languageStandard = document.getElementById("language-standard");
const addLanguageButton = document.getElementById("add-language");
const languageError = document.getElementById("language-error");
const languageEmpty = document.getElementById("language-empty");
const languageTable = document.getElementById("language-table");
const languageBody = document.getElementById("language-body");
const gradLanguageCondition = document.getElementById("grad-language-condition");
const gradLanguageBadge = document.getElementById("grad-language-badge");
const gradLanguageEmpty = document.getElementById("grad-language-empty");
const gradLanguageTable = document.getElementById("grad-language-table");
const gradLanguageBody = document.getElementById("grad-language-body");

function createLanguageId() {
  const id = "language-" + languageSeq;
  languageSeq += 1;
  return id;
}

function noteLanguageId(id) {
  const match = /^language-(\d+)$/.exec(id);
  if (!match) {
    return;
  }
  const number = Number(match[1]);
  if (number >= languageSeq) {
    languageSeq = number + 1;
  }
}

function languageTestLabel(code) {
  const test = LANGUAGE_TESTS.find(function (item) {
    return item.code === code;
  });
  return test ? test.label : "";
}

function languageStandardText(code) {
  const table = LANGUAGE_STANDARDS[yearSelect.value];
  if (!table) {
    return LANGUAGE_STANDARD_PROMPT;
  }
  if (!code || !table[code]) {
    return "어학성적을 선택하면 기준이 표시됩니다.";
  }
  return table[code];
}

function showLanguageError(message) {
  languageError.hidden = false;
  languageError.textContent = message;
}

function clearLanguageError() {
  languageError.hidden = true;
  languageError.textContent = "";
}

function renderLanguage() {
  languageStandard.textContent = languageStandardText(languageTypeSelect.value);
  const met = languageScores.some(function (item) {
    return item.met === true;
  });
  gradLanguageCondition.textContent = "어학요건: " + (met ? "충족" : "미충족");
  setStatus(gradLanguageCondition, met);
  gradLanguageBadge.textContent = met ? "충족" : "미충족";
  setStatus(gradLanguageBadge, met);
  gradLanguageBody.innerHTML = "";
  if (languageScores.length === 0) {
    gradLanguageEmpty.hidden = false;
    gradLanguageTable.hidden = true;
  } else {
    gradLanguageEmpty.hidden = true;
    gradLanguageTable.hidden = false;
    languageScores.forEach(function (item) {
      const row = document.createElement("tr");
      const values = [
        languageTestLabel(item.type),
        item.date,
        languageStandardText(item.type),
        item.met === true ? "충족" : "미충족"
      ];
      values.forEach(function (value, index) {
        const cell = document.createElement("td");
        cell.textContent = value;
        if (index === values.length - 1) {
          cell.className = item.met === true ? "status-met" : "status-unmet";
        }
        row.appendChild(cell);
      });
      gradLanguageBody.appendChild(row);
    });
  }

  languageBody.innerHTML = "";
  if (languageScores.length === 0) {
    languageEmpty.hidden = false;
    languageTable.hidden = true;
    return;
  }

  languageEmpty.hidden = true;
  languageTable.hidden = false;
  languageScores.forEach(function (item) {
    const row = document.createElement("tr");
    const typeCell = document.createElement("td");
    const dateCell = document.createElement("td");
    const standardCell = document.createElement("td");
    const metCell = document.createElement("td");
    const actionCell = document.createElement("td");
    const metBox = document.createElement("input");
    const deleteButton = document.createElement("button");
    typeCell.textContent = languageTestLabel(item.type);
    dateCell.textContent = item.date;
    standardCell.textContent = languageStandardText(item.type);
    metBox.type = "checkbox";
    metBox.checked = item.met === true;
    metBox.setAttribute("aria-label", languageTestLabel(item.type) + " 기준 충족");
    metBox.addEventListener("change", function () {
      setLanguageMet(item.id, metBox.checked);
    });
    metCell.className = "language-met-cell";
    metCell.appendChild(metBox);
    deleteButton.type = "button";
    deleteButton.className = "delete-course";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", function () {
      removeLanguageScore(item.id);
    });
    actionCell.appendChild(deleteButton);
    row.appendChild(typeCell);
    row.appendChild(dateCell);
    row.appendChild(standardCell);
    row.appendChild(metCell);
    row.appendChild(actionCell);
    languageBody.appendChild(row);
  });
}

function addLanguageScore() {
  const type = languageTypeSelect.value;
  const date = languageDateInput.value;

  if (!type || !languageTestLabel(type)) {
    showLanguageError("어학성적을 선택하세요.");
    return;
  }

  if (!date) {
    showLanguageError("취득 날짜를 선택하세요.");
    return;
  }

  if (languageScores.length >= LANGUAGE_SCORE_LIMIT) {
    showLanguageError(LANGUAGE_SCORE_LIMIT_MESSAGE);
    return;
  }

  languageScores.push({
    id: createLanguageId(),
    type: type,
    date: date,
    met: languageMetInput.checked === true
  });
  languageTypeSelect.value = "";
  languageDateInput.value = "";
  languageMetInput.checked = false;
  clearLanguageError();
  renderLanguage();
}

function setLanguageMet(id, met) {
  const item = languageScores.find(function (score) {
    return score.id === id;
  });
  if (!item) {
    return;
  }
  item.met = met === true;
  clearLanguageError();
  renderLanguage();
}

function removeLanguageScore(id) {
  const index = languageScores.findIndex(function (item) {
    return item.id === id;
  });
  if (index === -1) {
    return;
  }
  languageScores.splice(index, 1);
  clearLanguageError();
  renderLanguage();
}

function cloneLanguageScores(list) {
  if (!Array.isArray(list)) {
    return [];
  }
  return list.map(function (item) {
    return {
      id: item.id,
      type: item.type,
      date: item.date,
      met: item.met === true
    };
  });
}

function restoreLanguageScores(list) {
  const scores = cloneLanguageScores(list);
  languageScores.splice(0, languageScores.length);
  scores.forEach(function (item) {
    if (!item || typeof item.id !== "string" || item.id === "") {
      return;
    }
    if (!languageTestLabel(item.type) || typeof item.date !== "string" || item.date === "") {
      return;
    }
    noteLanguageId(item.id);
    languageScores.push({
      id: item.id,
      type: item.type,
      date: item.date,
      met: item.met === true
    });
  });
  renderLanguage();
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

function syncRecordSaveBar(visible) {
  const bar = document.getElementById("record-save-bar");
  if (bar) {
    bar.hidden = !visible;
  }
  if (recordSaveUiReady) {
    refreshSaveRecordButton();
  }
}

let yearEntryOpen = false;
let studentMenuReady = false;
let homeCreditMode = "prompt";

function syncYearEntryChrome() {
  const view = document.getElementById("student-view");
  const menu = document.getElementById("student-menu");
  const form = document.getElementById("course-form");
  const awaiting = !yearEntryOpen;
  if (view) {
    view.classList.toggle("is-awaiting-year", awaiting);
    view.classList.toggle("is-year-gate", awaiting && !!(form && form.hidden));
  }
  if (menu) {
    menu.hidden = awaiting;
  }
}

function showPrompt() {
  courseForm.hidden = true;
  serviceSection.hidden = true;
  languageSection.hidden = true;
  registeredWrap.hidden = true;
  graduationPanel.hidden = true;
  yearScreen.hidden = false;
  hideStatus();
  disableCourseEntry();
  syncRecordSaveBar(false);
  yearEntryOpen = false;
  syncYearEntryChrome();
  if (studentMenuReady) {
    setStudentMenu("input");
  }
  setHomeCreditMode("prompt");
}

function showLoading() {
  courseForm.hidden = true;
  serviceSection.hidden = true;
  languageSection.hidden = true;
  registeredWrap.hidden = true;
  graduationPanel.hidden = true;
  yearScreen.hidden = false;
  setStatusState("is-loading", "조회 중");
  disableCourseEntry();
  syncRecordSaveBar(false);
  syncYearEntryChrome();
  setHomeCreditMode("loading");
}

function showNoData() {
  courseForm.hidden = false;
  serviceSection.hidden = false;
  languageSection.hidden = false;
  registeredWrap.hidden = true;
  graduationPanel.hidden = true;
  yearScreen.hidden = false;
  setStatusState("is-empty", "데이터가 없습니다.");
  disableCourseEntry();
  syncRecordSaveBar(true);
  yearEntryOpen = false;
  syncYearEntryChrome();
  setHomeCreditMode("nodata");
}

function showConnectionFailure() {
  courseForm.hidden = false;
  serviceSection.hidden = false;
  languageSection.hidden = false;
  registeredWrap.hidden = true;
  graduationPanel.hidden = true;
  yearScreen.hidden = false;
  setStatusState("is-error", "연결에 실패했습니다.");
  disableCourseEntry();
  syncRecordSaveBar(true);
  yearEntryOpen = false;
  syncYearEntryChrome();
  setHomeCreditMode("error");
}

function showCourseForm() {
  const enterHome = !yearEntryOpen;
  hideStatus();
  yearScreen.hidden = false;
  courseForm.hidden = false;
  serviceSection.hidden = false;
  languageSection.hidden = false;
  registeredWrap.hidden = false;
  graduationPanel.hidden = false;
  enableCourseEntry();
  renderRegisteredCourses();
  syncRecordSaveBar(true);
  yearEntryOpen = true;
  syncYearEntryChrome();
  if (enterHome && studentMenuReady) {
    setStudentMenu("home");
  }
  setHomeCreditMode("ready");
}

function gaugePercent(earned, required) {
  if (!(required > 0)) {
    return earned > 0 ? 100 : 0;
  }
  return Math.min(100, (earned / required) * 100);
}

const HOME_CREDIT_CIRCUMFERENCE = 2 * Math.PI * 48;

function setHomeCreditMode(mode) {
  homeCreditMode = mode;
  renderHomeCredit();
}

function renderHomeCredit() {
  const card = document.getElementById("home-credit");
  const gauge = document.getElementById("home-credit-gauge");
  const arc = document.getElementById("home-credit-arc");
  const percentEl = document.getElementById("home-credit-percent");
  const scoreEl = document.getElementById("home-credit-score");
  const bar = document.getElementById("home-credit-bar");
  if (!card || !gauge || !arc || !percentEl || !scoreEl || !bar) {
    return;
  }

  function showIdle(message) {
    card.classList.add("is-idle");
    percentEl.textContent = "";
    scoreEl.textContent = message;
    bar.style.width = "0%";
    arc.style.strokeDasharray = String(HOME_CREDIT_CIRCUMFERENCE);
    arc.style.strokeDashoffset = String(HOME_CREDIT_CIRCUMFERENCE);
    gauge.setAttribute("aria-label", message);
  }

  if (homeCreditMode === "loading") {
    showIdle("학점 기준을 불러오는 중입니다.");
    return;
  }
  if (homeCreditMode === "nodata") {
    showIdle("해당 입학연도의 졸업 기준을 찾지 못했습니다.");
    return;
  }
  if (homeCreditMode === "error") {
    showIdle("학점 정보를 불러오지 못했습니다.");
    return;
  }
  if (homeCreditMode !== "ready" || !yearRequirements || loadedYear !== yearSelect.value) {
    showIdle("입학연도를 선택하면 총 이수학점이 표시됩니다.");
    return;
  }

  const result = calculateGraduation(registeredCourses, doubleMajorSelected, yearRequirements);
  const visual = gaugePercent(result.totalEarned, result.totalRequired);
  const rateText = formatRate(result.totalEarned, result.totalRequired);
  const rateNumber = Number(rateText);
  const shown = Number.isFinite(rateNumber) && rateNumber > 100 ? "100" : rateText;
  const earnedText = formatCredits(result.totalEarned) + "학점";
  const requiredText = formatCredits(result.totalRequired) + "학점";

  card.classList.remove("is-idle");
  percentEl.textContent = shown + "%";
  scoreEl.textContent = "";
  const earnedNode = document.createElement("strong");
  const requiredNode = document.createElement("span");
  earnedNode.textContent = earnedText;
  requiredNode.textContent = " / " + requiredText;
  scoreEl.appendChild(earnedNode);
  scoreEl.appendChild(requiredNode);
  bar.style.width = visual + "%";
  arc.style.strokeDasharray = String(HOME_CREDIT_CIRCUMFERENCE);
  arc.style.strokeDashoffset = String(HOME_CREDIT_CIRCUMFERENCE * (1 - visual / 100));
  gauge.setAttribute(
    "aria-label",
    "총 이수학점 " + earnedText + " / " + requiredText + ", 진행률 " + shown + "%"
  );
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
      requirements.requiredCourses = requiredCoursesFromCatalog(courses);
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
  renderLanguage();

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
addServiceButton.addEventListener("click", addServiceActivity);
addLanguageButton.addEventListener("click", addLanguageScore);
languageTypeSelect.addEventListener("change", renderLanguage);

doubleMajorInput.addEventListener("change", function () {
  doubleMajorSelected = doubleMajorInput.checked;
  renderGraduation();
});

fillAreaOptions();
renderRegisteredCourses();
renderVolunteer();
renderLanguage();
showPrompt();

const ADMIN_STORAGE_KEY = "courseNameMatches";

const content = document.querySelector(".content");
const studentView = document.getElementById("student-view");
const adminView = document.getElementById("admin-view");
const showStudentButton = document.getElementById("show-student");
const showAdminButton = document.getElementById("show-admin");
const adminFormTitle = document.getElementById("admin-form-title");
const adminOriginalSelect = document.getElementById("admin-original");
const adminChangedInput = document.getElementById("admin-changed");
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
    record.changedName.trim() !== ""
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

function findAdminLinkTarget(record, linkByCourseId) {
  const changedName = String(record.changedName || "").trim();
  const byId = record.originalCourseId
    ? yearCatalog.find(function (course) {
        return course.id === record.originalCourseId && !linkByCourseId[course.id];
      })
    : null;
  const byName = changedName
    ? yearCatalog.find(function (course) {
        return (
          !linkByCourseId[course.id] &&
          String(course.교과목명).trim() === changedName &&
          (!byId || course.id !== byId.id)
        );
      })
    : null;

  if (byId && String(byId.교과목명).trim() === changedName) {
    return byId;
  }
  if (byName) {
    return byName;
  }
  return byId;
}

function getStudentCourses() {
  const linkByCourseId = {};

  adminRecords.forEach(function (record) {
    const target = findAdminLinkTarget(record, linkByCourseId);
    if (target) {
      linkByCourseId[target.id] = record;
    }
  });

  return yearCatalog.map(function (course) {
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

    const currentName = String(link.changedName || "").trim() || course.교과목명;
    const originalName = String(link.originalName || "").trim();
    const shownOriginal = originalName && originalName !== currentName ? originalName : "";
    return {
      courseId: course.id,
      category: course.이수구분,
      courseName: currentName,
      originalName: shownOriginal,
      displayName: formatLinkedCourseName(currentName, shownOriginal),
      credits: course.학점
    };
  });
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

function resetAdminForm() {
  editingAdminId = "";
  adminFormTitle.textContent = "교과목 등록";
  adminSaveButton.textContent = "등록하기";
  adminCancelButton.hidden = true;
  adminOriginalSelect.value = "";
  adminChangedInput.value = "";
  clearAdminError();
}

function readAdminForm() {
  let originalCourseId = adminOriginalSelect.value;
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
  } else if (editingAdminId) {
    const existing = adminRecords.find(function (record) {
      return record.id === editingAdminId;
    });
    if (existing && existing.originalCourseId && !originalOptionExists(existing.originalCourseId)) {
      originalCourseId = existing.originalCourseId;
      originalName = existing.originalName;
    }
  }

  if (!originalCourseId && !editingAdminId) {
    showAdminError("기존(구) 과목명을 선택하세요.");
    return null;
  }

  const changedName = adminChangedInput.value.trim();
  if (!changedName) {
    showAdminError("변경된(현행) 과목명을 입력하세요.");
    return null;
  }

  return {
    originalCourseId: originalCourseId,
    originalName: originalName,
    changedName: changedName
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
    const actionCell = document.createElement("td");
    const actions = document.createElement("div");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    idCell.textContent = record.id;
    nameCell.textContent = formatAdminCourseName(record);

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

    const existing = adminRecords[index];
    const nextRecord = {
      id: editingAdminId,
      originalCourseId: formValue.originalCourseId,
      originalName: formValue.originalName,
      changedName: formValue.changedName
    };
    ["category", "credits", "grade"].forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(existing, key)) {
        nextRecord[key] = existing[key];
      }
    });
    adminRecords[index] = nextRecord;
  } else {
    adminRecords.push({
      id: createAdminId(),
      originalCourseId: formValue.originalCourseId,
      originalName: formValue.originalName,
      changedName: formValue.changedName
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
  } else {
    ensureBoardLoaded("faq");
    ensureBoardLoaded("notice");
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
let studentRecordLoading = false;
let studentSaveBusy = false;
let savedStudentSignature = "";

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

let saveToastTimer = 0;

function showSaveToast(message) {
  const toast = document.getElementById("save-toast");
  const toastText = document.getElementById("save-toast-text");
  if (!toast || !toastText) {
    return;
  }
  toastText.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(saveToastTimer);
  saveToastTimer = window.setTimeout(function () {
    toast.classList.remove("is-visible");
  }, 2600);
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
    doubleMajorSelected: doubleMajorSelected,
    serviceActivities: cloneServiceActivities(serviceActivities),
    languageScores: cloneLanguageScores(languageScores)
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
  serviceActivities.splice(0, serviceActivities.length);
  languageScores.splice(0, languageScores.length);
  showPrompt();
  renderRegisteredCourses();
  renderVolunteer();
  renderLanguage();
}

function resetGraduationDisplay() {
  gradEarned.textContent = "0";
  gradRequired.textContent = "120";
  gradRate.textContent = "0";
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
  rememberStudentRecord();
  refreshSaveRecordButton();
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
  refreshSaveRecordButton();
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
    restoreServiceActivities(record.serviceActivities);
    restoreLanguageScores(record.languageScores);
    return;
  }
  restoreServiceActivities(record.serviceActivities);
  restoreLanguageScores(record.languageScores);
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
  studentRecordLoading = true;
  savedStudentSignature = "";
  clearVisibleStudentRecord();
  clearSaveStatus();
  if (!db || !uid) {
    studentRecordLoading = false;
    showSaveStatus("이수내역을 불러올 수 없습니다.", false);
    return;
  }
  showSaveStatus("이수내역을 불러오는 중입니다.", true);
  db.collection("students").doc(uid).get().then(function (snapshot) {
    if (!matchesStudentLoad(loadId, uid)) {
      return;
    }
    studentRecordLoading = false;
    const data = snapshot.exists ? snapshot.data() || {} : null;
    if (data && !Array.isArray(data.registeredCourses)) {
      showSaveStatus("저장된 이수내역 형식이 올바르지 않습니다.", false);
      return;
    }
    const courses = data ? sanitizeStoredCourses(data.registeredCourses) : [];
    if (!data) {
      studentRecordUid = uid;
      rememberStudentRecord();
      refreshSaveRecordButton();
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
      restoreServiceActivities(data.serviceActivities);
      restoreLanguageScores(data.languageScores);
      rememberStudentRecord();
      refreshSaveRecordButton();
      showSaveStatus("저장된 이수내역이 없습니다.", true);
      return;
    }
    studentRecordUid = uid;
    restoreRecord({
      admissionYear: data.admissionYear,
      registeredCourses: courses,
      doubleMajorSelected: data.doubleMajorSelected === true,
      serviceActivities: data.serviceActivities,
      languageScores: data.languageScores
    });
  }).catch(function (error) {
    if (!matchesStudentLoad(loadId, uid)) {
      return;
    }
    studentRecordLoading = false;
    console.error(error);
    const code = error && error.code ? String(error.code) : "";
    showSaveStatus(
      "이수내역을 불러오지 못했습니다." + (code ? " (" + code + ")" : ""),
      false
    );
  });
}

function studentRecordSignature() {
  return JSON.stringify({
    admissionYear: yearSelect.value,
    registeredCourses: cloneCourses(registeredCourses),
    doubleMajorSelected: doubleMajorSelected === true,
    serviceActivities: cloneServiceActivities(serviceActivities),
    languageScores: cloneLanguageScores(languageScores)
  });
}

function rememberStudentRecord() {
  savedStudentSignature = sessionMode === "google" ? studentRecordSignature() : "";
}

function hasUnsavedStudentChanges() {
  if (sessionMode !== "google" || !studentRecordUid || studentRecordLoading || pendingRecord) {
    return false;
  }
  return studentRecordSignature() !== savedStudentSignature;
}

function refreshSaveRecordButton() {
  if (!saveRecordButton) {
    return;
  }
  const curriculumReady = Boolean(yearRequirements) &&
    loadedYear !== "" &&
    loadedYear === yearSelect.value;
  let studentReady = !studentRecordLoading && !pendingRecord;
  if (sessionMode === "google") {
    const user = currentGoogleStudent();
    studentReady = studentReady && Boolean(user) && studentRecordUid === user.uid;
  }
  saveRecordButton.disabled = studentSaveBusy || !curriculumReady || !studentReady;
}

function saveStudentRecord() {
  const user = currentGoogleStudent();
  if (!user) {
    showSaveStatus("로그인한 학생만 이수내역을 저장할 수 있습니다.", false);
    return;
  }
  if (studentSaveBusy) {
    return;
  }
  if (studentRecordLoading || pendingRecord || studentRecordUid !== user.uid) {
    showSaveStatus("이수내역을 불러온 뒤에 저장할 수 있습니다.", false);
    return;
  }
  const limitMessages = [];
  if (serviceActivities.length > SERVICE_ACTIVITY_LIMIT) {
    limitMessages.push(SERVICE_ACTIVITY_LIMIT_MESSAGE);
  }
  if (languageScores.length > LANGUAGE_SCORE_LIMIT) {
    limitMessages.push(LANGUAGE_SCORE_LIMIT_MESSAGE);
  }
  if (limitMessages.length > 0) {
    showSaveStatus(limitMessages.join(" "), false);
    return;
  }
  const db = window.DAMGOM_FIRESTORE;
  if (!db || typeof firebase === "undefined" || !firebase.firestore) {
    showSaveStatus("저장 기능을 사용할 수 없습니다.", false);
    return;
  }
  const year = normalizeStoredYear(yearSelect.value);
  const record = {
    admissionYear: year ? Number(year) : null,
    registeredCourses: cloneCourses(registeredCourses),
    doubleMajorSelected: doubleMajorSelected === true,
    serviceActivities: cloneServiceActivities(serviceActivities),
    languageScores: cloneLanguageScores(languageScores),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };
  studentSaveBusy = true;
  refreshSaveRecordButton();
  db.collection("students").doc(user.uid).set(record).then(function () {
    studentSaveBusy = false;
    rememberStudentRecord();
    refreshSaveRecordButton();
    clearSaveStatus();
    showSaveToast("저장되었습니다.");
  }).catch(function (error) {
    studentSaveBusy = false;
    refreshSaveRecordButton();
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
logoutButton.addEventListener("click", function () {
  if (hasUnsavedStudentChanges()) {
    const leave = window.confirm(
      "저장하지 않은 입력 내용이 사라질 수 있습니다. 로그아웃하시겠습니까?"
    );
    if (!leave) {
      return;
    }
  }
  logout();
});
saveRecordButton.addEventListener("click", saveStudentRecord);
recordSaveUiReady = true;
refreshSaveRecordButton();

const studentMenuTabs = document.querySelectorAll("#student-menu [data-student-panel]");
const studentGuideTabs = document.querySelectorAll("#student-guide-tabs [data-student-panel]");
const studentGuideTabsNav = document.getElementById("student-guide-tabs");
const studentPanels = {
  home: document.getElementById("student-panel-home"),
  input: document.getElementById("student-panel-input"),
  result: document.getElementById("student-panel-result"),
  faq: document.getElementById("student-panel-faq"),
  notice: document.getElementById("student-panel-notice")
};

let currentStudentMenu = "input";
Object.keys(studentPanels).forEach(function (key) {
  if (studentPanels[key] && !studentPanels[key].hidden) {
    currentStudentMenu = key;
  }
});

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function isGuideStudentMenu(name) {
  return name === "faq" || name === "notice";
}

function prefersReducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (error) {
    return false;
  }
}

function isCurrentStudentMenu(name) {
  if (name === "guide") {
    return isGuideStudentMenu(currentStudentMenu);
  }
  return name === currentStudentMenu;
}

function resetPageScrollInstant() {
  const html = document.documentElement;
  const root = document.scrollingElement || html;
  const previousBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  root.scrollTop = 0;
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  html.style.scrollBehavior = previousBehavior;
}

function scrollStudentPageToTop(smooth) {
  if (smooth && !prefersReducedMotion()) {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    return;
  }
  resetPageScrollInstant();
}

function setGradFold(button, open) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) {
    return;
  }
  button.setAttribute("aria-expanded", open ? "true" : "false");
  panel.classList.toggle("is-open", open);
  button.textContent = button.getAttribute(open ? "data-open-label" : "data-closed-label");
}

function resetGradFolds() {
  document.querySelectorAll(".grad-fold-toggle").forEach(function (button) {
    setGradFold(button, false);
  });
}

document.querySelectorAll(".grad-fold-toggle").forEach(function (button) {
  button.addEventListener("click", function () {
    setGradFold(button, button.getAttribute("aria-expanded") !== "true");
  });
});

function setStudentMenu(name) {
  if (name === "guide") {
    name = "faq";
  }
  if (!studentPanels[name]) {
    return;
  }
  Object.keys(studentPanels).forEach(function (key) {
    studentPanels[key].hidden = key !== name;
  });
  const guideActive = isGuideStudentMenu(name);
  if (studentGuideTabsNav) {
    studentGuideTabsNav.hidden = !guideActive;
  }
  studentMenuTabs.forEach(function (tab) {
    const panel = tab.getAttribute("data-student-panel");
    const active = panel === name || (panel === "guide" && guideActive);
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
  studentGuideTabs.forEach(function (tab) {
    const active = tab.getAttribute("data-student-panel") === name;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
  if (name === "result") {
    resetGradFolds();
    renderGraduation();
  }
  renderVolunteer();
  renderLanguage();
  if (name === "faq" || name === "notice") {
    ensureBoardLoaded(name);
  }
  currentStudentMenu = name;
}

function bindStudentMenuTab(tab) {
  tab.addEventListener("click", function () {
    setStudentMenu(tab.getAttribute("data-student-panel"));
  });
}

function bindBottomStudentMenuTab(tab) {
  tab.addEventListener("click", function () {
    const name = tab.getAttribute("data-student-panel");
    if (isCurrentStudentMenu(name)) {
      scrollStudentPageToTop(true);
      return;
    }
    setStudentMenu(name);
    scrollStudentPageToTop(false);
  });
}

studentMenuTabs.forEach(bindBottomStudentMenuTab);
studentGuideTabs.forEach(bindStudentMenuTab);
studentMenuReady = true;
syncYearEntryChrome();

showLoginScreen();

if (window.DAMGOM_AUTH) {
  window.DAMGOM_AUTH.onAuthStateChanged(applyAuthUser);
} else {
  showLoginError("로그인 기능을 사용할 수 없습니다.");
}

const FAQ_CATEGORIES = ["졸업학점 및 필수 교과목", "사회봉사", "어학성적", "기타"];
const FAQ_CATEGORY_FALLBACK = "기타";
const faqStatus = document.getElementById("faq-status");
const faqEmpty = document.getElementById("faq-empty");
const faqList = document.getElementById("faq-list");
const faqFilters = document.getElementById("faq-filters");
const faqCategorySelect = document.getElementById("faq-category");
const toggleFaqAdminButton = document.getElementById("toggle-faq-admin");
const faqAdminPanel = document.getElementById("faq-admin-panel");
const faqAdminCount = document.getElementById("faq-admin-count");
const toggleNoticeAdminButton = document.getElementById("toggle-notice-admin");
const noticeAdminPanel = document.getElementById("notice-admin-panel");
const noticeAdminCount = document.getElementById("notice-admin-count");
const noticeStatus = document.getElementById("notice-status");
const noticeEmpty = document.getElementById("notice-empty");
const noticeList = document.getElementById("notice-list");
const faqFormTitle = document.getElementById("faq-form-title");
const faqQuestionInput = document.getElementById("faq-question");
const faqAnswerInput = document.getElementById("faq-answer");
const faqSortOrderInput = document.getElementById("faq-sort-order");
const faqCancelButton = document.getElementById("faq-cancel");
const faqSaveButton = document.getElementById("faq-save");
const faqFormError = document.getElementById("faq-form-error");
const faqAdminEmpty = document.getElementById("faq-admin-empty");
const faqAdminList = document.getElementById("faq-admin-list");
const noticeFormTitle = document.getElementById("notice-form-title");
const noticeTitleInput = document.getElementById("notice-title");
const noticeBodyInput = document.getElementById("notice-body");
const noticePinnedInput = document.getElementById("notice-pinned");
const noticeCancelButton = document.getElementById("notice-cancel");
const noticeSaveButton = document.getElementById("notice-save");
const noticeFormError = document.getElementById("notice-form-error");
const noticeAdminEmpty = document.getElementById("notice-admin-empty");
const noticeAdminList = document.getElementById("notice-admin-list");

let faqItems = [];
let faqCategoryFilter = "전체";
let faqAdminListExpanded = false;
let noticeAdminListExpanded = false;
let noticeItems = [];
let faqLoadState = "";
let noticeLoadState = "";
let faqLoadError = "";
let noticeLoadError = "";
let faqLoadToken = 0;
let noticeLoadToken = 0;
let editingFaqId = "";
let editingNoticeId = "";
let faqWriteBusy = false;
let noticeWriteBusy = false;

function boardDb() {
  return window.DAMGOM_FIRESTORE;
}

function hasVisibleBoardText(value) {
  return typeof value === "string" && value.replace(/\s/g, "").length > 0;
}

function boardTextError(value, maxLength, emptyMessage, lengthMessage) {
  const text = typeof value === "string" ? value : "";
  if (!hasVisibleBoardText(text)) {
    return emptyMessage;
  }
  if (text.length > maxLength) {
    return lengthMessage;
  }
  return "";
}

function boardSortOrder(value) {
  const text = String(value == null ? "" : value).trim();
  if (!/^(0|[1-9][0-9]*)$/.test(text)) {
    return null;
  }
  const order = Number(text);
  if (!Number.isSafeInteger(order) || order < 0) {
    return null;
  }
  return order;
}

function boardTime(value) {
  if (!value || typeof value.toMillis !== "function") {
    return 0;
  }
  const time = value.toMillis();
  return Number.isFinite(time) ? time : 0;
}

function formatBoardTime(value) {
  if (!value || typeof value.toDate !== "function") {
    return "";
  }
  const date = value.toDate();
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  function pad(number) {
    return number < 10 ? "0" + number : String(number);
  }
  return (
    date.getFullYear() +
    "." +
    pad(date.getMonth() + 1) +
    "." +
    pad(date.getDate()) +
    " " +
    pad(date.getHours()) +
    ":" +
    pad(date.getMinutes())
  );
}

function boardMetaText(item) {
  const created = formatBoardTime(item.createdAt);
  const updated = formatBoardTime(item.updatedAt);
  const parts = [];
  if (created) {
    parts.push("등록 " + created);
  }
  if (updated && boardTime(item.updatedAt) !== boardTime(item.createdAt)) {
    parts.push("수정 " + updated);
  }
  return parts.join(" · ");
}

function sortFaqItems(items) {
  return items.slice().sort(function (a, b) {
    if (a.sortOrder !== b.sortOrder) {
      return a.sortOrder - b.sortOrder;
    }
    const createdDiff = boardTime(a.createdAt) - boardTime(b.createdAt);
    if (createdDiff !== 0) {
      return createdDiff;
    }
    if (a.id < b.id) {
      return -1;
    }
    if (a.id > b.id) {
      return 1;
    }
    return 0;
  });
}

function sortNoticeItems(items) {
  return items.slice().sort(function (a, b) {
    if (a.pinned !== b.pinned) {
      return a.pinned ? -1 : 1;
    }
    const createdDiff = boardTime(b.createdAt) - boardTime(a.createdAt);
    if (createdDiff !== 0) {
      return createdDiff;
    }
    if (a.id < b.id) {
      return 1;
    }
    if (a.id > b.id) {
      return -1;
    }
    return 0;
  });
}

function faqCategoryOf(value) {
  return FAQ_CATEGORIES.indexOf(value) === -1 ? FAQ_CATEGORY_FALLBACK : value;
}

function readFaqDoc(doc) {
  const data = doc.data() || {};
  return {
    id: doc.id,
    question: typeof data.question === "string" ? data.question : "",
    answer: typeof data.answer === "string" ? data.answer : "",
    category: typeof data.category === "string" ? data.category : "",
    sortOrder: typeof data.sortOrder === "number" && Number.isFinite(data.sortOrder) ? data.sortOrder : 0,
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null
  };
}

function readNoticeDoc(doc) {
  const data = doc.data() || {};
  return {
    id: doc.id,
    title: typeof data.title === "string" ? data.title : "",
    body: typeof data.body === "string" ? data.body : "",
    pinned: data.pinned === true,
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null
  };
}

function showBoardMessage(statusEl, message, isError) {
  statusEl.hidden = message === "";
  statusEl.textContent = message;
  statusEl.classList.toggle("is-error", isError === true);
}

function appendBoardCard(parent, item, kind) {
  const article = document.createElement("article");
  article.className = "board-card";
  if (kind === "notice" && item.pinned) {
    article.classList.add("is-pinned");
    const badge = document.createElement("p");
    badge.className = "board-kicker";
    badge.textContent = "상단 고정";
    article.appendChild(badge);
  }
  const title = document.createElement("h3");
  title.className = "board-title";
  title.textContent = kind === "faq" ? item.question : item.title;
  const body = document.createElement("p");
  body.className = "board-body";
  body.textContent = kind === "faq" ? item.answer : item.body;
  article.appendChild(title);
  article.appendChild(body);
  const meta = boardMetaText(item);
  if (meta) {
    const metaEl = document.createElement("p");
    metaEl.className = "board-meta";
    metaEl.textContent = meta;
    article.appendChild(metaEl);
  }
  parent.appendChild(article);
  return article;
}

function appendFaqAccordion(parent, item, index) {
  const article = document.createElement("article");
  article.className = "board-card faq-item";
  const category = document.createElement("p");
  category.className = "faq-category";
  category.textContent = faqCategoryOf(item.category);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "faq-question";
  button.setAttribute("aria-expanded", "false");
  const answerId = "faq-answer-" + String(index);
  button.setAttribute("aria-controls", answerId);
  const question = document.createElement("span");
  question.className = "faq-question-text";
  question.textContent = item.question;
  const chevron = document.createElement("span");
  chevron.className = "faq-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.textContent = "▾";
  button.appendChild(question);
  button.appendChild(chevron);
  const answer = document.createElement("div");
  answer.id = answerId;
  answer.className = "faq-answer";
  answer.hidden = true;
  const body = document.createElement("p");
  body.className = "board-body";
  body.textContent = item.answer;
  answer.appendChild(body);
  button.addEventListener("click", function () {
    const open = answer.hidden;
    answer.hidden = !open;
    button.setAttribute("aria-expanded", open ? "true" : "false");
    article.classList.toggle("is-open", open);
  });
  article.appendChild(category);
  article.appendChild(button);
  article.appendChild(answer);
  const meta = boardMetaText(item);
  if (meta) {
    const metaEl = document.createElement("p");
    metaEl.className = "board-meta";
    metaEl.textContent = meta;
    article.appendChild(metaEl);
  }
  parent.appendChild(article);
}

function visibleFaqItems() {
  if (faqCategoryFilter === "전체") {
    return faqItems;
  }
  return faqItems.filter(function (item) {
    return faqCategoryOf(item.category) === faqCategoryFilter;
  });
}

function syncFaqFilters() {
  Array.prototype.forEach.call(faqFilters.querySelectorAll(".faq-filter"), function (button) {
    const selected = button.getAttribute("data-faq-category") === faqCategoryFilter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", selected ? "true" : "false");
  });
}

function syncAdminListToggle(expanded, panel, button) {
  panel.hidden = !expanded;
  button.textContent = expanded ? "숨기기" : "펼치기";
  button.setAttribute("aria-expanded", String(expanded));
}

function boardCountText(count) {
  return String(count) + "건";
}

function syncFaqAdminList() {
  syncAdminListToggle(faqAdminListExpanded, faqAdminPanel, toggleFaqAdminButton);
}

function syncNoticeAdminList() {
  syncAdminListToggle(noticeAdminListExpanded, noticeAdminPanel, toggleNoticeAdminButton);
}

function renderFaqBoard() {
  faqList.textContent = "";
  faqAdminList.textContent = "";
  faqAdminCount.textContent = boardCountText(faqItems.length);
  if (faqLoadState === "loading" && faqItems.length === 0) {
    showBoardMessage(faqStatus, "FAQ를 불러오는 중입니다.", false);
    faqEmpty.hidden = true;
    faqAdminEmpty.hidden = true;
    return;
  }
  if (faqLoadState === "error" && faqItems.length === 0) {
    showBoardMessage(faqStatus, faqLoadError, true);
    faqEmpty.hidden = true;
    faqAdminEmpty.hidden = true;
    return;
  }
  if (faqLoadState === "error") {
    showBoardMessage(faqStatus, faqLoadError, true);
  } else {
    showBoardMessage(faqStatus, "", false);
  }
  const visibleFaqs = visibleFaqItems();
  if (faqItems.length === 0) {
    faqEmpty.textContent = "등록된 FAQ가 없습니다.";
    faqEmpty.hidden = false;
  } else if (visibleFaqs.length === 0) {
    faqEmpty.textContent = "이 영역의 FAQ가 없습니다.";
    faqEmpty.hidden = false;
  } else {
    faqEmpty.hidden = true;
  }
  faqAdminEmpty.hidden = faqItems.length !== 0;
  visibleFaqs.forEach(function (item, index) {
    appendFaqAccordion(faqList, item, index);
  });
  faqItems.forEach(function (item) {
    const article = appendBoardCard(faqAdminList, item, "faq");
    const order = document.createElement("p");
    order.className = "board-meta";
    order.textContent =
      "정렬 순서 " + String(item.sortOrder) + " · 영역 " + faqCategoryOf(item.category);
    article.insertBefore(order, article.firstChild);
    const actions = document.createElement("div");
    actions.className = "board-admin-actions";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "board-edit";
    editButton.textContent = "수정";
    editButton.disabled = faqWriteBusy;
    editButton.addEventListener("click", function () {
      startFaqEdit(item.id);
    });
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "board-delete";
    deleteButton.textContent = "삭제";
    deleteButton.disabled = faqWriteBusy;
    deleteButton.addEventListener("click", function () {
      deleteFaq(item.id);
    });
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);
    article.appendChild(actions);
  });
}

function renderNoticeBoard() {
  noticeList.textContent = "";
  noticeAdminList.textContent = "";
  noticeAdminCount.textContent = boardCountText(noticeItems.length);
  if (noticeLoadState === "loading" && noticeItems.length === 0) {
    showBoardMessage(noticeStatus, "공지사항을 불러오는 중입니다.", false);
    noticeEmpty.hidden = true;
    noticeAdminEmpty.hidden = true;
    return;
  }
  if (noticeLoadState === "error" && noticeItems.length === 0) {
    showBoardMessage(noticeStatus, noticeLoadError, true);
    noticeEmpty.hidden = true;
    noticeAdminEmpty.hidden = true;
    return;
  }
  if (noticeLoadState === "error") {
    showBoardMessage(noticeStatus, noticeLoadError, true);
  } else {
    showBoardMessage(noticeStatus, "", false);
  }
  noticeEmpty.hidden = noticeItems.length !== 0;
  noticeAdminEmpty.hidden = noticeItems.length !== 0;
  noticeItems.forEach(function (item) {
    appendBoardCard(noticeList, item, "notice");
    const article = appendBoardCard(noticeAdminList, item, "notice");
    const actions = document.createElement("div");
    actions.className = "board-admin-actions";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "board-edit";
    editButton.textContent = "수정";
    editButton.disabled = noticeWriteBusy;
    editButton.addEventListener("click", function () {
      startNoticeEdit(item.id);
    });
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "board-delete";
    deleteButton.textContent = "삭제";
    deleteButton.disabled = noticeWriteBusy;
    deleteButton.addEventListener("click", function () {
      deleteNotice(item.id);
    });
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);
    article.appendChild(actions);
  });
}

function renderBoard(kind) {
  if (kind === "faq") {
    renderFaqBoard();
    return;
  }
  renderNoticeBoard();
}

function ensureBoardLoaded(kind) {
  const state = kind === "faq" ? faqLoadState : noticeLoadState;
  if (state === "ready" || state === "loading") {
    renderBoard(kind);
    return;
  }
  fetchBoard(kind);
}

function reloadBoard(kind) {
  if (kind === "faq") {
    faqLoadState = "";
  } else {
    noticeLoadState = "";
  }
  fetchBoard(kind);
}

function fetchBoard(kind) {
  const db = boardDb();
  const token = kind === "faq" ? ++faqLoadToken : ++noticeLoadToken;
  if (kind === "faq") {
    faqLoadState = "loading";
    faqLoadError = "";
  } else {
    noticeLoadState = "loading";
    noticeLoadError = "";
  }
  renderBoard(kind);
  if (!db || typeof db.collection !== "function") {
    finishBoardLoad(kind, token, null, "목록을 불러올 수 없습니다.");
    return;
  }
  db.collection(kind === "faq" ? "faqs" : "notices").get().then(function (snapshot) {
    const items = [];
    snapshot.forEach(function (doc) {
      items.push(kind === "faq" ? readFaqDoc(doc) : readNoticeDoc(doc));
    });
    finishBoardLoad(kind, token, kind === "faq" ? sortFaqItems(items) : sortNoticeItems(items), "");
  }).catch(function (error) {
    console.error(error);
    const code = error && error.code ? String(error.code) : "";
    const label = kind === "faq" ? "FAQ" : "공지사항";
    finishBoardLoad(
      kind,
      token,
      null,
      label + "를 불러오지 못했습니다." + (code ? " (" + code + ")" : "")
    );
  });
}

function finishBoardLoad(kind, token, items, errorMessage) {
  if (kind === "faq" && token !== faqLoadToken) {
    return;
  }
  if (kind === "notice" && token !== noticeLoadToken) {
    return;
  }
  if (items) {
    if (kind === "faq") {
      faqItems = items;
      faqLoadState = "ready";
      faqLoadError = "";
    } else {
      noticeItems = items;
      noticeLoadState = "ready";
      noticeLoadError = "";
    }
  } else if (kind === "faq") {
    faqLoadState = "error";
    faqLoadError = errorMessage;
  } else {
    noticeLoadState = "error";
    noticeLoadError = errorMessage;
  }
  renderBoard(kind);
}

function showFaqFormError(message) {
  faqFormError.hidden = false;
  faqFormError.textContent = message;
}

function clearFaqFormError() {
  faqFormError.hidden = true;
  faqFormError.textContent = "";
}

function showNoticeFormError(message) {
  noticeFormError.hidden = false;
  noticeFormError.textContent = message;
}

function clearNoticeFormError() {
  noticeFormError.hidden = true;
  noticeFormError.textContent = "";
}

function setFaqWriteBusy(busy) {
  faqWriteBusy = busy;
  faqSaveButton.disabled = busy;
  faqCancelButton.disabled = busy;
  faqQuestionInput.disabled = busy;
  faqAnswerInput.disabled = busy;
  faqCategorySelect.disabled = busy;
  faqSortOrderInput.disabled = busy;
  renderFaqBoard();
}

function setNoticeWriteBusy(busy) {
  noticeWriteBusy = busy;
  noticeSaveButton.disabled = busy;
  noticeCancelButton.disabled = busy;
  noticeTitleInput.disabled = busy;
  noticeBodyInput.disabled = busy;
  noticePinnedInput.disabled = busy;
  renderNoticeBoard();
}

function resetFaqForm() {
  editingFaqId = "";
  faqFormTitle.textContent = "FAQ 등록";
  faqSaveButton.textContent = "등록하기";
  faqCancelButton.hidden = true;
  faqQuestionInput.value = "";
  faqAnswerInput.value = "";
  faqCategorySelect.value = "";
  faqSortOrderInput.value = "";
  clearFaqFormError();
}

function resetNoticeForm() {
  editingNoticeId = "";
  noticeFormTitle.textContent = "공지사항 등록";
  noticeSaveButton.textContent = "등록하기";
  noticeCancelButton.hidden = true;
  noticeTitleInput.value = "";
  noticeBodyInput.value = "";
  noticePinnedInput.checked = false;
  clearNoticeFormError();
}

function startFaqEdit(id) {
  const item = faqItems.find(function (entry) {
    return entry.id === id;
  });
  if (!item || faqWriteBusy) {
    return;
  }
  editingFaqId = item.id;
  faqFormTitle.textContent = "FAQ 수정";
  faqSaveButton.textContent = "수정하기";
  faqCancelButton.hidden = false;
  faqQuestionInput.value = item.question;
  faqAnswerInput.value = item.answer;
  faqCategorySelect.value = faqCategoryOf(item.category);
  faqSortOrderInput.value = String(item.sortOrder);
  clearFaqFormError();
  faqQuestionInput.focus();
}

function startNoticeEdit(id) {
  const item = noticeItems.find(function (entry) {
    return entry.id === id;
  });
  if (!item || noticeWriteBusy) {
    return;
  }
  editingNoticeId = item.id;
  noticeFormTitle.textContent = "공지사항 수정";
  noticeSaveButton.textContent = "수정하기";
  noticeCancelButton.hidden = false;
  noticeTitleInput.value = item.title;
  noticeBodyInput.value = item.body;
  noticePinnedInput.checked = item.pinned === true;
  clearNoticeFormError();
  noticeTitleInput.focus();
}

function faqFormValue() {
  const questionError = boardTextError(
    faqQuestionInput.value,
    500,
    "질문을 입력하세요.",
    "질문은 500자 이하로 입력하세요."
  );
  if (questionError) {
    return questionError;
  }
  const answerError = boardTextError(
    faqAnswerInput.value,
    8000,
    "답변을 입력하세요.",
    "답변은 8,000자 이하로 입력하세요."
  );
  if (answerError) {
    return answerError;
  }
  if (FAQ_CATEGORIES.indexOf(faqCategorySelect.value) === -1) {
    return "영역을 선택하세요.";
  }
  const sortOrder = boardSortOrder(faqSortOrderInput.value);
  if (sortOrder === null) {
    return "정렬 순서는 0 이상의 정수로 입력하세요.";
  }
  return {
    question: faqQuestionInput.value,
    answer: faqAnswerInput.value,
    category: faqCategorySelect.value,
    sortOrder: sortOrder
  };
}

function noticeFormValue() {
  const titleError = boardTextError(
    noticeTitleInput.value,
    200,
    "제목을 입력하세요.",
    "제목은 200자 이하로 입력하세요."
  );
  if (titleError) {
    return titleError;
  }
  const bodyError = boardTextError(
    noticeBodyInput.value,
    20000,
    "내용을 입력하세요.",
    "내용은 20,000자 이하로 입력하세요."
  );
  if (bodyError) {
    return bodyError;
  }
  return {
    title: noticeTitleInput.value,
    body: noticeBodyInput.value,
    pinned: noticePinnedInput.checked === true
  };
}

function boardWriteMessage(error, action) {
  const code = error && error.code ? String(error.code) : "";
  if (code === "permission-denied") {
    return "권한이 없습니다.";
  }
  return action + "하지 못했습니다." + (code ? " (" + code + ")" : "");
}

function saveFaq() {
  if (faqWriteBusy) {
    return;
  }
  const formValue = faqFormValue();
  if (typeof formValue === "string") {
    showFaqFormError(formValue);
    return;
  }
  clearFaqFormError();
  if (!isCurrentAdmin()) {
    showFaqFormError("관리자만 FAQ를 등록하거나 수정할 수 있습니다.");
    return;
  }
  const db = boardDb();
  if (!db || typeof firebase === "undefined" || !firebase.firestore) {
    showFaqFormError("FAQ를 저장할 수 없습니다.");
    return;
  }
  const editingId = editingFaqId;
  setFaqWriteBusy(true);
  const timestamp = firebase.firestore.FieldValue.serverTimestamp();
  const write = editingId
    ? db.collection("faqs").doc(editingId).update({
      question: formValue.question,
      answer: formValue.answer,
      category: formValue.category,
      sortOrder: formValue.sortOrder,
      updatedAt: timestamp
    })
    : db.collection("faqs").add({
      question: formValue.question,
      answer: formValue.answer,
      category: formValue.category,
      sortOrder: formValue.sortOrder,
      createdAt: timestamp,
      updatedAt: timestamp
    });
  write.then(function () {
    setFaqWriteBusy(false);
    resetFaqForm();
    reloadBoard("faq");
  }).catch(function (error) {
    setFaqWriteBusy(false);
    console.error(error);
    showFaqFormError(boardWriteMessage(error, editingId ? "FAQ를 수정" : "FAQ를 등록"));
  });
}

function deleteFaq(id) {
  if (faqWriteBusy || !id) {
    return;
  }
  if (!isCurrentAdmin()) {
    showFaqFormError("관리자만 FAQ를 삭제할 수 있습니다.");
    return;
  }
  if (!window.confirm("이 FAQ를 삭제할까요?")) {
    return;
  }
  const db = boardDb();
  if (!db) {
    showFaqFormError("FAQ를 삭제할 수 없습니다.");
    return;
  }
  clearFaqFormError();
  setFaqWriteBusy(true);
  db.collection("faqs").doc(id).delete().then(function () {
    setFaqWriteBusy(false);
    if (editingFaqId === id) {
      resetFaqForm();
    }
    reloadBoard("faq");
  }).catch(function (error) {
    setFaqWriteBusy(false);
    console.error(error);
    showFaqFormError(boardWriteMessage(error, "FAQ를 삭제"));
  });
}

function saveNotice() {
  if (noticeWriteBusy) {
    return;
  }
  const formValue = noticeFormValue();
  if (typeof formValue === "string") {
    showNoticeFormError(formValue);
    return;
  }
  clearNoticeFormError();
  if (!isCurrentAdmin()) {
    showNoticeFormError("관리자만 공지사항을 등록하거나 수정할 수 있습니다.");
    return;
  }
  const db = boardDb();
  if (!db || typeof firebase === "undefined" || !firebase.firestore) {
    showNoticeFormError("공지사항을 저장할 수 없습니다.");
    return;
  }
  const editingId = editingNoticeId;
  setNoticeWriteBusy(true);
  const timestamp = firebase.firestore.FieldValue.serverTimestamp();
  const write = editingId
    ? db.collection("notices").doc(editingId).update({
      title: formValue.title,
      body: formValue.body,
      pinned: formValue.pinned,
      updatedAt: timestamp
    })
    : db.collection("notices").add({
      title: formValue.title,
      body: formValue.body,
      pinned: formValue.pinned,
      createdAt: timestamp,
      updatedAt: timestamp
    });
  write.then(function () {
    setNoticeWriteBusy(false);
    resetNoticeForm();
    reloadBoard("notice");
  }).catch(function (error) {
    setNoticeWriteBusy(false);
    console.error(error);
    showNoticeFormError(boardWriteMessage(error, editingId ? "공지사항을 수정" : "공지사항을 등록"));
  });
}

function deleteNotice(id) {
  if (noticeWriteBusy || !id) {
    return;
  }
  if (!isCurrentAdmin()) {
    showNoticeFormError("관리자만 공지사항을 삭제할 수 있습니다.");
    return;
  }
  if (!window.confirm("이 공지사항을 삭제할까요?")) {
    return;
  }
  const db = boardDb();
  if (!db) {
    showNoticeFormError("공지사항을 삭제할 수 없습니다.");
    return;
  }
  clearNoticeFormError();
  setNoticeWriteBusy(true);
  db.collection("notices").doc(id).delete().then(function () {
    setNoticeWriteBusy(false);
    if (editingNoticeId === id) {
      resetNoticeForm();
    }
    reloadBoard("notice");
  }).catch(function (error) {
    setNoticeWriteBusy(false);
    console.error(error);
    showNoticeFormError(boardWriteMessage(error, "공지사항을 삭제"));
  });
}

faqFilters.addEventListener("click", function (event) {
  const button = event.target.closest(".faq-filter");
  if (!button || !faqFilters.contains(button)) {
    return;
  }
  const category = button.getAttribute("data-faq-category");
  if (!category || category === faqCategoryFilter) {
    return;
  }
  faqCategoryFilter = category;
  syncFaqFilters();
  renderFaqBoard();
});
toggleFaqAdminButton.addEventListener("click", function () {
  faqAdminListExpanded = !faqAdminListExpanded;
  syncFaqAdminList();
});
toggleNoticeAdminButton.addEventListener("click", function () {
  noticeAdminListExpanded = !noticeAdminListExpanded;
  syncNoticeAdminList();
});
syncFaqAdminList();
syncNoticeAdminList();
faqSaveButton.addEventListener("click", saveFaq);
faqCancelButton.addEventListener("click", resetFaqForm);
noticeSaveButton.addEventListener("click", saveNotice);
noticeCancelButton.addEventListener("click", resetNoticeForm);
