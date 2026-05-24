const themeToggle = document.getElementById('themeToggle');
const body = document.body;

if(localStorage.getItem('theme') === 'light') {
    body.classList.add('light');
}

themeToggle.addEventListener('click', () => {

    body.classList.toggle('light');

    if(body.classList.contains('light')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }

});

const showMoreBtn = document.getElementById('showMoreBtn');
const cardsContainer = document.getElementById('cardsContainer');

showMoreBtn.addEventListener('click', () => {

    const card = document.createElement('div');

    card.classList.add('card');

    card.innerHTML = `
        <img src="img/doom.jpg" alt="DOOM Eternal">

        <div class="card__content">

            <div class="card__top">
                <h3>DOOM Eternal</h3>
                <span>⭐ 9.3</span>
            </div>

            <p>
                Динамичный шутер с быстрым геймплеем.
            </p>

            <div class="card__hidden">
                <p>
                    DOOM Eternal — ураганный FPS,
                    где игрок сражается против демонов,
                    используя мощное оружие и скорость.
                </p>
            </div>

            <button class="more-btn">
                Подробнее
            </button>

        </div>
    `;

    cardsContainer.appendChild(card);

    
    initMoreButtons();

    showMoreBtn.disabled = true;
    showMoreBtn.textContent = 'Игры загружены';

});

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {

    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if(!email.includes('@')) {
        alert('Введите корректный email');
        return;
    }

    console.log({
        name,
        email,
        message
    });

    alert('Сообщение отправлено');

    contactForm.reset();

});



function initMoreButtons() {

    const moreButtons = document.querySelectorAll('.more-btn');

    moreButtons.forEach(button => {

        button.onclick = () => {

            const card = button.closest('.card');

            card.classList.toggle('active');

            if(card.classList.contains('active')) {
                button.textContent = 'Скрыть';
            } else {
                button.textContent = 'Подробнее';
            }

        };

    });

}

initMoreButtons();