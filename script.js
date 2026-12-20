
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    '.timeline-item, .section-heading'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});

/* GALLERY LIGHTBOX */

const galleryCards = document.querySelectorAll('.gallery-card');
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');

const galleryImages = Array.from(galleryCards).map(card =>
    card.querySelector('img').src
);

let currentPhoto = 0;

function showPhoto(index) {
    currentPhoto = (index + galleryImages.length) % galleryImages.length;
    lightboxImage.src = galleryImages[currentPhoto];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePhoto() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

galleryCards.forEach((card, index) => {
    card.addEventListener('click', () => showPhoto(index));
});

lightbox.querySelector('.lightbox-close')
    .addEventListener('click', closePhoto);

lightbox.querySelector('.lightbox-next')
    .addEventListener('click', () => showPhoto(currentPhoto + 1));

lightbox.querySelector('.lightbox-prev')
    .addEventListener('click', () => showPhoto(currentPhoto - 1));

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closePhoto();
});

document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('active')) return;

    if (event.key === 'Escape') closePhoto();
    if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
    if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
});

/* MEMORIAL MUSIC CONTROL */

const memorialAudio = document.getElementById('memorialAudio');
const musicToggle = document.getElementById('musicToggle');
const musicPlayer = document.getElementById('musicPlayer');
const musicStatus = document.getElementById('musicStatus');

musicToggle.addEventListener('click', async () => {

    if (memorialAudio.paused) {

        try {
            await memorialAudio.play();

            musicToggle.textContent = 'Ⅱ';
            musicToggle.setAttribute('aria-label', 'توقف موسیقی');
            musicStatus.textContent = 'در حال پخش موسیقی';
            musicPlayer.classList.add('playing');

        } catch (error) {
            musicStatus.textContent = 'فایل موسیقی در دسترس نیست';
        }

    } else {

        memorialAudio.pause();

        musicToggle.textContent = '▶';
        musicToggle.setAttribute('aria-label', 'پخش موسیقی');
        musicStatus.textContent = 'موسیقی متوقف است';
        musicPlayer.classList.remove('playing');

    }
});

memorialAudio.addEventListener('ended', () => {
    musicToggle.textContent = '▶';
    musicStatus.textContent = 'موسیقی متوقف است';
    musicPlayer.classList.remove('playing');
});


/* PAGE LOADER */
(function () {
    const loader = document.getElementById('pageLoader');

    if (!loader) return;

    setTimeout(function () {
        loader.classList.add('hide');

        setTimeout(function () {
            loader.remove();
        }, 900);

    }, 1200);
})();

/* INTERACTIVE LIFE STORY */

(function () {

    const cards = document.querySelectorAll('.story-card');
    const detail = document.getElementById('storyDetail');
    const title = document.getElementById('storyTitle');
    const description = document.getElementById('storyDescription');
    const number = detail?.querySelector('.detail-number');

    if (!cards.length || !detail || !title || !description || !number) {
        return;
    }

    const stories = {
        childhood: {
            number: '01 / 04',
            title: 'آغاز یک زندگی',
            description: 'هر داستان بزرگی از نقطه‌ای ساده آغاز می‌شود. در این بخش می‌توانیم از محل تولد، دوران کودکی و خاطرات نخستین سال‌های زندگی پدربزرگ بنویسیم.'
        },

        youth: {
            number: '02 / 04',
            title: 'روزهای جوانی',
            description: 'سال‌های جوانی، سرشار از تجربه، تلاش و خاطرات هستند. اینجا می‌توانیم از مسیر زندگی، کارها، آرزوها و اتفاقات مهم آن دوران روایت کنیم.'
        },

        family: {
            number: '03 / 04',
            title: 'عشق و خانواده',
            description: 'خانواده بخش ارزشمندی از زندگی هر انسان است. در این قسمت از خاطرات خانوادگی، لحظه‌های شیرین و محبت‌هایی می‌نویسیم که در قلب عزیزان باقی مانده‌اند.'
        },

        legacy: {
            number: '04 / 04',
            title: 'میراث ماندگار',
            description: 'بعضی یادگاری‌ها با گذشت زمان از بین نمی‌روند. این بخش درباره خاطرات، ارزش‌ها، درس‌ها و تأثیری است که پدربزرگ در زندگی خانواده به یادگار گذاشته است.'
        }
    };

    cards.forEach(card => {

        card.addEventListener('click', () => {

            const story = stories[card.dataset.story];

            if (!story) return;

            cards.forEach(item => item.classList.remove('active'));
            card.classList.add('active');

            detail.classList.add('changing');

            setTimeout(() => {

                number.textContent = story.number;
                title.textContent = story.title;
                description.textContent = story.description;

                detail.classList.remove('changing');

            }, 250);

        });

    });

})();
/* GUESTBOOK SYSTEM */

(function () {

    const form = document.getElementById('messageForm');
    const nameInput = document.getElementById('visitorName');
    const messageInput = document.getElementById('visitorMessage');
    const messagesList = document.getElementById('messagesList');
    const formNotice = document.getElementById('formNotice');

    if (!form || !nameInput || !messageInput || !messagesList || !formNotice) {
        return;
    }

    const STORAGE_KEY = 'grandfatherMemorialMessages';

    let messages = [];

    try {
        messages = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        messages = [];
    }

    function renderMessages() {

        messagesList.replaceChildren();

        if (messages.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'empty-messages';
            empty.textContent = 'هنوز پیامی ثبت نشده است. اولین یادبود را شما ثبت کنید.';
            messagesList.appendChild(empty);
            return;
        }

        messages.forEach(message => {

            const card = document.createElement('article');
            card.className = 'message-card';

            const name = document.createElement('h4');
            name.textContent = message.name;

            const text = document.createElement('p');
            text.textContent = message.message;

            card.append(name, text);
            messagesList.appendChild(card);

        });
    }

    form.addEventListener('submit', function (event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !message) {
            formNotice.textContent = 'لطفاً تمام قسمت‌ها را تکمیل کنید.';
            return;
        }

        messages.unshift({
            name: name,
            message: message
        });

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
        } catch (error) {
            messages.shift();
            formNotice.textContent = 'ذخیره پیام امکان‌پذیر نیست.';
            return;
        }

        renderMessages();
        form.reset();

        formNotice.textContent = 'پیام شما با موفقیت ثبت شد.';

    });

    renderMessages();

})();
/* BACK TO TOP SYSTEM */

(function () {

    const backToTop = document.getElementById('backToTop');

    if (!backToTop) {
        return;
    }

    window.addEventListener('scroll', function () {

        if (window.scrollY > 400) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

    });

    backToTop.addEventListener('click', function () {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

})();/* MOBILE MENU SYSTEM */

(function () {

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (!menuToggle || !navLinks) {
        return;
    }

    menuToggle.addEventListener('click', function () {

        navLinks.classList.toggle('active');

    });

    navLinks.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', function () {

            navLinks.classList.remove('active');

        });

    });

})();
/* SCROLL REVEAL SYSTEM */

(function () {

    const elements = document.querySelectorAll(
        '.gallery-card, .guestbook-container, .messages-display, .main-footer'
    );

    if (!('IntersectionObserver' in window)) {
        return;
    }

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('scroll-visible');
                entry.target.classList.remove('scroll-hidden');

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    elements.forEach(element => {

        element.classList.add('scroll-hidden');
        observer.observe(element);

    });

})();