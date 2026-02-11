const shareBtn = document.getElementById("shareBtn");
const popup = document.getElementById("sharePopup");

shareBtn.addEventListener("click", () => {

  if (popup.style.display === "flex") {
    popup.style.display = "none";
  } else {
    popup.style.display = "flex";
  }

});
