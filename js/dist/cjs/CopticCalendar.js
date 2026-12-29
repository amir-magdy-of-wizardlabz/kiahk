"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CopticCalendar = void 0;
const algorithms_js_1 = require("./algorithms.js");
const GregorianDate_js_1 = require("./GregorianDate.js");
const CopticDate_js_1 = require("./CopticDate.js");
const Feast_js_1 = require("./Feast.js");
const feasts_data_js_1 = require("./feasts-data.js");
const coptic_months_data_js_1 = require("./coptic-months-data.js");
const errors_js_1 = require("./errors.js");
class CopticCalendar {
    constructor() { }
    static monthName(month, locale) {
        if (!Number.isInteger(month) || month < 1 || month > 13) {
            throw new errors_js_1.InvalidCopticMonthException(month);
        }
        const record = coptic_months_data_js_1.COPTIC_MONTHS[month - 1];
        if (!(locale in record.names))
            throw new errors_js_1.UnsupportedLocaleException(locale);
        return record.names[locale];
    }
    static easterDate(gregorianYear) {
        const [y, m, d] = (0, algorithms_js_1.computeEaster)(gregorianYear);
        return new GregorianDate_js_1.GregorianDate(y, m, d);
    }
    static moveableFeast(feastId, gregorianYear) {
        const data = feasts_data_js_1.FEASTS.find(f => f.id === feastId && f.type === 'moveable');
        if (!data)
            throw new Error(`Unknown moveable feast: ${feastId}`);
        const easter = this.easterDate(gregorianYear);
        const [y, m, d] = (0, algorithms_js_1.addDays)(easter.year, easter.month, easter.day, data.easter_offset);
        const gDate = new GregorianDate_js_1.GregorianDate(y, m, d);
        return new Feast_js_1.Feast(data, gDate, gDate.toCoptic());
    }
    /**
     * Coptic day a fixed feast is kept on in `copticYear`. The Nativity is
     * observed on 28 Koiak when the Coptic year is a multiple of 4 — the year
     * after a 6-day Nasie — so it stays on 7 January. See core/algorithms.md §3a.
     */
    static observedCopticDay(data, copticYear) {
        const observed = data.observed_coptic_day_after_leap;
        return observed !== undefined && copticYear % 4 === 0 ? observed : data.coptic_day;
    }
    static fixedFeasts(gregorianYear) {
        // A Gregorian year spans two Coptic years — check both
        const cYearStart = new GregorianDate_js_1.GregorianDate(gregorianYear, 1, 1).toCoptic().year;
        const result = [];
        const seen = new Set();
        for (const copticYear of [cYearStart, cYearStart + 1]) {
            for (const data of feasts_data_js_1.FEASTS.filter(f => f.type === 'fixed')) {
                try {
                    const c = new CopticDate_js_1.CopticDate(copticYear, data.coptic_month, this.observedCopticDay(data, copticYear));
                    const g = c.toGregorian();
                    if (g.year === gregorianYear && !seen.has(data.id)) {
                        seen.add(data.id);
                        result.push(new Feast_js_1.Feast(data, g, c));
                    }
                }
                catch { /* invalid date for this coptic year, skip */ }
            }
        }
        return result;
    }
    static yearFeasts(gregorianYear) {
        const moveable = feasts_data_js_1.FEASTS
            .filter(f => f.type === 'moveable')
            .map(data => this.moveableFeast(data.id, gregorianYear));
        const fixed = this.fixedFeasts(gregorianYear);
        return [...fixed, ...moveable].sort((a, b) => {
            const ag = a.gregorianDate, bg = b.gregorianDate;
            return new Date(ag.year, ag.month - 1, ag.day).getTime()
                - new Date(bg.year, bg.month - 1, bg.day).getTime();
        });
    }
}
exports.CopticCalendar = CopticCalendar;
