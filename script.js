const container = document.getElementById("container");
const button = document.getElementById("resizeBtn");

// Create grid
function createGrid(size) {
  container.innerHTML = ""; // clear old grid

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");

    square.classList.add("square");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    // Hover effect
    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = "black";
    });

    container.appendChild(square);
  }
}

// Default grid
createGrid(16);

// Button click → new grid
button.addEventListener("click", () => {
  let size = prompt("Enter number of squares per side (max 100):");

  size = Number(size);

  if (size > 0 && size <= 100) {
    createGrid(size);
  } else {
    alert("Invalid input! Enter number between 1 and 100.");
  }
});