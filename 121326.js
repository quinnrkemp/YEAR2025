    // CHALLENGE NAME-  Enumerable Magic #18 - All Items Except the First...

    // DESCRIPTION:

// Create a function drop that accepts a list, and a non-negative integer n, and returns a 
// copy of the list that skips the first n elements.

//     // ***STARTER CODE***

//  function drop(arr, n) {
//   // your magic code goes here
// }   

//     //   ******TEST CASES*****
    
// const { assert } = require("chai");

// describe("Basic tests", function() {
//   it("should pass basic tests", function() {
//     assert.deepEqual(drop([1,2,3,4], 1), [2,3,4], "drop([1,2,3,4], 1)\n");
//     assert.deepEqual(drop([1,2,3,4], 2), [3,4],   "drop([1,2,3,4], 2)\n");
//     assert.deepEqual(drop([1,2,3,4], 3), [4],     "drop([1,2,3,4], 3)\n");
//     assert.deepEqual(drop([1,2,3,4], 4), [],      "drop([1,2,3,4], 4)\n");
//   });
// });

    // ******MY ANSWER********

function drop(arr, n) {
 return arr.slice(n) 
  
  // your magic code goes here
}