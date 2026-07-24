let cart = require("../data/cart");

function removeFromCart(id)
{
    for(let i =  0 ; i< cart.length ; i++)
    {
        if(id === cart[i].id )
        {
            console.log(`Product ${cart[i].title} remove from the cart`)
            cart.splice(i ,1);
            return;

        }
    }
    console.log(`Product with ID ${id} is not found`)
}

module.exports = removeFromCart;