
// AV PICKLES - WEB TECHNOLOGIES LAB TASK 2

// Wait until the HTML page is completely loaded.
document.addEventListener("DOMContentLoaded", function () {

    // 1. Get HTML elements using their IDs.
    var greeting = document.getElementById("greeting");
    var cartCount = document.getElementById("cart-count");
    var cartMessage = document.getElementById("cart-message");
    var themeButton = document.getElementById("theme-button");
    var music = document.getElementById("backgroundMusic");
    var musicButton = document.getElementById("music-button");
    var welcomeButton = document.getElementById("welcome-button");
    var nameButton = document.getElementById("name-button");
    var personalMessage = document.getElementById("personal-message");
    var enquiryForm = document.getElementById("enquiry-form");

    // 2. Display greeting according to current time.
    if (greeting) {
        var currentHour = new Date().getHours();

        if (currentHour < 12) {
            greeting.textContent = "Good Morning! Welcome to AV Pickles.";
        }
        else if (currentHour < 17) {
            greeting.textContent = "Good Afternoon! Welcome to AV Pickles.";
        }
        else {
            greeting.textContent = "Good Evening! Welcome to AV Pickles.";
        }
    }

    // 3. Display current year in footer.
    var yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 4. Product enquiry counter.
    var cart = 0;
    var addButtons = document.querySelectorAll(".add-button");

    for (var i = 0; i < addButtons.length; i++) {

        addButtons[i].addEventListener("click", function () {

            var productName = this.getAttribute("data-product");

            cart = cart + 1;

            if (cartCount) {
                cartCount.textContent = "Cart (" + cart + ")";
            }

            if (cartMessage) {
                cartMessage.textContent =
                    productName + " added to your enquiry list.";
            }
        });
    }

    // 5. Dark Mode and Light Mode.
    if (themeButton) {

        themeButton.addEventListener("click", function () {

            document.body.classList.toggle("dark");

            if (document.body.classList.contains("dark")) {
                themeButton.textContent = "Light Mode";
            }
            else {
                themeButton.textContent = "Dark Mode";
            }
        });
    }

    // 6. ALERT example.
    if (welcomeButton) {

        welcomeButton.addEventListener("click", function () {

            alert("Welcome to AV Pickles! Tradition in Every Bite.");

        });
    }

    // 7. PROMPT example.
    if (nameButton) {

        nameButton.addEventListener("click", function () {

            var visitorName = prompt("Please enter your name:");

            if (visitorName === null) {
                personalMessage.textContent = "You cancelled the name entry.";
            }
            else if (visitorName.trim() === "") {
                personalMessage.textContent = "Please enter your name.";
            }
            else {
                personalMessage.textContent =
                    "Hello " + visitorName + "! Welcome to AV Pickles.";
            }

        });
    }

    // 8. Form validation and CONFIRM example.
    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            var customerName =
                document.getElementById("customer-name").value.trim();

            var customerEmail =
                document.getElementById("customer-email").value.trim();

            var customerMessage =
                document.getElementById("customer-message").value.trim();

            var formResult =
                document.getElementById("form-result");

            if (customerName.length < 2) {
                formResult.textContent = "Please enter your name.";
                return;
            }

            if (customerEmail === "" || !customerEmail.includes("@")) {
                formResult.textContent = "Please enter a valid email.";
                return;
            }

            if (customerMessage.length < 5) {
                formResult.textContent = "Please enter your enquiry.";
                return;
            }

            var answer = confirm("Do you want to submit your enquiry?");

            if (answer === true) {

                formResult.textContent =
                    "Thank you, " + customerName + "! Your enquiry is ready.";

                alert("Thank you for contacting AV Pickles!");

                enquiryForm.reset();

            }
            else {

                formResult.textContent = "Enquiry submission cancelled.";

            }

        });
    }

    // 9. Background music Play and Pause.
    if (musicButton && music) {

        musicButton.addEventListener("click", function () {

            if (music.paused) {

                music.play().then(function () {
                    musicButton.textContent = "Music Off";
                }).catch(function () {
                    alert("Please add an audio file to the audio folder.");
                });

            }
            else {

                music.pause();
                musicButton.textContent = "Music On";

            }

        });
    }

    // 10. Display message in browser console.
    console.log("AV Pickles JavaScript loaded successfully!");

});
