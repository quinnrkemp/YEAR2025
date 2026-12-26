    // CHALLENGE NAME-  Battery Bars

    // DESCRIPTION:

// Your phone shows its battery as a row of 5 bars. Each full bar 
// represents 20% of charge. A bar only lights up when its whole 
// 20% is reached.

// Write a function battery_bars(percent) that returns the battery 
// as a string: # for a lit bar, . for an empty one, all wrapped 
// in square brackets.

// Examples
// battery_bars(100)  # => "[#####]"
// battery_bars(70)   # => "[###..]"
// battery_bars(20)   # => "[#....]"
// battery_bars(19)   # => "[.....]"
// battery_bars(0)    # => "[.....]"

//     // ***STARTER CODE***

// function batteryBars(percent) {
//   // your code here
//   return '';
// }    

//     //   ******TEST CASES*****
    
// const { assert } = require("chai");

// describe('Battery Bars', function(){
  
//   function doTest(percent, expected){
//     it(`percent = ${percent}`, function(){
//       assert.strictEqual(batteryBars(percent), expected);
//     });
//   }
  
//   describe('Examples from description', function(){
//     doTest(100, '[#####]');
//     doTest( 70, '[###..]');
//     doTest( 20, '[#....]');
//     doTest( 19, '[.....]');
//     doTest(  0, '[.....]');
//   });
// });

    // ******MY ANSWER********

function batteryBars(p) {
 return p>99?`[#####]`:p>79?`[####.]`:p>59?`[###..]`:p>39?`[##...]`:p>19?`[#....]`:`[.....]`
  // your code here
  return '';
}