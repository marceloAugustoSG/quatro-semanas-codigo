// dados 2 arrays de números inteiros, retorne um array que representa a interseção dos dois arrays.
// Cada elemento no resultado deve aparecer tantas vezes quanto for o número mínimo de vezes que ele aparece em ambos os arrays.
// Você pode retornar o resultado em qualquer ordem.

const nums1 = [4, 9, 5];
const nums2 = [9, 4, 9, 8, 4];
function intersection(nums1, nums2) {

    const set1 = new Set(nums1);
    const result = new Set();

    for (let num of nums2) {
        if (set1.has(num)) {
            result.add(num);
        }
    }

    return [...result];

}

console.log(intersection(nums1, nums2)); // [4,9] ou [9,4]