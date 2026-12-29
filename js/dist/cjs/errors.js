"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidCopticMonthException = exports.UnsupportedLocaleException = exports.InvalidGregorianDateException = exports.InvalidCopticDateException = void 0;
class InvalidCopticDateException extends Error {
    constructor(year, month, day) {
        super(`Invalid Coptic date: ${year}/${month}/${day}`);
        this.name = 'InvalidCopticDateException';
    }
}
exports.InvalidCopticDateException = InvalidCopticDateException;
class InvalidGregorianDateException extends Error {
    constructor(year, month, day) {
        super(`Invalid Gregorian date: ${year}/${month}/${day}`);
        this.name = 'InvalidGregorianDateException';
    }
}
exports.InvalidGregorianDateException = InvalidGregorianDateException;
class UnsupportedLocaleException extends Error {
    constructor(locale) {
        super(`Unsupported locale: ${locale}`);
        this.name = 'UnsupportedLocaleException';
    }
}
exports.UnsupportedLocaleException = UnsupportedLocaleException;
class InvalidCopticMonthException extends Error {
    constructor(month) {
        super(`Invalid Coptic month: ${month} (expected 1..13)`);
        this.name = 'InvalidCopticMonthException';
    }
}
exports.InvalidCopticMonthException = InvalidCopticMonthException;
