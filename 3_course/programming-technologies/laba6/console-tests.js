(() => {
    function run() {
        const api = window.BiblioLab;
        if (!api) throw new Error("Сначала загрузите script.js и откройте страницу приложения.");

        const baseline = api.getObjs(0, Number.MAX_SAFE_INTEGER);
        const id = `test-${Date.now()}`;
        const extraId = `${id}-extra`;
        const makePublication = (publicationId) => ({
            id: publicationId,
            description: "Запись для автоматической проверки методов коллекции.",
            createdAt: new Date("2026-01-01T10:00:00"),
            author: "Тестовый автор",
            title: "Тестовая публикация",
            year: 2026,
            type: "Статья",
            journal: "Журнал проверки",
            doi: "",
            authors: ["Тестовый автор"],
            keywords: ["проверка"],
            citedPublicationIds: []
        });
        const results = [];
        const check = (name, passed) => results.push({ test: name, passed: Boolean(passed) });
        const throws = (action) => {
            try {
                action();
                return false;
            } catch {
                return true;
            }
        };

        try {
            check("не менее 20 начальных объектов", baseline.length >= 20);
            check("пагинация skip/top", api.getObjs(2, 3).length === 3);
            check("получение по существующему id", api.getObj(baseline[0].id) !== null);
            check("несуществующий id", api.getObj("missing-test-id") === null);
            check("валидный объект", api.validateObj(makePublication(id)));
            check("невалидное описание", !api.validateObj({ ...makePublication(id), description: "x".repeat(200) }));
            check("невалидные параметры пагинации", throws(() => api.getObjs(-1, 2)));
            check("addObj", api.addObj(makePublication(id)));
            check("запрет повторного id", !api.addObj(makePublication(id)));
            check("editObj", api.editObj(id, { title: "Изменённый заголовок" }));
            check("защита id/author/createdAt", !api.editObj(id, { author: "Другой автор" }));
            check("addAll", api.addAll([makePublication(extraId)]).length === 1);
            check("невалидный addAll", throws(() => api.addAll({})));
            check("фильтр", api.getObjs(0, 10, { author: "Тестовый автор" }).length >= 2);
            check("removeObj", api.removeObj(extraId));
            check("несуществующий removeObj", !api.removeObj("missing-test-id"));
            const beforeClear = api.getObjs(0, Number.MAX_SAFE_INTEGER);
            check("clear", api.clear() === beforeClear.length);
            check("пустая коллекция после clear", api.getObjs(0, 10).length === 0);
            check("восстановление тестового снимка", api.addAll(beforeClear).length === beforeClear.length);
        } finally {
            api.clear();
            api.addAll(baseline);
        }

        if (typeof console.table === "function") console.table(results);
        const failed = results.filter((result) => !result.passed);
        if (failed.length) throw new Error(`${failed.length} тестов BiblioLab не пройдено.`);
        return { passed: results.length, failed: 0 };
    }

    window.BiblioLabTests = Object.freeze({ run });
})();
