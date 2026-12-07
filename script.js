
function goTo(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// Select a course from the course cards
function chooseCourse(course) {
    document.getElementById("course").value = course;
    goTo("register");
}

// Registration form submission
document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let studentId = document.getElementById("studentId").value.trim();
    let email = document.getElementById("email").value.trim();
    let department = document.getElementById("department").value;
    let cgpaValue = document.getElementById("cgpa").value;
    let cgpa = Number(cgpaValue);
    let course = document.getElementById("course").value;

    let result = document.getElementById("result");

    result.style.display = "block";

    // Validate empty fields
    if (!name || !studentId || !email || !department ||
        cgpaValue === "" || !course) {

        showError("Please complete all registration fields.");
        return;
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("Please enter a valid email address.");
        return;
    }

    // Validate CGPA
    if (!Number.isFinite(cgpa) || cgpa < 0 || cgpa > 10) {
        showError("CGPA must be between 0 and 10.");
        return;
    }

    // Course eligibility requirements
    let minimum = 0;

    if (course === "Data Science") {
        minimum = 6;
    }

    if (course === "Machine Learning") {
        minimum = 7;
    }

    // Check eligibility
    if (cgpa >= minimum) {

        result.style.background = "#e9f9f1";
        result.style.color = "#126b4d";

        result.innerHTML = `
            <h3>✓ Eligibility Confirmed!</h3>
            <p>Congratulations, ${escapeHTML(name)}!</p>
            <p>Your sample eligibility check was successful.</p>
            <p><b>Student ID:</b> ${escapeHTML(studentId)}</p>
            <p><b>Department:</b> ${escapeHTML(department)}</p>
            <p><b>Selected Course:</b> ${escapeHTML(course)}</p>
            <p><b>CGPA:</b> ${cgpa.toFixed(2)}</p>
            <p>Please contact your institution to complete official enrollment.</p>
        `;

    } else {

        result.style.background = "#fff0f0";
        result.style.color = "#b42318";

        result.innerHTML = `
            <h3>Eligibility Not Met</h3>
            <p>Hello ${escapeHTML(name)}.</p>
            <p>Your CGPA does not meet the sample requirement for
            ${escapeHTML(course)}.</p>
            <p><b>Minimum CGPA:</b> ${minimum.toFixed(1)}</p>
            <p>Please select another course or contact your academic department.</p>
        `;
    }

    result.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});

// Display validation errors
function showError(message) {
    let result = document.getElementById("result");

    result.style.display = "block";
    result.style.background = "#fff0f0";
    result.style.color = "#b42318";
    result.textContent = message;
}

// Safely display student information
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Registration assistant
function ask(type) {

    let answers = {
        courses: "We currently offer Python Programming, Data Science, Machine Learning and Web Development.",

        eligibility: "Enter your CGPA and select a course in the registration form. The system checks your CGPA against the sample course requirement.",

        data: "The sample minimum CGPA requirement for Data Science is 6.0.",

        register: "Go to the Student Registration section, enter your details, select your course and click Check Eligibility & Register."
    };

    document.getElementById("chatMessage").textContent = answers[type];
}
