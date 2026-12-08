// ============================================
// ЖДЁМ ЗАГРУЗКИ DOM
// ============================================
document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // СЦЕНАРИЙ 1: ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ (с localStorage)
    // ============================================
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Проверяем сохранённую тему
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        if (themeToggle) themeToggle.textContent = '☀️';
    }

    // Переключение по клику
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            const isDark = body.classList.contains('dark-theme');
            themeToggle.textContent = isDark ? '☀️' : '🌙';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }


    // ============================================
    // СЦЕНАРИЙ 2: ВАЛИДАЦИЯ ФОРМЫ ОБРАТНОЙ СВЯЗИ
    // ============================================
    const callbackForm = document.getElementById('callbackForm');
    const formErrors = document.getElementById('formErrors');
    const budgetInput = document.getElementById('budget');
    const budgetValue = document.getElementById('budgetValue');

    // Обновление значения бюджета при движении ползунка
    if (budgetInput && budgetValue) {
        budgetInput.addEventListener('input', () => {
            budgetValue.textContent = Number(budgetInput.value).toLocaleString('ru-RU') + ' ₽';
        });
    }

    if (callbackForm) {
        callbackForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Отменяем стандартную отправку

            const errors = [];

            // Получаем значения полей
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const agreement = document.getElementById('agreement').checked;

            // Проверка имени
            if (name.length < 2) {
                errors.push('Имя должно содержать минимум 2 символа');
            }

            // Проверка email (regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                errors.push('Введите корректный email (например, ivan@mail.ru)');
            }

            // Проверка телефона
            const phoneRegex = /^\+7\s?[0-9]{3}\s?[0-9]{3}\s?[0-9]{2}\s?[0-9]{2}$/;
            if (!phoneRegex.test(phone)) {
                errors.push('Введите телефон в формате +7 999 123-45-67');
            }

            // Проверка чекбокса
            if (!agreement) {
                errors.push('Необходимо согласие на обработку персональных данных');
            }

            // Вывод ошибок
            if (errors.length > 0) {
                formErrors.innerHTML = '<strong>Ошибки:</strong><ul>' +
                    errors.map(e => `<li>${e}</li>`).join('') + '</ul>';
                formErrors.style.color = '#dc3545';
            } else {
                // Успешная "отправка"
                formErrors.innerHTML = '✅ Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.';
                formErrors.style.color = '#28a745';
                callbackForm.reset();
                if (budgetValue) budgetValue.textContent = '50 000 ₽';
            }
        });
    }


    // ============================================
    // СЦЕНАРИЙ 3: МОДАЛЬНОЕ ОКНО
    // ============================================
    const modal = document.getElementById('modal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (openModalBtn && modal) {
        openModalBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
    }

    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Закрытие по клику вне окна
    if (modal) {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Закрытие по Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal) {
            modal.style.display = 'none';
        }
    });


    // ============================================
    // СЦЕНАРИЙ 4: СЛАЙДЕР / КАРУСЕЛЬ (для gallery.html)
    // ============================================
    const slider = document.getElementById('slider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slideCounter = document.getElementById('slideCounter');

    if (slider) {
        const slides = slider.querySelectorAll('.slide');
        let currentSlide = 0;

        function showSlide(index) {
            slides.forEach(slide => slide.style.display = 'none');
            slides[index].style.display = 'block';
            if (slideCounter) {
                slideCounter.textContent = `${index + 1} / ${slides.length}`;
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentSlide = (currentSlide - 1 + slides.length) % slides.length;
                showSlide(currentSlide);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(currentSlide);
            });
        }

        // Показываем первый слайд
        showSlide(0);
    }


    // ============================================
    // СЦЕНАРИЙ 5: ДИНАМИЧЕСКАЯ ЗАГРУЗКА ТОВАРОВ
    // (данные встроены, работает без сервера)
    // ============================================
    const productsContainer = document.getElementById('products-container');
    const searchInput = document.getElementById('search-input');
    const brandFilter = document.getElementById('brand-filter');

    const allProducts = [
        { id: 1, name: "iPhone 17 Pro", brand: "apple", price: 99990, image: "images/iphone.jpg", specs: "256 ГБ • A19 Pro • 6.1\"" },
        { id: 2, name: "Samsung Galaxy S26 Ultra", brand: "samsung", price: 89990, image: "images/samsung.jpg", specs: "512 ГБ • Snapdragon 8 Gen 4 • 6.8\"" },
        { id: 3, name: "Xiaomi 16 Ultra", brand: "xiaomi", price: 69990, image: "images/xiaomi.jpg", specs: "1 ТБ • Snapdragon 8 Gen 4 • 6.73\"" },
        { id: 4, name: "Google Pixel 10 Pro", brand: "google", price: 79990, image: "images/google-pixel.jpg", specs: "256 ГБ • Tensor G5 • 6.3\"" },
        { id: 5, name: "iPhone 17 Pro Max", brand: "apple", price: 119990, image: "images/iphone.jpg", specs: "512 ГБ • A19 Pro • 6.7\"" },
        { id: 6, name: "Samsung Galaxy Z Fold 7", brand: "samsung", price: 149990, image: "images/samsung.jpg", specs: "512 ГБ • Складной • 7.6\"" }
    ];

    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';

        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;

        const title = document.createElement('h3');
        title.textContent = product.name;

        const specs = document.createElement('p');
        specs.className = 'product-specs';
        specs.textContent = product.specs;

        const price = document.createElement('p');
        price.className = 'product-price';
        price.textContent = `${product.price.toLocaleString('ru-RU')} ₽`;

        const buyBtn = document.createElement('button');
        buyBtn.className = 'buy-btn';
        buyBtn.textContent = 'В корзину';
        buyBtn.addEventListener('click', () => {
            alert(`Товар "${product.name}" добавлен в корзину!`);
        });

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(specs);
        card.appendChild(price);
        card.appendChild(buyBtn);

        return card;
    }

    function renderProducts(products) {
        if (!productsContainer) return;
        productsContainer.innerHTML = '';
        if (products.length === 0) {
            productsContainer.innerHTML = '<p>Товары не найдены</p>';
            return;
        }
        products.forEach(product => {
            productsContainer.appendChild(createProductCard(product));
        });
    }

    if (productsContainer) {
        renderProducts(allProducts);
    }

    if (searchInput) {
        searchInput.addEventListener('input', (event) => {
            const query = event.target.value.toLowerCase().trim();
            const filtered = allProducts.filter(p => p.name.toLowerCase().includes(query));
            renderProducts(filtered);
        });
    }

    if (brandFilter) {
        brandFilter.addEventListener('change', (event) => {
            const brand = event.target.value;
            if (brand === 'all') {
                renderProducts(allProducts);
            } else {
                const filtered = allProducts.filter(p => p.brand === brand);
                renderProducts(filtered);
            }
        });
    }


    // ============================================
    // СЦЕНАРИЙ 6: КАЛЬКУЛЯТОР РАССРОЧКИ (бонус)
    // ============================================
    const calcPrice = document.getElementById('calc-price');
    const calcMonths = document.getElementById('calc-months');
    const calcResult = document.getElementById('calc-result');

    if (calcPrice && calcMonths && calcResult) {
        function calculate() {
            const price = Number(calcPrice.value);
            const months = Number(calcMonths.value);
            if (price > 0 && months > 0) {
                const monthly = (price / months).toFixed(2);
                calcResult.textContent = `Ежемесячный платёж: ${Number(monthly).toLocaleString('ru-RU')} ₽/мес`;
            } else {
                calcResult.textContent = 'Введите корректные данные';
            }
        }

        calcPrice.addEventListener('input', calculate);
        calcMonths.addEventListener('input', calculate);
    }

});