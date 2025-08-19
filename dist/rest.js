"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rest = rest;
function rest(amount, denominations) {
    if (!Number.isInteger(amount) || amount < 0) {
        return null;
    }
    if (amount === 0) {
        return [];
    }
    const uniquePositiveDenominations = Array.from(new Set(denominations.filter((d) => Number.isInteger(d) && d > 0)));
    if (uniquePositiveDenominations.length === 0) {
        return null;
    }
    const dp = new Array(amount + 1).fill(Infinity);
    const previousCoin = new Array(amount + 1).fill(-1);
    dp[0] = 0;
    for (const coin of uniquePositiveDenominations) {
        for (let sum = coin; sum <= amount; sum++) {
            if (dp[sum - coin] + 1 < dp[sum]) {
                dp[sum] = dp[sum - coin] + 1;
                previousCoin[sum] = coin;
            }
        }
    }
    if (!Number.isFinite(dp[amount])) {
        return null;
    }
    const result = [];
    let remaining = amount;
    while (remaining > 0) {
        const coin = previousCoin[remaining];
        if (coin === -1) {
            return null;
        }
        result.push(coin);
        remaining -= coin;
    }
    result.sort((a, b) => b - a);
    return result;
}
exports.default = rest;
