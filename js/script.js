/*
<!-- CST 2309 Final Project By: Ibrahim Sawadogo -->
*/

// Mark the current page in the navigation.
function updateNavigation() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll("nav a");

    for (let i = 0; i < links.length; i++) {
        const link = links[i];
        const active = link.getAttribute("href") === currentPage;
        link.classList.toggle("active", active);

        if (active) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    }
}

// Return the selected plan's monthly price for the membership preview.
function getMembershipPrice(plan) {
    switch (plan) {
        case "Basic":
            return 25;
        case "Premium":
            return 50;
        case "Student":
            return 20;
        case "Family":
            return 80;
        default:
            return null;
    }
}

// Membership registration: runs only on the registration page.
function setupRegistration() {
    // Validate the membership form when the Submit / Join Now button is clicked.
    const form = document.getElementById("registration-form");
    const errorBox = document.getElementById("form-errors");
    const errorList = document.getElementById("error-list");
    const successBox = document.getElementById("form-success");

    const membership = document.getElementById("membership");
    const priceDisplay = document.getElementById("membership-price");

    function updatePrice() {
        const price = getMembershipPrice(membership.value);
        if (price === null) {
            priceDisplay.textContent = "Choose a membership to see your monthly price.";
        } else {
            priceDisplay.textContent = "Monthly membership price: $" + price;
        }
    }

    membership.addEventListener("change", updatePrice);
    updatePrice();

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const errors = [];
        errorList.textContent = "";
        errorBox.hidden = true;
        successBox.hidden = true;
        errorBox.classList.remove("error");
        successBox.classList.remove("success");

        const invalidFields = form.querySelectorAll('[aria-invalid="true"]');
        for (let i = 0; i < invalidFields.length; i++) {
            invalidFields[i].removeAttribute("aria-invalid");
            invalidFields[i].classList.remove("invalid");
        }

        function addError(field, message) {
            errors.push(message);
            field.setAttribute("aria-invalid", "true");
            field.classList.add("invalid");
        }

        const firstName = document.getElementById("first-name");
        const lastName = document.getElementById("last-name");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const birthDate = document.getElementById("birth-date");
        const age = document.getElementById("age");
        const emergencyName = document.getElementById("emergency-name");
        const emergencyPhone = document.getElementById("emergency-phone");
        const goals = document.getElementById("goals");
        const workoutTime = form.querySelector('input[name="workoutTime"]:checked');

        // Phone number format.
        const phonePattern = /^(?:\(\d{3}\) ?|\d{3}[- .]?)\d{3}[- .]?\d{4}$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (firstName.value.trim() === "") {
            addError(firstName, "Enter your first name.");
        }
        if (lastName.value.trim() === "") {
            addError(lastName, "Enter your last name.");
        }
        if (!emailPattern.test(email.value.trim()) || email.validity.typeMismatch) {
            addError(email, "Enter a valid email address (name@domain.com).");
        }
        if (!phonePattern.test(phone.value.trim())) {
            addError(phone, "Enter a valid phone number, such as 555-123-4567.");
        }

        const ageNumber = Number(age.value);
        const validAge = age.value !== "" && Number.isInteger(ageNumber) && ageNumber >= 16 && ageNumber <= 99;
        if (!validAge) {
            addError(age, "Enter a whole-number age between 16 and 99.");
        }

        // Date of birth check.
        const today = new Date();
        const birthday = new Date(birthDate.value + "T00:00:00");
        if (!birthDate.value || Number.isNaN(birthday.getTime()) || birthday > today) {
            addError(birthDate, "Enter a valid date of birth that is not in the future.");
        } else {
            let actualAge = today.getFullYear() - birthday.getFullYear();
            if (today.getMonth() < birthday.getMonth() ||
                (today.getMonth() === birthday.getMonth() && today.getDate() < birthday.getDate())) {
                actualAge--;
            }
            if (validAge && actualAge !== ageNumber) {
                addError(birthDate, "Your date of birth must match the age you entered.");
            }
        }

        if (emergencyName.value.trim() === "") {
            addError(emergencyName, "Enter your emergency contact's name.");
        }
        if (!phonePattern.test(emergencyPhone.value.trim())) {
            addError(emergencyPhone, "Enter a valid emergency contact phone number.");
        }
        if (getMembershipPrice(membership.value) === null) {
            addError(membership, "Select a membership type.");
        }
        if (goals.value.trim().length < 10) {
            addError(goals, "Describe your fitness goals using at least 10 characters.");
        }
        if (!workoutTime) {
            addError(form.querySelector('input[name="workoutTime"]'), "Select your preferred workout time.");
        }

        const terms = form.querySelectorAll('input[type="checkbox"]');
        const termMessages = [
            "Agree to the terms and conditions.",
            "Confirm that you understand the monthly membership charges.",
            "Agree to the cancellation policy.",
            "Agree to follow the gym's safety rules."
        ];
        for (let i = 0; i < terms.length; i++) {
            if (!terms[i].checked) {
                addError(terms[i], termMessages[i]);
            }
        }

        // Display all errors on the page.
        if (errors.length > 0) {
            for (let i = 0; i < errors.length; i++) {
                const item = document.createElement("li");
                item.textContent = errors[i];
                errorList.appendChild(item);
            }
            errorBox.classList.add("error");
            errorBox.hidden = false;
            errorBox.focus();
            return;
        }

        //Display a personalized success message.
        successBox.textContent = "Welcome to Fanga Gym, " + firstName.value.trim() + "! Your registration was successful";
        successBox.classList.add("success");
        successBox.hidden = false;
        successBox.focus();
    });
}

// Weekly workout challenge game: runs only on the challenges page.
function setupChallenges() {
    // Each challenge has a name, description, and point value.
    const challenges = [
        { name: "Cardio Kickoff", description: "Complete 20 minutes of walking or cycling.", points: 50 },
        { name: "Squat Challenge", description: "Complete 30 bodyweight squats in comfortable sets.", points: 75 },
        { name: "Core Challenge", description: "Hold a plank for a total of 60 seconds, with breaks.", points: 75 },
        { name: "Strength Day", description: "Complete a 20-minute strength workout at your own level.", points: 100 },
        { name: "Group Fitness", description: "Participate in one group fitness class.", points: 100 },
        { name: "Recovery Day", description: "Spend 15 minutes on gentle stretching and mobility.", points: 100 }
    ];

    // These scores are used to demonstrate the leaderboard.
    const members = [
        { name: "Bruce Wayne", score: 450 },
        { name: "Clark Kent", score: 400 },
        { name: "Diana Prince", score: 350 },
        { name: "Steve Rogers", score: 300 },
        { name: "Peter Parker", score: 250 },
        { name: "Tony Stark", score: 200 },
        { name: "Miles Morales", score: 150 },
        { name: "Barry Allen", score: 100 }
    ];

    // Get the current week's Monday using the browser's local date.
    function getMonday() {
        const date = new Date();
        const daysSinceMonday = (date.getDay() + 6) % 7;
        date.setDate(date.getDate() - daysSinceMonday);
        date.setHours(0, 0, 0, 0);
        return date;
    }

    const monday = getMonday();
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const storageKey = "fanga-challenges-" + monday.toDateString();
    const dateOptions = { month: "short", day: "numeric", year: "numeric" };
    document.getElementById("week-label").textContent =
        "Week of " + monday.toLocaleDateString("en-US", dateOptions) +
        " – " + sunday.toLocaleDateString("en-US", dateOptions);

    // A Boolean array tracks whether each challenge has been completed.
    let completed = [];
    for (let i = 0; i < challenges.length; i++) {
        completed.push(false);
    }

    // Load saved progress for this week, if browser storage is available.
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (Array.isArray(saved) && saved.length === challenges.length) {
            for (let i = 0; i < saved.length; i++) {
                completed[i] = saved[i] === true;
            }
        }
    } catch (error) {
        // The game still works when browser storage is unavailable.
    }

    function saveProgress() {
        try {
            localStorage.setItem(storageKey, JSON.stringify(completed));
        } catch (error) {
            // Continue playing without saving between visits.
        }
    }

    const challengeList = document.getElementById("challenge-list");
    const message = document.getElementById("challenge-message");
    let totalPoints = 0;
    for (let i = 0; i < challenges.length; i++) {
        totalPoints += challenges[i].points;
    }

    // Create the cards and attach a click event to each button.
    for (let i = 0; i < challenges.length; i++) {
        const challenge = challenges[i];
        const card = document.createElement("article");
        card.className = "challenge-card";
        card.innerHTML = "<h3>" + challenge.name + "</h3>" +
            "<p>" + challenge.description + "</p>" +
            '<p class="challenge-points">' + challenge.points + " points</p>" +
            '<button type="button" aria-pressed="false">Mark Complete</button>';

        const button = card.querySelector("button");
        button.setAttribute("aria-label", "Complete " + challenge.name);
        button.addEventListener("click", function () {
            // Clicking again undoes completion instead of awarding extra points.
            completed[i] = !completed[i];
            if (completed[i]) {
                message.textContent = challenge.name + " completed! +" + challenge.points + " points.";
            } else {
                message.textContent = challenge.name + " marked incomplete. Points removed.";
            }
            saveProgress();
            updateGame();
        });
        challengeList.appendChild(card);
    }

    // Update the cards, score, progress bar, and leaderboard.
    function updateGame() {
        let score = 0;
        let count = 0;
        const cards = challengeList.querySelectorAll(".challenge-card");

        for (let i = 0; i < challenges.length; i++) {
            if (completed[i]) {
                score += challenges[i].points;
                count++;
            }
            cards[i].classList.toggle("completed", completed[i]);
            const button = cards[i].querySelector("button");
            if (completed[i]) {
                button.textContent = "Completed (Undo)";
                button.setAttribute("aria-label", "Undo " + challenges[i].name);
            } else {
                button.textContent = "Mark Complete";
                button.setAttribute("aria-label", "Complete " + challenges[i].name);
            }
            button.setAttribute("aria-pressed", String(completed[i]));
        }

        // Progress bar loading
        const percent = Math.round(count / challenges.length * 100);
        document.getElementById("score").textContent = score;
        document.getElementById("max-score").textContent = totalPoints;
        document.getElementById("completed-count").textContent = count;
        document.getElementById("challenge-count").textContent = challenges.length;
        document.getElementById("percent").textContent = percent + "%";
        document.getElementById("progress-fill").style.width = percent + "%";
        document.getElementById("progress-track").setAttribute("aria-valuenow", percent);

        if (count === challenges.length) {
            document.getElementById("progress-message").textContent = "Congratulations! You completed every challenge this week!";
        } else if (count > 0) {
            document.getElementById("progress-message").textContent = "Keep it up! " + (challenges.length - count) + " challenges remaining.";
        } else {
            document.getElementById("progress-message").textContent = "Complete your first challenge to get started!";
        }
        updateLeaderboard(score);
    }

    function updateLeaderboard(score) {
        const rankings = members.slice();
        rankings.push({ name: "You", score: score });
        rankings.sort(function (a, b) {
            return b.score - a.score;
        });
        const tableBody = document.getElementById("leaderboard-body");
        tableBody.innerHTML = "";
        let rank = 1;

        for (let i = 0; i < rankings.length; i++) {
            if (i > 0 && rankings[i].score !== rankings[i - 1].score) {
                rank = i + 1;
            }
            const row = document.createElement("tr");
            if (rankings[i].name === "You") {
                row.className = "player-row";
            }
            row.innerHTML = "<td>" + rank + "</td>" +
                "<td>" + rankings[i].name + "</td>" +
                "<td>" + rankings[i].score + " pts</td>";
            tableBody.appendChild(row);
        }
    }

    // Reset only the current week's progress.
    document.getElementById("reset-challenges").addEventListener("click", function () {
        if (confirm("Reset your progress for this week?")) {
            for (let i = 0; i < completed.length; i++) {
                completed[i] = false;
            }
            saveProgress();
            message.textContent = "Your weekly progress has been reset.";
            updateGame();
        }
    });

    updateGame();
}

// Each page uses the same script, but only runs the features it contains.
updateNavigation();

if (document.getElementById("registration-form")) {
    setupRegistration();
}

if (document.getElementById("challenge-list")) {
    setupChallenges();
}
