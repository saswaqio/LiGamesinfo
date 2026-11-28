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