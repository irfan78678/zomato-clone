
let currentPosition = 0;
const slider = document.querySelector('.slider');
const imageWidth = 320; // 300px + 20px margin
const totalImages = document.querySelectorAll('.slider img').length;

function moveRight() {
    currentPosition -= imageWidth;
    if (currentPosition <= -imageWidth * totalImages) {
        currentPosition = 0;
    }
    slider.style.transform = `translateX(${currentPosition}px)`;
    slider.style.transition = "transform 0.5s ease-in-out"; // smooth animation
}

function moveLeft() {
    currentPosition += imageWidth;
    if (currentPosition > 0) {
        currentPosition = -imageWidth * (totalImages - 1);
    }
    slider.style.transform = `translateX(${currentPosition}px)`;
    slider.style.transition = "transform 0.5s ease-in-out";
}
function dinnerout(){
    setTimeout(()=>{
        window.location.href="homee.html";
    },1500)
}

function nightllife(){
    setTimeout(()=>{
        window.location.href="nightlife.html";
    },1500)
}

function singup(){
        setTimeout(()=>{
        window.location.href="singin.html";
    },1500)
}

function login(){
            setTimeout(()=>{
        window.location.href="login.html";
    },1500)
}




function goToSearch() {
      let query = document.getElementById("searchInput").value.trim();
      if (!query) {
        alert("Please enter a food name!");
        return;
      }
      // Redirect to details.html with query
      window.location.href = `details.html?food=${encodeURIComponent(query)}`;
    }

