const grid = document.getElementById("grid");
const value = document.getElementById("gridSizeValue");
const input = document.getElementById("gridSize");
const eraseMode = document.getElementById("eraseMode");

function createGrid(size) {
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

  for (let i = 0; i < size * size; i++) {
    const gridItem = document.createElement("div");
    gridItem.classList.add("grid__item");

    colorGrid(gridItem);

    grid.appendChild(gridItem);
  }
}

function colorGrid(gridItem) {
  gridItem.addEventListener("mouseover", () => {
    gridItem.style.backgroundColor = eraseMode.checked
      ? "transparent"
      : "#1a1a1a";
  });
}

value.textContent = `${input.value} / ${input.value}`;
createGrid(input.value);

input.addEventListener("input", (event) => {
  const size = event.target.value;

  value.textContent = `${size} / ${size}`;
  createGrid(size);
});
