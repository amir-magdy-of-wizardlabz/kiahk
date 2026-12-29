"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Feast = void 0;
const errors_js_1 = require("./errors.js");
class Feast {
    constructor(data, gregorianDate, copticDate) {
        this.id = data.id;
        this.type = data.type;
        this.category = data.category;
        this.easterOffset = data.easter_offset ?? null;
        this.gregorianDate = gregorianDate;
        this.copticDate = copticDate;
        this._names = data.names;
    }
    name(locale) {
        if (!(locale in this._names))
            throw new errors_js_1.UnsupportedLocaleException(locale);
        return this._names[locale];
    }
}
exports.Feast = Feast;
