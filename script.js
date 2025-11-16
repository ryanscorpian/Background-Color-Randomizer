document.getElementById("colorBtn").addEventListener("click", function () {

  // Generate random color
  let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);

  // Background gradient
  document.body.style.background = `linear-gradient(135deg, ${randomColor}, #ffffffff)`;

  // Show color
  document.getElementById("colorValue").textContent = randomColor;

  // Preview circle
  document.getElementById("previewCircle").style.background = randomColor;
});

// Copy color on click
document.getElementById("colorValue").addEventListener("click", function () {
  navigator.clipboard.writeText(this.textContent);
  
  let msg = document.getElementById("copyMsg");
  msg.style.display = "block";
  
  setTimeout(() => msg.style.display = "none", 1000);
});
