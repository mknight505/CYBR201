alert("JavaScript is connected!");

let boxes = document.querySelectorAll("section");

boxes.forEach(function(box) {

    box.onmouseover = function() {
        box.style.backgroundColor = "#a6dbff";
    };

    box.onmouseout = function() {
        box.style.backgroundColor = "";
    };

});
              
