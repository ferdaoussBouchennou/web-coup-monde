// Countdown Timer
function updateCountdown() {
    // Définit la date de fin comme le 21 décembre 2025 à 20h00
    const endDate = new Date("December 21, 2025 20:00:00").getTime();
    // Obtient la date actuelle en millisecondes
    const now = new Date().getTime();
    //Calcule la différence entre la date de fin et maintenant
    const distance = endDate - now;

    // Calculs du temps restant
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Affichage des résultats
    document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
    document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');

    // Si le compte à rebours est terminé
    if (distance < 0) {
        clearInterval(countdownTimer);
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";
    }
}

// Mettre à jour le compte à rebours toutes les secondes
const countdownTimer = setInterval(updateCountdown, 1000);

// Initialiser immédiatement
updateCountdown();

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Animation des éléments de la timeline lorsqu'ils deviennent visibles
function animateOnScroll() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        const itemPosition = item.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (itemPosition < screenPosition) {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }
    });
}

// Initialiser les animations
window.addEventListener('load', function() {
    // Préparer les éléments de la timeline pour l'animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        if (index % 2 === 0) {
            item.style.transform = 'translateX(-50px)';
        } else {
            item.style.transform = 'translateX(50px)';
        }
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Lancer l'animation
    animateOnScroll();
});

// Ajouter l'écouteur de scroll pour les animations
window.addEventListener('scroll', animateOnScroll);

// Smooth scrolling pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
         // Empêche le comportement par défaut du lien
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        // Sélectionne l'élément cible
        const targetElement = document.querySelector(targetId);
        // Si l'élément cible existe
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});