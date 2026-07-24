let cart = require("../data/cart");

function listCart()
{
    if(cart.length ==0)
    {
        console.log("NO items in cart");
        return;
    }


    for(let item of cart)
    {
        console.log(item);
    }

}
module.exports = listCart;
