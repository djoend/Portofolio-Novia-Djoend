document.addEventListener("DOMContentLoaded", function() {
    const animatedElements = document.querySelectorAll('.scroll-anim');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 100); 
            }
        });
    }, {
        threshold: 0.1 
    });

    animatedElements.forEach((el) => {
        observer.observe(el);
    });
});