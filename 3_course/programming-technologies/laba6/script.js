(() => {
    const currentUser = { name: "Константин Алексеевич Панов", role: "operator" };
    const PAGE_SIZE = Number.MAX_SAFE_INTEGER;

    const publications = [
        {
            id: "pub-01", description: "Методы построения графов научного знания и анализа связей между исследованиями.",
            createdAt: new Date("2026-10-14T10:00:00"), author: "Алексей Морозов",
            title: "Графовые модели для анализа научных связей", year: 2026, type: "Статья",
            journal: "Вестник цифровой науки", doi: "10.1000/ds.2026.01",
            authors: ["Алексей Морозов", "Ирина Белова"], keywords: ["графы", "наукометрия"],
            citedPublicationIds: ["pub-03", "pub-05", "pub-08"]
        },
        {
            id: "pub-02", description: "Обзор алгоритмов поиска повторяющихся записей в научных каталогах.",
            createdAt: new Date("2026-09-28T10:00:00"), author: "Елена Соколова",
            title: "Методы дедупликации библиографических данных", year: 2025, type: "Обзор",
            journal: "Библиотечные системы", doi: "10.1000/bs.2025.02",
            authors: ["Елена Соколова", "Павел Орлов"], keywords: ["библиография", "качество данных"],
            citedPublicationIds: ["pub-04", "pub-05", "pub-10", "pub-13"]
        },
        {
            id: "pub-03", description: "Подходы к проектированию цифровых библиотек и организации их знаний.",
            createdAt: new Date("2026-08-19T10:00:00"), author: "Игорь Кузнецов",
            title: "Цифровые библиотеки: от данных к знаниям", year: 2025, type: "Монография",
            journal: "Университетское издательство", doi: "10.1000/uni.2025.03",
            authors: ["Игорь Кузнецов"], keywords: ["цифровые библиотеки", "данные"],
            citedPublicationIds: ["pub-01", "pub-06", "pub-08", "pub-12", "pub-16"]
        },
        {
            id: "pub-04", description: "Сравнение методов извлечения цитат из библиографических списков.",
            createdAt: new Date("2026-07-07T10:00:00"), author: "Мария Волкова",
            title: "Извлечение цитирований из научных текстов", year: 2024, type: "Статья",
            journal: "Информационные технологии", doi: "10.1000/it.2024.04",
            authors: ["Мария Волкова", "Алексей Морозов"], keywords: ["цитирование", "NLP"],
            citedPublicationIds: ["pub-02", "pub-03", "pub-09"]
        },
        {
            id: "pub-05", description: "Метрики оценки влияния публикаций и их ограничения при анализе автора.",
            createdAt: new Date("2026-06-22T10:00:00"), author: "Дмитрий Смирнов",
            title: "Библиометрические показатели в оценке исследований", year: 2024, type: "Статья",
            journal: "Наука и общество", doi: "10.1000/ns.2024.05",
            authors: ["Дмитрий Смирнов", "Елена Соколова"], keywords: ["библиометрия", "метрики"],
            citedPublicationIds: ["pub-01", "pub-02", "pub-03", "pub-04"]
        },
        {
            id: "pub-06", description: "Принципы создания устойчивых идентификаторов научных документов.",
            createdAt: new Date("2026-05-30T10:00:00"), author: "Наталья Громова",
            title: "Идентификаторы публикаций в открытых репозиториях", year: 2023, type: "Статья",
            journal: "Открытая наука", doi: "10.1000/os.2023.06",
            authors: ["Наталья Громова"], keywords: ["репозитории", "идентификаторы"],
            citedPublicationIds: ["pub-03", "pub-08"]
        },
        {
            id: "pub-07", description: "Методика разрешения неоднозначности авторства при совпадении имён.",
            createdAt: new Date("2026-05-11T10:00:00"), author: "Павел Орлов",
            title: "Разрешение неоднозначности авторских профилей", year: 2023, type: "Статья",
            journal: "Вестник информационных систем", doi: "10.1000/is.2023.07",
            authors: ["Павел Орлов", "Мария Волкова"], keywords: ["авторство", "идентификация"],
            citedPublicationIds: ["pub-02", "pub-04", "pub-05"]
        },
        {
            id: "pub-08", description: "Модель представления ссылок между версиями и типами научных документов.",
            createdAt: new Date("2026-04-04T10:00:00"), author: "Алексей Морозов",
            title: "Модель связей научных документов", year: 2022, type: "Конференция",
            journal: "Труды конференции «Данные и знания»", doi: "10.1000/dk.2022.08",
            authors: ["Алексей Морозов"], keywords: ["графы", "связи"],
            citedPublicationIds: ["pub-03", "pub-06", "pub-11"]
        },
        {
            id: "pub-09", description: "Обработка вариантов написания авторских имён при слиянии каталогов.",
            createdAt: new Date("2026-03-19T10:00:00"), author: "Елена Соколова",
            title: "Нормализация имён авторов в библиографических системах", year: 2022, type: "Статья",
            journal: "Библиотечный журнал", doi: "10.1000/bj.2022.09",
            authors: ["Елена Соколова"], keywords: ["нормализация", "авторы"],
            citedPublicationIds: ["pub-02", "pub-04", "pub-07", "pub-10"]
        },
        {
            id: "pub-10", description: "Автоматическая проверка полноты и согласованности BibTeX-записей.",
            createdAt: new Date("2026-02-25T10:00:00"), author: "Ирина Белова",
            title: "Валидация библиографических записей BibTeX", year: 2021, type: "Статья",
            journal: "Программные инструменты", doi: "10.1000/soft.2021.10",
            authors: ["Ирина Белова", "Дмитрий Смирнов"], keywords: ["BibTeX", "валидация"],
            citedPublicationIds: ["pub-02", "pub-05", "pub-09"]
        },
        {
            id: "pub-11", description: "Способы визуального исследования графов цитирования в предметных областях.",
            createdAt: new Date("2026-01-16T10:00:00"), author: "Мария Волкова",
            title: "Визуальная аналитика графов цитирования", year: 2021, type: "Конференция",
            journal: "Сборник «Визуализация данных»", doi: "10.1000/vd.2021.11",
            authors: ["Мария Волкова", "Алексей Морозов"], keywords: ["визуализация", "цитирование"],
            citedPublicationIds: ["pub-01", "pub-03", "pub-08"]
        },
        {
            id: "pub-12", description: "Сравнение способов вычисления индекса Хирша для авторских профилей.",
            createdAt: new Date("2025-12-09T10:00:00"), author: "Дмитрий Смирнов",
            title: "Индекс Хирша: вычисление и интерпретация", year: 2020, type: "Обзор",
            journal: "Наукометрические исследования", doi: "10.1000/sc.2020.12",
            authors: ["Дмитрий Смирнов"], keywords: ["индекс Хирша", "наукометрия"],
            citedPublicationIds: ["pub-03", "pub-05", "pub-10", "pub-13", "pub-17"]
        },
        {
            id: "pub-13", description: "Применение семантических признаков для поиска близких публикаций.",
            createdAt: new Date("2025-11-15T10:00:00"), author: "Наталья Громова",
            title: "Семантический поиск научных публикаций", year: 2020, type: "Статья",
            journal: "Интеллектуальные системы", doi: "10.1000/ai.2020.13",
            authors: ["Наталья Громова", "Павел Орлов"], keywords: ["семантический поиск", "NLP"],
            citedPublicationIds: ["pub-02", "pub-07", "pub-09"]
        },
        {
            id: "pub-14", description: "Методы выявления повторных импортов в регулярно обновляемом каталоге.",
            createdAt: new Date("2025-10-02T10:00:00"), author: "Игорь Кузнецов",
            title: "Поиск дублей при импорте библиографических данных", year: 2019, type: "Статья",
            journal: "Информационные ресурсы", doi: "10.1000/ir.2019.14",
            authors: ["Игорь Кузнецов", "Елена Соколова"], keywords: ["дубликаты", "импорт"],
            citedPublicationIds: ["pub-02", "pub-03", "pub-09"]
        },
        {
            id: "pub-15", description: "Проектирование реляционной модели для хранения публикаций и цитат.",
            createdAt: new Date("2025-09-20T10:00:00"), author: "Алексей Морозов",
            title: "Реляционная схема научного библиографического каталога", year: 2019, type: "Статья",
            journal: "Базы данных и приложения", doi: "10.1000/db.2019.15",
            authors: ["Алексей Морозов", "Ирина Белова"], keywords: ["базы данных", "моделирование"],
            citedPublicationIds: ["pub-03", "pub-08", "pub-12"]
        },
        {
            id: "pub-16", description: "Практики публикации библиографических метаданных в открытом доступе.",
            createdAt: new Date("2025-08-13T10:00:00"), author: "Мария Волкова",
            title: "Открытые метаданные научных журналов", year: 2018, type: "Статья",
            journal: "Открытые данные", doi: "10.1000/od.2018.16",
            authors: ["Мария Волкова"], keywords: ["открытые данные", "метаданные"],
            citedPublicationIds: ["pub-03", "pub-06", "pub-11"]
        },
        {
            id: "pub-17", description: "Обзор инструментов автоматизации сбора научных ссылок.",
            createdAt: new Date("2025-07-01T10:00:00"), author: "Павел Орлов",
            title: "Автоматизированный сбор библиографических ссылок", year: 2018, type: "Обзор",
            journal: "Научная информация", doi: "10.1000/ni.2018.17",
            authors: ["Павел Орлов"], keywords: ["сбор данных", "ссылки"],
            citedPublicationIds: ["pub-02", "pub-07", "pub-12", "pub-13"]
        },
        {
            id: "pub-18", description: "Анализ практических ограничений экспорта данных в формате BibTeX.",
            createdAt: new Date("2025-06-18T10:00:00"), author: "Ирина Белова",
            title: "BibTeX как формат обмена библиографическими данными", year: 2017, type: "Статья",
            journal: "Информационные технологии в образовании", doi: "10.1000/edu.2017.18",
            authors: ["Ирина Белова"], keywords: ["BibTeX", "экспорт"],
            citedPublicationIds: ["pub-10", "pub-13"]
        },
        {
            id: "pub-19", description: "Модель пользовательского подтверждения авторства научной работы.",
            createdAt: new Date("2025-05-03T10:00:00"), author: "Елена Соколова",
            title: "Подтверждение авторства в цифровых репозиториях", year: 2016, type: "Статья",
            journal: "Цифровая библиотека", doi: "10.1000/dl.2016.19",
            authors: ["Елена Соколова", "Наталья Громова"], keywords: ["авторство", "репозитории"],
            citedPublicationIds: ["pub-07", "pub-09"]
        },
        {
            id: "pub-20", description: "Принципы объединения источников и сохранения происхождения метаданных.",
            createdAt: new Date("2025-04-11T10:00:00"), author: "Дмитрий Смирнов",
            title: "Интеграция библиографических каталогов", year: 2015, type: "Монография",
            journal: "Университетское издательство", doi: "10.1000/uni.2015.20",
            authors: ["Дмитрий Смирнов", "Игорь Кузнецов"], keywords: ["интеграция", "каталоги"],
            citedPublicationIds: ["pub-05", "pub-12", "pub-14"]
        }
    ];

    const clone = (obj) => ({
        ...obj,
        createdAt: new Date(obj.createdAt.getTime()),
        authors: [...obj.authors],
        keywords: [...obj.keywords],
        citedPublicationIds: [...obj.citedPublicationIds]
    });

    class PublicationCollection {
        #items = [];

        constructor(items = []) {
            this.addAll(items);
        }

        getObjs(skip = 0, top = 10, filterConfig = {}) {
            if (!Number.isInteger(skip) || skip < 0 || !Number.isInteger(top) || top < 0) {
                throw new TypeError("skip и top должны быть целыми неотрицательными числами.");
            }
            if (filterConfig === null || typeof filterConfig !== "object" || Array.isArray(filterConfig)) {
                throw new TypeError("filterConfig должен быть объектом.");
            }

            const sortBy = filterConfig.sortBy || "createdAt";
            const direction = filterConfig.sortDirection === "asc" ? 1 : -1;
            const filters = Object.entries(filterConfig).filter(([key]) => key !== "sortBy" && key !== "sortDirection");

            return this.#items
                .filter((item) => filters.every(([key, value]) => this.#matches(item, key, value)))
                .sort((left, right) => direction * this.#compare(left[sortBy], right[sortBy]))
                .slice(skip, skip + top)
                .map(clone);
        }

        getObj(id) {
            const item = this.#items.find((publication) => publication.id === id);
            return item ? clone(item) : null;
        }

        validateObj(obj) {
            if (!obj || typeof obj !== "object" || Array.isArray(obj)) return false;
            if (typeof obj.id !== "string" || !obj.id.trim()) return false;
            if (typeof obj.description !== "string" || !obj.description.trim() || obj.description.length >= 200) return false;
            if (!(obj.createdAt instanceof Date) || Number.isNaN(obj.createdAt.getTime())) return false;
            if (typeof obj.author !== "string" || !obj.author.trim()) return false;
            if (obj.photoLink !== undefined && obj.photoLink !== "") {
                if (typeof obj.photoLink !== "string") return false;
                try {
                    if (!["http:", "https:"].includes(new URL(obj.photoLink).protocol)) return false;
                } catch {
                    return false;
                }
            }
            return typeof obj.title === "string" && !!obj.title.trim() && obj.title.length <= 300
                && Number.isInteger(obj.year) && obj.year >= 1500 && obj.year <= new Date().getFullYear() + 1
                && typeof obj.type === "string" && !!obj.type.trim()
                && typeof obj.journal === "string"
                && typeof obj.doi === "string"
                && Array.isArray(obj.authors) && obj.authors.length > 0
                && obj.authors.every((name) => typeof name === "string" && !!name.trim())
                && Array.isArray(obj.keywords) && obj.keywords.every((word) => typeof word === "string")
                && Array.isArray(obj.citedPublicationIds) && obj.citedPublicationIds.every((id) => typeof id === "string");
        }

        addObj(obj) {
            if (!this.validateObj(obj) || this.#items.some((item) => item.id === obj.id)) return false;
            this.#items.push(clone(obj));
            return true;
        }

        editObj(id, patch) {
            const index = this.#items.findIndex((item) => item.id === id);
            if (index < 0 || !patch || typeof patch !== "object" || Array.isArray(patch)) return false;
            if (["id", "author", "createdAt"].some((key) => Object.hasOwn(patch, key))) return false;
            const updated = { ...this.#items[index], ...patch };
            if (!this.validateObj(updated)) return false;
            this.#items[index] = clone(updated);
            return true;
        }

        removeObj(id) {
            const index = this.#items.findIndex((item) => item.id === id);
            if (index < 0) return false;
            this.#items.splice(index, 1);
            return true;
        }

        addAll(items) {
            if (!Array.isArray(items)) throw new TypeError("addAll ожидает массив объектов.");
            return items.filter((item) => this.addObj(item)).map(clone);
        }

        clear() {
            const removed = this.#items.length;
            this.#items = [];
            return removed;
        }

        getCitationCount(id) {
            return this.#items.reduce(
                (count, item) => count + Number(item.citedPublicationIds.includes(id)),
                0
            );
        }

        getHIndex(authorName) {
            const counts = this.#items
                .filter((item) => item.authors.includes(authorName))
                .map((item) => this.getCitationCount(item.id))
                .sort((a, b) => b - a);
            return counts.reduce((hIndex, citations, index) => citations >= index + 1 ? index + 1 : hIndex, 0);
        }

        getAuthors() {
            return [...new Set(this.#items.flatMap((item) => item.authors))].sort((a, b) => a.localeCompare(b, "ru"));
        }

        #matches(item, key, expected) {
            if (!Object.hasOwn(item, key)) return false;
            if (expected === undefined || expected === null || expected === "") return true;
            const actual = item[key];
            const normalizedExpected = String(expected).toLocaleLowerCase("ru");
            if (actual instanceof Date) return actual.toISOString().startsWith(String(expected));
            if (Array.isArray(actual)) {
                return actual.some((value) => String(value).toLocaleLowerCase("ru").includes(normalizedExpected));
            }
            if (typeof actual === "number") return actual === Number(expected);
            return String(actual).toLocaleLowerCase("ru").includes(normalizedExpected);
        }

        #compare(left, right) {
            const leftValue = left instanceof Date ? left.getTime() : Array.isArray(left) ? left.join(", ") : left;
            const rightValue = right instanceof Date ? right.getTime() : Array.isArray(right) ? right.join(", ") : right;
            if (typeof leftValue === "number" && typeof rightValue === "number") return leftValue - rightValue;
            return String(leftValue ?? "").localeCompare(String(rightValue ?? ""), "ru", { numeric: true, sensitivity: "base" });
        }
    }

    class PublicationView {
        constructor(collection, user) {
            this.collection = collection;
            this.user = user;
            this.filters = {};
            this.list = document.getElementById("publication-list");
            this.emptyState = document.getElementById("empty-state");
        }

        render() {
            const records = this.collection.getObjs(0, PAGE_SIZE, this.filters);
            this.#renderUser();
            this.#renderStats();
            this.#renderFilters();
            this.#renderPublications(records);
            this.#renderAuthors();
            document.getElementById("result-count").textContent = `Показано ${records.length} из ${this.collection.getObjs(0, Number.MAX_SAFE_INTEGER, this.filters).length}`;
            document.getElementById("sort-description").textContent = this.filters.sortBy
                ? `Сортировка: ${this.filters.sortBy}, ${this.filters.sortDirection === "asc" ? "по возрастанию" : "по убыванию"}`
                : "Сортировка: дата добавления, сначала новые";
        }

        #renderUser() {
            const target = document.getElementById("current-user");
            target.replaceChildren();
            if (!this.user) {
                target.textContent = "Гость";
                return;
            }
            const badge = document.createElement("span");
            badge.className = "user-badge";
            const dot = document.createElement("span");
            dot.className = "user-dot";
            dot.setAttribute("aria-hidden", "true");
            const name = document.createElement("span");
            name.textContent = `${this.user.name} · ${this.user.role === "operator" ? "оператор" : "автор"}`;
            badge.append(dot, name);
            target.append(badge);
        }

        #renderStats() {
            const all = this.collection.getObjs(0, Number.MAX_SAFE_INTEGER);
            const citations = all.reduce((sum, item) => sum + item.citedPublicationIds.length, 0);
            document.getElementById("publication-count").textContent = String(all.length);
            document.getElementById("author-count").textContent = String(this.collection.getAuthors().length);
            document.getElementById("citation-count").textContent = String(citations);
            document.getElementById("h-index").textContent = this.user && this.user.role === "author"
                ? String(this.collection.getHIndex(this.user.name))
                : "—";

            const actions = document.getElementById("catalog-actions");
            actions.replaceChildren();
            if (this.user && this.user.role === "operator") {
                const addLabel = document.createElement("span");
                addLabel.className = "action-chip";
                addLabel.textContent = "Добавить публикацию · BiblioLab.addObj()";
                actions.append(addLabel);
            }
        }

        #renderFilters() {
            const authorSelect = document.getElementById("filter-author");
            const yearSelect = document.getElementById("filter-year");
            const authorOptions = this.collection.getAuthors().map((name) => {
                const option = document.createElement("option");
                option.value = name;
                option.textContent = name;
                return option;
            });
            const years = [...new Set(this.collection.getObjs(0, Number.MAX_SAFE_INTEGER).map((item) => item.year))]
                .sort((a, b) => b - a);
            const yearOptions = years.map((year) => {
                const option = document.createElement("option");
                option.value = String(year);
                option.textContent = String(year);
                return option;
            });
            authorSelect.replaceChildren(new Option("Все авторы", ""), ...authorOptions);
            yearSelect.replaceChildren(new Option("Все годы", ""), ...yearOptions);
            document.getElementById("filter-query").value = this.filters.title || "";
            authorSelect.value = this.filters.author || "";
            yearSelect.value = this.filters.year ? String(this.filters.year) : "";
        }

        #renderPublications(records) {
            const cards = records.map((publication) => this.#publicationCard(publication));
            this.list.replaceChildren(...cards);
            this.emptyState.hidden = records.length > 0;
        }

        #publicationCard(publication) {
            const card = document.createElement("article");
            card.className = "publication-card";
            card.dataset.publicationId = publication.id;

            const main = document.createElement("div");
            main.className = "publication-main";
            const meta = document.createElement("div");
            meta.className = "publication-meta";
            const type = document.createElement("span");
            type.className = "type-label";
            type.textContent = publication.type;
            const year = document.createElement("span");
            year.textContent = String(publication.year);
            const date = document.createElement("span");
            date.textContent = `Добавлена ${publication.createdAt.toLocaleDateString("ru-RU")}`;
            meta.append(type, year, date);

            const title = document.createElement("h3");
            title.className = "publication-title";
            title.textContent = publication.title;
            const description = document.createElement("p");
            description.className = "publication-description";
            description.textContent = publication.description;
            const authors = document.createElement("p");
            authors.className = "publication-authors";
            authors.textContent = publication.authors.join(", ");
            const journal = document.createElement("p");
            journal.className = "publication-journal";
            journal.textContent = publication.doi ? `${publication.journal} · DOI ${publication.doi}` : publication.journal;

            main.append(meta, title, description, authors, journal);
            const side = document.createElement("div");
            side.className = "publication-side";
            const citations = document.createElement("strong");
            citations.className = "citation-value";
            citations.textContent = String(this.collection.getCitationCount(publication.id));
            const citationLabel = document.createElement("span");
            citationLabel.className = "citation-label";
            citationLabel.textContent = "цитирований";
            side.append(citations, citationLabel);

            if (this.user && this.user.role === "operator") {
                const actions = document.createElement("div");
                actions.className = "publication-actions";
                ["Редактировать", "Удалить"].forEach((label) => {
                    const action = document.createElement("span");
                    action.className = "action-chip";
                    action.textContent = label;
                    actions.append(action);
                });
                side.append(actions);
            } else if (this.user && publication.authors.includes(this.user.name)) {
                const action = document.createElement("span");
                action.className = "action-chip";
                action.textContent = "Моя публикация";
                side.append(action);
            }

            card.append(main, side);
            return card;
        }

        #renderAuthors() {
            const container = document.getElementById("author-list");
            const authorCards = this.collection.getAuthors().map((name) => {
                const authored = this.collection.getObjs(0, Number.MAX_SAFE_INTEGER, { authors: name });
                const card = document.createElement("article");
                card.className = "author-card";
                const avatar = document.createElement("span");
                avatar.className = "author-avatar";
                avatar.textContent = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("");
                const details = document.createElement("div");
                details.className = "author-details";
                const authorName = document.createElement("strong");
                authorName.textContent = name;
                const count = document.createElement("span");
                count.textContent = `${authored.length} ${this.#publicationWord(authored.length)}`;
                details.append(authorName, count);
                const hIndex = document.createElement("div");
                hIndex.className = "author-h-index";
                const value = document.createElement("strong");
                value.textContent = String(this.collection.getHIndex(name));
                const label = document.createElement("span");
                label.textContent = "h-index";
                hIndex.append(value, label);
                card.append(avatar, details, hIndex);
                return card;
            });
            container.replaceChildren(...authorCards);
        }

        #publicationWord(count) {
            const lastTwo = count % 100;
            const last = count % 10;
            if (lastTwo >= 11 && lastTwo <= 14) return "публикаций";
            if (last === 1) return "публикация";
            if (last >= 2 && last <= 4) return "публикации";
            return "публикаций";
        }

        setFilters(filters = {}) {
            this.filters = { ...filters };
            this.render();
            return this.collection.getObjs(0, PAGE_SIZE, this.filters);
        }
    }

    const collection = new PublicationCollection(publications);
    const view = new PublicationView(collection, currentUser);
    view.render();

    window.BiblioLab = Object.freeze({
        user: currentUser ? { ...currentUser } : null,
        getObjs: (skip, top, filterConfig) => collection.getObjs(skip, top, filterConfig),
        getObj: (id) => collection.getObj(id),
        validateObj: (obj) => collection.validateObj(obj),
        addObj: (obj) => {
            const added = collection.addObj(obj);
            if (added) view.render();
            return added;
        },
        addAll: (items) => {
            const added = collection.addAll(items);
            if (added.length) view.render();
            return added;
        },
        editObj: (id, patch) => {
            const edited = collection.editObj(id, patch);
            if (edited) view.render();
            return edited;
        },
        removeObj: (id) => {
            const removed = collection.removeObj(id);
            if (removed) view.render();
            return removed;
        },
        clear: () => {
            const count = collection.clear();
            view.render();
            return count;
        },
        setFilters: (filters) => view.setFilters(filters),
        getCitationCount: (id) => collection.getCitationCount(id),
        getHIndex: (authorName) => collection.getHIndex(authorName),
        getAuthors: () => collection.getAuthors()
    });
})();
