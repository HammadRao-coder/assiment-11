//            Print All Elements
var numbers1 = [10, 20, 30, 40, 50];

for (var i = 0; i < numbers1.length; i++) {
  console.log(numbers1[i]);
}

//          Print Array in Reverse Order
var colors = ["red", "blue", "green", "yellow"];

for (var i = colors.length - 1; i >= 0; i--) {
  console.log(colors[i]);
}

//             Find Sum of Array Numbers
var marks1 = [50, 60, 70, 80];
var sum = 0;

for (var i = 0; i < marks1.length; i++) {
  sum = sum + marks1[i];
}
console.log("Sum =", sum);

//                  Count Total Elements
var fruits1 = ["apple", "banana", "mango", "orange"];
var count = 0;

for (var i = 0; i < fruits1.length; i++) {
  count++;
}
console.log("Total elements =", count);

//              Find the Largest Number
var nums1 = [45, 22, 89, 14, 77];
var largest = nums1[0];

for (var i = 1; i < nums1.length; i++) {
  if (nums1[i] > largest) {
    largest = nums1[i];
  }
}
console.log("Largest =", largest);

//                  Find the Smallest Number
var values = [9, 3, 15, 1, 6];
var smallest = values[0];

for (var i = 1; i < values.length; i++) {
  if (values[i] < smallest) {
    smallest = values[i];
  }
}
console.log("Smallest =", smallest);

//  Count Even Numbers
var numbers2 = [1, 2, 3, 4, 5, 6, 7, 8];
var evenCount = 0;

for (var i = 0; i < numbers2.length; i++) {
  if (numbers2[i] % 2 === 0) {
    evenCount++;
  }
}
console.log("Even count =", evenCount);

//           Print Only Odd Numbers
var nums2 = [11, 22, 33, 44, 55];

for (var i = 0; i < nums2.length; i++) {
  if (nums2[i] % 2 !== 0) {
    console.log(nums2[i]);
  }
}

//           Multiply Each Value by 2
var numbers3 = [2, 4, 6, 8];
var multiplied = [];

for (var i = 0; i < numbers3.length; i++) {
  multiplied[i] = numbers3[i] * 2;
}
console.log(multiplied);

//              Search a Value (30)
var arr = [10, 20, 30, 40, 50];
var found = false;

for (var i = 0; i < arr.length; i++) {
  if (arr[i] === 30) {
    found = true;
    break;
  }
}

if (found) {
  console.log("30 exists in array");
} else {
  console.log("30 does not exist");
}

//                 Count Pass and Fail Students
var marks2 = [45, 67, 32, 90, 50, 41];
var pass = 0;
var fail = 0;

for (var i = 0; i < marks2.length; i++) {
  if (marks2[i] >= 50) {
    pass++;
  } else {
    fail++;
  }
}
console.log("Pass =", pass);
console.log("Fail =", fail);

//         Print Index with Value
var fruits2 = ["apple", "banana", "cherry"];

for (var i = 0; i < fruits2.length; i++) {
  console.log("Index:", i, "Value:", fruits2[i]);
}

//                 Calculate Average
var scores = [80, 70, 90, 100];
var total = 0;

for (var i = 0; i < scores.length; i++) {
  total = total + scores[i];
}
var average = total / scores.length;
console.log("Average =", average);

//               Print Positive Numbers
var nums3 = [-5, 10, -3, 7, -1, 8];

for (var i = 0; i < nums3.length; i++) {
  if (nums3[i] > 0) {
    console.log(nums3[i]);
  }
}

//         Copy an Array
var original = [1, 2, 3, 4];
var copy = [];

for (var i = 0; i < original.length; i++) {
  copy[i] = original[i];
}
console.log(copy);
