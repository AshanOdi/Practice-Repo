function test() {
  throw new Error("Something went wrong");

  console.log("Hello");
}

test();
