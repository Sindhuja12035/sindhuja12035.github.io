
// Smooth scrolling for navigation links

document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function(event) {

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Display current year in footer

const footer = document.querySelector('footer p');

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Sindhuja G A | Personal Portfolio`;
}
