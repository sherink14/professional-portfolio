
// Dark Mode
document.getElementById("theme-toggle").onclick = function () {
    document.body.classList.toggle("dark-mode");
};

// Skills Filter
const buttons = document.querySelectorAll("[data-filter]");
const skills = document.querySelectorAll(".skill");

buttons.forEach(function (button) {
    button.onclick = function () {
        const filter = button.dataset.filter;

        skills.forEach(function (skill) {
            if (filter === "all" || skill.classList.contains(filter)) {
                skill.style.display = "list-item";
            } else {
                skill.style.display = "none";
            }
        });
    };
});

// Download PDF
document.getElementById("download-pdf").onclick = function () {
    skills.forEach(function (skill) {
        skill.style.display = "list-item";
    });

    document.querySelectorAll("details").forEach(function (project) {
        project.open = true;
    });

    window.print();
};
