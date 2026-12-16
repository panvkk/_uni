(() => {
    const PAGE_SIZE = 10;
    const STORAGE_KEYS = {
        publications: "bibliosphere-publications-v1",
        users: "bibliosphere-users-v1",
        session: "bibliosphere-session-v1"
    };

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
        citedPublicationIds: [...obj.citedPublicationIds],
        authorLinks: (obj.authorLinks || []).map((link) => ({ ...link }))
    });
    const normalizeTitle = (title) => String(title).toLocaleLowerCase("ru").replace(/[^a-zа-яё0-9]+/gi, "");
    const normalizeDoi = (doi) => String(doi || "").trim().toLocaleLowerCase("en")
        .replace(/^https?:\/\/(dx\.)?doi\.org\//, "").replace(/^doi:\s*/, "");

    function parseBibTeX(source) {
        const text = String(source);
        const entries = [];
        let cursor = 0;
        while ((cursor = text.indexOf("@", cursor)) >= 0) {
            const header = /^@([a-z]+)\s*([{\(])/i.exec(text.slice(cursor));
            if (!header) throw new Error("Не удалось разобрать тип BibTeX-записи.");
            const type = header[1].toLocaleLowerCase("en");
            const openIndex = cursor + header[0].lastIndexOf(header[2]);
            const closeCharacter = header[2] === "{" ? "}" : ")";
            let depth = 1;
            let end = openIndex + 1;
            let escaped = false;
            for (; end < text.length && depth > 0; end += 1) {
                const character = text[end];
                if (escaped) {
                    escaped = false;
                } else if (character === "\\") {
                    escaped = true;
                } else if (character === header[2]) {
                    depth += 1;
                } else if (character === closeCharacter) {
                    depth -= 1;
                }
            }
            if (depth !== 0) throw new Error(`BibTeX-запись @${type} не закрыта.`);
            cursor = end;
            if (["comment", "preamble", "string"].includes(type)) continue;
            const body = text.slice(openIndex + 1, end - 1);
            const comma = body.indexOf(",");
            if (comma < 0) throw new Error(`В записи @${type} отсутствует список полей.`);
            const key = body.slice(0, comma).trim();
            if (!key) throw new Error(`У записи @${type} отсутствует ключ.`);
            const fields = {};
            let index = comma + 1;
            while (index < body.length) {
                while (/[\s,]/.test(body[index] || "")) index += 1;
                if (index >= body.length) break;
                const fieldMatch = /^[a-z][a-z0-9_-]*/i.exec(body.slice(index));
                if (!fieldMatch) throw new Error(`Некорректное поле в записи «${key}».`);
                const fieldName = fieldMatch[0].toLocaleLowerCase("en");
                index += fieldMatch[0].length;
                while (/\s/.test(body[index] || "")) index += 1;
                if (body[index] !== "=") throw new Error(`У поля «${fieldName}» записи «${key}» отсутствует знак =.`);
                index += 1;
                let value = "";
                let continueValue = true;
                while (continueValue) {
                    while (/\s/.test(body[index] || "")) index += 1;
                    const start = body[index];
                    if (start === "{" || start === '"') {
                        const closing = start === "{" ? "}" : '"';
                        let valueDepth = start === "{" ? 1 : 0;
                        const valueStart = ++index;
                        let valueEscaped = false;
                        for (; index < body.length; index += 1) {
                            const character = body[index];
                            if (valueEscaped) {
                                valueEscaped = false;
                            } else if (character === "\\") {
                                valueEscaped = true;
                            } else if (start === "{" && character === "{") {
                                valueDepth += 1;
                            } else if (character === closing) {
                                if (start !== "{" || --valueDepth === 0) break;
                            }
                        }
                        if (index >= body.length) throw new Error(`Незакрытое значение поля «${fieldName}» записи «${key}».`);
                        value += body.slice(valueStart, index);
                        index += 1;
                    } else {
                        const valueStart = index;
                        while (index < body.length && ![",", "#"].includes(body[index])) index += 1;
                        value += body.slice(valueStart, index).trim();
                    }
                    while (/\s/.test(body[index] || "")) index += 1;
                    if (body[index] === "#") {
                        value += " ";
                        index += 1;
                    } else {
                        continueValue = false;
                    }
                }
                fields[fieldName] = value.trim();
                while (/\s/.test(body[index] || "")) index += 1;
                if (body[index] === ",") index += 1;
                else if (index < body.length) throw new Error(`Ожидалась запятая после поля «${fieldName}».`);
            }
            entries.push({ type, key, fields });
        }
        if (!entries.length) throw new Error("В файле не найдено BibTeX-записей.");
        return entries;
    }

    function bibEntryToPublication(entry, createdBy) {
        const title = entry.fields.title && entry.fields.title.trim();
        const year = Number.parseInt(entry.fields.year, 10);
        if (!title || !Number.isInteger(year)) {
            throw new Error(`Запись «${entry.key}» должна содержать название и год.`);
        }
        const authorNames = (entry.fields.author || "Не указан").split(/\s+and\s+/i)
            .map((name) => name.replace(/[{}]/g, "").trim()).filter(Boolean);
        const type = ["book", "booklet"].includes(entry.type) ? "Монография"
            : ["inproceedings", "conference"].includes(entry.type) ? "Конференция" : "Статья";
        const abstract = (entry.fields.abstract || "").trim();
        return {
            id: `pub-${crypto.randomUUID()}`,
            createdAt: new Date(),
            author: createdBy,
            description: (abstract || `${type} из BibTeX: ${title}`).slice(0, 199),
            title: title.slice(0, 300),
            year,
            type,
            journal: (entry.fields.journal || entry.fields.booktitle || entry.fields.publisher || "Не указано").trim(),
            doi: (entry.fields.doi || "").trim(),
            authors: authorNames.length ? authorNames : ["Не указан"],
            keywords: (entry.fields.keywords || "").split(",").map((word) => word.trim()).filter(Boolean),
            citedPublicationIds: []
        };
    }

    class PublicationCollection {
        #items = [];
        #persistenceReady = null;

        constructor(items = []) {
            this.addAll(items);
        }

        save() {
            localStorage.setItem(STORAGE_KEYS.publications, JSON.stringify(this.#items));
        }

        restore() {
            this.#persistenceReady = false;
            const serialized = localStorage.getItem(STORAGE_KEYS.publications);
            if (serialized === null) {
                this.#persistenceReady = true;
                this.save();
                return false;
            }

            const storedItems = JSON.parse(serialized);
            if (!Array.isArray(storedItems)) {
                throw new Error("Сохранённый каталог публикаций имеет неверный формат.");
            }

            const restoredItems = storedItems.map((item) => {
                if (!item || typeof item !== "object" || Array.isArray(item)) {
                    throw new Error("Сохранённый каталог содержит некорректную запись.");
                }
                return { ...item, createdAt: new Date(item.createdAt) };
            });
            const ids = new Set(restoredItems.map((item) => item.id));
            if (ids.size !== restoredItems.length || !restoredItems.every((item) => this.validateObj(item))) {
                throw new Error("Сохранённый каталог содержит некорректные или повторяющиеся записи.");
            }

            this.#items = restoredItems.map(clone);
            this.#persistenceReady = true;
            return true;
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
                && Array.isArray(obj.citedPublicationIds) && obj.citedPublicationIds.every((id) => typeof id === "string")
                && (obj.authorLinks === undefined || (Array.isArray(obj.authorLinks) && obj.authorLinks.every((link) =>
                    link && typeof link.userId === "string" && typeof link.name === "string"
                    && ["possible", "claimed", "confirmed", "rejected"].includes(link.status)
                )));
        }

        addObj(obj) {
            if (!this.validateObj(obj) || this.#items.some((item) => item.id === obj.id)) return false;
            this.#items.push(clone(obj));
            try {
                this.#saveIfRestored();
            } catch (error) {
                this.#items.pop();
                throw error;
            }
            return true;
        }

        editObj(id, patch) {
            const index = this.#items.findIndex((item) => item.id === id);
            if (index < 0 || !patch || typeof patch !== "object" || Array.isArray(patch)) return false;
            if (["id", "author", "createdAt", "authorLinks"].some((key) => Object.hasOwn(patch, key))) return false;
            const updated = { ...this.#items[index], ...patch };
            updated.authorLinks = this.#items[index].authorLinks.filter((link) =>
                updated.authors.some((name) => name.toLocaleLowerCase("ru") === link.name.toLocaleLowerCase("ru"))
            );
            if (!this.validateObj(updated)) return false;
            const original = this.#items[index];
            this.#items[index] = clone(updated);
            try {
                this.#saveIfRestored();
            } catch (error) {
                this.#items[index] = original;
                throw error;
            }
            return true;
        }

        removeObj(id) {
            const index = this.#items.findIndex((item) => item.id === id);
            if (index < 0) return false;
            const originalItems = this.#items.map(clone);
            this.#items.splice(index, 1);
            this.#items.forEach((item) => {
                item.citedPublicationIds = item.citedPublicationIds.filter((citedId) => citedId !== id);
            });
            try {
                this.#saveIfRestored();
            } catch (error) {
                this.#items = originalItems;
                throw error;
            }
            return true;
        }

        addAll(items) {
            if (!Array.isArray(items)) throw new TypeError("addAll ожидает массив объектов.");
            return items.filter((item) => this.addObj(item)).map(clone);
        }

        clear() {
            const removed = this.#items.length;
            const originalItems = this.#items;
            this.#items = [];
            try {
                this.#saveIfRestored();
            } catch (error) {
                this.#items = originalItems;
                throw error;
            }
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

        getHIndexForUser(userId) {
            const counts = this.getAuthorPublications(userId)
                .map((item) => this.getCitationCount(item.id))
                .sort((left, right) => right - left);
            return counts.reduce((hIndex, citations, index) => citations >= index + 1 ? index + 1 : hIndex, 0);
        }

        getAuthors() {
            return [...new Set(this.#items.flatMap((item) => item.authors))].sort((a, b) => a.localeCompare(b, "ru"));
        }

        getAuthorPublications(userId) {
            return this.#items.filter((item) => item.authorLinks.some(
                (link) => link.userId === userId && link.status === "confirmed"
            )).map(clone);
        }

        getAuthorRequests(userId) {
            return this.#items.flatMap((item) => item.authorLinks
                .filter((link) => link.userId === userId && link.status === "possible")
                .map((link) => ({ publication: clone(item), link: { ...link } })));
        }

        getOperatorClaims() {
            return this.#items.flatMap((item) => item.authorLinks
                .filter((link) => link.status === "claimed")
                .map((link) => ({ publication: clone(item), link: { ...link } })));
        }

        syncAuthorAccounts(users) {
            const snapshot = this.#items.map(clone);
            const authorAccounts = users.filter((user) => user.role === "author");
            let changed = false;
            for (const item of this.#items) {
                for (const name of item.authors) {
                    const matches = authorAccounts.filter((user) => user.name.trim().toLocaleLowerCase("ru")
                        === name.trim().toLocaleLowerCase("ru"));
                    for (const user of matches) {
                        const link = item.authorLinks.find((entry) => entry.userId === user.id);
                        if (!link) {
                            item.authorLinks.push({ userId: user.id, name: user.name, status: "possible" });
                            changed = true;
                        }
                    }
                }
            }
            if (!changed) return false;
            try {
                this.#saveIfRestored();
            } catch (error) {
                this.#items = snapshot;
                throw error;
            }
            return true;
        }

        claimAuthorLink(publicationId, user) {
            return this.#updateAuthorLink(publicationId, (item) => {
                let link = item.authorLinks.find((entry) => entry.userId === user.id);
                if (link && ["claimed", "confirmed", "possible"].includes(link.status)) return false;
                if (!link) {
                    link = { userId: user.id, name: user.name, status: "claimed" };
                    item.authorLinks.push(link);
                } else {
                    link.name = user.name;
                    link.status = "claimed";
                }
                return true;
            });
        }

        resolveAuthorLink(publicationId, userId, decision) {
            if (!["confirmed", "rejected"].includes(decision)) return false;
            return this.#updateAuthorLink(publicationId, (item) => {
                const link = item.authorLinks.find((entry) => entry.userId === userId
                    && ["possible", "claimed"].includes(entry.status));
                if (!link) return false;
                link.status = decision;
                if (decision === "confirmed" && !item.authors.some((name) =>
                    name.toLocaleLowerCase("ru") === link.name.toLocaleLowerCase("ru"))) {
                    item.authors.push(link.name);
                }
                return true;
            });
        }

        unlinkAuthor(publicationId, userId) {
            return this.#updateAuthorLink(publicationId, (item) => {
                const link = item.authorLinks.find((entry) => entry.userId === userId && entry.status === "confirmed");
                if (!link) return false;
                link.status = "rejected";
                return true;
            });
        }

        findDuplicates() {
            const parents = this.#items.map((_, index) => index);
            const findRoot = (index) => {
                if (parents[index] !== index) parents[index] = findRoot(parents[index]);
                return parents[index];
            };
            for (let i = 0; i < this.#items.length; i += 1) {
                for (let j = i + 1; j < this.#items.length; j += 1) {
                    const leftDoi = normalizeDoi(this.#items[i].doi);
                    const rightDoi = normalizeDoi(this.#items[j].doi);
                    const sameDoi = leftDoi && rightDoi && leftDoi === rightDoi;
                    const sameTitleYear = normalizeTitle(this.#items[i].title) === normalizeTitle(this.#items[j].title)
                        && this.#items[i].year === this.#items[j].year;
                    if (sameDoi || sameTitleYear) {
                        parents[findRoot(j)] = findRoot(i);
                    }
                }
            }
            const groups = new Map();
            this.#items.forEach((item, index) => {
                const root = findRoot(index);
                if (!groups.has(root)) groups.set(root, []);
                groups.get(root).push(item);
            });
            return [...groups.values()].filter((group) => group.length > 1).map((group) => group.map(clone));
        }

        importPublications(records) {
            return this.#importRecords(records, null);
        }

        importCitationBibliography(sourceId, records) {
            return this.#importRecords(records, sourceId);
        }

        mergeDuplicates(publicationIds, keepId) {
            const ids = [...new Set(publicationIds)];
            if (ids.length < 2 || !ids.includes(keepId)
                || ids.some((id) => !this.#items.some((item) => item.id === id))) return false;
            const snapshot = this.#items.map(clone);
            const keep = this.#items.find((item) => item.id === keepId);
            const removedIds = new Set(ids.filter((id) => id !== keepId));
            const mergedNames = new Set(keep.authors.map((name) => name.toLocaleLowerCase("ru")));
            const linkPriority = { rejected: 0, possible: 1, claimed: 2, confirmed: 3 };
            const mergedLinks = new Map(keep.authorLinks.map((link) => [link.userId, link]));
            const mergedCitations = new Set(keep.citedPublicationIds.map(
                (id) => removedIds.has(id) ? keepId : id
            ).filter((id) => id !== keepId));
            for (const duplicate of this.#items.filter((item) => removedIds.has(item.id))) {
                for (const name of duplicate.authors) {
                    if (!mergedNames.has(name.toLocaleLowerCase("ru"))) {
                        keep.authors.push(name);
                        mergedNames.add(name.toLocaleLowerCase("ru"));
                    }
                }
                for (const link of duplicate.authorLinks) {
                    const existing = mergedLinks.get(link.userId);
                    if (!existing) {
                        keep.authorLinks.push({ ...link });
                        mergedLinks.set(link.userId, keep.authorLinks[keep.authorLinks.length - 1]);
                    } else if (linkPriority[link.status] > linkPriority[existing.status]) {
                        existing.status = link.status;
                        existing.name = link.name;
                    }
                }
                for (const citedId of duplicate.citedPublicationIds) {
                    const targetId = removedIds.has(citedId) ? keepId : citedId;
                    if (targetId !== keepId) mergedCitations.add(targetId);
                }
            }
            keep.citedPublicationIds = [...mergedCitations];
            for (const item of this.#items) {
                item.citedPublicationIds = [...new Set(item.citedPublicationIds.map(
                    (id) => removedIds.has(id) ? keepId : id
                ).filter((id) => id !== item.id))];
            }
            this.#items = this.#items.filter((item) => !removedIds.has(item.id));
            try {
                this.#saveIfRestored();
            } catch (error) {
                this.#items = snapshot;
                throw error;
            }
            return true;
        }

        #updateAuthorLink(publicationId, update) {
            const item = this.#items.find((publication) => publication.id === publicationId);
            if (!item) return false;
            const snapshot = clone(item);
            if (!update(item)) return false;
            try {
                this.#saveIfRestored();
            } catch (error) {
                this.#items[this.#items.indexOf(item)] = snapshot;
                throw error;
            }
            return true;
        }

        #importRecords(records, sourceId) {
            if (!Array.isArray(records) || records.some((item) => !this.validateObj(item))) {
                throw new TypeError("Импорт содержит публикацию с некорректными полями.");
            }
            const snapshot = this.#items.map(clone);
            const working = this.#items.map(clone);
            const source = sourceId ? working.find((item) => item.id === sourceId) : null;
            if (sourceId && !source) throw new Error("Публикация для добавления списка литературы не найдена.");
            let added = 0;
            let linked = 0;
            const citations = new Set(source ? source.citedPublicationIds : []);
            for (const record of records) {
                const doi = normalizeDoi(record.doi);
                const title = normalizeTitle(record.title);
                const match = working.find((item) => {
                    const itemDoi = normalizeDoi(item.doi);
                    return (doi && itemDoi && doi === itemDoi)
                        || (title && title === normalizeTitle(item.title) && item.year === record.year);
                });
                let target = match;
                if (!target) {
                    target = clone(record);
                    working.push(target);
                    added += 1;
                }
                if (source && target.id !== source.id && !citations.has(target.id)) {
                    citations.add(target.id);
                    linked += 1;
                }
            }
            if (source && linked) source.citedPublicationIds = [...citations];
            if (!added && !linked) return { added, linked };
            this.#items = working;
            try {
                this.#saveIfRestored();
            } catch (error) {
                this.#items = snapshot;
                throw error;
            }
            return { added, linked };
        }

        #matches(item, key, expected) {
            if (key === "search") {
                const searchable = [
                    item.title,
                    item.description,
                    item.journal,
                    item.doi,
                    ...item.authors,
                    ...item.keywords
                ].join(" ").toLocaleLowerCase("ru");
                return searchable.includes(String(expected).toLocaleLowerCase("ru"));
            }
            if (!Object.hasOwn(item, key)) return false;
            if (expected === undefined || expected === null || expected === "") return true;
            const actual = item[key];
            const normalizedExpected = String(expected).toLocaleLowerCase("ru");
            if (actual instanceof Date) return actual.toISOString().startsWith(String(expected));
            if (key === "author" && item.authors) {
                return item.author.toLocaleLowerCase("ru").includes(normalizedExpected)
                    || item.authors.some((name) => name.toLocaleLowerCase("ru").includes(normalizedExpected));
            }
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

        #saveIfRestored() {
            if (this.#persistenceReady === false) {
                throw new Error("Каталог не восстановлен из localStorage; изменения не сохранены.");
            }
            if (this.#persistenceReady === true) this.save();
        }
    }

    async function hashPassword(password, saltHex) {
        const key = await crypto.subtle.importKey(
            "raw",
            new TextEncoder().encode(password),
            "PBKDF2",
            false,
            ["deriveBits"]
        );
        const salt = Uint8Array.from(saltHex.match(/.{2}/g), (part) => parseInt(part, 16));
        const bits = await crypto.subtle.deriveBits(
            { name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" },
            key,
            256
        );
        return [...new Uint8Array(bits)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
    }

    class AccountStore {
        #users = [];
        #currentUser = null;

        get currentUser() {
            if (!this.#currentUser) return null;
            const { id, name, email, role } = this.#currentUser;
            return { id, name, email, role };
        }

        restore() {
            const serialized = localStorage.getItem(STORAGE_KEYS.users);
            if (serialized !== null) {
                const storedUsers = JSON.parse(serialized);
                if (!Array.isArray(storedUsers)) {
                    throw new Error("Сохранённые профили пользователей имеют неверный формат.");
                }
                const users = storedUsers.map((user) => ({ ...user, role: user.role || "author" }));
                const validUsers = Array.isArray(users) && users.every((user) =>
                    user && typeof user.id === "string"
                    && typeof user.name === "string" && user.name.trim()
                    && typeof user.email === "string" && user.email.includes("@")
                    && typeof user.salt === "string" && /^[a-f0-9]{32}$/.test(user.salt)
                    && typeof user.passwordHash === "string" && /^[a-f0-9]{64}$/.test(user.passwordHash)
                    && ["operator", "author"].includes(user.role)
                );
                if (!validUsers || new Set(users.map((user) => user.email)).size !== users.length) {
                    throw new Error("Сохранённые профили пользователей имеют неверный формат.");
                }
                this.#users = users;
            }

            const sessionId = localStorage.getItem(STORAGE_KEYS.session);
            this.#currentUser = this.#users.find((user) => user.id === sessionId) || null;
            if (sessionId && !this.#currentUser) localStorage.removeItem(STORAGE_KEYS.session);
        }

        async register({ name, email, password }) {
            if (this.#users.length !== 0) {
                throw new Error("После первичной настройки профили авторов создаёт оператор.");
            }
            return this.#createAccount(name, email, password, "operator", true);
        }

        async createAuthor({ name, email, password }) {
            if (!this.#currentUser || this.#currentUser.role !== "operator") {
                throw new Error("Создавать профили авторов может только оператор.");
            }
            return this.#createAccount(name, email, password, "author", false);
        }

        getUsers() {
            return this.#users.map(({ id, name, email, role }) => ({ id, name, email, role }));
        }

        async #createAccount(name, email, password, role, signIn) {
            const normalizedName = String(name || "").trim();
            const normalizedEmail = String(email || "").trim().toLocaleLowerCase("en");
            if (normalizedName.length < 2 || normalizedName.length > 100) {
                throw new Error("Введите имя длиной от 2 до 100 символов.");
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
                throw new Error("Введите корректный адрес электронной почты.");
            }
            if (typeof password !== "string" || password.length < 8) {
                throw new Error("Пароль должен содержать не менее 8 символов.");
            }
            if (this.#users.some((user) => user.email === normalizedEmail)) {
                throw new Error("Пользователь с таким адресом уже зарегистрирован.");
            }
            if (!crypto.subtle || !crypto.getRandomValues) {
                throw new Error("Для регистрации необходим браузер с поддержкой Web Crypto.");
            }

            const salt = [...crypto.getRandomValues(new Uint8Array(16))]
                .map((byte) => byte.toString(16).padStart(2, "0")).join("");
            const user = {
                id: crypto.randomUUID(),
                name: normalizedName,
                email: normalizedEmail,
                role,
                salt,
                passwordHash: await hashPassword(password, salt)
            };
            this.#users.push(user);
            try {
                this.#save();
                if (signIn) localStorage.setItem(STORAGE_KEYS.session, user.id);
            } catch (error) {
                this.#users.pop();
                throw error;
            }
            if (signIn) {
                this.#currentUser = user;
                return this.currentUser;
            }
            const { id, name: createdName, email: createdEmail } = user;
            return { id, name: createdName, email: createdEmail, role: user.role };
        }

        async login({ email, password }) {
            const normalizedEmail = String(email || "").trim().toLocaleLowerCase("en");
            const user = this.#users.find((item) => item.email === normalizedEmail);
            if (!user || typeof password !== "string"
                || await hashPassword(password, user.salt) !== user.passwordHash) {
                throw new Error("Неверная электронная почта или пароль.");
            }
            localStorage.setItem(STORAGE_KEYS.session, user.id);
            this.#currentUser = user;
            return this.currentUser;
        }

        logout() {
            localStorage.removeItem(STORAGE_KEYS.session);
            this.#currentUser = null;
        }

        #save() {
            localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(this.#users));
        }
    }

    class PublicationView {
        constructor(collection, accounts, user) {
            this.collection = collection;
            this.accounts = accounts;
            this.user = user;
            this.filters = {};
            this.page = 0;
            this.list = document.getElementById("publication-list");
            this.emptyState = document.getElementById("empty-state");
        }

        setUser(user) {
            this.user = user;
            this.render();
        }

        render() {
            const total = this.collection.getObjs(0, Number.MAX_SAFE_INTEGER, this.filters).length;
            const records = this.collection.getObjs(0, (this.page + 1) * PAGE_SIZE, this.filters);
            this.#renderUser();
            this.#renderStats();
            this.#renderFilters();
            this.#renderPublications(records);
            this.#renderAuthors();
            this.#renderRoleSections();
            document.getElementById("result-count").textContent = `Показано ${records.length} из ${total}`;
            document.getElementById("sort-description").textContent = this.filters.sortBy
                ? `Сортировка: ${this.filters.sortBy}, ${this.filters.sortDirection === "asc" ? "по возрастанию" : "по убыванию"}`
                : "Сортировка: дата добавления, сначала новые";
            document.getElementById("load-more").hidden = records.length >= total;
        }

        #renderUser() {
            const target = document.getElementById("current-user");
            target.replaceChildren();
            if (!this.user) {
                target.textContent = "Гость";
            } else {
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
            document.getElementById("logout-button").hidden = !this.user;
            document.getElementById("auth-forms").hidden = Boolean(this.user);
            document.getElementById("signed-in-panel").hidden = !this.user;
            document.getElementById("welcome-message").textContent = this.user ? this.user.name : "";
            const firstRegistration = this.accounts.getUsers().length === 0;
            document.getElementById("register-form").hidden = !firstRegistration;
            document.querySelector("#register-form .form-hint").hidden = !firstRegistration;
        }

        #renderStats() {
            const all = this.collection.getObjs(0, Number.MAX_SAFE_INTEGER);
            const citations = all.reduce((sum, item) => sum + item.citedPublicationIds.length, 0);
            document.getElementById("publication-count").textContent = String(all.length);
            document.getElementById("author-count").textContent = String(this.collection.getAuthors().length);
            document.getElementById("citation-count").textContent = String(citations);
            document.getElementById("h-index").textContent = this.user && this.user.role === "author"
                ? String(this.collection.getHIndexForUser(this.user.id))
                : "—";

            const actions = document.getElementById("catalog-actions");
            actions.replaceChildren();
            if (this.user) {
                const addButton = document.createElement("button");
                addButton.className = "button button-dark";
                addButton.type = "button";
                addButton.dataset.action = "create-publication";
                addButton.textContent = "Добавить публикацию";
                actions.append(addButton);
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
            document.getElementById("filter-query").value = this.filters.search || "";
            authorSelect.value = this.filters.author || "";
            yearSelect.value = this.filters.year ? String(this.filters.year) : "";
            document.getElementById("sort-by").value = this.filters.sortBy || "createdAt";
            document.getElementById("sort-direction").value = this.filters.sortDirection || "desc";
        }

        #renderPublications(records) {
            const cards = records.map((publication) => this.#publicationCard(publication));
            this.list.replaceChildren(...cards);
            this.emptyState.hidden = records.length > 0;
        }

        #publicationCard(publication, personal = false) {
            const card = document.createElement("article");
            card.className = personal ? "publication-card personal-card" : "publication-card";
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

            if (this.user) {
                const actions = document.createElement("div");
                actions.className = "publication-actions";
                const link = publication.authorLinks.find((entry) => entry.userId === this.user.id);
                let availableActions = [];
                if (this.user.role === "operator") {
                    availableActions = [["edit-publication", "Изменить"], ["delete-publication", "Удалить"]];
                } else if (personal) {
                    availableActions = [["unlink-publication", "Убрать из профиля"]];
                } else if (link && link.status === "confirmed") {
                    availableActions = [["edit-publication", "Изменить"], ["unlink-publication", "Убрать из профиля"]];
                } else if (link && link.status === "possible") {
                    availableActions = [["confirm-author", "Это моя работа"], ["reject-author", "Не моя работа"]];
                } else if (!link || link.status === "rejected") {
                    availableActions = [["claim-author", "Заявить авторство"]];
                } else {
                    const pending = document.createElement("span");
                    pending.className = "form-hint";
                    pending.textContent = "Заявка на проверке";
                    actions.append(pending);
                }
                availableActions.forEach(([actionName, label]) => {
                    const button = document.createElement("button");
                    button.className = "action-chip";
                    button.type = "button";
                    button.dataset.action = actionName;
                    button.dataset.id = publication.id;
                    button.textContent = label;
                    actions.append(button);
                });
                side.append(actions);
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

        #renderRoleSections() {
            const isAuthor = this.user && this.user.role === "author";
            const isOperator = this.user && this.user.role === "operator";
            const personalSection = document.getElementById("my-publications");
            const operatorSection = document.getElementById("operator-tools");
            personalSection.hidden = !isAuthor;
            operatorSection.hidden = !isOperator;
            if (isAuthor) {
                const personal = this.collection.getAuthorPublications(this.user.id);
                const personalList = document.getElementById("personal-publication-list");
                personalList.replaceChildren(...personal.map((item) => this.#publicationCard(item, true)));
                document.getElementById("personal-empty-state").hidden = personal.length > 0;
                document.getElementById("export-bibtex").disabled = personal.length === 0;

                const sourceSelect = document.getElementById("citation-source");
                const selectedSource = sourceSelect.value;
                const options = personal.map((item) => new Option(item.title, item.id));
                sourceSelect.replaceChildren(new Option("Выберите публикацию", ""), ...options);
                if (personal.some((item) => item.id === selectedSource)) sourceSelect.value = selectedSource;

                const requests = this.collection.getAuthorRequests(this.user.id);
                const requestList = document.getElementById("author-requests");
                requestList.replaceChildren(...requests.map(({ publication, link }) =>
                    this.#requestCard(publication, link, "author")
                ));
                document.getElementById("author-requests-empty").hidden = requests.length > 0;
            }
            if (isOperator) {
                const users = this.accounts.getUsers();
                document.getElementById("user-list").replaceChildren(...users.map((user) => {
                    const row = document.createElement("div");
                    row.className = "user-row";
                    row.textContent = `${user.name} · ${user.email} · ${user.role === "operator" ? "оператор" : "автор"}`;
                    return row;
                }));
                const claims = this.collection.getOperatorClaims();
                document.getElementById("operator-claims").replaceChildren(...claims.map(({ publication, link }) =>
                    this.#requestCard(publication, link, "operator")
                ));
                document.getElementById("operator-claims-empty").hidden = claims.length > 0;
            }
        }

        #requestCard(publication, link, kind) {
            const card = document.createElement("article");
            card.className = "request-card";
            const title = document.createElement("h3");
            title.textContent = publication.title;
            const details = document.createElement("p");
            details.textContent = `${link.name} · ${publication.year} · ${publication.authors.join(", ")}`;
            const actions = document.createElement("div");
            actions.className = "request-actions";
            const decisions = kind === "author"
                ? [["confirm-author", "Подтвердить"], ["reject-author", "Отклонить"]]
                : [["approve-claim", "Подтвердить"], ["reject-claim", "Отклонить"]];
            for (const [action, label] of decisions) {
                const button = document.createElement("button");
                button.className = action.includes("reject") ? "button button-light" : "button button-dark";
                button.type = "button";
                button.dataset.action = action;
                button.dataset.id = publication.id;
                button.dataset.userId = link.userId;
                button.textContent = label;
                actions.append(button);
            }
            card.append(title, details, actions);
            return card;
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
            this.page = 0;
            this.render();
            return this.collection.getObjs(0, PAGE_SIZE, this.filters);
        }

        showMore() {
            const total = this.collection.getObjs(0, Number.MAX_SAFE_INTEGER, this.filters).length;
            if ((this.page + 1) * PAGE_SIZE < total) {
                this.page += 1;
                this.render();
            }
        }
    }

    const collection = new PublicationCollection(publications);
    const accounts = new AccountStore();
    let startupError = "";
    try {
        collection.restore();
    } catch (error) {
        startupError = `Не удалось восстановить публикации: ${error.message}`;
    }
    try {
        accounts.restore();
    } catch (error) {
        startupError = [startupError, `Не удалось восстановить профили: ${error.message}`].filter(Boolean).join(" ");
    }
    if (!startupError) {
        try {
            collection.syncAuthorAccounts(accounts.getUsers());
        } catch (error) {
            startupError = `Не удалось связать авторские профили с публикациями: ${error.message}`;
        }
    }

    const view = new PublicationView(collection, accounts, accounts.currentUser);
    const statusMessage = document.getElementById("status-message");
    const storageStatus = document.getElementById("storage-status");
    const publicationDialog = document.getElementById("publication-dialog");
    const publicationForm = document.getElementById("publication-form");
    let editingPublicationId = null;

    function showMessage(message, isError = false) {
        statusMessage.textContent = message;
        statusMessage.hidden = !message;
        statusMessage.classList.toggle("is-error", isError);
        statusMessage.classList.toggle("is-success", Boolean(message) && !isError);
    }

    function markSaved() {
        storageStatus.textContent = "изменения сохранены";
        storageStatus.classList.remove("is-error");
    }

    function showError(error) {
        showMessage(error instanceof Error ? error.message : "Операция не выполнена.", true);
        storageStatus.textContent = "ошибка сохранения";
        storageStatus.classList.add("is-error");
    }

    function closePublicationDialog() {
        publicationDialog.close();
        editingPublicationId = null;
        publicationForm.reset();
    }

    function openPublicationDialog(publication = null) {
        if (!accounts.currentUser) {
            showMessage("Войдите в систему, чтобы добавить или редактировать публикацию.", true);
            return;
        }

        editingPublicationId = publication ? publication.id : null;
        publicationForm.reset();
        document.getElementById("publication-form-title").textContent = publication
            ? "Редактировать публикацию"
            : "Новая публикация";
        publicationForm.elements.title.value = publication ? publication.title : "";
        publicationForm.elements.description.value = publication ? publication.description : "";
        publicationForm.elements.year.value = publication ? publication.year : new Date().getFullYear();
        publicationForm.elements.type.value = publication ? publication.type : "Статья";
        publicationForm.elements.journal.value = publication ? publication.journal : "";
        publicationForm.elements.doi.value = publication ? publication.doi : "";
        publicationForm.elements.authors.value = publication
            ? publication.authors.join(", ")
            : accounts.currentUser.name;
        publicationForm.elements.keywords.value = publication ? publication.keywords.join(", ") : "";
        publicationForm.elements.citedPublicationIds.value = publication
            ? publication.citedPublicationIds.join(", ")
            : "";
        publicationDialog.showModal();
        publicationForm.elements.title.focus();
    }

    document.getElementById("login-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        try {
            const form = event.currentTarget;
            const user = await accounts.login(Object.fromEntries(new FormData(form)));
            view.setUser(user);
            form.reset();
            showMessage(`Вы вошли как ${user.name} (${user.role === "operator" ? "оператор" : "автор"}).`);
        } catch (error) {
            showError(error);
        }
    });

    document.getElementById("register-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        try {
            const form = event.currentTarget;
            const user = await accounts.register(Object.fromEntries(new FormData(form)));
            collection.syncAuthorAccounts(accounts.getUsers());
            view.setUser(user);
            form.reset();
            markSaved();
            showMessage(`Профиль ${user.name} создан (${user.role === "operator" ? "оператор" : "автор"}). Вы вошли в систему.`);
        } catch (error) {
            showError(error);
        }
    });

    document.getElementById("logout-button").addEventListener("click", () => {
        try {
            accounts.logout();
            view.setUser(null);
            showMessage("Вы вышли из системы.");
        } catch (error) {
            showError(error);
        }
    });

    const filterForm = document.getElementById("filter-form");
    filterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const values = new FormData(filterForm);
        const filters = {
            sortBy: values.get("sortBy") || "createdAt",
            sortDirection: values.get("sortDirection") || "desc"
        };
        const search = String(values.get("search") || "").trim();
        const author = String(values.get("author") || "");
        const year = String(values.get("year") || "");
        if (search) filters.search = search;
        if (author) filters.author = author;
        if (year) filters.year = Number(year);
        view.setFilters(filters);
    });

    filterForm.addEventListener("reset", () => {
        window.setTimeout(() => view.setFilters({}), 0);
    });

    document.getElementById("load-more").addEventListener("click", () => view.showMore());

    document.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        if (button.dataset.action === "create-publication") {
            openPublicationDialog();
            return;
        }

        const user = accounts.currentUser;
        if (button.dataset.action === "merge-duplicates") {
            if (!user || user.role !== "operator") {
                showMessage("Объединять записи может только оператор.", true);
                return;
            }
            const group = button.closest(".duplicate-group");
            const keepRadio = group && group.querySelector("input[name^='keep-duplicate-']:checked");
            if (!group || !keepRadio) {
                showMessage("Выберите публикацию, которую нужно оставить.", true);
                return;
            }
            try {
                const ids = JSON.parse(group.dataset.ids);
                if (!window.confirm("Объединить выбранные записи? Цитирования будут перенесены на оставленную публикацию.")) return;
                if (!collection.mergeDuplicates(ids, keepRadio.value)) {
                    showMessage("Группа дубликатов уже изменилась. Выполните поиск повторно.", true);
                    return;
                }
                view.render();
                markSaved();
                showMessage("Дубликаты объединены, ссылки цитирования перенесены.");
                document.getElementById("duplicate-groups").replaceChildren();
                document.getElementById("duplicates-empty").hidden = false;
                document.getElementById("duplicates-empty").textContent = "Нажмите «Найти дубликаты» для новой проверки.";
            } catch (error) {
                showError(error);
            }
            return;
        }
        const publication = collection.getObj(button.dataset.id);
        if (!user || !publication) {
            showMessage("Войдите в систему или обновите страницу: связанная запись недоступна.", true);
            return;
        }
        try {
            let changed = false;
            let message = "";
            switch (button.dataset.action) {
                case "edit-publication":
                    if (user.role !== "operator" && !publication.authorLinks.some(
                        (link) => link.userId === user.id && link.status === "confirmed"
                    )) {
                        showMessage("Редактировать публикацию может только её подтверждённый автор или оператор.", true);
                        return;
                    }
                    openPublicationDialog(publication);
                    return;
                case "delete-publication":
                    if (user.role !== "operator") {
                        showMessage("Удалять публикации из каталога может только оператор.", true);
                        return;
                    }
                    if (!window.confirm(`Удалить публикацию «${publication.title}» из каталога?`)) return;
                    changed = collection.removeObj(publication.id);
                    message = "Публикация удалена из каталога; ссылки на неё очищены.";
                    break;
                case "claim-author":
                    if (user.role !== "author") {
                        showMessage("Заявить авторство может только авторский профиль.", true);
                        return;
                    }
                    changed = collection.claimAuthorLink(publication.id, user);
                    message = "Заявка на авторство отправлена оператору.";
                    break;
                case "confirm-author":
                    if (user.role !== "author") return;
                    changed = collection.resolveAuthorLink(publication.id, user.id, "confirmed");
                    message = "Авторство подтверждено; публикация добавлена в ваш профиль.";
                    break;
                case "reject-author":
                    if (user.role !== "author") return;
                    changed = collection.resolveAuthorLink(publication.id, user.id, "rejected");
                    message = "Публикация отклонена для вашего профиля.";
                    break;
                case "approve-claim":
                    if (user.role !== "operator") return;
                    changed = collection.resolveAuthorLink(publication.id, button.dataset.userId, "confirmed");
                    message = "Заявка на авторство подтверждена.";
                    break;
                case "reject-claim":
                    if (user.role !== "operator") return;
                    changed = collection.resolveAuthorLink(publication.id, button.dataset.userId, "rejected");
                    message = "Заявка на авторство отклонена.";
                    break;
                case "unlink-publication":
                    if (user.role !== "author") return;
                    if (!window.confirm(`Убрать «${publication.title}» только из вашего профиля?`)) return;
                    changed = collection.unlinkAuthor(publication.id, user.id);
                    message = "Публикация убрана из вашего профиля, но осталась в общем каталоге.";
                    break;
                default:
                    return;
            }
            if (!changed) {
                showMessage("Действие не выполнено: связь могла быть уже изменена.", true);
                return;
            }
            view.render();
            markSaved();
            showMessage(message);
        } catch (error) {
            showError(error);
        }
    });

    document.getElementById("create-user-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        try {
            const user = await accounts.createAuthor(Object.fromEntries(new FormData(form)));
            collection.syncAuthorAccounts(accounts.getUsers());
            form.reset();
            view.render();
            markSaved();
            showMessage(`Профиль автора ${user.name} создан.`);
        } catch (error) {
            showError(error);
        }
    });

    document.getElementById("bib-import-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const user = accounts.currentUser;
        if (!user || user.role !== "operator") {
            showMessage("Импортировать публикации может только оператор.", true);
            return;
        }
        try {
            const file = new FormData(form).get("file");
            if (!(file instanceof File)) throw new Error("Выберите BibTeX-файл для импорта.");
            const entries = parseBibTeX(await file.text());
            const records = entries.map((entry) => bibEntryToPublication(entry, user.name));
            const result = collection.importPublications(records);
            collection.syncAuthorAccounts(accounts.getUsers());
            form.reset();
            view.render();
            markSaved();
            showMessage(`Импорт завершён: добавлено ${result.added}, пропущено повторов ${records.length - result.added}.`);
        } catch (error) {
            showError(error);
        }
    });

    document.getElementById("citation-import-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const user = accounts.currentUser;
        if (!user || user.role !== "author") {
            showMessage("Импортировать библиографию может только автор.", true);
            return;
        }
        try {
            const values = new FormData(form);
            const file = values.get("file");
            const sourceId = String(values.get("sourceId") || "");
            if (!(file instanceof File)) throw new Error("Выберите BibTeX-файл со списком литературы.");
            if (!collection.getAuthorPublications(user.id).some((item) => item.id === sourceId)) {
                throw new Error("Выберите публикацию из своего подтверждённого профиля.");
            }
            const entries = parseBibTeX(await file.text());
            const records = entries.map((entry) => bibEntryToPublication(entry, user.name));
            const result = collection.importCitationBibliography(sourceId, records);
            collection.syncAuthorAccounts(accounts.getUsers());
            form.reset();
            view.render();
            markSaved();
            showMessage(`Список обработан: добавлено публикаций ${result.added}, новых ссылок цитирования ${result.linked}.`);
        } catch (error) {
            showError(error);
        }
    });

    document.getElementById("find-duplicates").addEventListener("click", () => {
        try {
            const groups = collection.findDuplicates();
            const container = document.getElementById("duplicate-groups");
            const cards = groups.map((group, groupIndex) => {
                const card = document.createElement("section");
                card.className = "duplicate-group";
                card.dataset.ids = JSON.stringify(group.map((item) => item.id));
                const heading = document.createElement("h3");
                heading.textContent = `Группа повторов ${groupIndex + 1}`;
                const candidates = group.map((item, index) => {
                    const label = document.createElement("label");
                    label.className = "duplicate-candidate";
                    const radio = document.createElement("input");
                    radio.type = "radio";
                    radio.name = `keep-duplicate-${groupIndex}`;
                    radio.value = item.id;
                    radio.checked = index === 0;
                    const details = document.createElement("span");
                    const title = document.createElement("strong");
                    title.textContent = item.title;
                    const meta = document.createElement("small");
                    meta.textContent = `${item.year} · ${item.authors.join(", ")}${item.doi ? ` · DOI ${item.doi}` : ""}`;
                    details.append(title, meta);
                    label.append(radio, details);
                    return label;
                });
                const mergeButton = document.createElement("button");
                mergeButton.className = "button button-dark";
                mergeButton.type = "button";
                mergeButton.dataset.action = "merge-duplicates";
                mergeButton.textContent = "Оставить выбранную запись";
                card.append(heading, ...candidates, mergeButton);
                return card;
            });
            container.replaceChildren(...cards);
            const empty = document.getElementById("duplicates-empty");
            empty.hidden = groups.length > 0;
            empty.textContent = groups.length ? "" : "Дубликаты не найдены.";
            showMessage(groups.length ? `Найдено групп повторов: ${groups.length}.` : "Дубликаты не найдены.");
        } catch (error) {
            showError(error);
        }
    });

    document.getElementById("export-bibtex").addEventListener("click", () => {
        const user = accounts.currentUser;
        if (!user || user.role !== "author") {
            showMessage("Экспорт доступен автору после входа в профиль.", true);
            return;
        }
        const records = collection.getAuthorPublications(user.id);
        if (!records.length) {
            showMessage("В профиле нет подтверждённых публикаций для экспорта.", true);
            return;
        }
        const escapeBibTeX = (value) => String(value).replace(/[\\{}%&#_$]/g, "\\$&");
        const bibTeX = records.map((item, index) => {
            const key = `publication${index + 1}_${item.year}`;
            const type = item.type === "Монография" ? "book" : item.type === "Конференция" ? "inproceedings" : "article";
            const fields = [
                ["author", item.authors.join(" and ")],
                ["title", item.title],
                ["year", item.year],
                ["journal", item.journal],
                ["doi", item.doi]
            ].filter(([, value]) => String(value).trim());
            return `@${type}{${key},\n${fields.map(([name, value]) => `  ${name} = {${escapeBibTeX(value)}}`).join(",\n")}\n}`;
        }).join("\n\n");
        const url = URL.createObjectURL(new Blob([bibTeX], { type: "application/x-bibtex;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "my-publications.bib";
        link.click();
        URL.revokeObjectURL(url);
        showMessage(`Экспортировано публикаций: ${records.length}.`);
    });

    publicationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const user = accounts.currentUser;
        if (!user) {
            showMessage("Войдите в систему, чтобы сохранить публикацию.", true);
            closePublicationDialog();
            return;
        }

        const values = new FormData(publicationForm);
        const authors = String(values.get("authors") || "").split(",").map((name) => name.trim()).filter(Boolean);
        if (user.role === "author" && !authors.some((name) => name.toLocaleLowerCase("ru") === user.name.toLocaleLowerCase("ru"))) {
            authors.unshift(user.name);
        }
        const citedPublicationIds = String(values.get("citedPublicationIds") || "")
            .split(",").map((id) => id.trim()).filter(Boolean);
        const missingIds = citedPublicationIds.filter((id) => !collection.getObj(id));
        if (missingIds.length) {
            showMessage(`Не найдены публикации: ${missingIds.join(", ")}. Проверьте ID цитируемых записей.`, true);
            return;
        }

        const keywords = String(values.get("keywords") || "").split(",").map((word) => word.trim()).filter(Boolean);
        const fields = {
            description: String(values.get("description") || "").trim(),
            title: String(values.get("title") || "").trim(),
            year: Number(values.get("year")),
            type: String(values.get("type") || ""),
            journal: String(values.get("journal") || "").trim(),
            doi: String(values.get("doi") || "").trim(),
            authors,
            keywords,
            citedPublicationIds
        };

        try {
            if (editingPublicationId) {
                if (!collection.editObj(editingPublicationId, fields)) {
                    showMessage("Проверьте поля публикации: некоторые значения недопустимы.", true);
                    return;
                }
                showMessage("Публикация обновлена.");
            } else {
                const id = `pub-${crypto.randomUUID()}`;
                const publication = {
                    id,
                    createdAt: new Date(),
                    author: user.name,
                    authorLinks: user.role === "author"
                        ? [{ userId: user.id, name: user.name, status: "confirmed" }]
                        : [],
                    ...fields
                };
                if (!collection.addObj(publication)) {
                    showMessage("Проверьте поля публикации: запись не прошла проверку.", true);
                    return;
                }
                showMessage("Публикация добавлена.");
            }
            collection.syncAuthorAccounts(accounts.getUsers());
            markSaved();
            closePublicationDialog();
            view.setFilters({});
        } catch (error) {
            showError(error);
        }
    });

    document.getElementById("close-publication-dialog").addEventListener("click", closePublicationDialog);
    document.getElementById("cancel-publication").addEventListener("click", closePublicationDialog);
    publicationDialog.addEventListener("close", () => {
        editingPublicationId = null;
        publicationForm.reset();
    });

    const api = {
        get user() { return accounts.currentUser; },
        getObjs: (skip, top, filterConfig) => collection.getObjs(skip, top, filterConfig),
        getObj: (id) => collection.getObj(id),
        validateObj: (obj) => collection.validateObj(obj),
        addObj: (obj) => {
            const added = collection.addObj(obj);
            if (added) {
                view.render();
                markSaved();
            }
            return added;
        },
        addAll: (items) => {
            const added = collection.addAll(items);
            if (added.length) {
                view.render();
                markSaved();
            }
            return added;
        },
        editObj: (id, patch) => {
            const edited = collection.editObj(id, patch);
            if (edited) {
                view.render();
                markSaved();
            }
            return edited;
        },
        removeObj: (id) => {
            const removed = collection.removeObj(id);
            if (removed) {
                view.render();
                markSaved();
            }
            return removed;
        },
        clear: () => {
            const count = collection.clear();
            view.render();
            markSaved();
            return count;
        },
        setFilters: (filters) => view.setFilters(filters),
        getCitationCount: (id) => collection.getCitationCount(id),
        getHIndex: (authorName) => collection.getHIndex(authorName),
        getAuthors: () => collection.getAuthors(),
        save: () => collection.save(),
        restore: () => collection.restore()
    };
    window.BiblioLab = Object.freeze(api);

    view.render();
    if (startupError) {
        showMessage(startupError, true);
        storageStatus.textContent = "ошибка восстановления";
        storageStatus.classList.add("is-error");
    }
})();
