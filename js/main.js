// VendPro – main.js

// ---- Scroll-triggered animations ----
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.machine-card, .benefit-item, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// ---- Contact form handler ----
emailjs.init("QWNiu3jFij9rq9U_g");

function handleSubmit(e) {
    e.preventDefault();
    const msg = document.getElementById('form-msg');
    const form = e.target;

    const templateParams = {
        from_name: form[0].value,
        from_email: form[1].value,
        from_phone: form[2].value,
        message: form[3].value,
    };

    emailjs.send("service_woz6svh", "template_eac4r5o", templateParams)
        .then(() => {
            msg.textContent = '✅ Ihre Anfrage wurde gesendet! Wir werden Sie in Kürze kontaktieren.';
            form.reset();
            setTimeout(() => { msg.textContent = ''; }, 5000);
        })
        .catch(() => {
            msg.textContent = '❌ Fehler beim Senden. Bitte versuche es erneut.';
        });
}

// ---- Active nav highlight on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${current}` ? '#90EE90FF' : '';
    });
});

// ---- Accordion ----
function toggleAccordion(btn) {
    const content = btn.nextElementSibling;
    const isOpen = content.classList.contains('open');

    // затвори сите отворени
    document.querySelectorAll('.accordion-content.open').forEach(el => {
        el.classList.remove('open');
        el.previousElementSibling.classList.remove('open');
    });

    // отвори го кликнатиот ако беше затворен
    if (!isOpen) {
        content.classList.add('open');
        btn.classList.add('open');
    }
}

/*za vranjanje*/

// Back button fix
document.querySelectorAll('.back-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'index.html';
    });
});