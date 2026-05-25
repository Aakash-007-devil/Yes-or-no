const yesBtn = document.getElementById("yesBtn"); 
const noBtn = document.getElementById("noBtn"); 
const result = document.getElementById("result"); 
noBtn.style.left = "55%"; 
noBtn.style.top = "55%"; 
yesBtn.addEventListener("click", () => {
    result.innerHTML = 
      "Yay! You clicked Yes!";  
}); 


 
noBtn.addEventListener("click", () => { 
const maxX = window.innerWidth - noBtn.offsetWidth; 
const maxY = window.innerHeight - noBtn.offsetHeight; 
const randomX = Math.random() * maxX; 
const randomY = Math.random() * maxY; 
noBtn.style.left = randomX + "px"; 
noBtn.style.top = randomY + "px"; 
});