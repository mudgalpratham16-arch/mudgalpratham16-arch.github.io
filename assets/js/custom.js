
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
