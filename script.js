/* ================= REVEAL ANIMATION ================= */

const hiddenElements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

});

hiddenElements.forEach((el) => observer.observe(el));


/* ================= RESERVATION FORM ================= */

const form = document.getElementById('reservation-form');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const dateInput = document.getElementById('date');

const message = document.getElementById('message');

const reservationList = document.getElementById('reservation-list');

const todayDate = new Date().toISOString().split('T')[0];

dateInput.min = todayDate;

dateInput.value = todayDate;


/* LOAD SAVED RESERVATIONS */

let reservations =
    JSON.parse(localStorage.getItem('reservations')) || [];

displayReservations();


form.addEventListener('submit', function(e) {

    e.preventDefault();

    const selectedDate = new Date(dateInput.value);

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    const today = new Date();

    today.setHours(0,0,0,0);


    if (
        nameInput.value.trim() === '' ||
        emailInput.value.trim() === '' ||
        dateInput.value === ''
    ) {

        message.textContent = 'Please fill in all fields.';
        message.style.color = '#ff4d4d';

    }

    else if ( !dateRegex.test(dateInput.value) || isNaN(selectedDate.getTime()) ) 
    {
        message.textContent = 'Please enter a valid date.';
        message.style.color = '#ff4d4d';

    }

    else if (selectedDate < today) {

        message.textContent =
            'Reservation date cannot be in the past.';

        message.style.color = '#ff4d4d';

    }

    else {

        const reservation = {

            name: nameInput.value,
            email: emailInput.value,
            date: dateInput.value

        };

        reservations.push(reservation);

        localStorage.setItem(
            'reservations',
            JSON.stringify(reservations)
        );

        displayReservations();

        message.textContent =
            'Reservation submitted successfully!';

        message.style.color = '#4ade80';

        form.reset();

    }

});


function displayReservations() {

    reservationList.innerHTML = '';

    reservations.forEach((reservation) => {

        reservationList.innerHTML += `

            <div class="reservation-item">

                <h3>${reservation.name}</h3>

                <p>${reservation.email}</p>

                <p>${reservation.date}</p>

            </div>

        `;

    });

}



/* ================= NAVBAR SCROLL EFFECT ================= */

const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

    else {
        navbar.classList.remove('scrolled');
    }

});

/* ================= MENU FILTER ================= */

const filterButtons = document.querySelectorAll('.filter-btn');

const menuCards = document.querySelectorAll('.menu-card');


filterButtons.forEach((button) => {

    button.addEventListener('click', () => {

        document
            .querySelector('.filter-btn.active')
            .classList.remove('active');

        button.classList.add('active');

        const filter = button.dataset.filter;

        menuCards.forEach((card) => {

            if (
                filter === 'all' ||
                card.dataset.category === filter
            ) {

                card.style.display = 'block';

            }

            else {

                card.style.display = 'none';

            }

        });

    });

});

/* ================= STAGGER CARD ANIMATION ================= */

const cards = document.querySelectorAll('.menu-card');

const cardObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            cards.forEach((card, index) => {

                setTimeout(() => {

                    card.classList.add('show-card');

                }, index * 200);

            });

        }

    });

});

cardObserver.observe(document.querySelector('.menu-grid'));

/* ================= MOBILE MENU ================= */

const hamburger = document.getElementById('hamburger');

const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {

    navLinks.classList.toggle('active');

});