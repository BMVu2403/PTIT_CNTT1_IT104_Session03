"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Hàm kiểm tra từ có ký tự trùng hay không
function hasUniqueChars(word) {
    const seen = new Set();
    for (const char of word) {
        if (seen.has(char))
            return false;
        seen.add(char);
    }
    return true;
}
// Hàm tìm từ dài nhất không có ký tự trùng
function findLongestUniqueWord(sentence) {
    const words = sentence.split(" ");
    let longestWord = null;
    for (const word of words) {
        if (hasUniqueChars(word)) {
            if (longestWord === null || word.length > longestWord.length) {
                longestWord = word;
            }
        }
    }
    return longestWord;
}
// ====== Test ======
const sentence = "hello world apple banana orange pumpkin cucumber";
const result = findLongestUniqueWord(sentence);
console.log(`Câu: ${sentence}`);
console.log(`Từ dài nhất không có ký tự trùng: ${result}`);
