document.addEventListener("DOMContentLoaded", function () {
  const content = document.querySelector(".procedures-container");
  const itemsPerPage = 3;
  let currentPage = 0;
  const items = Array.from(content.getElementsByTagName("tr")).slice(1);
});
