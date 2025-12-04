"use strict";
// УСЛОВИЕ:
// Кортежи и enum:
// опишите тип RGBColor
// как кортеж  [number, number, number] и enum ColorName.
// Далее напишите функцию, которая принимает название цвета из enum
// и возвращает кортеж + строку в hex.
// Для этого вам понадобится вспомогательная функция rgbToHex()
Object.defineProperty(exports, "__esModule", { value: true });
var ColorName;
(function (ColorName) {
    ColorName["Red"] = "Red";
    ColorName["Green"] = "Green";
    ColorName["Blue"] = "Blue";
    ColorName["Black"] = "Black";
    ColorName["White"] = "White";
})(ColorName || (ColorName = {}));
function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(x => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    }).join("");
}
function getColorInfo(color) {
    let rgb;
    switch (color) {
        case ColorName.Red:
            rgb = [255, 0, 0];
            break;
        case ColorName.Green:
            rgb = [0, 255, 0];
            break;
        case ColorName.Blue:
            rgb = [0, 0, 255];
            break;
        case ColorName.Black:
            rgb = [0, 0, 0];
            break;
        case ColorName.White:
            rgb = [255, 255, 255];
            break;
        default:
            const _exhaustiveCheck = color;
            throw new Error(`Unknown color: ${_exhaustiveCheck}`);
    }
    return [rgb, rgbToHex(...rgb)];
}
const greenInfo = getColorInfo(ColorName.Green);
console.log(`Color: ${ColorName.Green}, RGB: ${greenInfo[0]}, Hex: ${greenInfo[1]}`);
//# sourceMappingURL=task2.js.map