let products = require("../data/product");
let cart = require("../data/cart");

function addProduct(id)
{
    for(let i = 0 ; i< products.length ; i++)
    {
        if(id==products[i].id)
        {
            cart.push(products[i]);
            console.log(`product ${products[i].title} added`);
            return;
        }
    }
     console.log(`product with id ${id} not found`);

}
module.exports = addProduct;