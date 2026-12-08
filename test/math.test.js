const { add, divide } = require("../src/math");

test("add", () => {
  expect(add(1, 2)).toMatchSnapshot();
});

test("divide by zero", () => {
  expect(() => divide(1, 0)).toThrow();
});
