    // CHALLENGE NAME-  A wolf in sheep's clothing

    // DESCRIPTION:

// Warn the sheep in front of the wolf that it is about to be eaten. Remember that you 
// are standing at the front of the queue which is at the end of the array:

// [sheep, sheep, sheep, sheep, sheep, wolf, sheep, sheep]      (YOU ARE HERE AT THE FRONT OF THE QUEUE)
//    7      6      5      4      3            2      1

//     // ***STARTER CODE***

//  function warnTheSheep(queue) {

// }   

//     //   ******TEST CASES*****
    
// const strictEqual = require('chai').assert.strictEqual;

// function doTest (queue, expected) {
// 	const log = `for queue [${queue.join(', ')}]\n`;
// 	const actual = warnTheSheep(queue);
// 	strictEqual(actual, expected, log);
// }

// describe("Fixed tests", function() {
//   it("Tests", function() {
//     doTest(["sheep", "sheep", "sheep", "sheep", "sheep", "wolf", "sheep", "sheep"],
// 		"Oi! Sheep number 2! You are about to be eaten by a wolf!"
// 	);
//     doTest(["sheep", "wolf", "sheep", "sheep", "sheep", "sheep", "sheep"],
// 		"Oi! Sheep number 5! You are about to be eaten by a wolf!"
// 	);
//     doTest(["wolf", "sheep", "sheep", "sheep", "sheep", "sheep", "sheep"],
// 		"Oi! Sheep number 6! You are about to be eaten by a wolf!"
// 	);
//     doTest(["sheep", "wolf", "sheep"],
// 		"Oi! Sheep number 1! You are about to be eaten by a wolf!"
// 	);
//     doTest(["wolf"],
// 		"Pls go away and stop eating my sheep"
// 	);
//     doTest(["sheep", "sheep", "wolf"],
// 		"Pls go away and stop eating my sheep"
// 	);
//   });
// });

    // ******MY ANSWER********

function warnTheSheep(q) {
let wolfy=q.reverse().indexOf('wolf')
return wolfy===0?`Pls go away and stop eating my sheep`:`Oi! Sheep number ${wolfy}! You are about to be eaten by a wolf!`
}