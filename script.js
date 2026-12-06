const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resize-btn");

const DEFAULT_SIZE = 16;
const MAX_SIZE = 100;

function createGrid(size) {
  container.replaceChildren(); // remove the old grid

  const squareSize = `${100 / size}%`;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = squareSize;
    square.style.height = squareSize;
    container.appendChild(square);
  }
}

// One listener on the container (event delegation) instead of one per square.
container.addEventListener("mouseover", (e) => {
  if (e.target.classList.contains("square")) {
    e.target.classList.add("filled");
  }
});

resizeBtn.addEventListener("click", () => {
  const input = prompt(`Squares per side (1-${MAX_SIZE}):`, DEFAULT_SIZE);
  if (input === null) return; // user cancelled

  const size = Number(input);
  if (!Number.isInteger(size) || size < 1 || size > MAX_SIZE) {
    alert(`Please enter a whole number between 1 and ${MAX_SIZE}.`);
    return;
  }

  createGrid(size);
});

createGrid(DEFAULT_SIZE);