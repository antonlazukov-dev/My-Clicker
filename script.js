// Переменные игры
let cookies = 0; // Количество печенек
let cps = 0;  // Печенек в секунду

// Элементы DOM
const cookieElement = document.getElementById('cookies');
const cpsElement = document.getElementById('cps');
const cookieButton = document.getElementById('cookie-btn');
const shopItemsContainer = document.getElementById('shop-items');

// Магазин улучшений
const upgrades = [
    {
        name: "Бабушка",
        cost: 15,
        cps: 1,
        count: 0
    },
    {
        name: "Фабрика",
        cost: 100,
        cps: 5,
        count: 0
    },
    {
        name: "Космический корабль",
        cost: 500,
        cps: 25,
        count: 0
    }
];

// Обновление интерфейса
function updateDisplay() {
    cookieElement.textContent = Math.floor(cookies);
    cpsElement.textContent = cps.toFixed(1);

    // Обновляем кнопки магазина
    upgrades.forEach((upgrade, index) => {
        const button = document.querySelectorAll('.buy-btn')[index];
        if (button) {
            button.disabled = cookies < upgrade.cost;
        }
    });
}

// Функция клика
cookieButton.addEventListener('click', () => {
    cookies++;
    updateDisplay();
});

// Покупка улучшения
function buyUpgrade(index) {
    const upgrade = upgrades[index];
    if (cookies >= upgrade.cost) {
        cookies -= upgrade.cost;
        upgrade.count++;
        cps += upgrade.cps;
        // Увеличиваем стоимость следующего улучшения (на 15 %)
        upgrade.cost = Math.floor(upgrade.cost * 1.15);
        updateDisplay();
    }
}

// Автоматическое начисление печенек (CPS)
setInterval(() => {
    if (cps > 0) {
        cookies += cps / 10; // Начисляем 1/10 от CPS каждую 1/10 секунды
        updateDisplay();
    }
}, 100);

// Инициализация магазина
function initShop() {
    shopItemsContainer.innerHTML = '';
    upgrades.forEach((upgrade, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'shop-item';
        itemDiv.innerHTML = `
            <strong>${upgrade.name}</strong> (+${upgrade.cps} CPS)<br>
            Стоимость: ${upgrade.cost} печенек<br>
            Куплено: ${upgrade.count}<br>
            <button class="buy-btn" onclick="buyUpgrade(${index})">Купить</button>
        `;
        shopItemsContainer.appendChild(itemDiv);
    });
}

// Запуск игры
initShop();
updateDisplay();
