document.addEventListener('DOMContentLoaded', () => {

    // --- STICKY NAVBAR ON SCROLL ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- PORTFOLIO FILTERING ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    // Optional: Add animation
                    card.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- MODAL LOGIC ---
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const openModalBtns = document.querySelectorAll('.open-modal');
    const closeModalBtn = document.querySelector('.close-modal-btn');

    const projectData = {
        "1": {
            title: "Urban Exploration",
            img: "https://picsum.photos/seed/p1/800/500",
            desc: "This project was a deep dive into the architectural lines of modern cities. I spent three weeks capturing the interplay between glass, steel, and natural light.",
            link: "#",
            caseStudy: "#"
        },
        // You can add more project data here
    };

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project') || "1";
            const data = projectData[projectId] || projectData["1"];

            modalBody.innerHTML = `
                <img src="${data.img}" alt="${data.title}" style="width:100%; border-radius:8px; margin-bottom:20px;">
                <h2 style="font-style:normal; margin-bottom:15px;">${data.title}</h2>
                <p style="color:#666; margin-bottom:25px;">${data.desc}</p>
                <div style="display:flex; gap:10px;">
                    <a href="${data.link}" class="btn btn-primary">Live Link</a>
                    <a href="${data.caseStudy}" class="btn btn-secondary">Case Study</a>
                </div>
            `;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scroll
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // --- CONTACT FORM VALIDATION ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                alert(`Thanks, ${name}! Your message has been sent (simulated).`);
                contactForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    // --- BACK TO TOP ---
    const backToTop = document.getElementById('back-to-top');
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- MOBILE MENU TOGGLE (Simple) ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#fff';
                navLinks.style.padding = '20px';
                navLinks.style.textAlign = 'center';
            }
        });
    }
});