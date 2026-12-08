const { add, divide } = require("./math");
const { getUser } = require("./api.generated");

console.log(add(1, 2), divide(4, 2), getUser(1));
