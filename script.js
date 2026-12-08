const button = document.getElementById("helloButton");
const intro = document.getElementById("introduction");

const sayThanks = function() {
    intro.textcontent = "Hello Thank for visiting my page!";
}

button.addEventListener("click", sayThanks);