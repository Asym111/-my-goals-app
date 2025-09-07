document.addEventListener('DOMContentLoaded', function() {
    // Получаем доступ к объекту Telegram Web App
    const tg = window.Telegram.WebApp;

    // Расширяем приложение на весь экран
    tg.expand(); 
    
    // Получаем наши HTML элементы
    const goalDisplay = document.getElementById('goal-display');
    const goalText = document.getElementById('goal-text');
    const goalInputSection = document.getElementById('goal-input-section');
    const newGoalInput = document.getElementById('new-goal-input');
    const saveGoalBtn = document.getElementById('save-goal-btn');
    const completeGoalBtn = document.getElementById('complete-goal-btn');

    // --- Функции для работы с целью ---

    // Функция для отображения цели
    function showGoal(goal) {
        goalText.textContent = goal;
        goalDisplay.classList.remove('hidden');
        completeGoalBtn.classList.remove('hidden');
        goalInputSection.classList.add('hidden');
        goalText.classList.remove('completed');
    }

    // Функция для отображения формы ввода
    function showInput() {
        goalDisplay.classList.add('hidden');
        completeGoalBtn.classList.add('hidden');
        goalInputSection.classList.remove('hidden');
    }

    // --- Логика при загрузке страницы ---

    // Пытаемся загрузить цель из локального хранилища браузера
    // localStorage - это простое хранилище данных прямо в браузере пользователя
    const savedGoal = localStorage.getItem('userGoal');

    if (savedGoal) {
        showGoal(savedGoal);
    } else {
        showInput();
        goalText.textContent = 'Цель еще не поставлена.';
    }

    // --- Обработчики событий (нажатия кнопок) ---

    // Нажатие на кнопку "Сохранить цель"
    saveGoalBtn.addEventListener('click', function() {
        const newGoal = newGoalInput.value.trim(); // .trim() убирает лишние пробелы
        if (newGoal) {
            localStorage.setItem('userGoal', newGoal);
            showGoal(newGoal);
            newGoalInput.value = ''; // Очищаем поле ввода
        } else {
            // Уведомление от Telegram, если поле пустое
            tg.showAlert('Пожалуйста, введите текст цели.');
        }
    });

    // Нажатие на кнопку "Я выполнил(а) цель!"
    completeGoalBtn.addEventListener('click', function() {
        goalText.classList.add('completed');
        // Показываем красивое всплывающее уведомление
        tg.showPopup({
            title: 'Поздравляем!',
            message: 'Отличная работа! Цель достигнута. Теперь можно поставить новую.',
            buttons: [
                { id: 'new', text: 'Поставить новую цель' },
                { type: 'cancel' }
            ]
        }, function(buttonId) {
            if (buttonId === 'new') {
                showInput();
            }
        });
    });
});