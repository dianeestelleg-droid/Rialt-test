document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Entrance Animation
    const heroContent = document.querySelector('.hero-content');
    setTimeout(() => {
        heroContent.classList.add('show');
    }, 500);

    // 2. Scroll Reveal & Nav Highlight
    const reveals = document.querySelectorAll('.reveal');
    const navLinks = document.querySelectorAll('.main-nav a');
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Update Nav Active State
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.style.color = '#FF8C42';
                    } else {
                        link.style.color = ''; // Reset
                    }
                });
            }
        });
    }, { threshold: 0.3 });

    reveals.forEach(reveal => observer.observe(reveal));

    // 3. Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Booking Modal Logic
    const reserveButtons = document.querySelectorAll('.trigger-booking');
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.close-modal');
    const roomTypeSelect = document.getElementById('roomTypeSelect');

    reserveButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const roomName = btn.getAttribute('data-room');
            // Pre-select the matching option if a room name is given
            if (roomName) {
                roomTypeSelect.value = roomName;
            } else {
                roomTypeSelect.selectedIndex = 0; // reset to placeholder
            }
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // 5. Booking Success Mock
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = bookingForm.querySelector('button');
        btn.textContent = 'Confirmation en cours...';
        btn.disabled = true;

        setTimeout(() => {
            const selectedRoom = roomTypeSelect ? roomTypeSelect.value : 'votre chambre';
            bookingForm.innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">✅</div>
                    <h2 style="color: #004E64; font-size: 2.5rem; margin-bottom: 1rem;">C'est Validé !</h2>
                    <p style="color: #5E6472; font-size: 1.2rem;">Votre demande pour la <strong style="color:#FF8C42">${selectedRoom}</strong> a été reçue. Notre équipe vous contactera dans les plus brefs délais.</p>
                    <button onclick="location.reload()" class="btn-action" style="margin-top: 2rem;">Retour à l'accueil</button>
                </div>
            `;
        }, 2000);
    });
});
