
// NovaCreator — Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

  // Smooth scrolling for navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Welcome message in browser console
  console.log("NovaCreator is ready!");

});
