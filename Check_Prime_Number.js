const n = 27

function isPrime(n) {
    if (n < 2) return false //not less than 2
    if (n == 2 || n == 3) return true //2,3 hote hi hai prime
    if (n % 2 == 0) return false //even number cannot be prime 
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i == 0) return false
    }
    return true
}

console.log(`${n} ${isPrime(n) ? " is prime number " : " is not prime number"}`);