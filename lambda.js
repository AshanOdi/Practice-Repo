// function name(name) {
//   console.log("Hello, " + name);
// }

// const name = (name) => {
//   console.log("Hello, " + name);
// };

// a identical difference between above two functions is that the first one is a traditional function declaration, while the second one is an arrow function expression.

function showArgs() {
  console.log(arguments); // [Arguments] { '0': 'Kamal', '1': 25 }
  console.log(arguments[0]); // "Kamal"
}

showArgs("Kamal", 25);

// ❌ වැරදි ක්‍රමය (Top-level හිදී ReferenceError එකක් එයි)
const showArgsWrong = () => {
  console.log(arguments);
};

// ✅ නිවැරදි ක්‍රමය (...args භාවිතය)
const showArgsCorrect = (...args) => {
  console.log(args); // [ 'Kamal', 25 ]
  console.log(args[0]); // "Kamal"
};

showArgsCorrect("Kamal", 25);
