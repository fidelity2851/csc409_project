/* ===== FUTO Course Registration Portal - Shared JavaScript ===== */

// ===== Course Data (Organized by Department > Level > Semester) =====
const COURSE_DATA = {
    "Computer Science": {
        100: {
            "First": [
                { code: "CSC 101", title: "Introduction to Computer Science", units: 3, type: "C" },
                { code: "CSC 103", title: "Introduction to Programming (BASIC/Visual Basic)", units: 3, type: "C" },
                { code: "MTH 101", title: "Elementary Mathematics I (Algebra & Trigonometry)", units: 3, type: "C" },
                { code: "PHY 101", title: "General Physics I (Mechanics)", units: 3, type: "C" },
                { code: "CHM 101", title: "General Chemistry I", units: 3, type: "C" },
                { code: "GST 101", title: "Use of English I", units: 2, type: "C" },
                { code: "GST 103", title: "Nigerian Peoples and Culture", units: 2, type: "C" }
            ],
            "Second": [
                { code: "CSC 102", title: "Introduction to Problem Solving", units: 3, type: "C" },
                { code: "CSC 104", title: "Introduction to Programming (FORTRAN)", units: 3, type: "C" },
                { code: "MTH 102", title: "Elementary Mathematics II (Calculus)", units: 3, type: "C" },
                { code: "PHY 102", title: "General Physics II (Electricity & Magnetism)", units: 3, type: "C" },
                { code: "CHM 102", title: "General Chemistry II", units: 3, type: "C" },
                { code: "GST 102", title: "Use of English II", units: 2, type: "C" },
                { code: "GST 108", title: "Social Sciences (Intro to Sociology)", units: 2, type: "E" }
            ]
        },
        200: {
            "First": [
                { code: "CSC 201", title: "Computer Programming I (C Language)", units: 3, type: "C" },
                { code: "CSC 203", title: "Discrete Structures", units: 3, type: "C" },
                { code: "CSC 205", title: "Computer Hardware", units: 3, type: "C" },
                { code: "MTH 201", title: "Mathematical Methods I", units: 3, type: "C" },
                { code: "STA 201", title: "Statistics for Physical Sciences", units: 3, type: "C" },
                { code: "GST 201", title: "Philosophy and Logic", units: 2, type: "C" }
            ],
            "Second": [
                { code: "CSC 202", title: "Computer Programming II (C++)", units: 3, type: "C" },
                { code: "CSC 204", title: "Fundamentals of Data Structures", units: 3, type: "C" },
                { code: "CSC 206", title: "Introduction to File Processing", units: 3, type: "C" },
                { code: "MTH 202", title: "Mathematical Methods II", units: 3, type: "C" },
                { code: "STA 202", title: "Statistics for Physical Sciences II", units: 3, type: "C" },
                { code: "GST 202", title: "Peace Studies and Conflict Resolution", units: 2, type: "E" }
            ]
        },
        300: {
            "First": [
                { code: "CSC 301", title: "Data Structures and Algorithms", units: 3, type: "C" },
                { code: "CSC 303", title: "Computer Architecture and Organization", units: 3, type: "C" },
                { code: "CSC 305", title: "Operating Systems I", units: 3, type: "C" },
                { code: "CSC 307", title: "System Analysis and Design", units: 3, type: "C" },
                { code: "CSC 309", title: "Formal Languages and Automata Theory", units: 3, type: "C" },
                { code: "CSC 311", title: "Assembly Language Programming", units: 3, type: "C" }
            ],
            "Second": [
                { code: "CSC 302", title: "Object-Oriented Programming (Java)", units: 3, type: "C" },
                { code: "CSC 304", title: "Database Management Systems", units: 3, type: "C" },
                { code: "CSC 306", title: "Operating Systems II", units: 3, type: "C" },
                { code: "CSC 308", title: "Software Engineering I", units: 3, type: "C" },
                { code: "CSC 310", title: "Introduction to Numerical Computing", units: 3, type: "C" },
                { code: "CSC 312", title: "Computer Networks", units: 3, type: "E" }
            ]
        },
        400: {
            "First": [
                { code: "CSC 401", title: "Artificial Intelligence", units: 3, type: "C" },
                { code: "CSC 403", title: "Compiler Construction", units: 3, type: "C" },
                { code: "CSC 405", title: "Computer Networks and Communication", units: 3, type: "C" },
                { code: "CSC 407", title: "Numerical Computing", units: 3, type: "C" },
                { code: "CSC 409", title: "Human-Computer Interaction", units: 3, type: "C" },
                { code: "CSC 411", title: "Operations Research", units: 3, type: "C" },
                { code: "CSC 413", title: "Simulation and Modeling", units: 3, type: "E" }
            ],
            "Second": [
                { code: "CSC 402", title: "Software Engineering II", units: 3, type: "C" },
                { code: "CSC 404", title: "Information Storage and Retrieval", units: 3, type: "C" },
                { code: "CSC 406", title: "Programming Languages (Concepts)", units: 3, type: "C" },
                { code: "CSC 408", title: "Theory of Computing", units: 3, type: "C" },
                { code: "CSC 410", title: "Computer Graphics", units: 3, type: "C" },
                { code: "CSC 412", title: "Introduction to Cryptography", units: 3, type: "E" },
                { code: "CSC 414", title: "Industrial Training (SIWES)", units: 6, type: "C" }
            ]
        },
        500: {
            "First": [
                { code: "CSC 501", title: "Final Year Project I", units: 3, type: "C" },
                { code: "CSC 503", title: "Advanced Database Systems", units: 3, type: "C" },
                { code: "CSC 505", title: "Information Security", units: 3, type: "C" },
                { code: "CSC 507", title: "Distributed Systems", units: 3, type: "C" },
                { code: "CSC 509", title: "Data Mining and Machine Learning", units: 3, type: "E" },
                { code: "CSC 511", title: "Mobile Computing", units: 3, type: "E" }
            ],
            "Second": [
                { code: "CSC 502", title: "Final Year Project II", units: 3, type: "C" },
                { code: "CSC 504", title: "Advanced Computer Architecture", units: 3, type: "C" },
                { code: "CSC 506", title: "Expert Systems", units: 3, type: "C" },
                { code: "CSC 508", title: "Cloud Computing", units: 3, type: "E" },
                { code: "CSC 510", title: "Internet and Web Technology", units: 3, type: "C" },
                { code: "CSC 512", title: "E-Commerce Systems", units: 3, type: "E" }
            ]
        }
    },
    "Electrical/Electronic Engineering": {
        400: {
            "First": [
                { code: "EEE 401", title: "Electromagnetic Fields and Waves", units: 3, type: "C" },
                { code: "EEE 403", title: "Control Engineering I", units: 3, type: "C" },
                { code: "EEE 405", title: "Digital Electronics", units: 3, type: "C" },
                { code: "EEE 407", title: "Communication Engineering I", units: 3, type: "C" },
                { code: "EEE 409", title: "Electrical Machines II", units: 3, type: "C" },
                { code: "EEE 411", title: "Power Systems Analysis", units: 3, type: "E" }
            ],
            "Second": [
                { code: "EEE 402", title: "Control Engineering II", units: 3, type: "C" },
                { code: "EEE 404", title: "Communication Engineering II", units: 3, type: "C" },
                { code: "EEE 406", title: "Microprocessor Systems", units: 3, type: "C" },
                { code: "EEE 408", title: "Instrumentation Engineering", units: 3, type: "C" },
                { code: "EEE 410", title: "Industrial Training (SIWES)", units: 6, type: "C" }
            ]
        }
    },
    "Mechanical Engineering": {
        400: {
            "First": [
                { code: "MEE 401", title: "Thermodynamics II", units: 3, type: "C" },
                { code: "MEE 403", title: "Fluid Mechanics II", units: 3, type: "C" },
                { code: "MEE 405", title: "Mechanics of Machines II", units: 3, type: "C" },
                { code: "MEE 407", title: "Machine Design I", units: 3, type: "C" },
                { code: "MEE 409", title: "Manufacturing Technology II", units: 3, type: "C" },
                { code: "MEE 411", title: "Engineering Materials II", units: 3, type: "E" }
            ],
            "Second": [
                { code: "MEE 402", title: "Heat Transfer", units: 3, type: "C" },
                { code: "MEE 404", title: "Machine Design II", units: 3, type: "C" },
                { code: "MEE 406", title: "Control Engineering", units: 3, type: "C" },
                { code: "MEE 408", title: "Industrial Training (SIWES)", units: 6, type: "C" }
            ]
        }
    }
};

const DEPARTMENTS = Object.keys(COURSE_DATA);
const LEVELS = [100, 200, 300, 400, 500];
const SEMESTERS = ["First", "Second"];
const MAX_CREDIT_UNITS = 30;

// ===== LocalStorage Helpers =====

function saveStudentData(data) {
    localStorage.setItem("futo_student", JSON.stringify(data));
}

function getStudentData() {
    const data = localStorage.getItem("futo_student");
    return data ? JSON.parse(data) : null;
}

function saveRegisteredCourses(courses) {
    localStorage.setItem("futo_courses", JSON.stringify(courses));
}

function getRegisteredCourses() {
    const data = localStorage.getItem("futo_courses");
    return data ? JSON.parse(data) : [];
}

function clearAllData() {
    localStorage.removeItem("futo_student");
    localStorage.removeItem("futo_courses");
}

function logout() {
    clearAllData();
    window.location.href = "index.html";
}

// ===== Utility Functions =====

function getAvailableCourses(department, level, semester) {
    if (COURSE_DATA[department] && COURSE_DATA[department][level] && COURSE_DATA[department][level][semester]) {
        return COURSE_DATA[department][level][semester];
    }
    return [];
}

function getTotalCredits(courses) {
    return courses.reduce((sum, course) => sum + course.units, 0);
}

function requireAuth() {
    const student = getStudentData();
    if (!student) {
        window.location.href = "index.html";
        return null;
    }
    return student;
}

// ===== Session Timestamp =====

function getSessionDate() {
    const now = new Date();
    return now.toLocaleDateString("en-NG", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function getCurrentAcademicSession() {
    const now = new Date();
    const year = now.getFullYear();
    return `${year - 1}/${year}`;
}
