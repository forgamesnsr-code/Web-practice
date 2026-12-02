/* FitWay: ручное переключение Desktop/Mobile и автоматический режим. */

const viewButtons = document.querySelectorAll(".view-button");
const startButton = document.querySelector("#start-button");

let currentView = "auto";

// Обновляет data-атрибут body для наглядного определения текущего режима.
// Реальную перестройку делает CSS через @media и классы is-mobile / is-desktop.
function updateAutoView() {
    if (currentView === "auto") {
        document.body.dataset.autoView = window.innerWidth <= 768 ? "mobile" : "desktop";
    }
}

function setView(view) {
    if (!["auto", "desktop", "mobile"].includes(view)) {
        return;
    }

    currentView = view;
    document.body.classList.remove("is-mobile", "is-desktop");

    if (view === "mobile") {
        document.body.classList.add("is-mobile");
    } else if (view === "desktop") {
        document.body.classList.add("is-desktop");
    }

    viewButtons.forEach(function (button) {
        const isActive = button.dataset.view === view;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    updateAutoView();
}

viewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        setView(button.dataset.view);
    });
});

// В режиме Auto CSS автоматически перестраивает страницу на границе 768 px.
window.addEventListener("resize", updateAutoView);

// Кнопка «Начать тренировку» — демонстрация изменения состояния.
// Через 4 секунды возвращаем исходное состояние, чтобы можно было нажать ещё раз.
if (startButton) {
    startButton.addEventListener("click", function () {
        const originalHTML = startButton.innerHTML;

        startButton.textContent = "Тренировка началась!";
        startButton.setAttribute("aria-pressed", "true");
        startButton.disabled = true;

        setTimeout(function () {
            startButton.innerHTML = originalHTML;
            startButton.setAttribute("aria-pressed", "false");
            startButton.disabled = false;
        }, 4000);
    });
}

// Начальное состояние.
setView("auto");