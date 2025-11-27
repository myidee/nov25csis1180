// 1. Get references to the elements we need
const button = document.getElementById("specialButton");
const message = document.getElementById("specialMessage");
// 2. Define the function to handle the click
function toggleSpecial() {
  // Check the current display style of the message element
  if (message.style.display === "block") {
    // If it's visible, hide it and change button text
    message.style.display = "none";
    button.textContent = "View Today's Special";
  } else {
    // If it's hidden, show it and change button text
    message.style.display = "block";
    button.textContent = "Hide Special";
  }
}
// 3. Attach the function to the button's click event
button.addEventListener("click", toggleSpecial);

// Menu image switching functionality
const menuItems = document.querySelectorAll("#menu li");
const menuImage = document.getElementById("menuImage");
menuItems.forEach((item) => {
  item.addEventListener("click", function () {
    const imageSrc = this.getAttribute("data-image");
    const itemText = this.textContent;
    menuImage.src = imageSrc;
    menuImage.alt = itemText;
  });
});
