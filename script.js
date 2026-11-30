let boxes = document.querySelectorAll("section");

boxes.forEach(box => {

  box.onmouseover = function() {
    box.style.backgroundColor = "lightblue";
};

  box.onmouseout = function() {
    box.style.backgroundColor = "white";
}
})
              
