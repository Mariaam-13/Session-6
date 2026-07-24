let cart = require("../data/cart");


function calculate()
{
    let total = 0;
    for(let i = 0 ;i <cart.length ; i++)
    {
        total += cart[i].price;
    }
    console.log(`total price is ${total}`)
}
module.exports = calculate;