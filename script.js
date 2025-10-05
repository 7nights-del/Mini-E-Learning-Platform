// Course data array
const courses = [
  {
    id: 1,
    title: "Web Design Basics",
    description: "Learn the fundamentals of web design including layout, color theory, and typography.",
    image: "src/assets/course-design.jpg",
    instructor: "Jane Doe",
    lessonsCount: 5,
    duration: "3h 20m",
    level: "Beginner",
    lessons: [
      { id: 1, title: "Introduction to Web Design", completed: false },
      { id: 2, title: "Color Theory", completed: false },
      { id: 3, title: "Typography Basics", completed: false },
      { id: 4, title: "Layout and Grids", completed: false },
      { id: 5, title: "Responsive Design", completed: false }
    ],
    completed: false
  },
  {
    id: 2,
    title: "Marketing 101",
    description: "Understand the basics of marketing, branding, and customer engagement.",
    image: "src/assets/course-marketing.jpg",
    instructor: "John Smith",
    lessonsCount: 4,
    duration: "2h 45m",
    level: "Beginner",
    lessons: [
      { id: 1, title: "Marketing Fundamentals", completed: false },
      { id: 2, title: "Branding Basics", completed: false },
      { id: 3, title: "Customer Engagement", completed: false },
      { id: 4, title: "Digital Marketing", completed: false }
    ],
    completed: false
  },
  {
    id: 3,
    title: "Web Development",
    description: "Get started with web development using HTML, CSS, and JavaScript.",
    image: "src/assets/course-web.jpg",
    instructor: "Alice Johnson",
    lessonsCount: 6,
    duration: "4h 10m",
    level: "Intermediate",
    lessons: [
      { id: 1, title: "HTML Basics", completed: false },
      { id: 2, title: "CSS Fundamentals", completed: false },
      { id: 3, title: "JavaScript Introduction", completed: false },
      { id: 4, title: "DOM Manipulation", completed: false },
      { id: 5, title: "Events and Listeners", completed: false },
      { id: 6, title: "Project: Build a Website", completed: false }
    ],
    completed: false
  }
];

// DOM elements
const homePage = document.getElementById("home");
const courseDetailPage = document.getElementById("course-detail");
const coursesList = document.getElementById("courses-list");
const backBtn = document.getElementById("back-btn");
const courseTitle = document.getElementById("course-title");
const courseImage = document.getElementById("course-image");
const courseDescription = document.getElementById("course-description");
const instructor = document.getElementById("instructor");
const lessonsCount = document.getElementById("lessons-count");
const duration = document.getElementById("duration");
const lessonsList = document.getElementById("lessons-list");
const markCompleteBtn = document.getElementById("mark-complete-btn");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

let currentCourseId = null;

// Load completion data from localStorage
function loadProgress() {
  const saved = localStorage.getItem("courseProgress");
  if (saved) {
    const progressData = JSON.parse(saved);
    courses.forEach(course => {
      if (progressData[course.id]) {
        course.completed = progressData[course.id].completed;
        course.lessons.forEach(lesson => {
          lesson.completed = progressData[course.id].lessons[lesson.id] || false;
        });
      }
    });
  }
}

// Save completion data to localStorage
function saveProgress() {
  const progressData = {};
  courses.forEach(course => {
    progressData[course.id] = {
      completed: course.completed,
      lessons: {}
    };
    course.lessons.forEach(lesson => {
      progressData[course.id].lessons[lesson.id] = lesson.completed;
    });
  });
  localStorage.setItem("courseProgress", JSON.stringify(progressData));
}

// Calculate progress percentage for a course
function calculateProgress(course) {
  const completedLessons = course.lessons.filter(l => l.completed).length;
  return Math.round((completedLessons / course.lessons.length) * 100);
}

// Render the home page course cards
function renderCourses() {
  coursesList.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", "false");
    card.addEventListener("click", () => openCourseDetail(course.id));
    card.addEventListener("keypress", e => {
      if (e.key === "Enter" || e.key === " ") {
        openCourseDetail(course.id);
      }
    });

    const img = document.createElement("img");
    img.src = course.image;
    img.alt = course.title;

    const content = document.createElement("div");
    content.className = "course-content";

    const title = document.createElement("h3");
    title.className = "course-title";
    title.textContent = course.title;

    const desc = document.createElement("p");
    desc.className = "course-description";
    desc.textContent = course.description;

    const meta = document.createElement("div");
    meta.className = "course-meta";
    meta.innerHTML = `
      <span>Instructor: ${course.instructor}</span>
      <span>Lessons: ${course.lessonsCount}</span>
      <span>Duration: ${course.duration}</span>
    `;

    const progressBar = document.createElement("div");
    progressBar.className = "progress-bar";

    const progressFillDiv = document.createElement("div");
    progressFillDiv.className = "progress-fill";
    const progressPercent = calculateProgress(course);
    progressFillDiv.style.width = progressPercent + "%";

    progressBar.appendChild(progressFillDiv);

    content.appendChild(title);
    content.appendChild(desc);
    content.appendChild(meta);
    content.appendChild(progressBar);

    if (course.completed) {
      const badge = document.createElement("div");
      badge.className = "completed-badge";
      badge.textContent = "Completed";
      card.appendChild(badge);
    }

    card.appendChild(img);
    card.appendChild(content);
    coursesList.appendChild(card);
  });
}

// Open course detail page
function openCourseDetail(courseId) {
  currentCourseId = courseId;
  const course = courses.find(c => c.id === courseId);
  if (!course) return;

  courseTitle.textContent = course.title;
  courseImage.src = course.image;
  courseImage.alt = course.title;
  courseDescription.textContent = course.description;
  instructor.textContent = `Instructor: ${course.instructor}`;
  lessonsCount.textContent = `Lessons: ${course.lessonsCount}`;
  duration.textContent = `Duration: ${course.duration}`;

  const progressPercent = calculateProgress(course);
  progressFill.style.width = progressPercent + "%";
  progressText.textContent = `${progressPercent}%`;

  renderLessons(course);

  homePage.classList.add("hidden");
  courseDetailPage.classList.remove("hidden");
}

// Render lessons list
function renderLessons(course) {
  lessonsList.innerHTML = "";
  course.lessons.forEach(lesson => {
    const li = document.createElement("li");
    li.className = lesson.completed ? "completed" : "";
    li.innerHTML = `
      <span>${lesson.title}</span>
      <input type="checkbox" ${lesson.completed ? "checked" : ""} data-lesson-id="${lesson.id}">
    `;
    lessonsList.appendChild(li);
  });
}

// Event listeners
backBtn.addEventListener("click", () => {
  courseDetailPage.classList.add("hidden");
  homePage.classList.remove("hidden");
  renderCourses();
});

markCompleteBtn.addEventListener("click", () => {
  const course = courses.find(c => c.id === currentCourseId);
  if (course) {
    course.completed = true;
    course.lessons.forEach(lesson => lesson.completed = true);
    saveProgress();
    renderLessons(course);
    const progressPercent = calculateProgress(course);
    progressFill.style.width = progressPercent + "%";
    progressText.textContent = `${progressPercent}%`;
  }
});

lessonsList.addEventListener("change", e => {
  if (e.target.type === "checkbox") {
    const lessonId = parseInt(e.target.dataset.lessonId);
    const course = courses.find(c => c.id === currentCourseId);
    if (course) {
      const lesson = course.lessons.find(l => l.id === lessonId);
      if (lesson) {
        lesson.completed = e.target.checked;
        course.completed = course.lessons.every(l => l.completed);
        saveProgress();
        const progressPercent = calculateProgress(course);
        progressFill.style.width = progressPercent + "%";
        progressText.textContent = `${progressPercent}%`;
        e.target.closest("li").className = lesson.completed ? "completed" : "";
      }
    }
  }
});

// Initialize
loadProgress();
renderCourses();
