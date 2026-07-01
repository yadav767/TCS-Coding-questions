function palindromeNumber(n) {
    if (n < 0) return false // Cannot negative
    const original = n
    let reversed = 0
    while (n) {
        let last = n % 10
        reversed = reversed * 10 + last
        n = Math.floor(n / 10)
    }

    return original === reversed
}
console.log(palindromeNumber(123454221));