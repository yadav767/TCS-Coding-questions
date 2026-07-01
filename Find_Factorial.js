
function factorialRecursive(n) {
    if (n < 0) return "Factorials is not defined for negative integers"; // cannot be negative 
    if (n == 0 || n == 1) return 1
    return n * factorialRecursive(n - 1)
}

console.log(factorialRecursive(-1));