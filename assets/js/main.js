document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section');
    const rail = document.querySelector('.identity-rail');
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navCenter = document.querySelector('.nav-center');
    const navLinks = document.querySelectorAll('.nav-center a');
    const hamburgerBars = document.querySelectorAll('.menu-toggle span');

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bgColor = entry.target.getAttribute('data-bg');
                const theme = entry.target.getAttribute('data-logo');

                rail.style.backgroundColor = bgColor;
                
                rail.classList.toggle('dark', theme === 'dark');

                hamburgerBars.forEach(bar => {
                    bar.style.backgroundColor = (theme === 'dark') ? '#0b1d33' : '#ffffff';
                });
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(s => sectionObserver.observe(s));

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('sticky', window.scrollY > 50);
    });

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isActive = menuToggle.classList.toggle('active');
            navCenter.classList.toggle('active');
            
            document.body.style.overflow = isActive ? 'hidden' : 'auto';

            if (isActive) {
                hamburgerBars.forEach(bar => bar.style.backgroundColor = '#ffffff');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navCenter.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
});