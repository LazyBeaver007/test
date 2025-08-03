// --- Setup for Typed.js Hero Animation ---
const typedOptions = {
    strings: [
        "For my sister.",
        "For my guide.",
        "For my friend.",
        "For the one who always shows up."
    ],
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 2000,
    loop: true
};
new Typed('#typed-text', typedOptions);


// --- Setup for Reveal-on-Scroll Animations ---
const elementsToAnimate = document.querySelectorAll('.memory, .poem-content');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add the 'visible' class to any observed element that comes into view
            entry.target.classList.add('visible');
            // Stop observing the element once it has been animated
            observer.unobserve(entry.target);
        }
    });
}, { 
    // Trigger the animation when the element is 15% visible
    threshold: 0.15 
});

// Tell the observer to watch each of our selected elements
elementsToAnimate.forEach(element => {
    observer.observe(element);
});
