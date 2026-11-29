
const form = document.getElementById("feedbackForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const feedback = document.getElementById("feedback").value.trim();

    const message = document.getElementById("message");
    const result = document.getElementById("result");

    message.textContent = "";
    result.textContent = "";

    if (!name || !email || !feedback) {
        message.textContent = "Please complete all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email.";
        return;
    }

    if (feedback.length < 10 || feedback.length > 500) {
        message.textContent =
          "Feedback must be between 10 and 500 characters.";
        return;
    }

    message.textContent = "Feedback submitted successfully!";

    const heading = document.createElement("h3");
    heading.textContent = "Submitted Feedback";

    const output = document.createElement("p");
    output.textContent = feedback;

    result.append(heading, output);

    form.reset();
});
