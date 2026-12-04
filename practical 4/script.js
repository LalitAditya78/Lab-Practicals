
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    let currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        themeBtn.innerText = "Dark Mode";
    }
    else {
        document.documentElement.setAttribute("data-theme", "dark");
        themeBtn.innerText = "Light Mode";
    }

});
