(function () {

    // Computus
    function easter(year) {
        const a = year % 19;
        const b = Math.floor(year / 100);
        const c = year % 100;
        const d = Math.floor(b / 4);
        const e = b % 4;
        const f = Math.floor((b + 8) / 25);
        const g = Math.floor((b - f + 1) / 3);
        const h = (19 * a + b - d - g + 15) % 30;
        const i = Math.floor(c / 4);
        const k = c % 4;
        const l = (32 + 2 * e + 2 * i - h - k) % 7;
        const m = Math.floor((a + 11 * h + 22 * l) / 451);

        const month = Math.floor((h + l - 7 * m + 114) / 31);
        const day = (h + l - 7 * m + 114) % 31 + 1;

        return date(year, month, day);
    }

    function date(year, month, day) {
        return new Date(Date.UTC(year, month - 1, day));
    }

    function addDays(d, days) {
        return new Date(d.getTime() + days * 86400000);
    }

    function sameDay(a, b) {
        return a.getTime() === b.getTime();
    }

    // Primeiro domingo do Advento
    function advent(year) {
        const d = date(year, 11, 27);
        return addDays(d, (7 - d.getUTCDay()) % 7);
    }

    // Batismo do Senhor
    function baptism(year) {
        const d = date(year, 1, 2);
        const epiphany = addDays(d, (7 - d.getUTCDay()) % 7);

        return addDays(
            epiphany,
            epiphany.getUTCDate() >= 7 ? 1 : 7
        );
    }

    function liturgicalColor(today) {

        const year = today.getUTCFullYear();

        const pascha = easter(year);
        const adventus = advent(year);
        const ashWednesday = addDays(pascha, -46);
        const pentecost = addDays(pascha, 49);
        const christmas = date(year, 12, 25);

        // Vermelho
        if (
            sameDay(today, addDays(pascha, -7)) ||
            sameDay(today, addDays(pascha, -2)) ||
            sameDay(today, pentecost)
        ) {
            return "ruber";
        }

        // Domingo Gaudete/Laetare
        if (
            sameDay(today, addDays(adventus, 14)) ||
            sameDay(today, addDays(pascha, -21))
        ) {
            return "rosaceus";
        }

        // Dias de Solenidade/Branco
        if (
            sameDay(today, addDays(pascha, -3)) ||
            sameDay(today, addDays(pentecost, 7)) ||
            sameDay(today, addDays(pentecost, 11)) ||
            sameDay(today, addDays(adventus, -7))
        ) {
            return "albus";
        }

        // Natal
        if (today >= christmas || today <= baptism(year)) {
            return "albus";
        }

        // Advento
        if (today >= adventus && today < christmas) {
            return "violaceus";
        }

        // Quaresma
        if (today >= ashWednesday && today < pascha) {
            return "violaceus";
        }

        // Páscoa
        if (today >= pascha && today < pentecost) {
            return "albus";
        }

        // Tempo Comum
        return "viridis";
    }

    // Fuso horário da Abadia é o brasileiro (UTC-3)
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Fortaleza",
        year: "numeric",
        month: "numeric",
        day: "numeric"
    }).formatToParts(new Date());

    const values = Object.fromEntries(
        parts.map(p => [p.type, p.value])
    );

    const today = date(
        Number(values.year),
        Number(values.month),
        Number(values.day)
    );

    document.documentElement.dataset.liturgicalColor =
        liturgicalColor(today);

})();