    // CHALLENGE NAME-  Reverse List Order

    // DESCRIPTION:

// In this kata you will create a function that takes in a list and 
// returns a list with the reverse order.

// Examples (Input -> Output)
// * [1, 2, 3, 4]  -> [4, 3, 2, 1]
// * [9, 2, 0, 7]  -> [7, 0, 2, 9]

//     // ***STARTER CODE***

// function reverseList(list) {
//     return [];
// }    

//     //   ******TEST CASES*****
    
// describe("reverseList", function(){
//   const {assert, config} = require('chai');
//   config.truncateThreshold = 0;

//   it("should reverse some sample arrays", function(){
//     assert.deepEqual(reverseList([1,2,3,4]), [4,3,2,1]);
//     assert.deepEqual(reverseList([3,1,5,4]), [4,5,1,3]);
//   });
// });

    // ******MY ANSWER********

function reverseList(list) {
    return list.reverse()
}