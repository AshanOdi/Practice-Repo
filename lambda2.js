// function test() {
//   throw new Error("Something went wrong");

//   console.log("Hello");
// }

// test();

function test() {
  throw new Error("Something went wrong");
  console.log("Hello"); // still skipped because throw exits test() immediately
}

try {
  test();
} catch (err) {
  console.log("Caught error:", err.message);
}

console.log("Program continues!");
