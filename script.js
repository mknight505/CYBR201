let boxes = document.querySelectorAll("section");

boxes.forEach(function(box) {

    box.onmouseover = function() {
        box.style.backgroundColor = "#a6dbff";
    };

    box.onmouseout = function() {
        box.style.backgroundColor = "";
    };

});

let button = document.getElementById("topButton");

button.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
