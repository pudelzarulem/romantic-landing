/**
 * Скрипт для романтического веб-проекта
 * Для Насти ❤️
 */

(function() {
    'use strict';

    // ========================================
    // КОНФИГУРАЦИЯ
    // ========================================
    const CONFIG = {
        TYPEWRITER_SPEED: 40,
        TYPEWRITER_PAUSE: 800,
        HEARTS_COUNT: 50
    };

    // Массив изображений из папки /assets
    const images = [
        'assets/photo_1_2026-03-25_10-47-48.jpg',
        'assets/photo_2_2026-03-25_10-47-48.jpg',
        'assets/photo_3_2026-03-25_10-47-48.jpg',
        'assets/photo_4_2026-03-25_10-47-48.jpg',
        'assets/photo_5_2026-03-25_10-47-48.jpg',
        'assets/photo_6_2026-03-25_10-47-48.jpg',
        'assets/photo_7_2026-03-25_10-47-48.jpg',
        'assets/photo_8_2026-03-25_10-47-48.jpg',
        'assets/photo_9_2026-03-25_10-47-48.jpg',
        'assets/photo_10_2026-03-25_10-47-48.jpg',
        'assets/photo_11_2026-03-25_10-47-48.jpg'
    ];

    // Тексты
    const STORY_TEXT = `Настя,
с того момента, как ты появилась в моей жизни — всё изменилось.

29 февраля 2020 года — день, который я никогда не забуду.
Это был не просто день. Это был момент, когда началась наша настоящая история.

Мы прошли уже так много…
И каждый день рядом с тобой — это лучшее, что могло со мной случиться.

Ты не просто моя жена.
Ты мой дом. Моя поддержка. Моя любовь.`;

    const FAMILY_TEXT = `А потом появилась Эмилия…
И ты сделала меня самым счастливым человеком в этом мире.

Наша семья — это всё, ради чего я живу и двигаюсь дальше.`;

    // Подписи к фото
    const CAPTIONS = [
        'Наше начало',
        'Первые моменты',
        'Вместе навсегда',
        'Любовь в каждом кадре',
        'Счастливые мгновения',
        'Ты и я',
        'Наши улыбки',
        'Моменты счастья',
        'Любимые воспоминания',
        'Наша история',
        'Навсегда вместе'
    ];

    // ========================================
    // ПЕРЕМЕННЫЕ СОСТОЯНИЯ
    // ========================================
    let currentImageIndex = 0;
    let heartCardIndex = -1;
    let gameActive = true;

    // ========================================
    // ФУНКЦИИ
    // ========================================

    /**
     * Переключение секций
     */
    function showSection(sectionId) {
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
            section.classList.add('fade-out');
        });

        setTimeout(() => {
            sections.forEach(section => {
                section.classList.remove('fade-out');
            });
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        }, 500);
    }

    /**
     * Эффект печатной машинки
     */
    function typeWriter(element, text, speed) {
        return new Promise((resolve) => {
            const el = typeof element === 'string' ? document.getElementById(element) : element;
            if (!el) {
                resolve();
                return;
            }

            el.textContent = '';
            let i = 0;
            const lines = text.split('\n');
            let currentLine = 0;
            let currentChar = 0;

            function type() {
                if (currentLine >= lines.length) {
                    resolve();
                    return;
                }

                const line = lines[currentLine];
                
                if (currentChar < line.length) {
                    el.textContent += line.charAt(currentChar);
                    currentChar++;
                    setTimeout(type, speed);
                } else {
                    el.textContent += '\n';
                    currentLine++;
                    currentChar = 0;
                    setTimeout(type, CONFIG.TYPEWRITER_PAUSE);
                }
            }

            type();
        });
    }

    /**
     * Воспроизведение музыки
     */
    function playMusic() {
        const audio = document.getElementById('bg-music');
        if (audio) {
            audio.volume = 0.5;
            audio.play().catch(() => {
                // Автозапуск заблокирован браузером
                console.log('Audio autoplay blocked');
            });
        }
    }

    /**
     * Инициализация галереи
     */
    function initGallery() {
        const imgElement = document.getElementById('gallery-image');
        const placeholder = document.getElementById('gallery-placeholder');
        const captionElement = document.getElementById('gallery-caption');
        const prevBtn = document.getElementById('gallery-prev');
        const nextBtn = document.getElementById('gallery-next');
        const continueBtn = document.getElementById('gallery-continue');

        function loadImage(index) {
            if (!imgElement || !placeholder) return;

            imgElement.classList.remove('loaded', 'active');
            placeholder.classList.remove('hidden');

            const img = new Image();
            img.onload = function() {
                imgElement.src = images[index];
                imgElement.classList.add('loaded');
                placeholder.classList.add('hidden');
                
                setTimeout(() => {
                    imgElement.classList.add('active');
                }, 100);
            };
            img.onerror = function() {
                placeholder.classList.remove('hidden');
                imgElement.classList.remove('loaded');
            };
            img.src = images[index];

            // Обновление подписи
            if (captionElement) {
                captionElement.textContent = CAPTIONS[index] || '';
            }

            // Обновление состояния кнопок
            if (prevBtn) prevBtn.disabled = index === 0;
            if (nextBtn) nextBtn.disabled = index === images.length - 1;
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentImageIndex > 0) {
                    currentImageIndex--;
                    loadImage(currentImageIndex);
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentImageIndex < images.length - 1) {
                    currentImageIndex++;
                    loadImage(currentImageIndex);
                }
            });
        }

        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                showSection('section-game');
                initGame();
            });
        }

        // Загрузка первого изображения
        loadImage(0);
    }

    /**
     * Инициализация игры
     */
    function initGame() {
        const grid = document.getElementById('game-grid');
        const message = document.getElementById('game-message');
        
        if (!grid || !message) return;

        grid.innerHTML = '';
        message.textContent = '';
        gameActive = true;
        heartCardIndex = Math.floor(Math.random() * 8);

        // Создание карточек
        for (let i = 0; i < 8; i++) {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.dataset.index = i;
            
            card.addEventListener('click', function() {
                if (!gameActive || this.classList.contains('revealed')) return;

                this.classList.add('revealed');

                const index = parseInt(this.dataset.index);
                
                if (index === heartCardIndex) {
                    // Правильный выбор
                    this.textContent = '💖';
                    this.classList.add('glow');
                    message.textContent = 'Вот оно. Как и ты — единственная ❤️';
                    message.style.color = '#ff69b4';
                    gameActive = false;

                    setTimeout(() => {
                        showSection('section-final');
                    }, 1500);
                } else {
                    // Ошибка
                    this.textContent = '❌';
                    this.classList.add('shake');
                    message.textContent = 'Попробуй ещё';
                    message.style.color = '#da70d6';

                    setTimeout(() => {
                        this.classList.remove('shake');
                    }, 500);
                }
            });

            grid.appendChild(card);
        }
    }

    /**
     * Генерация падающих сердечек
     */
    function createFallingHearts() {
        const container = document.getElementById('hearts-container');
        if (!container) return;

        const hearts = ['❤️', '💖', '💕', '💗', '💓'];

        for (let i = 0; i < CONFIG.HEARTS_COUNT; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'falling-heart';
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = Math.random() * 100 + '%';
                heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
                heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
                
                container.appendChild(heart);

                // Удаление после анимации
                setTimeout(() => {
                    heart.remove();
                }, 4000);
            }, i * 100);
        }
    }

    // ========================================
    // ИНИЦИАЛИЗАЦИЯ
    // ========================================
    function init() {
        // Кнопка "Открыть"
        const openBtn = document.getElementById('btn-open');
        if (openBtn) {
            openBtn.addEventListener('click', () => {
                playMusic();
                showSection('section-story');
                
                // Запуск typewriter для истории
                setTimeout(() => {
                    typeWriter('story-text', STORY_TEXT, CONFIG.TYPEWRITER_SPEED)
                        .then(() => {
                            // Переход к секции семьи после паузы
                            setTimeout(() => {
                                showSection('section-family');
                                typeWriter('family-text', FAMILY_TEXT, CONFIG.TYPEWRITER_SPEED)
                                    .then(() => {
                                        // Переход к галерее
                                        setTimeout(() => {
                                            showSection('section-gallery');
                                            initGallery();
                                        }, 1500);
                                    });
                            }, 2000);
                        });
                }, 800);
            });
        }

        // Секретная кнопка
        const heartsBtn = document.getElementById('btn-hearts');
        if (heartsBtn) {
            heartsBtn.addEventListener('click', () => {
                createFallingHearts();
                
                // Добавление текста
                const content = document.querySelector('#section-final .content');
                if (content) {
                    const extraText = document.createElement('p');
                    extraText.className = 'final-subtitle';
                    extraText.style.marginTop = '30px';
                    extraText.textContent = 'Всегда буду рядом. Всегда твой.';
                    content.appendChild(extraText);
                }
                
                // Отключение кнопки после нажатия
                heartsBtn.disabled = true;
                heartsBtn.style.opacity = '0.5';
            });
        }

        // Обработка клавиатуры (навигация)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                const nextBtn = document.getElementById('gallery-next');
                if (nextBtn && !nextBtn.disabled) {
                    nextBtn.click();
                }
            } else if (e.key === 'ArrowLeft') {
                const prevBtn = document.getElementById('gallery-prev');
                if (prevBtn && !prevBtn.disabled) {
                    prevBtn.click();
                }
            }
        });
    }

    // Запуск после загрузки DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
