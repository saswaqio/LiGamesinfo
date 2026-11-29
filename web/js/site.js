document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.card');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    // Функция, которая фильтрует карточки по кнопкам И по тексту
    function filterCards() {
        // 1. Узнаем, какой фильтр сейчас активен
        const activeBtn = document.querySelector('.filter-btn.active');
        const filterValue = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';

        // 2. Узнаем, что введено в поиск (переводим в нижний регистр для удобства)
        const searchText = searchInput.value.toLowerCase().trim();

        // 3. Проходимся по каждой карточке
        cards.forEach(card => {
            const category = card.getAttribute('data-category');
            // Берем текст карточки (имя и игру) и тоже переводим в нижний регистр
            const cardText = card.textContent.toLowerCase();

            // Проверяем совпадения
            const matchesFilter = (filterValue === 'all' || filterValue === category);
            const matchesSearch = cardText.includes(searchText);

            // Если карточка подходит и по фильтру, и по поиску — показываем
            if (matchesFilter && matchesSearch) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    }

    // --- Слушатели для кнопок фильтров ---
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Убираем активный класс у всех, добавляем нажатой
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Запускаем фильтрацию
            filterCards();
        });
    });

    // --- Слушатели для поиска ---
    // 1. Поиск при вводе текста (в реальном времени)
    searchInput.addEventListener('input', filterCards);

    // 2. Поиск при нажатии на кнопку "Найти"
    searchBtn.addEventListener('click', filterCards);

    // 3. Поиск при нажатии клавиши Enter
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            filterCards();
        }
    });
});
          
                // Выбираем случайную точку на экране (но не у самого края)
                const randomX = Math.random() * (window.innerWidth - 100);
                const randomY = Math.random() * (window.innerHeight - 100);
                
                // Плавно перемещаем
                wolf.style.transition = 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
                wolf.style.left = randomX + 'px';
                wolf.style.top = randomY + 'px';

                // Переворачиваем волка в зависимости от направления
                const currentX = parseFloat(wolf.style.left);
                if (randomX < currentX) {
                    wolf.style.transform = 'scaleX(-1)'; // Бежит влево
                } else {
                    wolf.style.transform = 'scaleX(1)'; // Бежит вправо
                }

                steps++;
                setTimeout(moveWolf, 450); // Ждем, пока добежит до точки, и бежим дальше
            }

            // Запускаем первый прыжок
            moveWolf();
        });
    }

            // 2. Создаем уведомление, если его еще нет
            let toast = document.querySelector('.toast-message');
            if (!toast) {
                toast = document.createElement('div');
                toast.className = 'toast-message';
                document.body.appendChild(toast);
            }

            // Массив с фразами (можешь добавить свои)
            const phrases = [
                "Геральт одобряет этот клик! 🐺",
                "Что-то рыщет в темноте... 🌑",
                "Ведьмаку заплатите чеканной монетой! 💰",
                "Осторожно, тут водятся монстры! 👹",
                "Иди с миром, путник. ⚔️"
            ];

            // Выбираем случайную фразу
            const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
            
            // Показываем текст
            toast.innerText = randomPhrase;
            toast.classList.add('show');

            // Прячем уведомление через 3 секунды
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    }
    // --- ЭФФЕКТ ИСКР ЗА КУРСОРОМ ---
    let lastSparkTime = 0;
    
    document.addEventListener('mousemove', (e) => {
        // Ограничиваем количество искр (создаем не чаще, чем раз в 30 миллисекунд)
        const now = Date.now();
        if (now - lastSparkTime > 30) {
            createCursorSpark(e.clientX, e.clientY);
            lastSparkTime = now;
        }
    });

    // Создаем искру при клике (взрыв)
    document.addEventListener('click', (e) => {
        for (let i = 0; i < 10; i++) {
            createCursorSpark(e.clientX, e.clientY, true);
        }
    });

    function createCursorSpark(x, y, isClick = false) {
        const spark = document.createElement('div');
        spark.className = 'cursor-spark';
        
        // Случайный размер для искры
        const size = Math.random() * 6 + 2;
        spark.style.width = size + 'px';
        spark.style.height = size + 'px';
        
        // Позиция
        spark.style.left = x + 'px';
        spark.style.top = y + 'px';
        
        document.body.appendChild(spark);

        // Если это клик, искры разлетаются в стороны. Если просто движение — падают вниз.
        const angle = Math.random() * Math.PI * 2;
        const distance = isClick ? Math.random() * 80 + 20 : Math.random() * 20;
        const tx = Math.cos(angle) * distance;
        const ty = isClick ? Math.sin(angle) * distance : 30; // При движении падают вниз

        // Анимация исчезновения
        spark.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: isClick ? 500 : 800, // Клик - быстрее, движение - медленнее
            easing: 'cubic-bezier(0, .9, .57, 1)'
        }).onfinish = () => spark.remove(); // Удаляем элемент после анимации
    }
    // --- 3D НАКЛОН КАРТОЧЕК ---
    const cards3D = document.querySelectorAll('.card');

    cards3D.forEach(card => {
        // При движении мыши внутри карточки
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            // Вычисляем положение мыши относительно центра карточки
            const x = e.clientX - rect.left; // X в пределах карточки
            const y = e.clientY - rect.top;  // Y в пределах карточки
            
            // Центр карточки
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Вычисляем угол наклона (максимум 15 градусов)
            const rotateX = ((y - centerY) / centerY) * -15; // Наклон по вертикали
            const rotateY = ((x - centerX) / centerX) * 15;  // Наклон по горизонтали

            // Применяем трансформацию
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        // Когда мышка уходит, плавно возвращаем карточку в исходное положение
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            card.style.transition = 'transform 0.5s ease'; // Плавный возврат
        });

        // Когда мышка заходит, убираем transition, чтобы наклон следовал за мышкой без задержек
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });
        