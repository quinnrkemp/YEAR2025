    // CHALLENGE NAME-  Drink about

    // DESCRIPTION:

// Kids drink toddy.
// Teens drink coke.
// Young adults drink beer.
// Adults drink whisky.
// Write a function that receives age, and returns what they drink.

// Rules:

// Children under 14 old.
// Teens under 18 old.
// Young under 21 old.
// Adults have 21 or more.
// Examples: (Input --> Output)

// 13 --> "drink toddy"
// 17 --> "drink coke"
// 18 --> "drink beer"
// 20 --> "drink beer"
// 30 --> "drink whisky"

//     // ***STARTER CODE***

//  function peopleWithAgeDrink(old) {
//   return '';
// };   

//     //   ******TEST CASES*****
    
// const { assert } = require("chai")

// describe("Basic tests", () => {
//   it("Testing for fixed tests", () => {
//     assert.strictEqual(peopleWithAgeDrink(22), 'drink whisky');
//     })
//   })

    // ******MY ANSWER********

function peopleWithAgeDrink(o) {
  return o<14?`drink toddy`:
  o<18?`drink coke`:
  o<21?`drink beer`:`drink whisky`
};