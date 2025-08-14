// Le code pour dynamisé nos card

  // Navbar background on scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('nav-scrolled');
      } else {
        header.classList.remove('nav-scrolled');
      }});

// Smooth scroll to contact section when clicking "Contactez-Nous"
    const contactBtn = document.getElementById('button');
    contactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Scroll to contact section
      document.querySelector('.contact').scrollIntoView({ behavior: 'smooth' });
    });

    // Section des prix
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");
    counters.forEach(counter => {
      counter.innerText = "0";
      const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;
        const increment = target / 50;
        if (current < target) {
          counter.innerText = `${Math.ceil(current + increment)}`;
          setTimeout(updateCounter, 40);
        } else {
          counter.innerText = target;
        }
      };
      updateCounter();
    });
  });


    // Récupère tous les liens de langue
  const langLinks = document.querySelectorAll('[data-lang]');

  langLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const lang = link.getAttribute('data-lang');
      // Ici tu peux déclencher le changement de langue selon ta logique
      // Par exemple, afficher une alerte ou changer le contenu
      alert("Vous avez choisi la langue : " + lang);
      // OU faire un vrai changement via une fonction de traduction (à développer)
    });
  });

  