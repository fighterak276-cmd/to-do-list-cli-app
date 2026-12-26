const test = require("tape");

const taskValidation = require("../taskValidation.js");

test("add command validation", function (t) {
  const result = taskValidation("Buy Milk");

  t.equal(result, null, "task passed!!");

  t.end();
});
