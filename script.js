document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for Table of Contents links
    const tocLinks = document.querySelectorAll('.toc ul li a');
    tocLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Handle Mail Me button and popup
    const mailButton = document.querySelector('.floating-mail-btn');
    const popup = document.querySelector('.popup');
    const closeButton = document.querySelector('.popup-content .close');

    if (mailButton && popup && closeButton) {
        // Ensure Mail Me button remains visible and interactive during scrolling
        mailButton.style.position = 'fixed';
        mailButton.style.zIndex = '1000'; // Ensure button stays above other content
        window.addEventListener('scroll', () => {
            mailButton.style.opacity = '1'; // Maintain visibility
            mailButton.style.pointerEvents = 'auto'; // Ensure button remains clickable
        });

        // Show popup with fade-in effect
        mailButton.addEventListener('click', () => {
            popup.style.display = 'block';
            setTimeout(() => {
                popup.style.opacity = '1';
            }, 10); // Small delay to trigger CSS fade-in animation
        });

        // Hide popup with fade-out effect
        closeButton.addEventListener('click', () => {
            popup.style.opacity = '0';
            setTimeout(() => {
                popup.style.display = 'none';
            }, 300); // Match CSS fadeIn animation duration
        });

        // Close popup when clicking outside
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.style.opacity = '0';
                setTimeout(() => {
                    popup.style.display = 'none';
                }, 300);
            }
        });
    }
});