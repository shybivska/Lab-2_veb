// Завдання 1.1 та 1.4: Використання querySelectorAll для вибору карток
const workoutCards = document.querySelectorAll('.card');
const workoutLogList = document.getElementById('workout-log-list');
const progressText = document.getElementById('progress-text');

let completedWorkoutsCount = 0; // Змінна для відстеження прогресу

// Завдання 1.2: Використання циклу for для перебору колекції карток
for (let i = 0; i < workoutCards.length; i++) {
    const card = workoutCards[i];

    // Завдання 1.3: Використання if-else для зміни стилю на основі індексу
    // Якщо індекс парний - робимо зелену рамку зверху, якщо непарний - синю
    if (i % 2 === 0) {
        card.style.borderTop = "5px solid #27ae60";
    } else {
        card.style.borderTop = "5px solid #2980b9";
    }

    // Динамічно створюємо статус тренування
    const statusText = document.createElement('p');
    statusText.innerText = 'Статус: Не розпочато';
    statusText.style.fontWeight = 'bold';
    statusText.style.color = '#7f8c8d';

    // Динамічно створюємо кнопку (Варіант 21, пункт 2)
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.innerText = 'Почати тренування';
    btn.style.marginTop = '15px';
    btn.style.width = '100%';

    // Знаходимо блок з текстом у картці та додаємо туди статус і кнопку
    const cardContent = card.querySelector('.card-content');
    cardContent.appendChild(statusText);
    cardContent.appendChild(btn);

    // Збираємо інформацію про тренування (для журналу)
    const workoutTitle = card.querySelector('h3').innerText;
    const workoutTime = card.querySelector('.features li:first-child').innerText;

    // Додаємо логіку при натисканні на кнопку
    btn.addEventListener('click', function () {

        // Умовна логіка для зміни статусу
        if (btn.innerText === 'Почати тренування') {
            btn.innerText = 'Завершити тренування';
            btn.style.background = '#e67e22'; // Змінюємо колір на помаранчевий
            statusText.innerText = 'Статус: В процесі... ⏳';
            statusText.style.color = '#e67e22';

        } else if (btn.innerText === 'Завершити тренування') {
            btn.innerText = 'Виконано ✅';
            btn.disabled = true; // Робимо кнопку неактивною
            btn.style.background = '#bdc3c7'; // Сірий колір
            statusText.innerText = 'Статус: Завершено';
            statusText.style.color = '#27ae60'; // Зелений колір
            card.style.opacity = '0.8'; // Трохи приглушуємо картку

            // Оновлюємо прогрес (Варіант 21, пункт 2)
            completedWorkoutsCount++;
            progressText.innerHTML = `Чудова робота! Ви виконали <strong>${completedWorkoutsCount}</strong> тренувань(ня) сьогодні. 🔥`;

            // Додаємо запис у журнал тренувань (Варіант 21, пункт 3)
            const logItem = document.createElement('li');
            const currentTime = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
            logItem.innerHTML = `<strong>${workoutTitle}</strong> — Тривалість: ${workoutTime} (Завершено о ${currentTime})`;

            // Застосовуємо стилі до нового елемента списку
            logItem.style.borderLeft = "4px solid #27ae60";
            logItem.style.paddingLeft = "10px";
            logItem.style.marginBottom = "10px";

            workoutLogList.appendChild(logItem);
        }
    });
}

// ==========================================
// ЗАВДАННЯ 2: ОБРОБКА ПОДІЙ ТА ОНОВЛЕННЯ DOM
// ==========================================

// --- Завдання 2.1 та 2.2: Перемикання видимості з логікою if-else ---
const toggleBtn = document.getElementById('toggle-diet-btn');
const dietTips = document.getElementById('diet-tips');

toggleBtn.addEventListener('click', function () {
    // Перевіряємо поточний стан: якщо приховано - показуємо, інакше - ховаємо
    if (dietTips.style.display === 'none' || dietTips.style.display === '') {
        dietTips.style.display = 'block';
        toggleBtn.innerText = 'Приховати поради';
        toggleBtn.style.background = '#e74c3c'; // Змінюємо колір на червоний
    } else {
        dietTips.style.display = 'none';
        toggleBtn.innerText = 'Показати поради щодо раціону';
        toggleBtn.style.background = '#27ae60'; // Повертаємо зелений
    }
});

// --- Завдання 2.3: Цикл for для додавання подій до кількох кнопок ---
const habitBtns = document.querySelectorAll('.habit-btn');
const habitInfoBox = document.getElementById('habit-info-box');

for (let i = 0; i < habitBtns.length; i++) {
    habitBtns[i].addEventListener('click', function () {
        // Беремо текст із атрибута 'data-info' натиснутої кнопки
        const infoText = this.getAttribute('data-info');
        habitInfoBox.innerHTML = `<strong>Цікавий факт:</strong> ${infoText}`;

        // Візуально виділяємо натиснуту кнопку
        for (let j = 0; j < habitBtns.length; j++) {
            habitBtns[j].style.opacity = '0.5'; // Робимо всі напівпрозорими
        }
        this.style.opacity = '1'; // Активну робимо яскравою
    });
}

// --- Завдання 2.4: Ефект наведення (hover) з умовною логікою ---
const navLinks = document.querySelectorAll('.nav-list a');

for (let i = 0; i < navLinks.length; i++) {
    // Подія при наведенні мишки
    navLinks[i].addEventListener('mouseenter', function () {
        // Умовна логіка: змінюємо колір та додаємо емодзі залежно від пункту меню
        if (this.innerText === 'Тренування') {
            this.style.color = '#f1c40f'; // Жовтий
            this.innerText = '💪 Тренування';
        } else if (this.innerText === 'Прогрес') {
            this.style.color = '#3498db'; // Синій
            this.innerText = '📊 Прогрес';
        } else if (this.innerText === 'Раціон') {
            this.style.color = '#e74c3c'; // Червоний
            this.innerText = '🍏 Раціон';
        }
    });

    // Подія, коли мишка прибирається
    navLinks[i].addEventListener('mouseleave', function () {
        this.style.color = 'white'; // Повертаємо білий колір

        // Прибираємо емодзі, повертаємо початковий текст
        if (this.innerText.includes('💪')) this.innerText = 'Тренування';
        if (this.innerText.includes('📊')) this.innerText = 'Прогрес';
        if (this.innerText.includes('🍏')) this.innerText = 'Раціон';
    });
}

// ==========================================
// ЗАВДАННЯ 3: ДИНАМІЧНЕ КЕРУВАННЯ КОНТЕНТОМ
// ==========================================

// --- Завдання 3.4: Динамічне відображення списку елементів циклом for ---
// Створюємо масив даних (наші статті)
const articlesData = [
    { title: "Як правильно дихати під час бігу?", content: "Дихання має бути ритмічним: вдих на 2 кроки, видих на 2 кроки. Дихайте через ніс і рот одночасно, щоб м'язи отримували достатньо кисню." },
    { title: "Топ 5 продуктів для набору маси", content: "1. Яйця. 2. Куряча грудка. 3. Сир (домашній). 4. Горіхи. 5. Гречка. Ці продукти багаті на білок та складні вуглеводи." },
    { title: "Чому важлива розминка?", content: "Розминка розігріває м'язи, суглоби та зв'язки, готуючи їх до навантажень. Це знижує ризик травм на 40% і покращує результати." }
];

const articlesContainer = document.getElementById('articles-container');

// Використовуємо цикл для створення елементів на сторінці
for (let i = 0; i < articlesData.length; i++) {
    const articleDiv = document.createElement('div');
    articleDiv.className = 'article-item';

    const titleEl = document.createElement('h3');
    titleEl.className = 'article-title';
    titleEl.innerText = articlesData[i].title + " 🔽";

    const contentEl = document.createElement('p');
    contentEl.className = 'article-content';
    contentEl.innerText = articlesData[i].content;

    // Додаємо інтерактивність: клік по заголовку відкриває/ховає текст
    titleEl.addEventListener('click', function () {
        if (contentEl.style.display === 'none' || contentEl.style.display === '') {
            contentEl.style.display = 'block';
            titleEl.innerText = articlesData[i].title + " 🔼"; // Стрілочка вгору
        } else {
            contentEl.style.display = 'none';
            titleEl.innerText = articlesData[i].title + " 🔽"; // Стрілочка вниз
        }
    });

    // Збираємо все до купи і додаємо на сторінку
    articleDiv.appendChild(titleEl);
    articleDiv.appendChild(contentEl);
    articlesContainer.appendChild(articleDiv);
}


// --- Завдання 3.1, 3.2, 3.3: Робота з формою, валідація та DOM маніпуляції ---
const submitBtn = document.getElementById('submit-review-btn');
const nameInput = document.getElementById('user-name');
const commentInput = document.getElementById('user-comment');
const errorMsg = document.getElementById('form-error');
const reviewsList = document.getElementById('reviews-list');

submitBtn.addEventListener('click', function () {
    // Отримуємо значення, обрізаючи зайві пробіли (trim)
    const nameValue = nameInput.value.trim();
    const commentValue = commentInput.value.trim();

    // Завдання 3.2: if-else для перевірки даних (валідація)
    if (nameValue === '' || commentValue === '') {
        // Якщо поля порожні - показуємо помилку
        errorMsg.style.display = 'block';
    } else {
        // Якщо все добре - ховаємо помилку
        errorMsg.style.display = 'none';

        // Завдання 3.3: Динамічне додавання даних на сторінку
        const newReview = document.createElement('div');
        newReview.style.background = 'white';
        newReview.style.padding = '15px';
        newReview.style.marginTop = '15px';
        newReview.style.borderRadius = '8px';
        newReview.style.borderLeft = '5px solid #3498db';
        newReview.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';

        // Формуємо красивий вивід коментаря
        const dateNow = new Date().toLocaleDateString('uk-UA');
        newReview.innerHTML = `
            <strong style="color: #2c3e50; font-size: 1.1rem;">${nameValue}</strong> 
            <span style="color: #95a5a6; font-size: 0.8rem;">(${dateNow})</span>
            <p style="margin: 10px 0 0 0;">${commentValue}</p>
        `;

        // Додаємо новий відгук на сторінку
        reviewsList.appendChild(newReview);

        // Очищаємо поля форми після успішного додавання
        nameInput.value = '';
        commentInput.value = '';
    }
});