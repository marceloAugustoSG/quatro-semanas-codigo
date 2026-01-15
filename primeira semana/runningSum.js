// dado um array, retornar um novo array onde cada elemento na posição i é o acumulado da soma dos elementos do array original até a posição i.

const nums = [1, 2, 3, 4];

function runningSum(nums) {
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        sum = sum + nums[i];
       nums[i] = sum;
    }
    return nums;
}

console.log(runningSum(nums)); 