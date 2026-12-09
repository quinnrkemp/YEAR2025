    // CHALLENGE NAME-  Who ate the cookie?

    // DESCRIPTION:

// For this problem you must create a program that says who ate the last cookie.

// If the input is a string then "Zach" ate the cookie.

// If the input is a Number then "Monica" ate the cookie.

// If the input is anything else "the dog" ate the cookie.

// The way to return the statement is: "Who ate the last cookie? It was (name)!"

// Ex: Input = "hi" --> Output = "Who ate the last cookie? It was Zach! (The reason you 
// return Zach is because the input is a string)

// Note: Make sure you return the correct message with correct spaces and punctuation.

//     // ***STARTER CODE***

// function cookie(x){
 
//   // ...
// }    

//     //   ******TEST CASES*****
    
// const { assert } = require('chai');

// describe('Example tests', () => {
//   it('should return correct messages for given inputs', () => {
//     assert.strictEqual(cookie("Ryan"), "Who ate the last cookie? It was Zach!");
//     assert.strictEqual(cookie(26), "Who ate the last cookie? It was Monica!");
//     assert.strictEqual(cookie(2.3), "Who ate the last cookie? It was Monica!");
//     assert.strictEqual(cookie(true), "Who ate the last cookie? It was the dog!");
//   });
// });

    // ******MY ANSWER********

function cookie(x){
 let res= typeof x

 return res=='string'?`Who ate the last cookie? It was Zach!`:
 res=='number'?`Who ate the last cookie? It was Monica!`:
 `Who ate the last cookie? It was the dog!`
  // ...
}