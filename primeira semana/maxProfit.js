// o problema max profit consiste em receber um array de numeros que representam o preço de uma ação
// em determinados dias, o objetivo é encontrar o maior lucro possivel comprando e vendendo essa ação
const prices = [7,1,5,3,6,4]

function maxProfit(prices) {

    // inicia o preço minimo com o primeiro preço do array
    let minPrice = prices[0];

    //inicia o lucro maximo sendo 0
    let maxProfit = 0;

    // percorre o array de preços a partir do segundo dia, ja que o primeiro dia 
    // ja foi usado para iniciar o preço minimo
    for (let i = 1; i < prices.length; i++) {
        // atualiza o preço minimo se o preço atual for menor que o preço minimo
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        }
        // calcula o lucro se a ação for vendida no dia atual
        let profit = prices[i] - minPrice;

        // Atualiza o lucro maximo se o lucro atual for maior que o lucro maximo
        if (profit > maxProfit) {
            maxProfit = profit;
        }
    }

    // Retorna o lucro maximo encontrado
    return maxProfit;
}

console.log(maxProfit(prices));