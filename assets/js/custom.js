
const form = document.getElementById("lab11-form");
const submitBtn = document.getElementById("submit-btn");
const formResult = document.getElementById("form-result");
const averageResult = document.getElementById("average-result");


const phoneInput = form.querySelector('[name="phone"]');

phoneInput.addEventListener("input", function () {
    let digits = phoneInput.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
        digits = digits.slice(3);
    }

    digits = digits.slice(0, 8);

    phoneInput.value = digits
        ? "+370 " + digits.slice(0, 3) +
          (digits.length > 3 ? " " + digits.slice(3) : "")
        : "";
});

// Enable Submit only when all fields are filled

form.addEventListener("input", function () {
    let allValid = true;

    form.querySelectorAll("input").forEach(function (input) {
        if (!validateField(input)) {
            allValid = false;
        }
    });

    submitBtn.disabled = !allValid;
});


// Process form when Submit is clicked
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);

    const data = {
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        rating1: Number(formData.get("rating1")),
        rating2: Number(formData.get("rating2")),
        rating3: Number(formData.get("rating3"))
    };

    // Display object in browser console
    console.log(data);

    // Display submitted data on website
   
formResult.innerHTML = `
    <div class="submitted-card">
        <h4>Submitted Information</h4>
        <p><strong>First Name:</strong> ${data.firstName}</p>
        <p><strong>Last Name:</strong> ${data.lastName}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Address:</strong> ${data.address}</p>
        <p><strong>Rating 1:</strong> ${data.rating1}</p>
        <p><strong>Rating 2:</strong> ${data.rating2}</p>
        <p><strong>Rating 3:</strong> ${data.rating3}</p>
    </div>
`;


    // Calculate average rating
    const average =
        (data.rating1 + data.rating2 + data.rating3) / 3;

    averageResult.textContent =
        data.firstName + " " + data.lastName + ": " +
        average.toFixed(2);
        // Hide the form after successful submission
form.style.display = "none";
});


function validateField(input) {
    const value = input.value.trim();
    let error = "";

    if (value === "") {
        error = "This field is required.";
    } else if (input.name === "firstName" || input.name === "lastName") {
        if (!/^\p{L}+$/u.test(value)) {
            error = "Use letters only.";
        }
    } else if (input.name === "email") {
        if (!input.checkValidity()) {
            error = "Enter a valid email address.";
        }
        
    }  else if (input.name === "phone") {
    const phoneRegex = /^\+370\s?6\d{2}\s?\d{5}$/;

    if (!phoneRegex.test(value)) {
        error = "Enter a valid Lithuanian mobile number.";
    }
}
    

    let message = input.parentElement.querySelector(".lab11-error-message");

    if (!message) {
        message = document.createElement("div");
        message.className = "lab11-error-message";
        input.parentElement.appendChild(message);
    }

    message.textContent = error;

    input.classList.toggle("lab11-error", error !== "");
    input.classList.toggle("lab11-valid", error === "");

    return error === "";
}

// Clear button functionality
const clearBtn = document.getElementById("clear-btn");

clearBtn.addEventListener("click", function () {
    form.reset();

    form.querySelectorAll("input").forEach(function (input) {
        input.classList.remove("lab11-error", "lab11-valid");

        const message = input.parentElement.querySelector(".lab11-error-message");

        if (message) {
            message.textContent = "";
        }
    });

    formResult.innerHTML = "";
    averageResult.textContent = "";

    submitBtn.disabled = true;
    form.style.display = "block";
});

// Lab 12 - Skills Data
const defaultSkills = [
    { name: "JavaScript", status: "Planned", xp: 40 },
    { name: "React", status: "Planned", xp: 40 },
    { name: "Python", status: "In Progress", xp: 60 },
    { name: "Machine Learning", status: "In Progress", xp: 60 },
    { name: "HTML", status: "Completed", xp: 50 },
    { name: "CSS", status: "Completed", xp: 50 }
];

const skillStatuses = ["Planned", "In Progress", "Completed"];
const skillsStorageKey = "skillsData";
const skillBoard = document.getElementById("skill-board");
let skills = loadSkills();

function loadSkills() {
    try {
        const savedSkills = JSON.parse(localStorage.getItem(skillsStorageKey));

        if (Array.isArray(savedSkills)) {
            return defaultSkills.map(function (skill) {
                const savedSkill = savedSkills.find(function (item) {
                    return item && item.name === skill.name;
                });

                return {
                    ...skill,
                    status: savedSkill && skillStatuses.includes(savedSkill.status)
                        ? savedSkill.status
                        : skill.status
                };
            });
        }
    } catch (error) {
        console.warn("Saved skill progress could not be loaded.", error);
    }

    return defaultSkills.map(function (skill) {
        return { ...skill };
    });
}

// Generate all cards from the skills array and place them in their status columns.
function renderSkills() {
    const columns = {
        "Planned": document.getElementById("planned-skills"),
        "In Progress": document.getElementById("in-progress-skills"),
        "Completed": document.getElementById("completed-skills")
    };

    Object.values(columns).forEach(function (column) {
        column.replaceChildren();
    });

    skills.forEach(function (skill, index) {
        const card = document.createElement("div");
        card.className = "skill-card";
        card.dataset.skillIndex = index;

        const name = document.createElement("h4");
        name.textContent = skill.name;

        const experience = document.createElement("p");
        experience.textContent = skill.xp + " XP";

        const status = document.createElement("select");
        status.className = "skill-status";
        status.setAttribute("aria-label", "Change status for " + skill.name);
        status.dataset.skillIndex = index;

        skillStatuses.forEach(function (value) {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            option.selected = skill.status === value;
            status.appendChild(option);
        });

        card.append(name, experience, status);
        columns[skill.status].appendChild(card);
    });
}

function saveSkills() {
    try {
        localStorage.setItem(skillsStorageKey, JSON.stringify(skills));
    } catch (error) {
        console.warn("Skill progress could not be saved in this browser.", error);
    }
}

// Save the selected status and refresh every part of the progress module.
function changeSkillStatus(event) {
    const statusSelect = event.target.closest(".skill-status");

    if (!statusSelect || !skillBoard.contains(statusSelect)) {
        return;
    }

    const skill = skills[Number(statusSelect.dataset.skillIndex)];
    if (!skill || !skillStatuses.includes(statusSelect.value)) {
        return;
    }

    skill.status = statusSelect.value;
    saveSkills();
    renderSkills();
    updateProgress();
}

function updateProgress() {
    const completedSkills = skills.filter(function (skill) {
        return skill.status === "Completed";
    });
    const totalXP = completedSkills.reduce(function (total, skill) {
        return total + skill.xp;
    }, 0);

    let level;
    let rank;
    let levelStart;
    let nextLevelXP;

    if (totalXP < 50) {
        level = 1;
        rank = "Beginner";
        levelStart = 0;
        nextLevelXP = 50;
    } else if (totalXP < 150) {
        level = 2;
        rank = "Trainee";
        levelStart = 50;
        nextLevelXP = 150;
    } else if (totalXP < 300) {
        level = 3;
        rank = "Specialist";
        levelStart = 150;
        nextLevelXP = 300;
    } else {
        level = 4;
        rank = "Professional";
        levelStart = 300;
        nextLevelXP = 300;
    }

    const progress = level === 4
        ? 100
        : ((totalXP - levelStart) / (nextLevelXP - levelStart)) * 100;

    document.getElementById("total-xp").textContent = totalXP + " XP";
    document.getElementById("user-level").textContent = level;
    document.getElementById("user-rank").textContent = rank;

    const progressTrack = document.getElementById("xp-progress-track");
    const progressFill = document.getElementById("xp-progress-fill");
    progressFill.style.width = progress + "%";
    progressTrack.setAttribute("aria-valuenow", Math.round(progress));

    const levelXP = Math.min(totalXP, nextLevelXP) - levelStart;
    const levelXPNeeded = nextLevelXP - levelStart;
    document.getElementById("xp-progress-label").textContent = level === 4
        ? "300 / 300 XP - maximum progress"
        : levelXP + " / " + levelXPNeeded + " XP toward Level " + (level + 1);

    document.getElementById("total-skills").textContent = skills.length;
    document.getElementById("completed-skills-count").textContent = completedSkills.length;
    document.getElementById("completion-rate").textContent = skills.length
        ? ((completedSkills.length / skills.length) * 100).toFixed(2) + "%"
        : "0%";
}

skillBoard.addEventListener("change", changeSkillStatus);

renderSkills();
updateProgress();
