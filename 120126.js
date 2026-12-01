    // CHALLENGE NAME-  Find variable which breaks strict comparison!

    // DESCRIPTION:

// In JavaScript, there is a special case where strict comparison of the same variable 
// returns false! Try to find out what must be done to get such result!

// let x = something;
// x === x // returns false!!
// Write a function which will return value for which strict comparison will give false!

//     // ***STARTER CODE***

//  function findStrangeValue() {
//   // your code!
// }   

//     //   ******TEST CASES*****
    
// const { assert } = require('chai');
// const { inspect } = require('util');

// describe("Find variable which breaks strict comparison!", function(){
//   it ("Comparison: === should return false for the same value!", function() {
//     const actual = findStrangeValue();
//     const testPassed = !(actual === actual);
//     assert(testPassed, `Expected a value not strictly equal to itself, got ${inspect(actual)}`);
//   });
// });

    // ******MY ANSWER********

function findStrangeValue() {
  return NaN;
}