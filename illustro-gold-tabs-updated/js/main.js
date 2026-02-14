// Highlight active nav
document.addEventListener("DOMContentLoaded", function(){
  const links = document.querySelectorAll(".navlinks a");
  const current = location.pathname.split("/").pop();
  links.forEach(link => {
    if(link.getAttribute("href") === current){
      link.classList.add("active");
    }
  });
});
