  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("menu");
  const links = document.querySelectorAll(".menu a");

  hamburger.addEventListener("click", () => {
    menu.classList.toggle("show");
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      menu.classList.remove("show");
    });
  });