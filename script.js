let count = 0;
document.getElementById("btn").onclick = () => {
  count++;
  document.getElementById("count").textContent = count;
};
