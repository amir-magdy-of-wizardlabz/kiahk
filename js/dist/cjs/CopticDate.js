"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CopticDate = void 0;
const algorithms_js_1 = require("./algorithms.js");
const errors_js_1 = require("./errors.js");
const GregorianDate_js_1 = require("./GregorianDate.js");
function daysInCopticMonth(month, year) {
    if (month >= 1 && month <= 12)
        return 30;
    if (month === 13)
        return year % 4 === 3 ? 6 : 5;
    return 0;
}
class CopticDate {
    constructor(year, month, day) {
        const maxDay = daysInCopticMonth(month, year);
        if (month < 1 || month > 13 || day < 1 || day > maxDay) {
            throw new errors_js_1.InvalidCopticDateException(year, month, day);
        }
        this.year = year;
        this.month = month;
        this.day = day;
    }
    toGregorian() {
        const [y, m, d] = (0, algorithms_js_1.copticToGregorian)(this.year, this.month, this.day);
        return new GregorianDate_js_1.GregorianDate(y, m, d);
    }
    toString() {
        return `${this.year}/${String(this.month).padStart(2, '0')}/${String(this.day).padStart(2, '0')}`;
    }
}
exports.CopticDate = CopticDate;
