
document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = form.querySelector(
            'input[type="text"]'
        );
        const email = form.querySelector(
            'input[type="email"]'
        );
        const feedback = form.querySelector("textarea");

        if (!name?.value.trim() ||
            !email?.value.trim() ||
            !feedback?.value.trim()) {
            alert("Please fill in all fields.");
            return;
        }

        alert("Thank you! Your feedback has been submitted successfully.");

        form.reset();
    });
});
