
// two é um problema onde eu recebo um array de numero e um target, o intuito é encontrar 
// dois numeros no array que somados resultem no targe, e retornar os indices desses numeros do array
//exemplo: input: nums = [2,7,11,15], target = 9
//output: [0,1] pois nums[0] + nums[1] = 2 + 7 = 9


const nums = [2, 7, 11, 15];
const target = 9;

function twoSun(nums, target) {

    for (let i = 0; i < nums.length; i++) {
        // variavel auxiliar que guarda o valor que falta para completar o target
        let aux = target - nums[i];
        // loop interno que verifica se o valor auxiliar existe no array
        for (let j = i + 1; j < nums.length; j++) {
            // se encontrar o valor auxiliar, retorna os indices
            if (aux === nums[j]) {
                return ([i, j]);
            }
        }
    }

}

console.log(twoSun(nums, target));