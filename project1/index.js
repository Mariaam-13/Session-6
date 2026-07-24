const addProduct = require("../project1/modules/add-cart");
const calculate = require("../project1/modules/calculateTotal");
const listCart = require("../project1/modules/listCart");
const removeFromCart = require("../project1/modules/removeFromCart");

addProduct(3);
addProduct(4);
removeFromCart(1);
calculate();
listCart();

