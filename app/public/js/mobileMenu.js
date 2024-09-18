// Function to check screen width and toggle the class
function handleResize() {
    const sidebarInner = document.querySelector('#sidebar > .inner');
    if (!sidebarInner) return; // Exit if element is not found

    if (window.matchMedia('(max-width: 768px)').matches) {
        // Small screen, remove the 'inner' class
        sidebarInner.classList.remove('inner');
    } else {
        // Larger screen, add the 'inner' class
        sidebarInner.classList.add('inner');
    }
}

// Run on page load
handleResize();




document.addEventListener('DOMContentLoaded', function() {
    var burgerMenu = document.getElementById('burger-menu');
    var sidebar = document.getElementById('sidebar');

    burgerMenu.addEventListener('click', function() {
      console.log('click');
        burgerMenu.classList.toggle('active');
        sidebar.classList.toggle('active');
    });

    // Close the sidebar when a navigation link is clicked
    var navLinks = sidebar.querySelectorAll('a');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            burgerMenu.classList.remove('active');
            sidebar.classList.remove('active');
        });
    });

    // Accessibility: Toggle menu with keyboard
    burgerMenu.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            burgerMenu.click();
        }
    });
});