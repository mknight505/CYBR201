alert("JavaScript is connected!");

let boxes = document.querySelectorAll("section");

boxes.forEach(function(box) {

    box.onmouseover = function() {
        box.style.backgroundColor = "lightblue";
    };

    box.onmouseout = function() {
        box.style.backgroundColor = "";
    };

});
              
