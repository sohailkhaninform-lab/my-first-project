function sum() {
    let num =12;
    let num2 =30;
    console.log(num+num2);
}

sum();
sum();

function sum(num, num2, num3) {
    console.log(num+num2*num3);
}

sum(23, 23, 74);
sum(35, 83, 38);

function Users(username, useraddress) {
    console.log(username);
    console.log(useraddress);
}
Users("ali, Kabul")




function calculateTotal(cart) {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        total += item.price * item.quantity;
    }
    return total;
}
const shoppingCart = [
    { name: "Loptap", price: 1000, quantity: 2 },
    { name: "Smartphone", price: 7000, quantity: 1 },
    { name: "Headphones", price: 150, quantity: 1 }
];
const totalPrice = calculateTotal(shoppingCart);
console.log(`Total shopping cart cost: $ ${totalPrice}`);


function totalDiscount(name, cost, discount) {
    let total = cost - discount;
    console.log(name + " your total after discount" + total);
}

totalDiscount("Ali", 1000, 200);
totalDiscount("Sara", 500, 50);
totalDiscount("John", 2000, 300);