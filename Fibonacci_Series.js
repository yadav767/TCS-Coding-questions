// function fibonacciSeries(n) {
//     let result = []
//     let first = 0;
//     let last = 1
//     let sum = 0
//     for (let i = 0; i < n; i++) {
//         result.push(sum)
//         sum = first + last
//         first = last
//         last = sum
//     }
//     return result
// }

// console.log(fibonacciSeries(1));

function fibonacciSeriesRecursive(n) { // This is correct 
    if (n == 0) return 0
    if (n == 1) return 1
    return fibonacciSeriesRecursive(n - 1) + fibonacciSeriesRecursive(n - 2)
}
console.log(fibonacciSeriesRecursive(10));


