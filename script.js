var ImgBox = document.querySelector(".img-box");
var imgWrap = document.querySelector(".img-wrap");
var originalImg = document.getElementById("originalImg");
var line = document.getElementById("line");

originalImg.style.width = ImgBox.offsetWidth + "px";

ImgBox.addEventListener("mousemove", function(e) {
    // Get accurate position of the box
    var boxRect = ImgBox.getBoundingClientRect();
    var positionX = e.clientX - boxRect.left;

    // Clamp the width to valid range (0 to box width)
    if (positionX < 0) positionX = 0;
    if (positionX > ImgBox.offsetWidth) positionX = ImgBox.offsetWidth;

    imgWrap.style.width = positionX + "px";
    line.style.left = positionX + "px";
});
