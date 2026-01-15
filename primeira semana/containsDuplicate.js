// Dado um array de números inteiros, verifique se algum valor aparece pelo menos duas vezes no array.
// Retorne true se algum valor aparecer pelo menos duas vezes no array, caso contrário, retorne false.


function containsDuplicate(nums) {
    //caso for array vazio, retorna false
    if (nums.length === 0) return false;

    //usando Set para armazenar os números únicos
    const numSet = new Set();
    //iterando sobre o array
    for (let num of nums) {

        //verifica se o número já está no Set
        if (numSet.has(num)) {
            return true;
        }
        //adiciona o número ao Set
        numSet.add(num);
    }
    //se nenhum número duplicado for encontrado, retorna false
    return false;

}

console.log(containsDuplicate([1, 2, 3, 1])); // true
console.log(containsDuplicate([1, 2, 3, 4])); // false