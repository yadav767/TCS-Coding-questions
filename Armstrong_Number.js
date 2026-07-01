function checkArmStrongNumber(n) {
    if (n < 0) return "Armstrong number doesn't exist for negative number ";
    const original = n
    const totalDigit = String(n).length 
    let sum = 0
    while (n) {
        let last = n % 10
        sum += Math.pow(last, totalDigit)
        n = Math.floor(n / 10)
    }

    return sum === original
}


function armstrongNumbers(start, end) {
    let result = []
    for (let i = start; i <= end; i++) {
        if (checkArmStrongNumber(i)) {
            result.push(i)
        }
    }

    return result
}

console.log(armstrongNumbers(1,1000000));