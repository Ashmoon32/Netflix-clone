const questions = document.querySelectorAll(".question");

questions.forEach((q) => {
    q.addEventListener("click", () => {
        q.classList.toggle("active");
        let answer = q.nextElementSibling;
        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});