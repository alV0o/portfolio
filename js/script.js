const ITEMS_PER_PAGE = 5;

const COMPETENCIES = {
    ok: [
        {
            code: "ОК 01",
            detail: "Выбирать способы решения задач профессиональной деятельности применительно к различным контекстам"
        },
        {
            code: "ОК 02",
            detail: "Использовать современные средства поиска, анализа и интерпретации информации и информационные технологии для выполнения задач профессиональной деятельности"
        },
        {
            code: "ОК 03",
            detail: "Планировать и реализовывать собственное профессиональное и личностное развитие, предпринимательскую деятельность в профессиональной сфере, использовать знания по правовой и финансовой грамотности в различных жизненных ситуациях"
        },
        {
            code: "ОК 04",
            detail: "Эффективно взаимодействовать и работать в коллективе и команде"
        },
        {
            code: "ОК 05",
            detail: "Осуществлять устную и письменную коммуникацию на государственном языке Российской Федерации с учетом особенностей социального и культурного контекста"
        },
        {
            code: "ОК 06",
            detail: "Проявлять гражданско-патриотическую позицию, демонстрировать осознанное поведение на основе традиционных российских ценностей, в том числе с учетом гармонизации межнациональных и межрелигиозных отношений, применять стандарты антикоррупционного поведения"
        },
        {
            code: "ОК 07",
            detail: "Содействовать сохранению окружающей среды, ресурсосбережению, применять знания об изменении климата, принципы бережливого производства, эффективно действовать в чрезвычайных ситуациях"
        },
        {
            code: "ОК 08",
            detail: "Использовать средства физической культуры для сохранения и укрепления здоровья в процессе профессиональной деятельности и поддержания необходимого уровня физической подготовленности"
        },
        {
            code: "ОК 09",
            detail: "Пользоваться профессиональной документацией на государственном и иностранном языках"
        }
    ],
    pk: [
        {
            code: "ПК 1.1",
            detail: "Формировать алгоритмы разработки программных модулей в соответствии с техническим заданием"
        },
        {
            code: "ПК 1.2",
            detail: "Разрабатывать программные модули в соответствии с техническим заданием"
        },
        {
            code: "ПК 1.3",
            detail: "Выполнять отладку программных модулей с использованием специализированных программных средств"
        },
        {
            code: "ПК 1.4",
            detail: "Выполнять тестирование программных модулей"
        },
        {
            code: "ПК 1.5",
            detail: "Осуществлять рефакторинг и оптимизацию программного кода"
        },
        {
            code: "ПК 1.6",
            detail: "Разрабатывать модули программного обеспечения для мобильных платформ"
        },
        {
            code: "ПК 2.1",
            detail: "Разрабатывать требования к программным модулям на основе анализа проектной и технической документации на предмет взаимодействия компонент"
        },
        {
            code: "ПК 2.2",
            detail: "Выполнять интеграцию модулей в программное обеспечение"
        },
        {
            code: "ПК 2.3",
            detail: "Выполнять отладку программного модуля с использованием специализированных программных средств"
        },
        {
            code: "ПК 2.4",
            detail: "Осуществлять разработку тестовых наборов и тестовых сценариев для программного обеспечения"
        },
        {
            code: "ПК 2.5",
            detail: "Производить инспектирование компонент программного обеспечения на предмет соответствия стандартам кодирования"
        },
        {
            code: "ПК 3.1",
            detail: "Осуществлять инсталляцию, настройку и обслуживание программного обеспечения компьютерных систем"
        },
        {
            code: "ПК 3.2",
            detail: "Осуществлять измерения эксплуатационных характеристик программного обеспечения компьютерных систем"
        },
        {
            code: "ПК 3.3",
            detail: "Выполнять работы по модификации отдельных компонент программного обеспечения в соответствии с потребностями заказчика"
        },
        {
            code: "ПК 3.4",
            detail: "Обеспечивать защиту программного обеспечения компьютерных систем программными средствами"
        },
        {
            code: "ПК 4.1",
            detail: "Осуществлять сбор, обработку и анализ информации для проектирования баз данных"
        },
        {
            code: "ПК 4.2",
            detail: "Проектировать базу данных на основе анализа предметной области"
        },
        {
            code: "ПК 4.3",
            detail: "Разрабатывать объекты базы данных в соответствии с результатами анализа предметной области"
        },
        {
            code: "ПК 4.4",
            detail: "Реализовывать базу данных в конкретной системе управления базами данных"
        },
        {
            code: "ПК 4.5",
            detail: "Администрировать базы данных"
        },
        {
            code: "ПК 4.6",
            detail: "Защищать информацию в базе данных с использованием технологии защиты информации"
        }
    ]
};

const ocPrevButton = document.getElementById("oc-prev-button");
const ocNextButton = document.getElementById("oc-next-button");
const pcPrevButton = document.getElementById("pc-prev-button");
const pcNextButton = document.getElementById("pc-next-button");
const ocGrid = document.getElementById("oc-grid");
const pcGrid = document.getElementById("pc-grid");

let ocPage = 0;
let pcPage = 0;

function createModal() {
    const modal = document.createElement("div");
    modal.id = "comp-modal";
    modal.className = "comp-modal";
    modal.hidden = true;
    modal.innerHTML = `
        <div class="comp-modal-backdrop" data-close-modal></div>
        <div class="comp-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="comp-modal-code">
            <button type="button" class="comp-modal-close default-btn stack-tag" data-close-modal aria-label="Закрыть">&times;</button>
            <p id="comp-modal-code" class="comp-modal-code"></p>
            <p class="comp-modal-detail"></p>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

const modal = createModal();
const modalCode = modal.querySelector(".comp-modal-code");
const modalDetail = modal.querySelector(".comp-modal-detail");

function openModal(item) {
    modalCode.textContent = item.code;
    modalDetail.textContent = item.detail;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".comp-modal-close").focus();
}

function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
}

function createCompetitionItem(item) {
    const element = document.createElement("div");
    element.className = "competition-item";
    element.tabIndex = 0;
    element.setAttribute("role", "button");
    element.setAttribute("aria-label", item.code);

    const code = document.createElement("p");
    code.className = "comp-code";
    code.textContent = item.code;
    element.appendChild(code);

    const openItem = () => openModal(item);
    element.addEventListener("click", openItem);
    element.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openItem();
        }
    });

    return element;
}

function renderGrid(grid, items, page) {
    grid.replaceChildren();

    const start = page * ITEMS_PER_PAGE;
    const visibleItems = items.slice(start, start + ITEMS_PER_PAGE);

    visibleItems.forEach((item) => {
        grid.appendChild(createCompetitionItem(item));
    });
}

function updateNavButtons(prevButton, nextButton, page, totalItems) {
    const maxPage = Math.max(0, Math.ceil(totalItems / ITEMS_PER_PAGE) - 1);
    prevButton.disabled = page <= 0;
    nextButton.disabled = page >= maxPage;
}

function renderOkGrid() {
    renderGrid(ocGrid, COMPETENCIES.ok, ocPage);
    updateNavButtons(ocPrevButton, ocNextButton, ocPage, COMPETENCIES.ok.length);
}

function renderPcGrid() {
    renderGrid(pcGrid, COMPETENCIES.pk, pcPage);
    updateNavButtons(pcPrevButton, pcNextButton, pcPage, COMPETENCIES.pk.length);
}

ocPrevButton.addEventListener("click", () => {
    if (ocPage > 0) {
        ocPage -= 1;
        renderOkGrid();
    }
});

ocNextButton.addEventListener("click", () => {
    const maxPage = Math.ceil(COMPETENCIES.ok.length / ITEMS_PER_PAGE) - 1;
    if (ocPage < maxPage) {
        ocPage += 1;
        renderOkGrid();
    }
});

pcPrevButton.addEventListener("click", () => {
    if (pcPage > 0) {
        pcPage -= 1;
        renderPcGrid();
    }
});

pcNextButton.addEventListener("click", () => {
    const maxPage = Math.ceil(COMPETENCIES.pk.length / ITEMS_PER_PAGE) - 1;
    if (pcPage < maxPage) {
        pcPage += 1;
        renderPcGrid();
    }
});

modal.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-modal]")) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
        closeModal();
    }
});

renderOkGrid();
renderPcGrid();
