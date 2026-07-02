let amount = Number(prompt("Enter Puschase Amount"))
let discount = 0

if (amount >=5000){
    discount = amount * 0.20
}
else if (amount >= 3000){
    discount = amount * 0.15
}
else if(amount >= 1000){
    discount = amount * 0.10
}

let finalPrice = amount - discount

console.log("Original Price =" + amount)
console.log("Discount = " + discount)
console.log("Final Price = " + finalPrice)