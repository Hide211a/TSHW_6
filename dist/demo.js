"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const rest_1 = __importDefault(require("./rest"));
console.log((0, rest_1.default)(9, [1, 2, 5, 10, 25, 50]));
console.log((0, rest_1.default)(14, [1, 2, 5, 10, 25, 50]));
console.log((0, rest_1.default)(56, [1, 2, 5, 10, 25, 50]));
console.log((0, rest_1.default)(23, [1, 2, 5, 10, 25, 50]));
console.log((0, rest_1.default)(21, [1, 2, 5, 10, 25, 50]));
console.log((0, rest_1.default)(21, [2, 5, 10, 25, 50]));
console.log((0, rest_1.default)(23, [2, 5, 10, 25, 50]));
console.log((0, rest_1.default)(53, [2, 5, 10, 25, 50]));
console.log((0, rest_1.default)(43, [2, 5, 10, 50]));
console.log((0, rest_1.default)(3, [5, 10]));
