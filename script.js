document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(
      this.getAttribute('href')
    );

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

console.log("ADNAN DIGITAL STUDIO Website Ready!");