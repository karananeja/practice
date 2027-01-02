/**
 * @problem_one
 * Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
 * You may assume that each input would have exactly one solution, and you may not use the same element twice.
 * You can return the answer in any order.
 */
/**
 * @solution_one
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const keys = {};

  for (let i = 0; i < nums.length; i++) {
    if (keys[target - nums[i]] !== undefined) {
      return [keys[target - nums[i]], i];
    }

    keys[nums[i]] = i;
  }
};
console.log({ twoSum: twoSum([3, 2, 4], 6) });

/**
 * @problem_two
 * Given a string s consisting of words and spaces, return the length of the last word in the string.
 * A word is a maximal substring consisting of non-space characters only.
 */
/**
 * @solution_two
 * @param {string} s
 * @return {number}
 */
function lengthOfLastWord(s) {
  const trimmedString = s.trim();
  let count = 0;

  for (let i = trimmedString.length - 1; i >= 0; i--) {
    if (trimmedString[i] !== ' ') count++;
    else return count;
  }

  return count;
}
console.log({ lengthOfLastWord: lengthOfLastWord('Hello World') });

/**
 * @problem_three
 * Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.
 * The overall run time complexity should be O(log (m+n)).
 */
/**
 * @solution_three
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function (nums1, nums2) {
  const merged = nums1.concat(nums2).sort((a, b) => a - b);

  const length = merged.length;

  if (length % 2 === 0)
    return (merged[length / 2] + merged[length / 2 - 1]) / 2;
  else return merged[(length - 1) / 2];
};
console.log({ findMedianSortedArrays: findMedianSortedArrays([1, 2], [3, 4]) });

/**
 * @problem_four
 * Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range, then return 0.
 * Assume the environment does not allow you to store 64-bit integers (signed or unsigned).
 */
/**
 * @solution_four
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
  let temp = 0,
    reverseNumber = 0;

  if (x > 0) {
    while (x > 0) {
      temp = x % 10;
      x = parseInt(x / 10);
      reverseNumber = reverseNumber * 10 + temp;
    }
  } else {
    x = -x;
    while (x > 0) {
      temp = x % 10;
      x = parseInt(x / 10);
      reverseNumber = reverseNumber * 10 + temp;
    }
    reverseNumber = -reverseNumber;
  }

  if (
    reverseNumber > BigInt(Math.pow(2, 31) - 1) ||
    reverseNumber < BigInt(Math.pow(-2, 31))
  )
    return 0;
  return reverseNumber;
};
console.log({ reverse: reverse(-2147483648) });

/**
 * @problem_five
 * You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order,
 * and each of their nodes contains a single digit.
 * Add the two numbers and return the sum as a linked list.
 * You may assume the two numbers do not contain any leading zero, except the number 0 itself.
 */
/**
 * @solution_five
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2, carry = 0) {
  if (l1 === null && l2 === null && carry === 0) return null;

  let a = 0,
    b = 0;

  if (l1 !== null) {
    a = l1.val;
    l1 = l1.next;
  }

  if (l2 !== null) {
    b = l2.val;
    l2 = l2.next;
  }

  let value = a + b + carry;

  carry = Math.floor(value / 10);
  value %= 10;

  const result = new ListNode(value, addTs(l1, l2, carry));

  return result;
};

/**
 * @problem_six
 * Given an integer n, return true if it is a power of four. Otherwise, return false.
 */
/**
 * @solution_six
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfFour = function (n) {
  return n > 0 && (n & (n - 1)) === 0 && (n & 0x55555555) !== 0;
};
console.log({ isPowerOfFour: isPowerOfFour(-2147483647) });

/**
 * @problem_seven
 * Given an integer n, return true if it is a power of two. Otherwise, return false.
 */
/**
 * @solution_seven
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfTwo = function (n) {
  if (n <= 0) return false;
  return (n & (n - 1)) === 0;
};
console.log({ isPowerOfTwo: isPowerOfTwo(-2147483647) });

/**
 * @problem_eight
 * Given an integer n, return true if it is a power of three. Otherwise, return false.
 */
/**
 * @solution_eight
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfThree = function (n) {
  if (n <= 0) return false;

  if (n === 1) return true;

  if (n % 3 > 0) {
    return false;
  } else {
    n /= 3;
  }

  return isPowerOfThree(Math.floor(n));
};
console.log({ isPowerOfThree: isPowerOfThree(-2147483647) });

/**
 * @problem_nine
 * The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1.
 * That is,
 * F(0) = 0, F(1) = 1
 * F(n) = F(n - 1) + F(n - 2), for n > 1.
 */
/**
 * @param {number} n
 * @return {number}
 */
var fib = function (n) {
  const series = [0, 1];

  for (let i = 2; i <= n; i++) {
    series[i] = series[i - 1] + series[i - 2];
  }

  return n === 0 ? 0 : n === 1 ? 1 : series[series.length - 1];
};
console.log({ withLoop: fib(4) });

// with recursion
function fibRecursion(n) {
  return n < 2 ? n : fib(n - 2) + fib(n - 1);
}
console.log({ withRecursion: fibRecursion(4) });

/**
 * @problem_ten
 * Given two strings ransomNote and magazine, return true if ransomNote can be constructed by using the letters from magazine and false otherwise.
 * Each letter in magazine can only be used once in ransomNote.
 */
/**
 * @solution_ten
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function (ransomNote, magazine) {
  for (const character of ransomNote) {
    if (magazine.indexOf(character) !== -1) {
      magazine = magazine.replace(character, '');
    } else return false;
  }

  return true;
};
console.log({ canConstruct: canConstruct('baa', 'aab') });

/**
 * @problem_eleven
 * Given two integers dividend and divisor, divide two integers without using multiplication, division, and mod operator.
 * The integer division should truncate toward zero, which means losing its fractional part. For example, 8.345 would be truncated to 8, and -2.7335 would be truncated to -2.
 * Return the quotient after dividing dividend by divisor.
 */
/**
 * @solution_eleven
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function (dividend, divisor) {
  let quotient = parseInt(dividend / divisor);

  if (quotient > Math.pow(2, 31) - 1) return Math.pow(2, 31) - 1;

  if (quotient <= Math.pow(-2, 31)) return Math.pow(-2, 31);

  return quotient;
};
console.log({ divide: divide(-2147483648, 1) });

/**
 * @problem_twelve You are given an integer n. We reorder the digits in any order (including the original order) such that the leading digit is not zero.
 * Return true if and only if we can do this so that the resulting number is a power of two.
 */
/**
 * @solution_twelve
 * @param {number} n
 * @return {boolean}
 */
var reorderedPowerOf2 = function (n) {
  n = n
    .toString()
    .split('')
    .sort((a, b) => a - b)
    .join('');
  let lengthOfNumber = n.length;
  let N,
    pow = 0;

  while (n) {
    N = (2 ** pow).toString();

    if (N.length === lengthOfNumber)
      if (
        N.split('')
          .sort((a, b) => a - b)
          .join('') === n
      )
        return true;

    if (N.length > lengthOfNumber) break;

    pow++;
  }

  return false;
};
console.log({ reorderedPowerOf2: reorderedPowerOf2(10) });

/**
 * @problem_thirteen Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
 * You must implement a solution with a linear runtime complexity and use only constant extra space.
 */
/**
 * @solution_thirteen
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
  let ans = 0;
  for (const num of nums) ans ^= num;
  return ans;
};
console.log({ singleNumber: singleNumber([2, 3, 3, 2, 1]) });

/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
  const trie = new Trie();

  for (const str of strs) {
    trie.insert(str);
  }

  /**
   * @param {string} word
   * @return {string}
   */
  function lcp(word) {
    let prefix = '';
    let node = trie.getRoot;

    for (const char of word) {
      if (node.childCount !== 1 || node.isTerminal) {
        break;
      }

      prefix += char;

      const index = char.charCodeAt(0) - 97;
      node = node.children[index];
    }

    return prefix;
  }

  return lcp(strs[0]);
};

/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
  let j = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === val) {
      nums[i] = -Infinity;
    } else {
      if (nums[j] === -Infinity) {
        [nums[j], nums[i]] = [nums[i], nums[j]];
      }

      j++;
    }
  }

  return j;
};
console.log({ removeElement: removeElement([3, 2, 3, 2], 3) });

/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function (romanNumber) {
  const symbolValue = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

  let charIndex = 0,
    number = 0;

  while (charIndex < romanNumber.length) {
    if (
      symbolValue[romanNumber[charIndex]] <
      symbolValue[romanNumber[charIndex + 1]]
    ) {
      number +=
        symbolValue[romanNumber[charIndex + 1]] -
        symbolValue[romanNumber[charIndex]];
      charIndex++;
    } else {
      number += symbolValue[romanNumber[charIndex]];
    }

    charIndex++;
  }

  return number;
};
console.log({ romanToInt: romanToInt(10) });

/**
 * @problem_fourteen Given a positive integer n, return the smallest positive integer that is a multiple of both 2 and n.
 * @param {number} n
 * @return {number}
 */
/**
 * @solution_fourteen
 */
var smallestEvenMultiple = function (n) {
  return n % 2 === 0 ? n : n * 2;
};
console.log({ smallestEvenMultiple: smallestEvenMultiple(5) });

/**
 * @problem_fifteen You are given a positive integer num consisting of exactly four digits. Split num into two new integers new1 and new2 by using the digits found in num.
 * Leading zeros are allowed in new1 and new2, and all the digits found in num must be used.
 * For example, given num = 2932, you have the following digits: two 2's, one 9 and one 3.
 * Some of the possible pairs [new1, new2] are [22, 93], [23, 92], [223, 9] and [2, 329].
 * Return the minimum possible sum of new1 and new2.
 * @param {number} num
 * @return {number}
 */
var minimumSum = function (num) {
  let numArray = num.toString().split('').sort();
  return parseInt(numArray[0]) + parseInt(numArray[numArray.length - 1]);
};
console.log({ minimumSum: minimumSum(2932) });

/**
 * @problem_sixteen
 * Write a function that checks if a given value is an instance of a given class or superclass.
 * For this problem, an object is considered an instance of a given class if that object has access to that class's methods.
 * There are no constraints on the data types that can be passed to the function. For example, the value or the class could be undefined
 */
/**
 * @solution_sixteen
 * @param {any} object
 * @param {any} classFunction
 */
var checkIfInstanceOf = function (obj, classFunction) {
  if (obj === null || obj === undefined || typeof classFunction !== 'function')
    return false;
  return Object(obj) instanceof classFunction;
};
console.log({ checkIfInstanceOf: checkIfInstanceOf(5, Number) });

/**
 * @problem_seventeen
 * Write a function createHelloWorld. It should return a new function that always returns "Hello World".
 */
/**
 * @solution_seventeen
 */
var createHelloWorld = function () {
  return () => 'Hello World';
};

/**
 * @problem_eighteen
 * Design a parking system for a parking lot. The parking lot has three kinds of parking spaces: big, medium, and small, with a fixed number of slots for each size.
 */
/**
 * @solution_eighteen
 * @param {number} big
 * @param {number} medium
 * @param {number} small
 */
var ParkingSystem = function (big, medium, small) {
  this.parkingSpace = {
    current: [0, 0, 0],
    allowed: [big, medium, small],
  };
};

ParkingSystem.prototype.addCar = function (carType) {
  if (
    this.parkingSpace.current[carType - 1] <
    this.parkingSpace.allowed[carType - 1]
  ) {
    this.parkingSpace.current[carType - 1] += 1;
    return true;
  } else {
    return false;
  }
};

/**
 * @problem_nineteen
 * Design a HashSet without using any built-in hash table libraries.
 * Implement MyHashSet class:
 * void add(key) Inserts the value key into the HashSet.
 * bool contains(key) Returns whether the value key exists in the HashSet or not.
 * void remove(key) Removes the value key in the HashSet. If key does not exist in the HashSet, do nothing.
 */
/**
 * @solution_nineteen
 */
var MyHashSet = function () {
  this.hashset = [];
};

/**
 * @param {number} key
 * @return {void}
 */
MyHashSet.prototype.add = function (key) {
  if (!this.hashset.includes(key)) this.hashset.push(key);
};

/**
 * @param {number} key
 * @return {void}
 */
MyHashSet.prototype.remove = function (key) {
  if (this.hashset.includes(key)) {
    const index = this.hashset.indexOf(key);
    this.hashset.splice(index, 1);
  }
};

/**
 * @param {number} key
 * @return {boolean}
 */
MyHashSet.prototype.contains = function (key) {
  return this.hashset.includes(key);
};

/**
 * @param {number[]} gain
 * @return {number}
 */
var largestAltitude = function (gain) {
  let altitudes = [],
    totalAltitude = 0,
    maxAltitude = 0;

  for (let i = 0; i < gain.length + 1; i++) {
    if (i === 0) {
      totalAltitude += 0;
    } else {
      totalAltitude = totalAltitude + gain[i - 1];
    }

    altitudes.push(totalAltitude);
  }

  for (let i = 0; i < altitudes.length; i++) {
    if (maxAltitude <= altitudes[i]) {
      maxAltitude = altitudes[i];
    }
  }

  return maxAltitude;
};
console.log({ largestAltitude: largestAltitude([-5, 1, 5, 0, -7]) });

/**
 * @param {number[]} arr
 * @return {boolean}
 */
var uniqueOccurrences = function (arr) {
  const count = {},
    occurrenceCount = new Set();

  for (const num of arr) {
    count[num] = (count[num] || 0) + 1;
  }

  for (const key in count) {
    if (!occurrenceCount.has(count[key])) {
      occurrenceCount.add(count[key]);
    } else {
      return false;
    }
  }

  return true;
};
console.log({ uniqueOccurrences: uniqueOccurrences([1, 2, 2, 1, 1, 3]) });

function findDuplicate(nums) {
  let ans = 0;

  for (let i = 0; i < nums.length; i++) {
    ans = ans ^ nums[i];
  }

  for (let i = 1; i < nums.length; i++) {
    ans = ans ^ i;
  }

  return ans;
}
console.log({ findDuplicate: findDuplicate([5, 1, 2, 3, 4, 2]) });

function findInPeakIndexInMountainArray(arr) {
  let start = 0,
    end = arr.length - 1;

  let mid = start + parseInt((end - start) / 2);

  while (start < end) {
    if (arr[mid] < arr[mid + 1]) {
      start = mid + 1;
    } else {
      end = mid;
    }

    mid = start + parseInt((end - start) / 2);
  }

  return start;
}
console.log({
  findInPeakIndexInMountainArray: findInPeakIndexInMountainArray([0, 10, 5, 2]),
});

var sortPeople = function (names, heights) {
  for (let i = 0; i < heights.length; i++) {
    let maxIndex = i;

    for (let j = i + 1; j < heights.length; j++) {
      if (heights[maxIndex] < heights[j]) maxIndex = j;
    }

    const temp = heights[i],
      tempName = names[i];
    heights[i] = heights[maxIndex];
    names[i] = names[maxIndex];
    heights[maxIndex] = temp;
    names[maxIndex] = tempName;
  }

  return names;
};
console.log({
  answer: sortPeople(
    [
      'IEO',
      'Sgizfdfrims',
      'QTASHKQ',
      'Vk',
      'RPJOFYZUBFSIYp',
      'EPCFFt',
      'VOYGWWNCf',
      'WSpmqvb',
    ],
    [17233, 32521, 14087, 42738, 46669, 65662, 43204, 8224],
  ),
});

var getPivot = function (arr) {
  let start = 0,
    end = arr.length - 1;

  while (start < end) {
    let mid = start + parseInt((end - start) / 2);

    arr[mid] >= arr[0] ? (start = mid + 1) : (end = mid);
  }

  return start;
};

var findTargetInNums = function (arr, target, start, end) {
  while (start <= end) {
    let mid = start + parseInt((end - start) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    arr[mid] > target ? (end = mid - 1) : (start = mid + 1);
  }

  return -1;
};

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  const pivot = getPivot(nums, target);

  if (target >= nums[pivot] && target <= nums[nums.length - 1]) {
    return findTargetInNums(nums, target, pivot, nums.length - 1);
  } else {
    return findTargetInNums(nums, target, 0, pivot - 1);
  }
};

var firstOccurrence = function (nums, target) {
  let start = 0,
    end = nums.length - 1,
    ans = -1;

  while (start <= end) {
    let mid = start + parseInt((end - start) / 2);

    if (nums[mid] === target) {
      ans = mid;
      end = mid - 1;
    } else if (target > nums[mid]) {
      start = mid + 1;
    } else if (target < nums[mid]) {
      end = mid - 1;
    }
  }

  return ans;
};

var lastOccurrence = function (nums, target) {
  let start = 0,
    end = nums.length - 1,
    ans = -1;

  while (start <= end) {
    let mid = start + parseInt((end - start) / 2);

    if (nums[mid] === target) {
      ans = mid;
      start = mid + 1;
    } else if (target > nums[mid]) {
      start = mid + 1;
    } else if (target < nums[mid]) {
      end = mid - 1;
    }
  }

  return ans;
};

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function (nums, target) {
  const firstIndex = firstOccurrence(nums, target);
  const lastIndex = lastOccurrence(nums, target);

  return [firstIndex, lastIndex];
};
console.log({ searchRange: searchRange([5, 7, 7, 8, 8, 10], 8) });

/**
 * @param {number} num
 * @returns {number}
 */
var integerValue = function (num) {
  let start = 0,
    end = num,
    integer = -1;

  while (start <= end) {
    let mid = start + parseInt((end - start) / 2);

    const square = mid * mid;

    if (square === num) {
      return mid;
    }

    if (square < num) {
      integer = mid;
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  return integer;
};

/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function (x) {
  return integerValue(x);
};

/**
 * @param {number[]} nums
 * @param {number} idx
 * @param {number} heapSize
 */
var heapify = function (nums, idx, heapSize) {
  let largest = idx;
  const left = 2 * idx + 1,
    right = 2 * idx + 2;

  if (left < heapSize && nums[largest] < nums[left]) largest = left;
  if (right < heapSize && nums[largest] < nums[right]) largest = right;

  if (largest !== idx) {
    [nums[largest], nums[idx]] = [nums[idx], nums[largest]];
    heapify(nums, largest, heapSize);
  }
};

/**
 * @param {number[]} nums
 */
var buildMaxHeap = function (nums) {
  for (let i = Math.floor(nums.length / 2); i >= 0; i--) {
    heapify(nums, i, nums.length);
  }
};

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findKthLargest = function (nums, k) {
  buildMaxHeap(nums);
  let heapSize = nums.length;

  for (let i = nums.length - 1; i >= nums.length - k + 1; i--) {
    [nums[0], nums[i]] = [nums[i], nums[0]];
    heapSize--;
    heapify(nums, 0, heapSize);
  }

  return nums[0];
};
console.log({ kthLargest: findKthLargest([3, 2, 1, 5, 6, 4], 2) });

/**
 * @param {array} operations
 * @returns {number}
 */
function calPoints(operations) {
  const score = [];

  for (let i = 0; i < operations.length; i++) {
    switch (operations[i]) {
      case '+':
        const total = score[score.length - 1] + score[score.length - 2];
        score.push(total);
        break;
      case 'D':
        score.push(score[score.length - 1] * 2);
        break;
      case 'C':
        score.pop();
        break;
      default:
        score.push(+operations[i]);
    }
  }

  return score.length > 0 ? score.reduce((curr, next) => curr + next, 0) : 0;
}
console.log({ points: calPoints(['5', '2', 'C', 'D', '+']) });

/**
 * @param {string} char
 * @returns {string}
 */
function lowerCase(char) {
  if (char >= 'a' && char <= 'z') {
    return char;
  } else if (char >= 'A' && char <= 'Z') {
    return String.fromCharCode(char.charCodeAt(0) + 32);
  }

  return char;
}

/**
 * @param {string} s
 * @returns {string}
 */
function toLowerCase(s) {
  const result = [];

  for (let i = 0; i < s.length; i++) {
    result.push(lowerCase(s[i]));
  }

  return result.join('');
}
console.log({ lowerCase: toLowerCase('Hello@WORLD') });

/**
 * @param {array} nums
 * @returns {boolean}
 */
function isMonotonic(nums) {
  let start = 0,
    next = 1;

  while (next < nums.length) {
    if (nums[0] <= nums[nums.length - 1]) {
      if (nums[start] > nums[next]) return false;
    } else {
      if (nums[start] < nums[next]) return false;
    }
    start++;
    next++;
  }

  return true;
}
console.log({ isMonotonic: isMonotonic([1, 1, 0]) });

/**
 *
 * @param {string} s
 * @returns {boolean}
 */
function repeatedSubstringPattern(s) {
  const length = s.length;

  for (let i = 0; i <= length / 2; i++) {
    if (length % i === 0) {
      let pattern = '';

      for (let j = 0; j < length / i; j++) {
        pattern += s.substr(0, i);
      }

      if (pattern === s) return true;
    }
  }

  return false;
}
console.log({ canBeFormed: repeatedSubstringPattern('ababab') });

/**
 * @param {number} low
 * @param {number} high
 * @returns {number}
 */
function countOdds(low, high) {
  return low % 2 === 0
    ? Math.round((high - low) / 2)
    : Math.floor((high - low) / 2) + 1;
}
console.log({ count: countOdds(0, 100) });

/**
 * @param {number[][]} mat
 * @returns {num}
 */
function diagonalSum(mat) {
  let ans = 0,
    size = mat.length;

  for (let i = 0; i < size; i++) {
    // primary diagonal elements
    ans += mat[i][i];
    // secondary diagonal elements
    ans += mat[size - 1 - i][i];
  }

  if (size % 2 !== 0) {
    const middle = Math.floor(size / 2);
    ans -= mat[middle][middle];
  }

  return ans;
}
console.log({
  diagonalSum: diagonalSum([
    [1, 1, 1, 1],
    [1, 1, 1, 1],
    [1, 1, 1, 1],
    [1, 1, 1, 1],
  ]),
});

/**
 * @param {number[]} salary
 * @returns {number}
 */
function average(salary) {
  let averageSalary = 0,
    maxSalary = -Infinity,
    minSalary = Infinity;

  for (let i = 0; i < salary.length; i++) {
    if (maxSalary <= salary[i]) {
      maxSalary = salary[i];
    }

    if (minSalary >= salary[i]) {
      minSalary = salary[i];
    }

    averageSalary += salary[i];
  }

  return Number(
    ((averageSalary - minSalary - maxSalary) / (salary.length - 2)).toFixed(5),
  );
}
console.log({
  averageSalary: average([
    48000, 59000, 99000, 13000, 78000, 45000, 31000, 17000, 39000, 37000, 93000,
    77000, 33000, 28000, 4000, 54000, 67000, 6000, 1000, 11000,
  ]),
});

/**
 * @param {Function} fn
 * @returns {number}
 */
function memoize(fn) {
  const cache = {};

  return function (...args) {
    const key = JSON.stringify(args);

    if (key in cache) {
      return cache[key];
    }

    const result = fn.apply(this, args);
    cache[key] = result;

    return result;
  };
}
const memoizedSum = memoize((a, b) => a + b);
console.log(memoizedSum(2, 3)); // Output: Computing sum, 5
console.log(memoizedSum(2, 3)); // Output: 5

/**
 * @param {number[]} numbers
 * @returns {number}
 */
function countNegativeNumbers(numbers) {
  let count = 0,
    start = 0,
    end = numbers.length - 1;

  while (start <= end) {
    let mid = start + Math.floor((end - start) / 2);

    if (numbers[mid] >= 0) {
      start = mid + 1;
    } else {
      end = mid - 1;
      count = numbers.length - mid;
    }
  }

  return count;
}

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function countNegatives(grid) {
  let count = 0;

  for (let i = 0; i < grid.length; i++) {
    count += countNegativeNumbers(grid[i]);
  }

  return count;
}
console.log({
  negativeNumbers: countNegatives([
    [4, 3, 2, -1],
    [3, 2, 1, -1],
    [1, 1, -1, -2],
    [-1, -1, -2, -3],
  ]),
});

/**
 * @param {string} s
 * @returns {string}
 */
function reverseWords(s) {
  const string = s.split(' ');

  let reversedString = '',
    index = string.length - 1;

  while (index >= 0) {
    if (string[index]) reversedString += `${string[index]} `;
    index--;
  }

  return reversedString.trim();
}
console.log({ reverseWords: reverseWords('the sky is blue') });

/**
 * @param {string} s
 * @param {number} k
 * @returns {string[]}
 */
function createGroups(s, k) {
  const groups = [];
  let i = 0;

  while (i < s.length) {
    let j = 0,
      charString = '';

    while (j < 2 * k) {
      if (s[j + i * 2 * k] !== undefined) {
        charString += s[j + i * 2 * k];
      }

      j++;
    }

    if (charString) groups.push(charString);
    i++;
  }

  return groups;
}

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function partiallyReverseLetters(charGroup, k) {
  let result = '';

  for (let i = 0; i < charGroup.length; i++) {
    const chars = charGroup[i].split('');
    let start = 0,
      end = k - 1;

    while (start <= end) {
      [chars[start], chars[end]] = [chars[end], chars[start]];
      start++;
      end--;
    }

    result += chars.join('');
  }

  return result;
}

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function reverseWordsVariantTwo(s, k) {
  const charGroups = createGroups(s, k);
  return partiallyReverseLetters(charGroups, k);
}
console.log({ reverseWordsVariantTwo: reverseWordsVariantTwo('abcdefg', 2) });

/**
 * @param {string} s
 * @returns {string}
 */
function reverseWordsVariantThree(s) {
  let reversedString = s.split(' '),
    result = '';

  for (let i = 0; i < reversedString.length; i++) {
    const chars = reversedString[i].split('');
    let start = 0,
      end = chars.length;

    while (start <= end) {
      [chars[start], chars[end]] = [chars[end], chars[start]];
      start++;
      end--;
    }

    result += `${chars.join('')} `;
  }

  return result.trim();
}
console.log({
  reverseWordsVariantThree: reverseWordsVariantThree(
    "Let's take LeetCode contest",
  ),
});

/**
 * @param {string} s
 * @param {string} part
 * @returns {string}
 */
function removeOccurrences(s, part) {
  while (s.length !== 0 && s.includes(part)) {
    s = s.replace(part, '');
  }

  return s;
}
console.log({ removed: removeOccurrences('daabcbaabcbc', 'abc') });

/**
 * @param {number[]} a
 * @param {number[]} b
 * @returns {boolean}
 */
function checkEqual(a, b) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }

  return true;
}

/**
 *
 * @param {string} s1
 * @param {string} s2
 * @returns {boolean}
 */
function checkInclusion(s1, s2) {
  const count1 = new Array(26).fill(0);

  // character count array
  for (let i = 0; i < s1.length; i++) {
    const index = s1[i].charCodeAt(0) - 97;
    count1[index]++;
  }

  // traverse s2 string in window of size s1 length and compare
  let i = 0;
  const windowSize = s1.length;
  const count2 = new Array(26).fill(0);

  //first window
  while (i < windowSize && i < s2.length) {
    const index = s2[i].charCodeAt(0) - 97;
    count2[index]++;
    i++;
  }

  if (checkEqual(count1, count2)) return true;

  //next windows
  while (i < s2.length) {
    const newCharIndex = s2[i].charCodeAt(0) - 97;
    count2[newCharIndex]++;

    const oldCharIndex = s2[i - windowSize].charCodeAt(0) - 97;
    count2[oldCharIndex]--;

    i++;

    if (checkEqual(count1, count2)) return true;
  }

  return false;
}
console.log({ checkInclusion: checkInclusion('ab', 'eidbaooo') });

/**
 * @param {number[][]} matrix
 * @param {number} target
 * @returns {boolean}
 */
function searchMatrix(matrix, target) {
  let row = matrix.length,
    col = matrix[0].length,
    start = 0,
    end = row * col - 1;

  while (start <= end) {
    let mid = start + Math.floor((end - start) / 2);

    if (matrix[Math.floor(mid / col)][mid % col] === target) {
      return true;
    }

    matrix[Math.floor(mid / col)][mid % col] > target
      ? (end = mid - 1)
      : (start = mid + 1);
  }

  return false;
}
console.log({
  isPresent: searchMatrix(
    [
      [1, 3, 5, 7],
      [10, 11, 16, 20],
      [23, 30, 34, 60],
    ],
    3,
  ),
});

/**
 * @param {number[][]} matrix
 * @param {number} target
 * @returns {boolean}
 */
function searchMatrixLevelTwo(matrix, target) {
  let rows = matrix.length,
    cols = matrix[0].length,
    rowIndex = 0,
    colIndex = cols - 1;

  while (rowIndex < rows && colIndex >= 0) {
    let element = matrix[rowIndex][colIndex];

    if (element === target) {
      return true;
    }

    element < target ? rowIndex++ : colIndex--;
  }

  return false;
}
console.log({
  isPresentInLevelTwo: searchMatrixLevelTwo(
    [
      [1, 4, 7, 11, 15],
      [2, 5, 8, 12, 19],
      [3, 6, 9, 16, 22],
      [10, 13, 14, 17, 24],
      [18, 21, 23, 26, 30],
    ],
    5,
  ),
});

/**
 * @param {string[]} chars
 * @returns {number}
 */
function compress(chars) {
  let i = 0,
    ansIndex = 0;
  const length = chars.length;

  while (i < length) {
    let j = i + 1;

    while (j < length && chars[i] === chars[j]) {
      j++;
    }

    chars[ansIndex++] = chars[i];

    const count = j - i;

    if (count > 1) {
      const cnt = count.toString();

      for (let i = 0; i < cnt.length; i++) {
        chars[ansIndex++] = cnt[i];
      }
    }

    i = j;
  }

  return ansIndex;
}
console.log({
  compressedString: compress(['a', 'a', 'b', 'b', 'c', 'c', 'c']),
});

/**
 * @param {string} s
 * @param {string} goal
 * @returns {boolean}
 */
function rotateString(s, goal) {
  for (let i = 0; i < goal.length; i++) {
    if (s[0] === goal[i]) {
      const firstPart = goal.substr(0, i);
      const secondPart = goal.substr(i);
      const lookAlike = `${secondPart}${firstPart}`;

      if (lookAlike === s) return true;
    }
  }

  return false;
}
console.log({ isRotated: rotateString('abcde', 'cdeab') });

/**
 * @param {number[][]} matrix
 * @returns {number[][]}
 */
function rotate(matrix) {
  const rotatedMatrix = [];

  for (let col = 0; col < matrix[0].length; col++) {
    rotatedMatrix[col] = [];

    for (let row = matrix.length - 1; row >= 0; row--) {
      rotatedMatrix[col].push(matrix[row][col]);
    }
  }

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[0].length; col++) {
      matrix[row][col] = rotatedMatrix[row][col];
    }
  }

  return matrix;
}
console.log({
  matrixRotated: rotate([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]),
});

/**
 * @param {number[][]} matrix
 * @returns {number[]}
 */
function spiralOrder(matrix) {
  let rows = matrix.length,
    cols = matrix[0].length;

  let count = 0,
    total = rows * cols;

  let startingRow = 0,
    startingCol = 0,
    endingRow = rows - 1,
    endingCol = cols - 1;

  const spiralMatrix = [];

  while (count < total) {
    for (
      let index = startingCol;
      count < total && index <= endingCol;
      index++
    ) {
      spiralMatrix.push(matrix[startingRow][index]);
      count++;
    }
    startingRow++;

    for (
      let index = startingRow;
      count < total && index <= endingRow;
      index++
    ) {
      spiralMatrix.push(matrix[index][endingCol]);
      count++;
    }
    endingCol--;

    for (
      let index = endingCol;
      count < total && index >= startingCol;
      index--
    ) {
      spiralMatrix.push(matrix[endingRow][index]);
      count++;
    }
    endingRow--;

    for (
      let index = endingRow;
      count < total && index >= startingRow;
      index--
    ) {
      spiralMatrix.push(matrix[index][startingCol]);
      count++;
    }
    startingCol++;
  }

  return spiralMatrix;
}
console.log({
  spiralPattern: spiralOrder([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]),
});

class NumArray {
  constructor(nums) {
    this.prefixSum = [0];

    for (let i = 0; i < nums.length; i++) {
      this.prefixSum[i + 1] = this.prefixSum[i] + nums[i];
    }
  }

  sumRange(left, right) {
    return this.prefixSum[right + 1] - this.prefixSum[left];
  }
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function largestPerimeter(nums) {
  for (let i = nums.sort((a, b) => a - b).length - 1; i >= 2; i--) {
    const firstSide = nums[i],
      secondSide = nums[i - 1],
      thirdSide = nums[i - 2];

    if (firstSide < secondSide + thirdSide) {
      return firstSide + secondSide + thirdSide;
    }
  }

  return 0;
}
console.log({ largestPerimeter: largestPerimeter([2, 1, 2]) });

/**
 * @param {Function} fn
 * @param {number} t
 * @returns
 */
function timeLimit(fn, t) {
  return async function (...args) {
    return new Promise((delayResolve, reject) => {
      const timeoutId = setTimeout(() => {
        clearTimeout(timeoutId);
        reject('Time Limit Exceeded');
      }, t);

      fn(...args)
        .then((result) => {
          clearTimeout(timeoutId);
          delayResolve(result);
        })
        .catch((error) => {
          clearTimeout(timeoutId);
          reject(error);
        });
    });
  };
}

/**
 * @param {number} numRows
 * @returns {number[][]}
 */
function generate(numRows) {
  const result = [];

  result.push([1]);

  if (numRows === 1) return result;

  result.push([1, 1]);

  if (numRows === 2) return result;

  for (let i = 2; i < numRows; i++) {
    result[i] = [1];

    for (let j = 1; j < i; j++) {
      result[i].push(result[i - 1][j] + result[i - 1][j - 1]);
    }

    result[i].push(1);
  }

  return result;
}
console.log({ pascalPattern: generate(5) });

class TimeLimitedCache {
  constructor() {
    this.cache = {};
  }

  set(key, value, duration) {
    if (this.cache[key] && this.cache[key].timer) {
      clearTimeout(this.cache[key].timer);

      this.cache[key] = {
        value,
        timer: setTimeout(() => delete this.cache[key], duration),
      };

      return true;
    } else {
      this.cache[key] = {
        value,
        timer: setTimeout(() => delete this.cache[key], duration),
      };

      return false;
    }
  }

  get(key) {
    return this.cache[key] && this.cache[key].value
      ? this.cache[key].value
      : -1;
  }

  count() {
    return Object.keys(this.cache).length;
  }
}

/**
 * @param {number} rowIndex
 * @returns {number[]}
 */
function getRow(rowIndex) {
  const result = [[1], [1, 1]];

  for (let i = 2; i <= rowIndex; i++) {
    result[i] = [1];

    for (let j = 1; j < i; j++) {
      result[i].push(result[i - 1][j] + result[i - 1][j - 1]);
    }

    result[i].push(1);
  }

  return result[rowIndex];
}

/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function commonFactors(a, b) {
  let numberOfFactors = 0;
  const minNum = Math.min(a, b);

  for (let number = 0; number <= minNum; number++) {
    if (a % number == 0 && b % number === 0) numberOfFactors++;
  }

  return numberOfFactors;
}
console.log({ numberOfFactors: commonFactors(12, 6) });

/**
 * @param {number} arrivalTime
 * @param {number} delayedTime
 * @returns {number}
 */
function findDelayedArrivalTime(arrivalTime, delayedTime) {
  return (arrivalTime + delayedTime) % 24;
}
console.log({ updatedTime: findDelayedArrivalTime(5, 24) });

/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 */
function combine(nums1, m, nums2, n) {
  let firstIndex = m - 1;
  let secondIndex = n - 1;
  let totalLength = m + n - 1;

  while (secondIndex >= 0) {
    if (firstIndex >= 0 && nums1[firstIndex] > nums2[secondIndex]) {
      nums1[totalLength--] = nums1[firstIndex--];
    } else {
      nums1[totalLength--] = nums2[secondIndex--];
    }
  }

  console.log({ nums1 });
}
combine([3], 1, [9], 1);

/**
 * @param {string} s
 * @returns {number}
 */
function minDeletions(s) {
  const charFrequency = {};
  const frequency = [];

  let deletions = 0;

  for (let i = 0; i < s.length; i++) {
    charFrequency[s[i]] = (charFrequency[s[i]] || 0) + 1;
  }

  for (const value in charFrequency) {
    let count = charFrequency[value];

    while (frequency.includes(count)) {
      count--;
      deletions++;
    }

    if (count > 0) {
      frequency.push(count);
    }
  }

  return deletions;
}
console.log({ deletions: minDeletions('aaabbcdddeef') });

/**
 * @param {number[]} nums
 * @param {number[]} set
 * @param {number} index
 * @param {number[][]} subSet
 * @returns {void}
 */
function getSubsets(nums, set, index, subSet) {
  if (index >= nums.length) {
    subSet.push([...set]);
    return;
  }

  getSubsets(nums, set, index + 1, subSet);
  set.push(nums[index]);

  getSubsets(nums, set, index + 1, subSet);
  set.pop();
}

/**
 * @param {number[]} nums
 * @returns {number[][]}
 */
function subsets(nums) {
  const subSet = [];
  getSubsets(nums, [], 0, subSet);
  return subSet;
}
console.log({ subSets: subsets([1, 2, 3]) });

/**
 * @param {string} digits
 * @param {string[]} combination
 * @param {number} index
 * @param {string[]} combinations
 * @param {string[]} mapping
 * @returns {void}
 */
function createCombination(digits, combination, index, combinations, mapping) {
  if (index >= digits.length) {
    combinations.push(combination.join(''));
    return;
  }

  const number = parseInt(digits[index]);
  const value = mapping[number];

  for (let i = 0; i < value.length; i++) {
    combination.push(value[i]);
    createCombination(digits, combination, index + 1, combinations, mapping);
    combination.pop();
  }
}

/**
 * @param {string} digits
 * @returns {string[]}
 */
function letterCombinations(digits) {
  const combinations = [];
  if (digits.length == 0) return combinations;

  const mapping = [
    null,
    null,
    'abc',
    'def',
    'ghi',
    'jkl',
    'mno',
    'pqrs',
    'tuv',
    'wxyz',
  ];
  let index = 0,
    combination = [];

  createCombination(digits, combination, index, combinations, mapping);

  return combinations;
}
console.log({ letterComb: letterCombinations('23') });

/**
 * @param {Array<number>} nums
 * @param {Array<Array<number>>} permutations
 * @param {number} index
 * @returns {void}
 */
function createPermutation(nums, permutations, index) {
  if (index >= nums.length) {
    permutations.push([...nums]);
    return;
  }

  for (let swapIndex = index; swapIndex < nums.length; swapIndex++) {
    [nums[index], nums[swapIndex]] = [nums[swapIndex], nums[index]];

    createPermutation(nums, permutations, index + 1);

    [nums[index], nums[swapIndex]] = [nums[swapIndex], nums[index]];
  }
}

/**
 * @param {Array<number>} nums
 * @returns {Array<Array<number>>}
 */
function permute(nums) {
  const permutations = [];
  const index = 0;

  createPermutation(nums, permutations, index);

  return permutations;
}
console.log({ permutations: permute([1, 2, 3]) });

/**
 * @param {string} command
 * @returns {string}
 */
function interpret(command) {
  const map = { '()': 'o', '(al)': 'al' };

  return command.replace(/\(\)|\(al\)/g, (a) => map[a]);
}
console.log({ parsed: interpret('G()(al)') });

/**
 * @param {number[]} nums
 * @param {number} target
 * @returns {number}
 */
function countPairs(nums, target) {
  let count = 0,
    left = 0,
    right = nums.length - 1;

  while (left < right) {
    if (nums[left] + nums[right] < target) {
      count += right - left;
      left++;
    } else {
      right--;
    }
  }

  return count;
}
console.log({ pairs: countPairs([-1, 1, 2, 3, 1], 2) });

/**
 * @param {number[]} hours
 * @param {number} target
 * @returns {number}
 */
function numberOfEmployeesWhoMetTarget(hours, target) {
  return hours.filter((hour) => hour >= target).length;
}
console.log({ count: numberOfEmployeesWhoMetTarget([0, 1, 2, 3, 4], 2) });

/**
 * @param {number} num
 * @param {number} t
 * @returns {number}
 */
function theMaximumAchievableX(num, t) {
  return num + 2 * t;
}
console.log({ maxNum: theMaximumAchievableX(4, 1) });

/**
 * @param {number} celsius
 * @returns {number}
 */
function convertToKelvin(celsius) {
  return celsius + 273.15;
}

/**
 * @param {number} celsius
 * @returns {number}
 */
function convertToFahrenheit(celsius) {
  return 1.8 * celsius + 32.0;
}

/**
 * @param {number} celsius
 * @returns {number[]}
 */
function convertTemperature(celsius) {
  return [convertToKelvin(celsius), convertToFahrenheit(celsius)];
}
console.log({ convertTemperature: convertTemperature(36.5) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findDuplicateOnceAgain(nums) {
  const frequency = {};

  for (const num of nums) {
    frequency[num] = (frequency[num] || 0) + 1;

    if (frequency[num] > 1) {
      return num;
    }
  }

  return 0;
}
console.log({ duplicate: findDuplicateOnceAgain([1, 2, 3, 4, 5, 2]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function missingNumber(nums) {
  let numSum = (nums.length * (nums.length + 1)) / 2;

  for (let i = 0; i < nums.length; i++) {
    numSum -= nums[i];
  }

  return numSum;
}
console.log({ missingNumber: missingNumber([3, 0, 2, 5, 1]) });

/**
 * @param {number[][]} mat
 * @param {number} k
 * @returns {number[]}
 */
function kWeakestRows(mat, k) {
  const rows = [];

  for (let row = 0; row < mat.length; row++) {
    let numberOfSoldiers = 0;

    for (let col = 0; col < mat[row].length; col++) {
      if (mat[row][col]) numberOfSoldiers++;
    }

    rows.push([row, numberOfSoldiers]);
  }

  return rows
    .sort((a, b) => a[1] - b[1])
    .splice(0, k)
    .map((count) => count[0]);
}
console.log({
  weakestRow: kWeakestRows(
    [
      [1, 1, 0, 0, 0],
      [1, 1, 1, 1, 0],
      [1, , 0, 0, 0],
      [1, 1, 0, 0, 0],
      [1, 1, 1, 1, 1],
    ],
    3,
  ),
});

/**
 * @param {number} num
 * @returns {number}
 */
function addDigits(num) {
  while (Math.floor(num / 10) !== 0) {
    let sum = 0;

    while (num !== 0) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }
    num = sum;
  }

  return num;
}
console.log({ digitSum: addDigits(38) });

/**
 * @param {number[][]} coordinates
 * @returns {boolean}
 */
function checkStraightLine(coordinates) {
  if (coordinates.length === 2) return true;

  const dx = coordinates[1][0] - coordinates[0][0];
  const dy = coordinates[1][1] - coordinates[0][1];

  for (let point = 2; point < coordinates.length; point++) {
    const currentDx = coordinates[point][0] - coordinates[0][0];
    const currentDy = coordinates[point][1] - coordinates[0][1];

    const isSame = dx * currentDy === dy * currentDx;

    if (!isSame) return false;
  }

  return true;
}
console.log({
  isStraightLine: checkStraightLine([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 7],
  ]),
});

/**
 * @param {number} n
 * @returns {boolean}
 */
function isUgly(n) {
  if (n < 1) return false;

  while (n % 2 === 0) n /= 2;
  while (n % 3 === 0) n /= 3;
  while (n % 5 === 0) n /= 5;

  return n === 1;
}
console.log({ isUgly: isUgly(6) });

/**
 * @param {string} s
 * @param {string} t
 * @returns {boolean}
 */
function isSubsequence(s, t) {
  let counter = 0;

  for (let index = 0; index < t.length; index++) {
    if (s[counter] === t[index]) counter++;
  }

  return counter === s.length;
}
console.log({ isSubsequence: isSubsequence('abc', 'ahbgdc') });

class MyLinkedList {
  constructor() {
    this.head = null;
    this.len = 0;
  }

  /**
   * @param {number} index
   * @returns {LinkedListNode | null}
   */
  getNodeAtIndex(index) {
    if (index > -1 && index < this.len) {
      let node = this.head;
      let currentIndex = 0;
      while (currentIndex < index) {
        node = node.next;
        currentIndex++;
      }
      return node;
    }
    return null;
  }

  /**
   * @param {number} index
   * @returns {number}
   */
  get(index) {
    const node = this.getNodeAtIndex(index);
    return node === null ? -1 : node.val;
  }

  /**
   * @param {number} val
   * @returns {void}
   */
  addAtHead(val) {
    const newNode = { val, next: this.head };
    this.head = newNode;
    this.len++;
  }

  /**
   * @param {number} val
   * @returns {void}
   */
  addAtTail(val) {
    const tailNode = this.getNodeAtIndex(this.len - 1);
    if (!tailNode) {
      this.addAtHead(val);
    } else {
      tailNode.next = { val, next: null };
      this.len++;
    }
  }

  /**
   * @param {number} index
   * @param {number} val
   * @returns {void}
   */
  addAtIndex(index, val) {
    if (index === 0) {
      this.addAtHead(val);
    } else if (index > 0 && index <= this.len) {
      const prevNode = this.getNodeAtIndex(index - 1);
      const nextNode = prevNode.next;
      prevNode.next = { val, next: nextNode };
      this.len++;
    }
  }

  /**
   * @param {number} val
   * @returns {void}
   */
  deleteAtIndex(index) {
    if (index > -1 && index < this.len) {
      if (index === 0) {
        this.head = this.head.next;
      } else {
        const prevNode = this.getNodeAtIndex(index - 1);
        prevNode.next = prevNode.next.next;
      }
      this.len--;
    }
  }
}

class ListNode {
  constructor(val, next) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

/**
 * @param {ListNode | null} list1
 * @param {ListNode | null} list2
 * @returns {ListNode | null}
 */
function mergeTwoLists(list1, list2) {
  if (!list1 || !list2) return list1 || list2;

  const mergedList = new ListNode();
  let current = mergedList;

  while (list1 && list2) {
    if (list1.val < list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  current.next = list1 ?? list2;

  return mergedList.next;
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function reverseList(head) {
  let previous = null,
    current = head;

  while (current !== null) {
    previous = new ListNode(current.val, previous);
    current = current.next;
  }

  return previous;
}

/**
 * @param {ListNode | null} head
 * @param {number} left
 * @param {number} right
 * @returns {ListNode | null}
 */
function reverseBetween(head, left, right) {
  let currNode = head,
    start = head,
    counter = 1;

  while (counter < left) {
    start = currNode;
    currNode = currNode.next;
    counter++;
  }

  let tail = currNode,
    prev = null;

  while (counter >= left && counter <= right) {
    const next = currNode.next;
    currNode.next = prev;
    prev = currNode;
    currNode = next;
    counter++;
  }

  start.next = prev;
  tail.next = currNode;

  return left > 1 ? head : prev;
}

/**
 * @param {ListNode | null} head
 * @returns {number}
 */
function getLength(head) {
  let length = 0;

  while (head !== null) {
    length++;
    head = head.next;
  }

  return length;
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function middleNode(head) {
  const listLength = Math.floor(getLength(head) / 2);
  let count = 0;

  while (count < listLength) {
    head = head.next;
    count++;
  }

  return head;
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function deleteDuplicates(head) {
  let node = head;

  while (node) {
    if (node.next && node.val === node.next.val) {
      node.next = node.next.next;
    } else {
      node = node.next;
    }
  }

  return head;
}

/**
 * @param {ListNode | null} head
 * @returns {boolean}
 */
function isPalindrome(head) {
  let reversedList = reverseList(head);

  while (reversedList !== null && head !== null) {
    if (reversedList.val !== head.val) {
      return false;
    }

    reversedList = reversedList.next;
    head = head.next;
  }

  return true;
}

/**
 * @param {ListNode | null} head
 * @returns {boolean}
 */
function hasCycle(head) {
  let slow = head,
    fast = head;

  while (fast) {
    slow = slow.next;
    fast = fast.next?.next;

    if (slow && fast && slow === fast) return true;
  }

  return false;
}

/**
 * @param {ListNode | null} head
 * @param {number} val
 * @returns {ListNode | null}
 */
function removeElements(head, val) {
  if (head === null) return head;

  if (head.val === val) {
    return removeElements(head.next, val);
  } else {
    head.next = removeElements(head.next, val);
  }

  return head;
}

/**
 * @param {ListNode | null} head
 * @returns {number}
 */
function getDecimalValue(head) {
  let num = 0;

  while (head) {
    num = num << 1;
    num += head.val;
    head = head.next;
  }

  return num;
}

/**
 * @param {ListNode | null} node
 */
function deleteNode(node) {
  node.val = node.next.val;
  node.next = node.next.next;
}

/**
 * @param {Node | null} head
 * @returns {Node | null}
 */
function copyRandomList(head) {
  let current = head;

  while (current) {
    let temp = current.next;
    current.next = new Node(current.val);
    current.next.next = temp;
    current = temp;
  }

  current = head;

  while (current) {
    if (current.next) {
      current.next.random = current.random
        ? current.random.next
        : current.random;
    }
    current = current.next.next;
  }

  let originalHead = head,
    clonedHead = head?.next;
  let temp = clonedHead;

  while (originalHead && clonedHead) {
    originalHead.next = originalHead.next.next;

    if (clonedHead.next) clonedHead.next = clonedHead.next.next;

    originalHead = originalHead.next;
    clonedHead = clonedHead.next;
  }

  return temp;
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function findMid(head) {
  let fast = head,
    slow = head;

  while (fast.next && fast.next.next) {
    fast = fast.next?.next;
    slow = slow.next;
  }

  return slow;
}

/**
 * @param {ListNode | null} list1
 * @param {ListNode | null} list2
 * @returns {ListNode | null}
 */
function merge(list1, list2) {
  if (!list1 || !list2) return list1 || list2;

  const mergedList = new ListNode();
  let current = mergedList;

  while (list1 && list2) {
    if (list1.val < list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  current.next = list1 ?? list2;

  return mergedList.next;
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function sortList(head) {
  if (head === null || head.next === null) return head;

  let mid = findMid(head);

  const right = sortList(mid.next);
  mid.next = null;
  const left = sortList(head);

  return merge(left, right);
}

class MyHashMap {
  constructor() {
    this.buckets = new Array(this.bucketsNumber).fill(null);
  }

  put(key, value) {
    const bucketIndex = this.getBucketIndex(key);
    const bucket = this.buckets[bucketIndex];

    // Check if the key already exists and update its value in case it does.
    let node = bucket;
    while (node) {
      if (node.key === key) {
        node.value = value;
        return;
      }

      node = node.next;
    }

    // Otherwise just append the value to the beginning of the list.
    this.buckets[bucketIndex] = { next: bucket, key, value };
  }

  get(key) {
    const bucketIndex = this.getBucketIndex(key);
    const bucket = this.buckets[bucketIndex];

    let node = bucket;
    while (node) {
      if (node.key === key) {
        return node.value;
      }

      node = node.next;
    }

    return -1;
  }

  remove(key) {
    const bucketIndex = this.getBucketIndex(key);
    const bucket = this.buckets[bucketIndex];

    if (!bucket) {
      return;
    }

    if (bucket.key === key) {
      this.buckets[bucketIndex] = bucket.next;
    } else {
      let node = bucket.next;
      let prev = bucket;

      while (node) {
        if (node.key === key) {
          prev.next = node.next;
          return;
        }

        prev = prev.next;
        node = node.next;
      }
    }
  }

  getBucketIndex(key) {
    return key % this.bucketsNumber;
  }
}

/**
 * @param {string} s
 * @param {string} t
 * @returns {string}
 */
function findTheDifference(s, t) {
  const tChars = {};

  for (const char of t) {
    tChars[char] = (tChars[char] || 0) + 1;
  }

  for (const char of s) {
    if (tChars[char]) tChars[char]--;
  }

  return Object.keys(tChars).find((val) => tChars[val] > 0);
}
console.log({ difference: findTheDifference('abcd', 'abcde') });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function sortArrayByParity(nums) {
  let insertPointer = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
      [nums[insertPointer], nums[i]] = [nums[i], nums[insertPointer]];
      insertPointer++;
    }
  }

  return nums;
}
console.log({ sort: sortArrayByParity([3, 1, 2, 4]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function numIdenticalPairs(nums) {
  let goodPair = 0;
  const numCount = {};

  for (const num of nums) {
    if (numCount[num]) {
      goodPair += numCount[num];
      numCount[num]++;
    } else {
      numCount[num] = 1;
    }
  }

  return goodPair;
}
console.log({ numIdenticalPairs: numIdenticalPairs([1, 2, 3, 1, 1, 3]) });

/**
 * @param {string} order
 * @param {string} s
 * @returns {string}
 */
function customSortString(order, s) {
  const charCount = {},
    chars = [];

  for (const char of s) {
    charCount[char] = (charCount[char] || 0) + 1;
  }

  for (const char of order) {
    while (charCount[char]-- > 0) chars.push(char);
  }

  for (const char in charCount) {
    while (charCount[char]-- > 0) chars.push(char);
  }

  return chars.join('');
}
console.log({ customSortString: customSortString('cba', 'abcd') });

class TreeNode {
  constructor(val, left, right) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

/**
 * @param {TreeNode | null} node
 * @returns {TreeNode | null}
 */
function minVal(node) {
  while (node.left) {
    node = node.left;
  }
  return node;
}

/**
 * @param {TreeNode | null} root
 * @param {number} key
 * @returns {TreeNode | null}
 */
function deleteNodeInBST(root, key) {
  if (!root) return null;
  if (root.val > key) root.left = deleteNodeInBST(root.left, key);
  if (root.val < key) root.right = deleteNodeInBST(root.right, key);

  if (root.val === key) {
    if (!root.left && !root.right) return null;

    if (!root.left) return root.right;
    else if (!root.right) return root.left;
    else {
      const minValueNode = minVal(root.right);
      minValueNode.left = root.left;
      return root.right;
    }
  }

  return root;
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function removeZeroSumSublists(head) {
  const front = new ListNode(0, head);
  let start = front;

  while (start) {
    let prefixSum = 0,
      end = start.next;

    while (end) {
      prefixSum += end.val;
      if (prefixSum === 0) start.next = end.next;
      end = end.next;
    }

    start = start.next;
  }

  return front.next;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function majorityElement(nums) {
  const elementCount = {};

  for (let i = 0; i < nums.length; i++) {
    elementCount[nums[i]] = (elementCount[nums[i]] || 0) + 1;

    if (elementCount[nums[i]] >= nums.length / 2) return nums[i];
  }
}
console.log({ majorityElement: majorityElement([3, 2, 3]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function majorityElementVariantTwo(nums) {
  const elementCount = {},
    elementFrequency = [],
    length = nums.length;

  for (let i = 0; i < length; i++) {
    elementCount[nums[i]] = (elementCount[nums[i]] || 0) + 1;

    if (
      elementCount[nums[i]] > length / 3 &&
      !elementFrequency.includes(nums[i])
    ) {
      elementFrequency.push(nums[i]);
    }
  }

  return elementFrequency;
}
console.log({
  majorityElementVariantTwo: majorityElementVariantTwo([3, 2, 3]),
});

/**
 * @param {TreeNode | null} root
 * @param {number} min
 * @param {number} max
 * @returns {boolean}
 */
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  const isValid = min < root.val && root.val < max;
  if (!isValid) return false;

  const left = isValidBST(root.left, min, root.val);
  const right = isValidBST(root.right, root.val, max);

  return left && right;
}

/**
 * @param {number} n
 * @returns {number}
 */
function pivotInteger(n) {
  let leftSum = 0,
    rightSum = 0,
    left = 1,
    right = n;

  while (left < right) {
    if (leftSum <= rightSum) leftSum += left++;
    else rightSum += right--;
  }

  return leftSum === rightSum ? left : -1;
}
console.log({ pivotInteger: pivotInteger(8) });

/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @returns {number[][]}
 */
function insert(intervals, newInterval) {
  const updatedIntervals = [];
  let idx = 0;

  while (idx < intervals.length && intervals[idx][1] < newInterval[0]) {
    updatedIntervals.push(intervals[idx]);
    idx++;
  }

  while (idx < intervals.length && newInterval[1] >= intervals[idx][0]) {
    newInterval[0] = Math.min(newInterval[0], intervals[idx][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[idx][1]);
    idx++;
  }
  updatedIntervals.push(newInterval);

  while (idx < intervals.length) {
    updatedIntervals.push(intervals[idx]);
    idx++;
  }

  return updatedIntervals;
}
console.log({
  insert: insert(
    [
      [1, 3],
      [6, 9],
    ],
    [2, 5],
  ),
});

/**
 * @param {number} n
 * @returns {number}
 */
function integerBreak(n) {
  if (n < 4) return n - 1;

  const threes = Math.floor(n / 3),
    remainder = n % 3;

  if (remainder === 1) return 3 ** (threes - 1) * 4;
  if (remainder === 2) return 3 ** threes * 2;

  return 3 ** threes;
}
console.log({ maxProduct: integerBreak(3) });

/**
 * @param {number[]} startedBlooming
 * @param {number} time
 * @returns {number}
 */
function startCount(startedBlooming, time) {
  let start = 0,
    end = startedBlooming.length;

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);

    if (startedBlooming[mid] <= time) {
      start = mid + 1;
    } else {
      end = mid;
    }
  }

  return start;
}

/**
 * @param {number[]} finishedBlooming
 * @param {number} time
 * @returns {number}
 */
function endCount(finishedBlooming, time) {
  let start = 0,
    end = finishedBlooming.length;

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);

    if (finishedBlooming[mid] < time) {
      start = mid + 1;
    } else {
      end = mid;
    }
  }

  return start;
}

/**
 * @param {number[][]} flowers
 * @param {number[]} people
 * @returns {number[]}
 */
function fullBloomFlowers(flowers, people) {
  const startedBlooming = [],
    finishedBlooming = [];

  for (const flower of flowers) {
    startedBlooming.push(flower[0]);
    finishedBlooming.push(flower[1]);
  }

  startedBlooming.sort((a, b) => a - b);
  finishedBlooming.sort((a, b) => a - b);

  return people.map(
    (time) =>
      startCount(startedBlooming, time) - endCount(finishedBlooming, time),
  );
}
console.log({
  fullBloomFlowers: fullBloomFlowers(
    [
      [1, 6],
      [3, 7],
      [9, 12],
      [4, 13],
    ],
    [2, 3, 7, 11],
  ),
});

class MountainArray {
  get(index) {}
  length() {}
}

/**
 * @param {MountainArray} arr
 * @returns {number}
 */
function getPeakIndex(arr) {
  let start = 1,
    end = arr.length() - 2;

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr.get(mid) > arr.get(mid + 1)) {
      end = mid;
    } else {
      start = mid + 1;
    }
  }

  return start;
}

/**
 * @param {MountainArray} arr
 * @param {number} endIndex
 * @param {number} target
 * @returns {number}
 */
function getMinIndex(arr, endIndex, target) {
  let start = 0,
    end = endIndex;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr.get(mid) === target) return mid;

    arr.get(mid) > target ? (end = mid - 1) : (start = mid + 1);
  }

  return -1;
}

/**
 * @param {MountainArray} arr
 * @param {number} startIndex
 * @param {number} target
 * @returns {number}
 */
function getMaxIndex(arr, startIndex, target) {
  let start = startIndex,
    end = arr.length() - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (arr.get(mid) === target) return mid;

    arr.get(mid) < target ? (end = mid - 1) : (start = mid + 1);
  }

  return -1;
}

/**
 * @param {number} target
 * @param {MountainArray} mountainArr
 * @returns {number}
 */
function findInMountainArray(target, mountainArr) {
  const peakIndex = getPeakIndex(mountainArr);

  const minIndex = getMinIndex(mountainArr, peakIndex, target);

  if (minIndex === -1) return getMaxIndex(mountainArr, peakIndex, target);
  return minIndex;
}

/**
 * @param {number[]} cost
 * @returns {number}
 */
function minCostClimbingStairs(cost) {
  for (let index = 2; index < cost.length; index++) {
    cost[index] += Math.min(cost[index - 1], cost[index - 2]);
  }

  return Math.min(cost[cost.length - 1], cost[cost.length - 2]);
}
console.log({ minCostClimbingStairs: minCostClimbingStairs([10, 15, 20]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function findDuplicates(nums) {
  const count = {},
    duplicates = [];

  for (const num of nums) {
    count[num] = (count[num] || 0) + 1;
    if (count[num] === 2) duplicates.push(num);
  }

  return duplicates;
}
console.log({ findDuplicates: findDuplicates([4, 3, 2, 7, 8, 2, 3, 1]) });

/**
 * @param {string} s
 * @param {string} t
 * @returns {boolean}
 */
function backspaceCompare(s, t) {
  let firstString = [],
    secondString = [];

  for (let index = 0; index < s.length; index++) {
    s[index] !== '#' ? firstString.push(s[index]) : firstString.pop();
  }

  for (let index = 0; index < t.length; index++) {
    t[index] !== '#' ? secondString.push(t[index]) : secondString.pop();
  }

  return firstString.join('') === secondString.join('');
}
console.log({ backspaceCompare: backspaceCompare('ab#c', 'ad#c') });

/**
 * @param {() => Promise<T>[]} functions
 * @returns {Promise<T[]>}
 */
async function promiseAll(functions) {
  return new Promise((resolve, reject) => {
    const res = new Array(functions.length).fill(null);

    let resolvedCount = 0;

    functions.forEach(async (fn, idx) => {
      try {
        const subResult = await fn();
        res[idx] = subResult;
        resolvedCount++;

        if (resolvedCount === functions.length) resolve(res);
      } catch (err) {
        reject(err);
      }
    });
  });
}
promiseAll([
  () => new Promise((resolve) => setTimeout(() => resolve(4), 50)),
  () => new Promise((resolve) => setTimeout(() => resolve(10), 150)),
  () => new Promise((resolve) => setTimeout(() => resolve(16), 100)),
]).then((res) => console.log({ res }));

/**
 * @param {number[]} pref
 * @returns {number[]}
 */
function findArray(pref) {
  const length = pref.length;

  for (let i = length - 1; i > 0; i--) {
    pref[i] ^= pref[i - 1];
  }

  return pref;
}
console.log({ prefixXOR: findArray([5, 2, 0, 3, 1]) });

class ArrayWrapper {
  constructor(nums) {
    this.nums = nums;
  }

  valueOf() {
    return this.nums.length ? this.nums.reduce((curr, next) => curr + next) : 0;
  }

  toString() {
    return `[${this.nums.join(',')}]`;
  }
}

/**
 * @param {number[]} target
 * @param {number} n
 * @returns {string[]}
 */
function buildArray(target, n) {
  const operations = [];
  let targetIndex = 0;

  for (let index = 1; index <= n; index++) {
    if (target[targetIndex] === index) {
      operations.push('Push');
      targetIndex++;
    } else {
      operations.push('Push', 'Pop');
    }

    if (targetIndex === target.length) break;
  }

  return operations;
}
console.log({ arrayOperations: buildArray([1, 2], 4) });

/**
 * @param {string} s
 * @returns {boolean}
 */
function isValid(s) {
  const parenthesesStack = [];

  for (let index = 0; index < s.length; index++) {
    if (s[index] === '(' || s[index] === '{' || s[index] === '[') {
      parenthesesStack.push(s[index]);
    } else if (
      s[index] === ')' &&
      parenthesesStack[parenthesesStack.length - 1] === '('
    ) {
      parenthesesStack.pop();
    } else if (
      s[index] === '}' &&
      parenthesesStack[parenthesesStack.length - 1] === '{'
    ) {
      parenthesesStack.pop();
    } else if (
      s[index] === ']' &&
      parenthesesStack[parenthesesStack.length - 1] === '['
    ) {
      parenthesesStack.pop();
    } else {
      return false;
    }
  }

  return parenthesesStack.length === 0;
}
console.log({ validParentheses: isValid('()') });

/**
 * @param {number} n
 * @param {number[]} left
 * @param {number[]} right
 * @returns {number}
 */
function getLastMoment(n, left, right) {
  let ans = 0;

  for (let index = 0; index < left.length; index++) {
    ans = Math.max(ans, left[index]);
  }

  for (let index = 0; index < right.length; index++) {
    ans = Math.max(ans, n - right[index]);
  }

  return ans;
}
console.log({ lastMoment: getLastMoment(5, [3, 4], [2]) });

/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */
function getWinner(arr, k) {
  let maxElement = arr[0];

  for (let i = 1; i < arr.length; i++) {
    maxElement = Math.max(maxElement, arr[i]);
  }

  let curr = arr[0],
    winStreak = 0;

  for (let i = 1; i < arr.length; i++) {
    const opponent = arr[i];

    if (curr > opponent) {
      winStreak++;
    } else {
      curr = opponent;
      winStreak = 1;
    }

    if (winStreak === k || curr === maxElement) return curr;
  }

  return -1;
}
console.log({ winner: getWinner([3, 2, 1], 10) });

class SeatManager {
  constructor(n) {
    this.seatState = Array(n).fill(1);
  }

  reserve() {
    for (let i = 0; i < this.seatState.length; i++) {
      if (this.seatState[i] === 1) {
        this.seatState[i] = 0;
        return i + 1;
      }
    }
  }

  unreserve(seatNumber) {
    this.seatState[seatNumber - 1] = 1;
  }
}

/**
 * @param {number[]} dist
 * @param {number[]} speed
 * @returns {number}
 */
function eliminateMaximum(dist, speed) {
  let eliminatedCount = 0;
  const timeToArrive = new Array(dist.length);

  for (let index = 0; index < dist.length; index++) {
    timeToArrive[index] = dist[index] / speed[index];
  }

  timeToArrive.sort((a, b) => a - b);

  for (let index = 0; index < timeToArrive.length; index++) {
    if (timeToArrive[index] <= index) {
      break;
    }

    eliminatedCount++;
  }

  return eliminatedCount;
}
console.log({ eliminated: eliminateMaximum([1, 3, 4], [1, 1, 1]) });

/**
 * @param {number} sx
 * @param {number} sy
 * @param {number} fx
 * @param {number} fy
 * @param {number} t
 * @returns {number}
 */
function isReachableAtTime(sx, sy, fx, fy, t) {
  return sx === fx && sy === fy
    ? false
    : t >= Math.max(Math.abs(fx - sx), Math.abs(fy - sy));
}
console.log({ reachable: isReachableAtTime(2, 5, 7, 8, 6) });

class CustomStack {
  constructor(maxSize) {
    this.stack = [];
    this.stackSize = maxSize;
  }

  push(x) {
    if (this.stack.length < this.stackSize) this.stack.push(x);
  }

  pop() {
    return this.stack.length === 0 ? -1 : this.stack.pop();
  }

  increment(k, val) {
    const elementCount = Math.min(k, this.stack.length);

    for (let index = 0; index < elementCount; index++) {
      this.stack[index] += val;
    }
  }
}

/**
 * @param {string} s
 * @returns {number}
 */
function countHomogenous(s) {
  let ans = 0,
    currStreak = 0;
  const MOD = 1e9 + 7;

  for (let i = 0; i < s.length; i++) {
    if (i === 0 || s[i] === s[i - 1]) currStreak++;
    else currStreak = 1;
    ans = (ans + currStreak) % MOD;
  }

  return ans;
}
console.log({ homogenous: countHomogenous('aabbb') });

class MinStack {
  constructor() {
    this.stack = [];
    this.minValue = 0;
  }

  push(val) {
    if (this.stack.length === 0) {
      this.stack.push(val);
      this.minValue = val;
    } else {
      if (val < this.minValue) {
        this.stack.push(2 * val - this.minValue);
        this.minValue = val;
      } else {
        this.stack.push(val);
      }
    }
  }

  pop() {
    const currentNum = this.stack.pop();

    if (currentNum < this.minValue) {
      this.minValue = 2 * this.minValue - currentNum;
    }
  }

  top() {
    const currentNumber = this.stack[this.stack.length - 1];

    return currentNumber < this.minValue ? this.minValue : currentNumber;
  }

  getMin() {
    return this.minValue;
  }
}

/**
 * @param {number[]} arr
 * @returns {number}
 */
function maximumElementAfterDecrementingAndRearranging(arr) {
  let maxElement = 1;

  arr.sort((a, b) => a - b);

  for (let index = 1; index < arr.length; index++) {
    if (arr[index] >= maxElement + 1) {
      maxElement++;
    }
  }

  return maxElement;
}
console.log({
  max: maximumElementAfterDecrementingAndRearranging([2, 3, 4, 6, 6, 7]),
});

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number[]}
 */
function nextGreaterElement(nums1, nums2) {
  const [numIdx, stack] = [{}, []];
  const result = new Array(nums1.length).fill(-1);

  nums1.forEach((num, index) => (numIdx[num] = index));

  nums2.forEach((num) => {
    while (stack.length > 0 && stack[stack.length - 1] < num) {
      const poppedNum = stack.pop();
      const indexInNums1 = numIdx[poppedNum];
      if (indexInNums1 !== undefined) result[indexInNums1] = num;
    }
    stack.push(num);
  });

  return result;
}
console.log({ nextGt: nextGreaterElement([4, 5], [1, 2, 3, 4, 5]) });

/**
 * @param {number[]} numbers
 * @returns {number[]}
 */
function nextSmallerElements(numbers) {
  const s = [],
    ans = new Array(numbers.length).fill(-1);
  s.push(-1);

  for (let index = numbers.length - 1; index >= 0; index--) {
    const current = numbers[index];

    while (s[s.length - 1] !== -1 && numbers[s[s.length - 1]] >= current) {
      s.pop();
    }

    ans[index] = s[s.length - 1];
    s.push(index);
  }

  return ans;
}

/**
 * @param {number[]} numbers
 * @returns {number[]}
 */
function prevSmallerElements(numbers) {
  const s = [],
    ans = new Array(numbers.length).fill(-1);
  s.push(-1);

  for (let index = 0; index < numbers.length; index++) {
    const current = numbers[index];

    while (s[s.length - 1] !== -1 && numbers[s[s.length - 1]] >= current) {
      s.pop();
    }

    ans[index] = s[s.length - 1];
    s.push(index);
  }

  return ans;
}

/**
 * @param {number[]} heights
 * @returns {number}
 */
function largestRectangleArea(heights) {
  const next = nextSmallerElements(heights);
  const prev = prevSmallerElements(heights);

  let area = -Infinity;

  for (let index = 0; index < heights.length; index++) {
    const length = heights[index];

    if (next[index] === -1) {
      next[index] = heights.length;
    }

    const breadth = next[index] - prev[index] - 1;

    const newArea = length * breadth;
    area = Math.max(area, newArea);
  }

  return area;
}
console.log({ area: largestRectangleArea([2, 1, 5, 6, 2, 3]) });

/**
 * @param {string[][]} matrix
 * @returns {number[][]}
 */
function matrixInNumber(matrix) {
  const convertedMatrix = [...matrix];

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[0].length; j++) {
      convertedMatrix[i][j] = Number(matrix[i][j]);
    }
  }

  return convertedMatrix;
}

/**
 * @param {string[][]} matrix
 * @returns {number}
 */
function maximalRectangle(matrix) {
  const convertedMatrix = matrixInNumber(matrix);
  let largestArea = largestRectangleArea(convertedMatrix[0]);

  for (let i = 1; i < convertedMatrix.length; i++) {
    for (let j = 0; j < convertedMatrix[0].length; j++) {
      if (convertedMatrix[i][j] !== 0)
        convertedMatrix[i][j] =
          convertedMatrix[i][j] + convertedMatrix[i - 1][j];
      else convertedMatrix[i][j] = 0;
    }

    largestArea = Math.max(
      largestArea,
      largestRectangleArea(convertedMatrix[i]),
    );
  }

  return largestArea;
}
console.log({
  maxArea: maximalRectangle([
    ['1', '0', '1', '0', '0'],
    ['1', '0', '1', '1', '1'],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minPairSum(nums) {
  let maxSum = 0;
  nums.sort((a, b) => a - b);

  for (let i = 0; i < nums.length / 2; i++) {
    maxSum = Math.max(maxSum, nums[i] + nums[nums.length - 1 - i]);
  }

  return maxSum;
}
console.log({ maxSum: minPairSum([3, 5, 2, 3]) });

/**
 * @param {number} n
 * @returns {number}
 */
function arrangeCoins(n) {
  let start = 0,
    end = n;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);
    const completedRows = (mid / 2) * (mid + 1);

    completedRows <= n ? (start = mid + 1) : (end = mid - 1);
  }

  return end;
}
console.log({ arrangedCoins: arrangeCoins(8) });

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function countNodes(root) {
  if (!root) return 0;
  return countNodes(root.left) + countNodes(root.right) + 1;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function singleNonDuplicate(nums) {
  let start = 0,
    end = nums.length - 1;

  while (start <= end) {
    let mid = start + Math.floor((end - start) / 2);

    if (nums[mid - 1] === nums[mid]) mid = mid - 1;

    mid % 2 === 0 ? (start = mid + 2) : (end = mid - 1);
  }

  return nums[end];
}
console.log({ singleDigit: singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8]) });

class MyQueue {
  constructor() {
    this.values = [];
  }

  push(x) {
    this.values.push(x);
  }

  pop() {
    return this.values.shift();
  }

  peek() {
    return this.values[0];
  }

  empty() {
    return this.values.length === 0;
  }
}

/**
 * @param {number[]} height
 * @returns {number}
 */
function maxArea(height) {
  let left = 0,
    right = height.length - 1,
    area = 0;

  while (left < right) {
    const width = right - left;
    const minHeight = Math.min(height[left], height[right]);
    area = Math.max(width * minHeight, area);

    height[left] < height[right] ? left++ : right--;
  }

  return area;
}
console.log({ maxArea: maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]) });

/**
 * @param {number} n
 * @returns {number}
 */
function hammingWeight(n) {
  let numberOfOneBit = 0;

  while (n !== 0) {
    if (n & 1) numberOfOneBit++;
    n >>>= 1;
  }

  return numberOfOneBit;
}
console.log({ hammingWeight: hammingWeight(9) });

/**
 * @param {string[]} word1
 * @param {string[]} word2
 * @returns {boolean}
 */
function arrayStringsAreEqual(word1, word2) {
  return word1.join('') === word2.join('');
}
console.log({
  arrayStringsAreEqual: arrayStringsAreEqual(['ab', 'c'], ['a', 'bc']),
});

/**
 * @param {(...args: number[]) => void} fn
 * @param {number} t
 * @returns {(...args: number[]) => void}
 */
function debounce(fn, t) {
  let timeOutId;

  return function (...args) {
    clearTimeout(timeOutId);
    timeOutId = setTimeout(() => fn(...args), t);
  };
}
const sayHello = () => console.log('hello');
debounce(sayHello, 10000)();

/**
 * @param {string} chars
 * @returns {{ [key: string]: number }}
 */
function getCharCount(chars) {
  const charsCount = {};

  for (const char of chars) {
    charsCount[char] = (charsCount[char] || 0) + 1;
  }

  return charsCount;
}

/**
 * @param {{ [key: string]: number }} charCountInWord
 * @param {{ [key: string]: number }} charsCount
 * @returns {number}
 */
function getLetterCount(charCountInWord, charsCount) {
  let letterCount = 0;

  for (const char in charCountInWord) {
    if (charCountInWord[char] <= charsCount[char])
      letterCount += charCountInWord[char];
  }

  return letterCount;
}

/**
 * @param {string[]} words
 * @param {string} chars
 * @returns {number}
 */
function countCharacters(words, chars) {
  let possibleLength = 0;
  const charsCount = getCharCount(chars);

  for (const word of words) {
    const charCountInWord = getCharCount(word);
    const letterCount = getLetterCount(charCountInWord, charsCount);
    if (letterCount === word.length) possibleLength += letterCount;
  }

  return possibleLength;
}
console.log({
  countCharacters: countCharacters(['cat', 'bt', 'hat', 'tree'], 'atach'),
});

/**
 * @param {number[][]} points
 * @returns {number}
 */
function minTimeToVisitAllPoints(points) {
  let ans = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const currX = points[i][0];
    const currY = points[i][1];
    const targetX = points[i + 1][0];
    const targetY = points[i + 1][1];
    ans += Math.max(Math.abs(targetX - currX), Math.abs(targetY - currY));
  }

  return ans;
}
console.log({
  minTimeToVisitAllPoints: minTimeToVisitAllPoints([
    [1, 1],
    [3, 4],
    [-1, 0],
  ]),
});

/**
 * @param {string} num
 * @returns {string}
 */
function largestGoodInteger(num) {
  let result = '';

  for (let index = 0; index < num.length - 2; index++) {
    const firstDigit = num[index],
      secondDigit = num[index + 1],
      thirdDigit = num[index + 2];

    if (firstDigit === secondDigit && firstDigit === thirdDigit) {
      const possibleResult = `${firstDigit}${secondDigit}${thirdDigit}`;
      if (result === '' || result < possibleResult) result = possibleResult;
    }
  }

  return result;
}
console.log({ largestGoodInteger: largestGoodInteger('6777133339') });

Array.prototype.groupBy = function (fn) {
  const groupedArray = {};

  for (let i = 0; i < this.length; i++) {
    const value = fn(this[i]);
    if (!groupedArray[value]) groupedArray[value] = [];
    groupedArray[value].push(this[i]);
  }

  return groupedArray;
};

/**
 * @param {number} n
 * @returns {number}
 */
function numberOfMatches(n) {
  if (n === 1) return 0;

  let matchCount = Math.floor(n / 2);

  n % 2 === 0 ? (n /= 2) : (n = Math.floor(n / 2) + 1);

  matchCount += numberOfMatches(n);
  return matchCount;
}
console.log({ numberOfMatches: numberOfMatches(7) });

class MyCircularQueue {
  constructor(k) {
    this.size = k;
    this.circularQueue = [];
    this.front = this.rear = -1;
  }

  enQueue(value) {
    if (this.isFull()) return false;
    else if (this.isEmpty()) this.front = this.rear = 0;
    else if (this.rear === this.size - 1 && this.front !== 0) this.rear = 0;
    else this.rear++;

    this.circularQueue[this.rear] = value;
    return true;
  }

  deQueue() {
    if (this.isEmpty()) return false;

    this.circularQueue[this.front] = -1;

    if (this.front === this.rear) this.front = this.rear = -1;
    else if (this.front === this.size - 1) this.front = 0;
    else this.front++;

    return true;
  }

  Front() {
    return this.circularQueue[this.front] ?? -1;
  }

  Rear() {
    return this.circularQueue[this.rear] ?? -1;
  }

  isEmpty() {
    return this.front === -1 && this.rear === -1;
  }

  isFull() {
    return (
      (this.front === 0 && this.rear === this.size - 1) ||
      this.front - this.rear === 1
    );
  }
}

/**
 * @param {number} n
 * @returns {number}
 */
function totalMoney(n) {
  const NUMBER_OF_DAYS = 7;
  let weekCount = 0,
    moneySaved = 0;

  for (let num = 1; num <= n; num++) {
    if (num > NUMBER_OF_DAYS && num % NUMBER_OF_DAYS === 1) weekCount++;
    moneySaved += num - weekCount * (NUMBER_OF_DAYS - 1);
  }

  return moneySaved;
}
console.log({ totalMoney: totalMoney(4) });

/**
 * @param {string} num
 * @returns {string}
 */
function largestOddNumber(num) {
  for (let index = num.length - 1; index >= 0; index--) {
    if (parseInt(num[index]) % 2 !== 0) {
      return num.substring(0, index + 1);
    }
  }

  return '';
}
console.log({ largestOddNumber: largestOddNumber('1234567890') });

/**
 * @param {TreeNode | null} node
 * @param {number[]} values
 * @returns {number[]}
 */
function getInOrderValues(node, values) {
  if (!node) return values;

  getInOrderValues(node.left, values);
  values.push(node.val);
  getInOrderValues(node.right, values);

  return values;
}

/**
 * @param {TreeNode | null} root
 * @returns {number[]}
 */
function inorderTraversal(root) {
  return getInOrderValues(root, []);
}

/**
 * @param {TreeNode | null} node
 * @param {number[]} values
 * @returns {number[]}
 */
function getPreOrderValues(node, values) {
  if (!node) return values;

  values.push(node.val);
  getPreOrderValues(node.left, values);
  getPreOrderValues(node.right, values);

  return values;
}

/**
 * @param {TreeNode | null} root
 * @returns {number[]}
 */
function preorderTraversal(root) {
  return getPreOrderValues(root, []);
}

/**
 * @param {TreeNode | null} node
 * @param {number[]} values
 * @returns {number[]}
 */
function getPostOrderValues(node, values) {
  if (!node) return values;

  getPostOrderValues(node.left, values);
  getPostOrderValues(node.right, values);
  values.push(node.val);

  return values;
}

/**
 * @param {TreeNode | null} root
 * @returns {number[]}
 */
function postorderTraversal(root) {
  return getPostOrderValues(root, []);
}

/**
 * @param {number[][]} matrix
 * @returns {number[][]}
 */
function transpose(matrix) {
  const rotatedMatrix = [];

  for (let col = 0; col < matrix[0].length; col++) {
    rotatedMatrix[col] = [];

    for (let row = 0; row < matrix.length; row++) {
      rotatedMatrix[col][row] = matrix[row][col];
    }
  }

  return rotatedMatrix;
}
console.log({
  transpose: transpose([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]),
});

/**
 * @param {number[]} arr
 * @returns {number}
 */
function findSpecialInteger(arr) {
  const oneFourth = Math.min(Math.floor(arr.length / 4), arr.length - 1);

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === arr[i + oneFourth]) return arr[i];
  }
}
console.log({
  findSpecialInteger: findSpecialInteger([1, 2, 2, 6, 6, 6, 6, 7, 0]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxProduct(nums) {
  let left = 0,
    right = nums.length - 1,
    result = 0;

  while (left < right) {
    result = Math.max(result, (nums[left] - 1) * (nums[right] - 1));
    nums[left] < nums[right] ? left++ : right--;
  }

  return result;
}
console.log({ maxProduct: maxProduct([3, 4, 5, 2]) });

/**
 * @param {number[][]} mat
 * @returns {number}
 */
function numSpecial(mat) {
  const row = mat.length;
  const col = mat[0].length;
  let rowCounts = new Array(mat.length).fill(0);
  let colCounts = new Array(mat[0].length).fill(0);

  for (let x = 0; x < row; x++) {
    for (let y = 0; y < col; y++) {
      if (mat[x][y] === 1) {
        rowCounts[x] += 1;
        colCounts[y] += 1;
      }
    }
  }

  let result = 0;

  for (let x = 0; x < row; x++) {
    for (let y = 0; y < col; y++) {
      if (mat[x][y] === 1 && rowCounts[x] === 1 && colCounts[y] === 1) result++;
    }
  }

  return result;
}
console.log({
  numSpecial: numSpecial([
    [1, 0, 0],
    [0, 0, 1],
    [1, 0, 0],
  ]),
});

/**
 *
 * @param {string[][]} paths
 * @returns {string}
 */
function destCity(paths) {
  const values = {};

  for (const path of paths) {
    values[path[0]] = path[1];
  }

  for (const path of paths) {
    if (!values[path[1]]) return path[1];
  }
}
console.log({
  destCity: destCity([
    ['London', 'New York'],
    ['New York', 'Lima'],
    ['Lima', 'Sao Paulo'],
  ]),
});

/**
 * @param {string} s
 * @param {string} t
 * @returns {boolean}
 */
function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const charFrequency = {};

  for (const char of s) {
    charFrequency[char] = (charFrequency[char] || 0) + 1;
  }

  for (const char of t) {
    if (charFrequency[char]) charFrequency[char]--;
    else return false;
  }

  return true;
}
console.log({ isAnagram: isAnagram('anagram', 'nagaram') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxProductDifference(nums) {
  nums.sort((a, b) => a - b);

  const firstSmallestNum = nums[0],
    secondSmallestNum = nums[1];
  const firstLargestNum = nums[nums.length - 1],
    secondLargestNum = nums[nums.length - 2];

  return (
    firstLargestNum * secondLargestNum - firstSmallestNum * secondSmallestNum
  );
}
console.log({ maxProductDifference: maxProductDifference([5, 6, 2, 7, 4]) });

/**
 * @param {number[][]} img
 * @returns {number[][]}
 */
function imageSmoother(img) {
  // Save the dimensions of the image.
  const m = img.length;
  const n = img[0].length;

  // Create a new image of the same dimension as the input image.
  const smoothImg = new Array(m).fill(0).map(() => new Array(n).fill(0));

  // Iterate over the cells of the image.
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      // Initialize the sum and count
      let sum = 0;
      let count = 0;

      // Iterate over all plausible nine indices.
      for (let x = i - 1; x <= i + 1; x++) {
        for (let y = j - 1; y <= j + 1; y++) {
          // If the indices form valid neighbor
          if (0 <= x && x < m && 0 <= y && y < n) {
            sum += img[x][y];
            count += 1;
          }
        }
      }

      // Store the rounded down value in smoothImg[i][j].
      smoothImg[i][j] = Math.floor(sum / count);
    }
  }

  // Return the smooth image.
  return smoothImg;
}
console.log({
  imageSmoother: imageSmoother([
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ]),
});

/**
 * @param {number[]} prices
 * @param {number} money
 * @returns {number}
 */
function buyChoco(prices, money) {
  const [price1, price2] = prices.sort((a, b) => a - b);

  const amountRemaining = money - (price1 + price2);

  if (amountRemaining >= 0) return amountRemaining;
  return money;
}
console.log({ buyChoco: buyChoco([1, 2, 2], 3) });

/**
 * @param {number[][]} points
 * @returns {number}
 */
function maxWidthOfVerticalArea(points) {
  points.sort((a, b) => a[0] - b[0]);
  let maxWidth = 0;

  for (let idx = 0; idx < points.length; idx++) {
    const currentPoint = points[idx];

    if (idx + 1 < points.length) {
      const nextPoint = points[idx + 1];

      const maxDifference = Math.abs(currentPoint[0] - nextPoint[0]);

      if (maxWidth <= maxDifference) maxWidth = maxDifference;
    }
  }

  return maxWidth;
}
console.log({
  maxWidthOfVerticalArea: maxWidthOfVerticalArea([
    [8, 7],
    [9, 9],
    [7, 4],
    [9, 7],
  ]),
});

/**
 * @param {string} s
 * @returns {number}
 */
function maxScore(s) {
  let score = s[0] === '0' ? 1 : 0;

  for (let i = 1; i < s.length; i++) {
    if (s[i] === '1') score++;
  }

  let maxScore = score;

  for (let i = 1; i < s.length - 1; i++) {
    s[i] === '1' ? score-- : score++;
    maxScore = Math.max(maxScore, score);
  }

  return maxScore;
}
console.log({ maxScore: maxScore('011101') });

/**
 * @param {string} path
 * @returns {boolean}
 */
function isPathCrossing(path) {
  const currentLocation = [0, 0],
    origin = new Set(['0,0']);

  for (let idx = 0; idx < path.length; idx++) {
    const point = path[idx];

    switch (point) {
      case 'N':
        currentLocation[1] += 1;
        break;
      case 'S':
        currentLocation[1] -= 1;
        break;
      case 'E':
        currentLocation[0] += 1;
        break;
      default:
        currentLocation[0] -= 1;
        break;
    }

    if (origin.has(currentLocation.toString())) return true;
    origin.add(currentLocation.toString());
  }

  return false;
}
console.log({ isPathCrossing: isPathCrossing('NES') });

/**
 * @param {string} s
 * @returns {number}
 */
function minOperations(s) {
  let forOne = 0,
    forZero = 0;

  for (let idx = 0; idx < s.length; idx++) {
    const char = s[idx];

    if (idx % 2 === 0) char === '0' ? forOne++ : forZero++;
    else char === '1' ? forOne++ : forZero++;
  }

  return Math.min(forOne, forZero);
}
console.log({ minOperations: minOperations('0100') });

/**
 * @param {string} password
 * @returns {boolean}
 */
function strongPasswordCheckerII(password) {
  if (password.length < 8) return false;

  const passwordChecks = {
    lowerCase: false,
    upperCase: false,
    oneDigit: false,
    specialCharacter: false,
    adjacentCharacters: false,
  };

  for (let idx = 0; idx < password.length; idx++) {
    const char = password[idx],
      charCode = char.charCodeAt(0),
      charToNum = Number(char);

    if (!passwordChecks.lowerCase && charCode >= 97 && charCode <= 122)
      passwordChecks.lowerCase = true;

    if (!passwordChecks.upperCase && charCode >= 65 && charCode <= 90)
      passwordChecks.upperCase = true;

    if (charToNum >= 0 && charToNum <= 9) passwordChecks.oneDigit = true;

    const nextChar = password[idx + 1];
    if (nextChar)
      if (!passwordChecks.adjacentCharacters && char === nextChar)
        passwordChecks.adjacentCharacters = true;

    if (
      !passwordChecks.specialCharacter &&
      ((charCode >= 33 && charCode <= 45) || charCode === 64 || charCode === 94)
    )
      passwordChecks.specialCharacter = true;
  }

  return (
    passwordChecks.lowerCase &&
    passwordChecks.upperCase &&
    passwordChecks.oneDigit &&
    passwordChecks.specialCharacter &&
    !passwordChecks.adjacentCharacters
  );
}
console.log({
  strongPasswordCheckerII: strongPasswordCheckerII('IloveLe3tcode!'),
});

/**
 * @param {string[]} words
 * @returns {boolean}
 */
function makeEqual(words) {
  const charCount = {};

  for (const word of words) {
    for (const char of word) {
      charCount[char] = (charCount[char] || 0) + 1;
    }
  }

  for (const char in charCount) {
    if (charCount[char] % words.length !== 0) return false;
  }

  return true;
}
console.log({ makeEqual: makeEqual(['abc', 'aabc', 'bc']) });

/**
 * @param {string} s
 * @returns {number}
 */
function maxLengthBetweenEqualCharacters(s) {
  let largestSubStringLength = -1;
  const charIndex = {};

  for (let idx = 0; idx < s.length; idx++) {
    const char = s[idx];

    if (charIndex[char]) charIndex[char].push(idx);
    else charIndex[char] = [idx];
  }

  for (const char in charIndex) {
    const length = charIndex[char].length;

    if (length > 1) {
      const firstIndex = charIndex[char][0],
        lastIndex = charIndex[char][length - 1];
      const currentSubStringLength = Math.abs(firstIndex - lastIndex + 1);
      largestSubStringLength = Math.max(
        largestSubStringLength,
        currentSubStringLength,
      );
    }
  }

  return largestSubStringLength;
}
console.log({
  maxLengthBetweenEqualCharacters: maxLengthBetweenEqualCharacters('cbzxy'),
});

/**
 * @param {number[]} arr
 * @returns {number[]}
 */
function mergeSort(arr) {
  if (arr.length < 2) return arr;

  const mid = Math.floor(arr.length / 2);
  const subLeft = mergeSort(arr.slice(0, mid));
  const subRight = mergeSort(arr.slice(mid));

  return mergeArr(subLeft, subRight);
}

/**
 * @param {number[]} a
 * @param {number[]} b
 * @returns {number[]}
 */
function mergeArr(a, b) {
  const result = [];

  while (a.length && b.length) result.push(a[0] < b[0] ? a.shift() : b.shift());

  return result.concat(a.length ? a : b);
}

/**
 * @param {number[]} heights
 * @returns {number}
 */
function heightChecker(heights) {
  let indicesDiff = 0;
  const sortedHeights = mergeSort(heights);

  for (let idx = 0; idx < heights.length; idx++) {
    if (heights[idx] !== sortedHeights[idx]) indicesDiff++;
  }

  return indicesDiff;
}
console.log({ heightChecker: heightChecker([1, 1, 4, 2, 1, 3]) });

/**
 * @param {number[]} g
 * @param {number[]} s
 * @returns {number}
 */
function findContentChildren(g, s) {
  let contentChildren = 0,
    cookieIndex = 0;
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);

  while (cookieIndex < s.length && contentChildren < g.length) {
    if (s[cookieIndex] >= g[contentChildren]) contentChildren++;
    cookieIndex++;
  }

  return contentChildren;
}
console.log({ findContentChildren: findContentChildren([1, 2, 3], [1, 1]) });

/**
 * @param {number[]} nums
 * @returns {number[][]}
 */
function findMatrix(nums) {
  const numCount = {},
    resultMatrix = [];

  for (const num of nums) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (const num in numCount) {
    const numValue = numCount[num];
    let index = 0;

    while (index < numValue) {
      if (resultMatrix[index]) resultMatrix[index].push(parseInt(num));
      else resultMatrix.push([parseInt(num)]);
      index++;
    }
  }

  return resultMatrix;
}
console.log({ findMatrix: findMatrix([1, 3, 4, 1, 2, 3, 1]) });

/**
 * @param {string[]} bank
 * @returns {number}
 */
function numberOfBeams(bank) {
  let totalBeams = 0,
    prevRow = 0;

  for (let idx = 0; idx < bank.length; idx++) {
    const row = bank[idx];
    let numberOfBeams = 0;

    for (const position of row) {
      if (position === '1') numberOfBeams++;
    }

    if (numberOfBeams !== 0) {
      totalBeams += prevRow * numberOfBeams;
      prevRow = numberOfBeams;
    }
  }

  return totalBeams;
}
console.log({
  totalBeams: numberOfBeams(['011001', '000000', '010100', '001000']),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minOperationsToMakeArrayEmpty(nums) {
  let operationCount = 0;
  const numCount = {};

  for (const num of nums) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (const num in numCount) {
    const count = numCount[num];

    if (count === 1) return -1;

    operationCount += Math.ceil(count / 3);
  }

  return operationCount;
}
console.log({
  minOperations: minOperationsToMakeArrayEmpty([2, 3, 3, 2, 2, 4, 2, 3, 4]),
});

/**
 * @param {number[]} values
 * @param {number} low
 * @param {number} high
 * @returns {number}
 */
function getRangeSum(values, low, high) {
  let sum = 0;

  for (const value of values) {
    if (value >= low && value <= high) sum += value;
  }

  return sum;
}

/**
 * @param {TreeNode | null} root
 * @param {number} low
 * @param {number} high
 * @returns {number}
 * @borrows Used `getInOrderValues` method to generate the nodeValues
 */
function rangeSumBST(root, low, high) {
  const nodeValues = getInOrderValues(root, []);

  return getRangeSum(nodeValues, low, high);
}

/**
 * @param {TreeNode | null} node
 * @param {number[]} values
 * @returns {void}
 */
function getInOrderValues2(node, values) {
  if (!node) return;

  getInOrderValues2(node.left, values);
  if (!node.left && !node.right) values.push(node.val);
  getInOrderValues2(node.right, values);
}

/**
 * @param {TreeNode | null} root1
 * @param {TreeNode | null} root2
 * @returns {boolean}
 */
function leafSimilar(root1, root2) {
  const root1Values = [];
  const root2Values = [];

  getInOrderValues2(root1, root1Values);
  getInOrderValues2(root2, root2Values);

  if (root1Values.length !== root2Values.length) return false;

  for (let idx = 0; idx < root1Values.length; idx++) {
    if (root1Values[idx] !== root2Values[idx]) return false;
  }

  return true;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function maxDepth(root) {
  if (!root) return 0;

  const left = maxDepth(root.left);
  const right = maxDepth(root.right);
  const treeHeight = Math.max(left, right) + 1;

  return treeHeight;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function diameterOfBinaryTree(root) {
  let maxDiameter = 0;

  /**
   * @param {TreeNode | null} root
   * @returns {number}
   */
  function maxDepth(root) {
    if (!root) return 0;

    const left = maxDepth(root.left);
    const right = maxDepth(root.right);
    const currentDiameter = left + right;

    maxDiameter = Math.max(currentDiameter, maxDiameter);

    return Math.max(left + 1, right + 1);
  }

  maxDepth(root);
  return maxDiameter;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function maxAncestorDiff(root) {
  if (!root) return 0;

  let result = 0;

  /**
   * @param {TreeNode | null} node
   * @param {number} min
   * @param {number} max
   * @returns {void}
   */
  function findDifference(node, min, max) {
    if (!node) return;

    result = Math.max(
      result,
      Math.max(Math.abs(min - node.val), Math.abs(max - node.val)),
    );

    min = Math.min(min, node.val);
    max = Math.max(max, node.val);

    findDifference(node.left, min, max);
    findDifference(node.right, min, max);
  }

  findDifference(root, root.val, root.val);
  return result;
}

/**
 * @param {string} char
 * @returns {boolean}
 */
function isVowel(char) {
  if (
    char === 'a' ||
    char === 'e' ||
    char === 'i' ||
    char === 'o' ||
    char === 'u'
  )
    return true;
  return false;
}

/**
 * @param {string} s
 * @returns {boolean}
 */
function halvesAreAlike(s) {
  let vowelCount = 0,
    start = 0,
    end = s.length - 1;

  while (start < end) {
    if (isVowel(s[start++].toLowerCase())) vowelCount++;
    if (isVowel(s[end--].toLowerCase())) vowelCount--;
  }

  return vowelCount === 0;
}
console.log({ halvesAreAlike: halvesAreAlike('book') });

/**
 * @param {string} s
 * @param {string} t
 * @returns {number}
 */
function minSteps(s, t) {
  let stepsCount = 0;
  const initCount = new Array(26).fill(0),
    charCountInS = {},
    charCountInT = {};

  for (const char of s) {
    charCountInS[char] = (charCountInS[char] || 0) + 1;
  }

  for (const char of t) {
    charCountInT[char] = (charCountInT[char] || 0) + 1;
  }

  for (const char in charCountInT) {
    if (charCountInS[char]) {
      if (charCountInT[char] > charCountInS[char]) {
        stepsCount += charCountInT[char] - charCountInS[char];
      }
    } else {
      const charCode = char.charCodeAt(0) - 97;
      stepsCount += charCountInT[char] - initCount[charCode];
    }
  }

  return stepsCount;
}
console.log({ minSteps: minSteps('leetcode', 'practice') });

/**
 * @param {string} word1
 * @param {string} word2
 * @returns {boolean}
 */
function closeStrings(word1, word2) {
  if (word1.length !== word2.length) return false;

  const charsFreqInWord1 = new Array(26).fill(0),
    charsFreqInWord2 = new Array(26).fill(0);

  for (let i = 0; i < word1.length; i++) {
    charsFreqInWord1[word1.charCodeAt(i) - 97]++;
    charsFreqInWord2[word2.charCodeAt(i) - 97]++;
  }

  const charCount = {};

  for (let i = 0; i < 26; i++) {
    const charFreqInWord1 = charsFreqInWord1[i],
      charFreqInWord2 = charsFreqInWord2[i];

    if (
      (!charFreqInWord1 || !charFreqInWord2) &&
      charFreqInWord1 !== charFreqInWord2
    )
      return false;

    charCount[charFreqInWord1] = (charCount[charFreqInWord1] || 0) + 1;
    charCount[charFreqInWord2] = (charCount[charFreqInWord2] || 0) - 1;
  }

  for (const char in charCount) {
    if (charCount[char]) return false;
  }

  return true;
}
console.log({ closeStrings: closeStrings('abc', 'bca') });

/**
 * @param {TreeNode | null} root
 * @returns {boolean}
 */
function isBalanced(root) {
  /**
   * @param {TreeNode | null} root
   * @returns {[boolean, number]}
   */
  function maxDepth(root) {
    if (!root) return [true, 0];

    const [isLeftTreeBalanced, leftTreeHeight] = maxDepth(root.left);
    const [isRightTreeBalanced, rightTreeHeight] = maxDepth(root.right);
    const isTreeBalanced =
      isLeftTreeBalanced &&
      isRightTreeBalanced &&
      Math.abs(leftTreeHeight - rightTreeHeight) <= 1;

    return [isTreeBalanced, 1 + Math.max(leftTreeHeight, rightTreeHeight)];
  }

  return maxDepth(root)[0];
}

/**
 * @param {TreeNode | null} p
 * @param {TreeNode | null} q
 * @returns {boolean}
 */
function isSameTree(p, q) {
  if (!p && !q) return true;
  if ((!p && q) || (!q && p)) return false;

  const left = isSameTree(p.left, q.left);
  const valueSame = p.val === q.val;
  const right = isSameTree(p.right, q.right);

  return left && right && valueSame;
}

/**
 * @param {number[][]} matches
 * @returns {number[][]}
 */
function findWinners(matches) {
  const playerLostCount = {},
    result = [[], []];

  for (const match of matches) {
    playerLostCount[match[1]] = (playerLostCount[match[1]] || 0) + 1;
  }

  for (const match of matches) {
    if (!playerLostCount[match[0]]) {
      if (!result[0].includes(match[0])) result[0].push(match[0]);
    }
  }

  for (const count in playerLostCount) {
    if (playerLostCount[count] === 1) result[1].push(parseInt(count));
  }

  result[0].sort((a, b) => a - b);
  result[1].sort((a, b) => a - b);
  return result;
}
console.log({
  findWinners: findWinners([
    [1, 3],
    [2, 3],
    [3, 6],
    [5, 6],
    [5, 7],
    [4, 5],
    [4, 8],
    [4, 9],
    [10, 4],
    [10, 9],
  ]),
});

class RandomizedSet {
  constructor() {
    this.valMap = {};
    this.valList = [];
  }

  insert(val) {
    if (!isNaN(this.valMap[val])) return false;
    this.valMap[val] = this.valList.length;
    this.valList.push(val);
    return true;
  }

  remove(val) {
    if (isNaN(this.valMap[val])) return false;

    const index = this.valMap[val];
    const lastVal = this.valList[this.valList.length - 1];
    this.valMap[lastVal] = index;
    this.valList[index] = lastVal;
    delete this.valMap[val];
    this.valList.pop();
    return true;
  }

  getRandom() {
    return this.valList[Math.floor(Math.random() * this.valList.length)];
  }
}

/**
 * @param {TreeNode | null} root
 * @returns {number[][]}
 */
function zigzagLevelOrder(root) {
  const result = [];
  if (!root) return result;

  const currentQueue = [root];

  let leftToRight = true;

  while (currentQueue.length) {
    const size = currentQueue.length;
    const currentRow = [];

    for (let idx = 0; idx < size; idx++) {
      const frontNode = currentQueue.shift();
      const index = leftToRight ? idx : size - idx - 1;
      currentRow[index] = frontNode.val;

      if (frontNode.left) currentQueue.push(frontNode.left);

      if (frontNode.right) currentQueue.push(frontNode.right);
    }

    leftToRight = !leftToRight;
    result.push(currentRow);
  }

  return result;
}

/**
 * @param {number} n
 * @returns {number}
 */
function climbStairs(n) {
  return n <= 3 ? n : 2 * climbStairs(n - 2) + climbStairs(n - 3);
}
console.log({ climbStairs: climbStairs(10) });

/**
 * @param {TreeNode | null} root
 * @returns {TreeNode | null}
 */
function invertTree(root) {
  if (!root) return;

  const temp = root.left;
  root.left = root.right;
  root.right = temp;

  invertTree(root.left);
  invertTree(root.right);
  return root;
}

/**
 * @param {number[]} prices
 * @returns {number}
 */
function maxProfit(prices) {
  let buyingPrice = Infinity,
    maxProfit = 0;

  for (let idx = 0; idx < prices.length; idx++) {
    const currentPrice = prices[idx];
    if (buyingPrice > currentPrice) {
      buyingPrice = currentPrice;

      for (let possibleIdx = idx; possibleIdx < prices.length; possibleIdx++) {
        const currentPrice = prices[possibleIdx];
        maxProfit = Math.max(maxProfit, currentPrice - buyingPrice);
      }
    }
  }

  return maxProfit;
}
console.log({ maxProfit: maxProfit([2, 4, 1]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function findErrorNums(nums) {
  const result = [],
    numCount = {};

  for (const num of nums) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (let idx = 1; idx < nums.length + 1; idx++) {
    if (!numCount[idx]) result[1] = idx;
    if (numCount[idx] === 2) result[0] = idx;
  }

  return result;
}
console.log({ findErrorNums: findErrorNums([1, 2, 2, 4]) });

/**
 * @param {number[]} temperatures
 * @returns {number[]}
 */
function dailyTemperatures(temperatures) {
  const minDays = new Array(temperatures.length).fill(0),
    stack = [];

  if (temperatures.length <= 1) return minDays;

  for (let idx = 0; idx < temperatures.length; idx++) {
    while (temperatures[stack[stack.length - 1]] < temperatures[idx]) {
      const top = stack.pop();
      minDays[top] = idx - top;
    }

    stack.push(idx);
  }

  return minDays;
}
console.log({
  dailyTemperatures: dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number[][]}
 */
function divideArray(nums, k) {
  nums.sort((a, b) => a - b);

  const ans = [];

  for (let i = 0; i < nums.length; i += 3) {
    if (nums[i + 2] - nums[i] > k) return [];
    ans.push([nums[i], nums[i + 1], nums[i + 2]]);
  }

  return ans;
}
console.log({ divideArray: divideArray([1, 3, 4, 8, 7, 9, 3, 5, 1], 2) });

/**
 * @param {number} low
 * @param {number} high
 * @returns {number[]}
 */
function sequentialDigits(low, high) {
  const possibleNos = [],
    digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  let index = 0;

  while (index < digits.length) {
    const digit = digits[index++];

    if (digit > high) continue;
    if (low <= digit && digit <= high) possibleNos.push(digit);

    const ones = digit % 10;
    if (ones < 9) digits.push(digit * 10 + (ones + 1));
  }

  return possibleNos;
}
console.log({ sequentialDigits: sequentialDigits(100, 300) });

/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */
function maxSumAfterPartitioning(arr, k) {
  const cache = {};

  function dfs(i) {
    if (i >= arr.length) return 0;
    if (i in cache) return cache[i];

    let currentMax = 0,
      result = 0;

    for (let j = i; j < Math.min(arr.length, i + k); j++) {
      currentMax = Math.max(currentMax, arr[j]);
      const windowSize = j - i + 1;
      result = Math.max(result, dfs(j + 1) + currentMax * windowSize);
    }

    cache[i] = result;
    return result;
  }

  return dfs(0);
}
console.log({
  maxSumAfterPartitioning: maxSumAfterPartitioning([
    [1, 15, 7, 9, 2, 5, 10],
    3,
  ]),
});

/**
 * @param {string} s
 * @returns {number}
 */
function firstUniqChar(s) {
  const charCount = {};

  for (const char of s) {
    charCount[char] = (charCount[char] || 0) + 1;
  }

  for (let idx = 0; idx < s.length; idx++) {
    const char = s[idx];
    if (charCount[char] === 1) return idx;
  }

  return -1;
}
console.log({ firstUniqChar: firstUniqChar('leetcode') });

/**
 * @param {string[]} strs
 * @returns {string[][]}
 */
function groupAnagrams(strs) {
  const result = {};

  for (const str of strs) {
    const charCount = new Array(26).fill(0);

    for (const char of str) {
      charCount[char.charCodeAt(0) - 'a'.charCodeAt(0)]++;
    }

    const countStr = charCount.toString();
    if (!result[countStr]) result[countStr] = [];
    result[countStr].push(str);
  }

  return Object.values(result);
}
console.log({
  groupAnagrams: groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']),
});

/**
 * @param {string} char
 * @returns {boolean}
 */
function validChar(char) {
  return (
    (char >= 'a' && char <= 'z') ||
    (char >= 'A' && char <= 'Z') ||
    (char >= '0' && char <= '9')
  );
}

/**
 * @param {string} char
 * @returns {string}
 */
function toLowerCase(char) {
  if ((char >= 'a' && char <= 'z') || (char >= '0' && char <= '9')) {
    return char;
  } else {
    return String.fromCharCode(char.charCodeAt(0) + 32);
  }
}

/**
 * @param {string} str
 * @returns {boolean}
 */
function checkPalindrome(str) {
  let start = 0,
    end = str.length - 1;

  while (start <= end) {
    if (str[start] !== str[end]) {
      return false;
    } else {
      start++;
      end--;
    }
  }

  return true;
}

/**
 * @param {string} s
 * @returns {boolean}
 */
function isStrPalindrome(s) {
  let tempString = [];

  for (let i = 0; i < s.length; i++) {
    if (validChar(s[i])) tempString.push(toLowerCase(s[i]));
  }

  return checkPalindrome(tempString.join(''));
}
console.log({
  isStrPalindrome: isStrPalindrome('A man, a plan, a canal: Panama'),
});

/**
 * @param {string} words
 * @returns {string}
 */
function firstPalindrome(words) {
  for (const word of words) {
    if (checkPalindrome(word)) return word;
  }

  return '';
}
console.log({
  firstPalindrome: firstPalindrome(['abc', 'car', 'ada', 'racecar', 'cool']),
});

/**
 * @param {string} num1
 * @param {string} num2
 * @returns {string}
 */
function addStrings(num1, num2) {
  let num1Length = num1.length - 1,
    num2Length = num2.length - 1,
    result = [],
    carry = 0;

  while (num1Length >= 0 || num2Length >= 0 || carry > 0) {
    const firstDigit = +num1[num1Length--] || 0,
      secondDigit = +num2[num2Length--] || 0;
    let sum = firstDigit + secondDigit + carry;
    carry = Math.floor(sum / 10);

    if (sum >= 10) sum %= 10;

    result.unshift(sum);
  }

  return result.join('');
}
console.log({ addStrings: addStrings('1', '9') });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function rearrangeArray(nums) {
  const rearrangedNums = [];
  let posIndex = 0,
    negIndex = 1;

  for (const num of nums) {
    if (num > 0) {
      rearrangedNums[posIndex] = num;
      posIndex += 2;
    } else {
      rearrangedNums[negIndex] = num;
      negIndex += 2;
    }
  }

  return rearrangedNums;
}
console.log({ rearrangeArray: rearrangeArray([3, 1, -2, -5, 2, -4]) });

/**
 * @param {number} n
 * @returns {string[]}
 */
function fizzBuzz(n) {
  const answer = [];

  for (let idx = 1; idx <= n; idx++) {
    if (idx % 3 === 0 && idx % 5 === 0) answer.push('FizzBuzz');
    else if (idx % 3 === 0) answer.push('Fizz');
    else if (idx % 5 === 0) answer.push('Buzz');
    else answer.push(`${idx}`);
  }

  return answer;
}
console.log({ fizzBuzz: fizzBuzz(3) });

/**
 * @param {string} num1
 * @param {string} num2
 * @returns {string}
 */
function addBinary(num1, num2) {
  let num1Length = num1.length - 1,
    num2Length = num2.length - 1,
    result = [],
    carry = 0;

  while (num1Length >= 0 || num2Length >= 0 || carry > 0) {
    const firstDigit = +num1[num1Length--] || 0,
      secondDigit = +num2[num2Length--] || 0;
    let sum = firstDigit + secondDigit + carry;
    carry = Math.floor(sum / 2);

    if (sum >= 2) sum %= 2;

    result.unshift(sum);
  }

  return result.join('');
}
console.log({ addBinary: addBinary('11', '1') });

/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */
function findLeastNumOfUniqueInts(arr, k) {
  // Create a map to store the frequency of each number.
  const freqMap = new Map();

  for (const num of arr) {
    freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }

  // Convert the map to an array of [number, frequency] pairs
  const freqArray = [...freqMap.entries()];

  // Sort the array in ascending order of frequency
  freqArray.sort((a, b) => a[1] - b[1]);

  // Initialize a variable to count the number of unique integers with the current
  // lowest frequency.
  let count = 0;

  // Remove elements from the array until k is reached.
  while (k > 0 && freqArray.length > 0) {
    const [, freq] = freqArray[0];

    if (k >= freq) {
      k -= freq;
      count++;
    } else break;
    freqArray.shift();
  }

  // If k is a non-negative, return the size of the freqMap minus the updated count variable.
  // frequency.
  if (k >= 0) return freqMap.size - count;

  // If we removed all elements from the array and still didn't reach k, return 0.
  return 0;
}
console.log({
  findLeastNumOfUniqueInts: findLeastNumOfUniqueInts([5, 5, 4], 1),
});

/**
 * @param {TreeNode | null} root
 * @param {number[]} nodes
 * @param {number} level
 * @returns {number[]}
 */
function solve(root, nodes, level) {
  if (!root) return nodes;

  if (level === nodes.length) nodes.push(root.val);

  solve(root.right, nodes, level + 1);
  solve(root.left, nodes, level + 1);

  return nodes;
}

/**
 * @param {TreeNode | null} root
 * @returns {number[]}
 */
function rightSideView(root) {
  return solve(root, [], 0);
}

/**
 * @param {TreeNode | null} root
 * @returns {number[][]}
 */
function levelOrder(root) {
  const nodeVals = [],
    nodesQueue = [];

  if (!root) return nodeVals;
  nodesQueue.push(root);

  while (nodesQueue.length) {
    const size = nodesQueue.length,
      currentRow = [];

    for (let idx = 0; idx < size; idx++) {
      const node = nodesQueue.shift();
      currentRow[idx] = node.val;

      if (node.left) nodesQueue.push(node.left);
      if (node.right) nodesQueue.push(node.right);
    }

    nodeVals.push(currentRow);
  }

  return nodeVals;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function sumOfLeftLeaves(root) {
  let sum = 0;

  /**
   * @param {TreeNode | null} root
   * @param {boolean} isLeft
   * @returns {void}
   */
  function solve(root, isLeft) {
    if (!root) return;
    if (!root.left && !root.right && isLeft) sum += root.val;

    solve(root.left, true);
    solve(root.right, false);
  }

  solve(root, false);
  return sum;
}

/**
 * @param {TreeNode | null} root
 * @param {number} targetSum
 * @returns {boolean}
 */
function hasPathSum(root, targetSum) {
  if (!root) return false;

  /**
   * @param {TreeNode | null} node
   * @param {number} currentSum
   * @returns {boolean}
   */
  function checkPathSum(node, currentSum) {
    if (!node) return false;

    // Check if it's a leaf node and if the path sum equals the target sum
    if (!node.left && !node.right && currentSum + node.val === targetSum)
      return true;

    // Recursively check the left and right subtrees
    return (
      checkPathSum(node.left, currentSum + node.val) ||
      checkPathSum(node.right, currentSum + node.val)
    );
  }

  return checkPathSum(root, 0);
}

/**
 * @param {number} left
 * @param {number} right
 * @returns {number}
 */
function rangeBitwiseAnd(left, right) {
  while (right > left) {
    right &= right - 1;
  }
  return right;
}
console.log({ rangeBitwiseAnd: rangeBitwiseAnd(5, 7) });

/**
 * @param {number} n
 * @param {number[][]} trust
 * @returns {number}
 */
function findJudge(n, trust) {
  const inDegree = new Array(n + 1).fill(0),
    outDegree = new Array(n + 1).fill(0);

  for (const [a, b] of trust) {
    inDegree[b]++;
    outDegree[a]++;
  }

  for (let i = 1; i <= n; i++) {
    if (inDegree[i] === n - 1 && outDegree[i] == 0) return i;
  }

  return -1;
}
console.log({ findJudge: findJudge(2, [[1, 2]]) });

/**
 * @param {TreeNode | null} root
 * @param {TreeNode | null} p
 * @param {TreeNode | null} q
 * @returns {TreeNode | null}
 */
function lowestCommonAncestor(root, p, q) {
  if (!root) return null;
  if (root === p || root === q) return root;

  const leftAns = lowestCommonAncestor(root.left, p, q);
  const rightAns = lowestCommonAncestor(root.right, p, q);

  if (leftAns && rightAns) return root;
  else if (leftAns && !rightAns) return leftAns;
  else if (!leftAns && rightAns) return rightAns;
  else return null;
}

/**
 * @param {TreeNode | null} root
 * @param {TreeNode | null} p
 * @param {TreeNode | null} q
 * @returns {TreeNode | null}
 */
function lowestCommonAncestorInBST(root, p, q) {
  if (!root) return null;
  if (root.val < p.val && root.val < q.val)
    return lowestCommonAncestorInBST(root.right, p, q);
  if (root.val > p.val && root.val > q.val)
    return lowestCommonAncestorInBST(root.left, p, q);
  return root;
}

/**
 * @param {TreeNode | null} root
 * @returns {string[]}
 */
function binaryTreePaths(root) {
  const nodePaths = [];

  /**
   * @param {TreeNode | null} node
   * @param {string[]} currentPath
   * @returns {void}
   */
  function getNodes(node, currentPath) {
    if (!node) return;
    const path = [...currentPath];
    path.push(`${node.val}`);
    if (!node.left && !node.right) nodePaths.push(path.join('->'));
    getNodes(node.left, path);
    getNodes(node.right, path);
  }

  getNodes(root, []);
  return nodePaths;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function findBottomLeftValue(root) {
  let maxDepth = -1,
    bottomLeftValue = 0;

  /**
   * @param {TreeNode | null} node
   * @param {number} depth
   * @returns {void}
   */
  function getBottomLeftValue(node, depth) {
    if (!node) return;

    if (depth > maxDepth) {
      maxDepth = depth;
      bottomLeftValue = node.val;
    }

    getBottomLeftValue(node.left, depth + 1);
    getBottomLeftValue(node.right, depth + 1);
  }

  getBottomLeftValue(root, 0);
  return bottomLeftValue;
}

/**
 * @param {TreeNode | null} root
 * @returns {boolean}
 */
function isEvenOddTree(root) {
  let current = root,
    even = true;
  const nodesQueue = [current];

  while (nodesQueue.length) {
    let size = nodesQueue.length;

    let prev = Infinity;
    if (even) prev = -Infinity;

    while (size) {
      current = nodesQueue.shift();

      if (
        (even && (current.val % 2 === 0 || current.val <= prev)) ||
        (!even && (current.val % 2 === 1 || current.val >= prev))
      )
        return false;

      prev = current.val;

      if (current.left) nodesQueue.push(current.left);
      if (current.right) nodesQueue.push(current.right);

      size--;
    }

    even = !even;
  }

  return true;
}

/**
 * @param {string} s
 * @returns {string}
 */
function maximumOddBinaryNumber(s) {
  let onesCount = 0;
  const result = [],
    strLength = s.length;

  for (let idx = 0; idx < strLength; idx++) {
    if (s[idx] === '1') onesCount++;
  }

  for (let idx = 0; idx < onesCount - 1; idx++) {
    result.push(1);
  }

  for (let idx = 0; idx < strLength - onesCount; idx++) {
    result.push(0);
  }

  result.push(1);
  return result.join('');
}
console.log({ maximumOddBinaryNumber: maximumOddBinaryNumber('010') });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function sortedSquares(nums) {
  let start = 0,
    end = nums.length - 1,
    squaredNums = [];

  while (start <= end) {
    const startSquared = nums[start] ** 2,
      endSquared = nums[end] ** 2;

    if (startSquared > endSquared) {
      squaredNums.unshift(startSquared);
      start++;
    } else {
      squaredNums.unshift(endSquared);
      end--;
    }
  }

  return squaredNums;
}
console.log({ sortedSquares: sortedSquares([-4, -1, 0, 3, 10]) });

/**
 * @param {ListNode | null} head
 * @param {number} n
 * @returns {number}
 */
function removeNthFromEnd(head, n) {
  const listLength = getLength(head);
  let idx = 0,
    traverseTill = listLength - n - 1,
    curr = head;
  if (traverseTill === -1) return head.next;

  while (idx < traverseTill) {
    curr = curr.next;
    idx++;
  }

  curr.next = curr.next.next;
  return head;
}

/**
 * @param {number[]} tokens
 * @param {number} power
 * @returns {number}
 */
function bagOfTokensScore(tokens, power) {
  tokens.sort((a, b) => a - b);
  let low = 0,
    high = tokens.length - 1,
    score = 0;

  while (low <= high) {
    if (power >= tokens[low]) {
      power -= tokens[low];
      score += 1;
      low++;
    } else if (score > 0 && low !== high) {
      power += tokens[high];
      score -= 1;
      high--;
    } else {
      return score;
    }
  }
  return score;
}
console.log({ bagOfTokensScore: bagOfTokensScore([100], 50) });

/**
 * @param {number} inorder
 * @returns {Map<number, number>}
 */
function createMapping(inorder) {
  const mapIndex = new Map();

  for (let idx = 0; idx < inorder.length; idx++) {
    mapIndex.set(inorder[idx], idx);
  }

  return mapIndex;
}

/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @returns {TreeNode | null}
 */
function buildTreeWithPreOrder(preorder, inorder) {
  const nodeToIndex = createMapping(inorder);
  let index = 0;

  /**
   * @param {number[]} preorder
   * @param {number} inorderStart
   * @param {number} inorderEnd
   * @param {Map<number, number>} nodeToIndex
   * @returns {TreeNode | null}
   */
  function solve(preorder, inorderStart, inorderEnd, nodeToIndex) {
    if (index >= preorder.length || inorderStart > inorderEnd) return null;

    const element = preorder[index++];
    const root = new TreeNode(element),
      position = nodeToIndex.get(element);
    root.left = solve(preorder, inorderStart, position - 1, nodeToIndex);
    root.right = solve(preorder, position + 1, inorderEnd, nodeToIndex);

    return root;
  }

  return solve(preorder, 0, inorder.length - 1, nodeToIndex);
}

/**
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @returns {TreeNode | null}
 */
function buildTreeWithPostOrder(inorder, postorder) {
  const nodeToIndex = createMapping(inorder);
  let index = postorder.length - 1;

  /**
   * @param {number[]} preorder
   * @param {number} inorderStart
   * @param {number} inorderEnd
   * @param {Map<number, number>} nodeToIndex
   * @returns {TreeNode | null}
   */
  function solve(postorder, inorderStart, inorderEnd, nodeToIndex) {
    if (index < 0 || inorderStart > inorderEnd) return null;

    const element = postorder[index--];
    const root = new TreeNode(element),
      position = nodeToIndex.get(element);
    root.right = solve(postorder, position + 1, inorderEnd, nodeToIndex);
    root.left = solve(postorder, inorderStart, position - 1, nodeToIndex);

    return root;
  }

  return solve(postorder, 0, postorder.length - 1, nodeToIndex);
}

/**
 * @param {string} s
 * @returns {number}
 */
function minimumLength(s) {
  let begin = 0,
    end = s.length - 1;

  while (begin < end && s[begin] === s[end]) {
    const char = s[begin];

    // Delete consecutive occurrences of char from prefix
    while (begin <= end && s[begin] === char) begin++;

    // Delete consecutive occurrences of char from suffix
    while (end > begin && s[end] === char) end--;
  }

  // Return the number of remaining characters
  return end - begin + 1;
}
console.log({ minimumLength: minimumLength('ca') });

/**
 * @param {TreeNode | null} node
 * @param {number} start
 * @returns {{nodeToParentMap: Map<TreeNode, TreeNode>, targetNode: TreeNode | null}}
 */
function getParentMapping(node, start) {
  let targetNode = null;
  const nodeToParentMap = new Map(),
    queue = [node];

  while (queue.length) {
    const frontNode = queue.shift();

    if (frontNode.val === start) targetNode = frontNode;

    if (frontNode.left) {
      nodeToParentMap.set(frontNode.left, frontNode);
      queue.push(frontNode.left);
    }

    if (frontNode.right) {
      nodeToParentMap.set(frontNode.right, frontNode);
      queue.push(frontNode.right);
    }
  }

  return { nodeToParentMap, targetNode };
}

/**
 * @param {TreeNode | null} node
 * @param {Map<TreeNode, TreeNode>} nodeToParent
 * @returns {number}
 */
function infectTree(node, nodeToParent) {
  let timeTaken = 0;
  const visitedNodes = new Map(),
    queue = [node];
  visitedNodes.set(node, true);

  while (queue.length) {
    const size = queue.length;
    let flag = false;

    for (let idx = 0; idx < size; idx++) {
      const frontNode = queue.shift();

      if (frontNode.left && !visitedNodes.get(frontNode.left)) {
        flag = true;
        queue.push(frontNode.left);
        visitedNodes.set(frontNode.left, true);
      }

      if (frontNode.right && !visitedNodes.get(frontNode.right)) {
        flag = true;
        queue.push(frontNode.right);
        visitedNodes.set(frontNode.right, true);
      }

      if (
        nodeToParent.get(frontNode) &&
        !visitedNodes.get(nodeToParent.get(frontNode))
      ) {
        flag = true;
        queue.push(nodeToParent.get(frontNode));
        visitedNodes.set(nodeToParent.get(frontNode), true);
      }
    }

    if (flag) timeTaken++;
  }

  return timeTaken;
}

/**
 * @param {TreeNode | null} root
 * @param {number} start
 * @returns {number}
 */
function amountOfTime(root, start) {
  const { nodeToParentMap, targetNode } = getParentMapping(root, start);
  return infectTree(targetNode, nodeToParentMap);
}

/**
 * @param {TreeNode | null} root
 * @returns {void}
 */
function flatten(root) {
  let current = root;

  while (current) {
    if (current.left) {
      let predecessor = current.left;

      while (predecessor.right) predecessor = predecessor.right;

      predecessor.right = current.right;
      current.right = current.left;
      current.left = null;
    }

    current = current.right;
  }
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxFrequencyElements(nums) {
  const numsCount = {};
  let totalCount = 0,
    maxCount = -Infinity;

  for (const num of nums) {
    numsCount[num] = (numsCount[num] || 0) + 1;
  }

  for (const num in numsCount) {
    maxCount = Math.max(maxCount, numsCount[num]);
  }

  for (const num in numsCount) {
    const numCount = numsCount[num];
    if (numCount === maxCount) totalCount += numCount;
  }

  return totalCount;
}
console.log({ maxFrequencyElements: maxFrequencyElements([1, 2, 2, 3, 1, 4]) });

/**
 * @param {number[]} nums
 * @param {number} target
 * @returns {boolean}
 */
function findNum(nums, target) {
  let start = 0,
    end = nums.length - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (nums[mid] > target) end = mid - 1;
    else if (nums[mid] < target) start = mid + 1;
    else return true;
  }

  return false;
}

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number}
 */
function getCommon(nums1, nums2) {
  if (nums1.length > nums2.length) return getCommon(nums2, nums1);

  for (const num of nums1) {
    if (findNum(nums2, num)) return num;
  }

  return -1;
}
console.log({ getCommon: getCommon([1, 2, 3], [2, 4]) });

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number[]}
 */
function intersection(nums1, nums2) {
  nums1.sort((a, b) => a - b);
  nums2.sort((a, b) => a - b);

  const commonNumSet = new Set();
  let first = 0,
    second = 0;

  while (first < nums1.length && second < nums2.length) {
    const num1 = nums1[first],
      num2 = nums2[second];

    if (num1 === num2) {
      commonNumSet.add(num1);
      first++;
      second++;
    } else if (num1 < num2) first++;
    else second++;
  }

  return Array.from(commonNumSet);
}
console.log({ intersection: intersection([1, 2, 2, 1], [2, 2]) });

/**
 * @param {TreeNode | null} root
 * @param {number} val
 * @returns {TreeNode | null}
 */
function searchBST(root, val) {
  if (!root) return null;
  if (root.val === val) return root;
  return root.val > val
    ? searchBST(root.left, val)
    : searchBST(root.right, val);
}

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function productExceptSelf(nums) {
  const result = [];
  let prefix = 1,
    postfix = 1;

  for (let idx = 0; idx < nums.length; idx++) {
    result[idx] = prefix;
    prefix *= nums[idx];
  }

  for (let idx = nums.length - 1; idx >= 0; idx--) {
    result[idx] *= postfix;
    postfix *= nums[idx];
  }

  return result;
}
console.log({ productExceptSelf: productExceptSelf([1, 2, 3, 4]) });

/**
 * @param {TreeNode | null} node
 * @param {number[]} values
 * @returns {number[]}
 */
function inOrder(node, values) {
  if (!node) return values;

  inOrder(node.left, values);
  values.push(node.val);
  inOrder(node.right, values);

  return values;
}

/**
 * @param {TreeNode | null} root
 * @param {number} k
 * @returns {boolean}
 */
function findTarget(root, k) {
  const values = inOrder(root, []);
  let start = 0,
    end = values.length - 1;

  while (start < end) {
    const sum = values[start] + values[end];
    if (sum === k) return true;
    else if (sum > k) end--;
    else start++;
  }

  return false;
}

/**
 * @param {number[]} points
 * @returns {number}
 */
function findMinArrowShots(points) {
  points.sort((a, b) => a[0] - b[0]);
  let count = points.length,
    prev = points[0];

  for (let idx = 1; idx < points.length; idx++) {
    const curr = points[idx];

    if (curr[0] <= prev[1]) {
      count--;
      prev = [curr[0], Math.min(curr[1], prev[1])];
    } else prev = curr;
  }

  return count;
}
console.log({
  findMinArrowShots: findMinArrowShots([
    [10, 16],
    [2, 8],
    [1, 6],
    [7, 12],
  ]),
});

/**
 * @param {ListNode | null} list1
 * @param {number} a
 * @param {number} b
 * @param {ListNode | null} list2
 * @returns {ListNode | null}
 */
function mergeInBetween(list1, a, b, list2) {
  let current = list1,
    idx = 0;

  while (idx < a - 1) {
    current = current.next;
    idx++;
  }

  let head = current;

  while (idx <= b) {
    current = current.next;
    idx++;
  }

  head.next = list2;

  while (list2.next) {
    list2 = list2.next;
  }

  list2.next = current;
  return list1;
}

/**
 * @param {ListNode | null} head
 * @param {ListNode | null} tail
 * @returns {TreeNode | null}
 */
function toBST(head, tail) {
  let slow = head,
    fast = head;

  if (head === tail) return null;

  while (fast !== tail && fast.next !== tail) {
    slow = slow.next;
    fast = fast.next.next;
  }

  const currHead = new TreeNode(slow.val);
  currHead.left = toBST(head, slow);
  currHead.right = toBST(slow.next, tail);

  return currHead;
}

/**
 * @param {ListNode | null} head
 * @returns {TreeNode | null}
 */
function sortedListToBST(head) {
  return head === null ? null : toBST(head, null);
}

/**
 * @param {ListNode | null} head
 * @returns {void}
 */
function reorderList(head) {
  let slow = head,
    fast = head.next;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let second = slow.next,
    prev = null;
  slow.next = null;

  while (second) {
    let temp = second.next;
    second.next = prev;
    prev = second;
    second = temp;
  }

  let first = head;
  second = prev;

  while (second) {
    let temp1 = first.next,
      temp2 = second.next;
    first.next = second;
    second.next = temp1;
    first = temp1;
    second = temp2;
  }
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function firstMissingPositive(nums) {
  for (let idx = 0; idx < nums.length; idx++) {
    if (nums[idx] < 0) nums[idx] = 0;
  }

  for (let idx = 0; idx < nums.length; idx++) {
    const val = Math.abs(nums[idx]);

    if (val >= 1 && val <= nums.length) {
      if (nums[val - 1] > 0) nums[val - 1] *= -1;
      else if (nums[val - 1] === 0) nums[val - 1] = -1 * (nums.length + 1);
    }
  }

  for (let idx = 1; idx < nums.length + 1; idx++) {
    if (nums[idx - 1] >= 0) return idx;
  }

  return nums.length + 1;
}
console.log({ firstMissingPositive: firstMissingPositive([1, 2, 0]) });

/**
 * @param {number[]} nums
 * @param {number} size
 * @param {number} idx
 */
function heapify(nums, size, idx) {
  let largest = idx,
    left = 2 * idx + 1,
    right = 2 * idx + 2;

  if (left < size && nums[largest] < nums[left]) largest = left;

  if (right < size && nums[largest] < nums[right]) largest = right;

  if (largest !== idx) {
    [nums[largest], nums[idx]] = [nums[idx], nums[largest]];
    heapify(nums, size, largest);
  }
}

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function heapSort(nums) {
  let size = nums.length;
  const length = Math.floor(size / 2);

  for (let idx = length; idx >= 0; idx--) {
    heapify(nums, size, idx);
  }

  while (size > 0) {
    [nums[size - 1], nums[0]] = [nums[0], nums[size - 1]];
    size--;

    heapify(nums, size, 0);
  }

  return nums;
}

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function sortArray(nums) {
  return heapSort(nums);
}
console.log({ sortArray: sortArray([3, 4, 5, 1, 2]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function numSubarrayProductLessThanK(nums, k) {
  let result = 0,
    left = 0,
    product = 1;

  for (let idx = 0; idx < nums.length; idx++) {
    product *= nums[idx];

    while (left <= idx && product >= k) {
      product = Math.floor(product / nums[left++]);
    }

    result += idx - left + 1;
  }

  return result;
}
console.log({
  numSubarrayProductLessThanK: numSubarrayProductLessThanK([10, 5, 2, 6], 100),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function maxSubarrayLength(nums, k) {
  let result = 0,
    left = 0;
  const numCount = {};

  for (let right = 0; right < nums.length; right++) {
    numCount[nums[right]] = (numCount[nums[right]] || 0) + 1;

    while (numCount[nums[right]] > k) {
      numCount[nums[left++]]--;
    }

    result = Math.max(result, right - left + 1);
  }

  return result;
}
console.log({
  maxSubarrayLength: maxSubarrayLength([9, 6, 7, 4, 1, 3, 4, 5], 3),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function countSubarrays(nums, k) {
  const maxNum = Math.max(...nums);
  let maxCount = 0,
    left = 0,
    result = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === maxNum) maxCount++;

    while (maxCount === k) {
      if (nums[left++] === maxNum) maxCount--;
    }

    result += left;
  }

  return result;
}
console.log({ countSubarrays: countSubarrays([1, 2, 1, 1, 3, 3], 2) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function subarraysWithKDistinct(nums, k) {
  const numCount = new Map();
  let leftNear = 0,
    leftFar = 0,
    result = 0;

  for (let right = 0; right < nums.length; right++) {
    numCount.set(nums[right], (numCount.get(nums[right]) || 0) + 1);

    while (numCount.size > k) {
      numCount.set(nums[leftNear], numCount.get(nums[leftNear]) - 1);
      if (numCount.get(nums[leftNear]) === 0) numCount.delete(nums[leftNear++]);
      leftFar = leftNear;
    }

    while (numCount.get(nums[leftNear]) > 1) {
      numCount.set(nums[leftNear], numCount.get(nums[leftNear++]) - 1);
    }

    if (numCount.size === k) result += leftNear - leftFar + 1;
  }

  return result;
}
console.log({
  subarraysWithKDistinct: subarraysWithKDistinct([10, 5, 2, 6], 2),
});

/**
 * @param {string} s
 * @param {string} t
 * @returns {boolean}
 */
function isIsomorphic(s, t) {
  const mapST = {},
    mapTS = {};

  for (let idx = 0; idx < s.length; idx++) {
    const char1 = s[idx],
      char2 = t[idx];

    if (
      (char1 in mapST && mapST[char1] !== char2) ||
      (char2 in mapTS && mapTS[char2] !== char1)
    )
      return false;

    mapST[char1] = char2;
    mapTS[char2] = char1;
  }

  return true;
}
console.log({ isIsomorphic: isIsomorphic('egg', 'add') });

/**
 * @param {string} s
 * @returns {number}
 */
function maxDepthOfParentheses(s) {
  let depth = 0,
    maxDepth = 0;

  for (const char of s) {
    if (char === '(') depth++;
    else if (char === ')') depth--;
    maxDepth = Math.max(maxDepth, depth);
  }

  return maxDepth;
}
console.log({
  maxDepthOfParentheses: maxDepthOfParentheses('(1+(2*3)+((8)/4))+1'),
});

/**
 * @param {string} s
 * @returns {string}
 */
function minRemoveToMakeValid(s) {
  const result = [],
    updatedString = [];
  let count = 0;

  for (const char of s) {
    if (char === '(') {
      result.push(char);
      count++;
    } else if (char === ')' && count > 0) {
      result.push(char);
      count--;
    } else if (char !== ')') {
      result.push(char);
    }
  }

  for (let idx = result.length - 1; idx >= 0; idx--) {
    if (result[idx] === '(' && count > 0) count--;
    else updatedString.push(result[idx]);
  }

  let start = 0,
    end = updatedString.length - 1;

  while (start <= end) {
    [updatedString[start++], updatedString[end--]] = [
      updatedString[end],
      updatedString[start],
    ];
  }

  return updatedString.join('');
}
console.log({ minRemoveToMakeValid: minRemoveToMakeValid('lee(t(c)o)de)') });

/**
 * @param {string} num
 * @param {number} k
 * @returns {string}
 */
function removeKdigits(num, k) {
  const stack = [];

  for (const char of num) {
    while (k > 0 && stack.length && stack[stack.length - 1] > char) {
      k--;
      stack.pop();
    }
    stack.push(char);
  }

  while (k) {
    stack.pop();
    k--;
  }

  while (stack[0] === '0') {
    stack.shift();
  }

  return stack.length ? stack.join('') : '0';
}
console.log({ removeKdigits: removeKdigits('1432219', 3) });

/**
 * @param {string} word
 * @param {number} idx
 * @returns {string}
 */
function reverse(word, idx) {
  const chars = word.split('');
  let start = 0,
    end = idx;

  while (start < end) {
    [chars[start++], chars[end--]] = [chars[end], chars[start]];
  }

  return chars.join('');
}

/**
 * @param {string} word
 * @param {string} ch
 * @returns {string}
 */
function reversePrefix(word, ch) {
  let charIdx = -1;

  for (let idx = 0; idx < word.length; idx++) {
    if (word[idx] === ch) {
      charIdx = idx;
      break;
    }
  }

  return charIdx === -1 ? word : reverse(word, charIdx);
}
console.log({ reversePrefix: reversePrefix('abcdefd', 'd') });

/**
 * @param {TreeNode | null} root
 * @param {number} val
 * @param {number} depth
 * @returns {TreeNode | null}
 */
function addOneRow(root, val, depth) {
  if (!root) return null;
  if (depth === 1) return new TreeNode(val, root, null);

  if (depth === 2) {
    root.left = new TreeNode(val, root.left, null);
    root.right = new TreeNode(val, null, root.right);
  } else {
    root.left = addOneRow(root.left, val, depth - 1);
    root.right = addOneRow(root.right, val, depth - 1);
  }

  return root;
}

/**
 * @param {TreeNode | null} root
 * @returns {string}
 */
function smallestFromLeaf(root) {
  let smallestString = '';

  /**
   * @param {TreeNode | null} node
   * @param {string} currentString
   * @returns {void}
   */
  function createString(node, currentString) {
    if (!node) return;

    currentString = String.fromCharCode(node.val + 97) + currentString;

    if (!node.left && !node.right) {
      if (smallestString === '' || smallestString > currentString)
        smallestString = currentString;
    }

    if (node.right) createString(node.right, currentString);

    if (node.left) createString(node.left, currentString);
  }

  createString(root, '');
  return smallestString;
}

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function islandPerimeter(grid) {
  const visited = new Set();

  /**
   * @param {number} i
   * @param {number} j
   * @returns {number}
   */
  function dfs(i, j) {
    if (
      i >= grid.length ||
      j >= grid[0].length ||
      i < 0 ||
      j < 0 ||
      grid[i][j] === 0
    )
      return 1;
    if (visited.has(`${i}:${j}`)) return 0;

    visited.add(`${i}:${j}`);
    let perimeter = dfs(i, j + 1);
    perimeter += dfs(i + 1, j);
    perimeter += dfs(i, j - 1);
    perimeter += dfs(i - 1, j);

    return perimeter;
  }

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col]) return dfs(row, col);
    }
  }
}
console.log({
  islandPerimeter: islandPerimeter([
    [0, 1, 0, 0],
    [1, 1, 1, 0],
    [0, 1, 0, 0],
    [1, 1, 0, 0],
  ]),
});

/**
 * @param {string[][]} grid
 * @returns {number}
 */
function numIslands(grid) {
  const rows = grid.length,
    cols = grid[0].length,
    visited = new Set();
  const directions = [
    [1, 0],
    [0, 1],
    [0, -1],
    [-1, 0],
  ];
  let islands = 0;

  /**
   * @param {number} row
   * @param {number} col
   * @returns {void}
   */
  function bfs(row, col) {
    const queue = [];
    queue.push([row, col]);
    visited.add(`${row}-${col}`);

    while (queue.length) {
      const value = queue.shift();

      for (let idx = 0; idx < 4; idx++) {
        const dr = value[0] + directions[idx][0],
          dc = value[1] + directions[idx][1];

        if (dr < 0 || dc < 0 || dr >= rows || dc >= cols) continue;
        if (dr === row && dc === col) continue;

        if (grid[dr][dc] === '1' && !visited.has(`${dr}-${dc}`)) {
          visited.add(`${dr}-${dc}`);
          queue.push([dr, dc]);
        }
      }
    }
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (!visited.has(`${row}-${col}`) && grid[row][col] === '1') {
        bfs(row, col);
        islands++;
      }
    }
  }

  return islands;
}
console.log({
  numIslands: numIslands([
    ['1', '1', '1', '1', '0'],
    ['1', '1', '0', '1', '0'],
    ['1', '1', '0', '0', '0'],
    ['0', '0', '0', '0', '0'],
  ]),
});

/**
 * @param {number[][]} land
 * @returns {number[][]}
 */
function findFarmland(land) {
  const ans = [],
    n = land.length,
    m = land[0].length;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (land[i][j]) {
        let x = i,
          y = j;
        while (y < m && land[i][y]) y++;
        y--;
        while (x < n && land[x][j]) x++;
        x--;
        ans.push([i, j, x, y]);

        for (let k = i; k <= x; k++) {
          for (let l = j; l <= y; l++) land[k][l] = 0;
        }
      }
    }
  }

  return ans;
}
console.log({
  findFarmland: findFarmland([
    [1, 0, 0],
    [0, 1, 1],
    [0, 1, 1],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function sumOfUnique(nums) {
  const numCount = {};
  let sum = 0;

  for (const num of nums) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (const num in numCount) {
    if (numCount[num] === 1) sum += +num;
  }

  return sum;
}
console.log({ sumOfUnique: sumOfUnique([1, 2, 3, 2]) });

/**
 * @param {string} s
 * @returns {number}
 */
function countAsterisks(s) {
  let count = 0,
    shouldCount = true;

  for (const char of s) {
    if (char === '*' && shouldCount) count++;
    else if (char === '|') shouldCount = !shouldCount;
  }

  return count;
}
console.log({ countAsterisks: countAsterisks('l|*e*et|c**o|*de|') });

/**
 * @param {number} n
 * @returns {number}
 */
function tribonacci(n) {
  const values = new Array(38);
  values[0] = 0;
  values[1] = values[2] = 1;

  for (let idx = 3; idx <= n; idx++) {
    values[idx] = values[idx - 3] + values[idx - 2] + values[idx - 1];
  }

  return values[n];
}
console.log({ tribonacci: tribonacci(4) });

/**
 * @param {string} sentence
 * @returns {boolean}
 */
function checkIfPangram(sentence) {
  const charCount = new Array(26).fill(0);

  for (const char of sentence) {
    const charIdx = char.charCodeAt(0) - 97;
    charCount[charIdx]++;
  }

  return charCount.every((count) => count >= 1);
}
console.log({
  checkIfPangram: checkIfPangram('thequickbrownfoxjumpsoverthelazydog'),
});

/**
 * @param {(number | MultiDimensionalArray)[]} arr
 * @param {number} n
 * @returns {(number | MultiDimensionalArray)[]}
 */
function flat(arr, n) {
  const result = [];
  let depth = 0;

  for (let i = 0; i < arr.length; i++) {
    buildNums(arr[i]);
  }

  /**
   * @param {(number | MultiDimensionalArray)[] | number} num
   * @returns {void}
   */
  function buildNums(num) {
    if (typeof num === 'number') {
      result.push(num);
    } else {
      depth++;

      if (depth <= n) {
        for (let j = 0; j < num.length; j++) {
          buildNums(num[j]);
        }
      } else result.push(num);

      depth--;
    }
  }

  return result;
}
console.log({
  flat: flat([1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]], 0),
});

/**
 * @param {string} num
 * @returns {boolean}
 */
function digitCount(num) {
  const numCount = new Array(10).fill(0);

  for (const digit of num) {
    numCount[digit]++;
  }

  for (let idx = 0; idx < num.length; idx++) {
    if (numCount[idx] !== +num[idx]) return false;
  }

  return true;
}
console.log({ digitCount: digitCount('1210') });

/**
 * @param {number} n
 * @returns {number}
 */
function guessNumber(n) {
  let start = 1,
    end = n;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);
    const result = guess(mid);

    if (result === 0) return mid;

    result === 1 ? (start = mid + 1) : (end = mid - 1);
  }

  return -1;
}
console.log({ guessNumber: guessNumber(10) });

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number[]}
 */
function intersect(nums1, nums2) {
  nums1.sort((a, b) => a - b);
  nums2.sort((a, b) => a - b);

  const commonNum = [];
  let first = 0,
    second = 0;

  while (first < nums1.length && second < nums2.length) {
    const num1 = nums1[first],
      num2 = nums2[second];

    if (num1 === num2) {
      commonNum.push(num1);
      first++;
      second++;
    } else if (num1 < num2) first++;
    else second++;
  }

  return commonNum;
}
console.log({ intersect: intersect([1, 2, 2, 1], [2, 2]) });

/**
 * @param {string[]} timeValues
 * @returns {number[]}
 */
function getTime(timeValues) {
  return timeValues.map((time) => {
    const timeDetails = time.split(':');
    return Number(timeDetails[0]) * 60 + Number(timeDetails[1]);
  });
}

/**
 * @param {string[]} event1
 * @param {string[]} event2
 * @returns {boolean}
 */
function haveConflict(event1, event2) {
  const time1 = getTime(event1),
    time2 = getTime(event2);
  if (
    (time2[0] >= time1[0] && time2[0] <= time1[1]) ||
    (time1[0] >= time2[0] && time1[0] <= time2[1])
  )
    return true;
  return false;
}
console.log({
  haveConflict: haveConflict(['01:15', '02:00'], ['02:00', '03:00']),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findMaxK(nums) {
  nums.sort((a, b) => a - b);

  let start = 0,
    end = nums.length - 1;

  while (start <= end) {
    const sum = nums[start] + nums[end];

    if (sum > 0) end--;
    else if (sum < 0) start++;
    else return nums[end];
  }

  return -1;
}
console.log({ findMaxK: findMaxK([-10, 8, 6, 7, -2, -3]) });

/**
 * @param {string} version1
 * @param {string} version2
 * @returns {number}
 */
function compareVersion(version1, version2) {
  const ver1Values = version1.split('.'),
    ver2Values = version2.split('.');
  let first = 0,
    second = 0;

  while (first < ver1Values.length || second < ver2Values.length) {
    const firstNum = +ver1Values[first++] || 0,
      secondNum = +ver2Values[second++] || 0;

    if (firstNum > secondNum) return 1;
    else if (firstNum < secondNum) return -1;
  }

  return 0;
}
console.log({ compareVersion: compareVersion('1.2', '1.10') });

/**
 * @param {ListNode | null} node
 * @returns {number[]}
 */
function getMaxValues(node) {
  let maxValue = 0;
  const maxValues = [];

  while (node) {
    const value = node.val;
    maxValue = Math.max(maxValue, value);
    if (value >= maxValue) maxValues.push(value);
    node = node.next;
  }

  return maxValues;
}

/**
 * @param {ListNode | null} node
 * @param {number[]} maxValues
 * @returns {ListNode | null}
 */
function shrinkList(node, maxValues) {
  let updatedList = new ListNode(-1),
    previous = null;

  while (node) {
    const topValue = maxValues[maxValues.length - 1];

    if (node.val === topValue) {
      updatedList.next = new ListNode(topValue, previous);
      previous = updatedList.next;
      maxValues.pop();
    } else {
      node = node.next;
    }
  }

  return updatedList.next;
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function removeNodes(head) {
  const reversed = reverseList(head),
    maxValues = getMaxValues(reversed);
  const updatedList = shrinkList(head, maxValues);
  return reverseList(updatedList);
}

/**
 * @param {ListNode | null} node
 * @returns {ListNode | null}
 */
function doubleDigits(node) {
  let carry = 0,
    current = node,
    lastNode = null;

  while (current) {
    const value = carry + 2 * current.val;
    carry = Math.floor(value / 10);
    current.val = value % 10;

    if (!current.next) lastNode = current;

    current = current.next;
  }

  if (carry) lastNode.next = new ListNode(carry);

  return node;
}

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function doubleIt(head) {
  const reversedList = reverseList(head);
  const doubledDigits = doubleDigits(reversedList);
  return reverseList(doubledDigits);
}

/**
 * @param {number[]} nums
 * @param {number} n
 * @returns {number[]}
 */
function shuffle(nums, n) {
  const shuffled = [];
  let first = 0,
    second = n;

  while (first < n) {
    shuffled.push(nums[first++], nums[second++]);
  }

  return shuffled;
}
console.log({ shuffle: shuffle([2, 5, 1, 3, 4, 7], 3) });

/**
 * @param {number[]} score
 * @returns {string[]}
 */
function findRelativeRanks(score) {
  const scoreToRank = {},
    localScores = [...score].sort((a, b) => b - a),
    ranks = [];

  for (let idx = 0; idx < localScores.length; idx++) {
    if (idx === 0) scoreToRank[localScores[idx]] = 'Gold Medal';
    else if (idx === 1) scoreToRank[localScores[idx]] = 'Silver Medal';
    else if (idx === 2) scoreToRank[localScores[idx]] = 'Bronze Medal';
    else scoreToRank[localScores[idx]] = `${idx + 1}`;
  }

  for (const eachScore of score) {
    ranks.push(scoreToRank[eachScore]);
  }

  return ranks;
}
console.log({ findRelativeRanks: findRelativeRanks([5, 4, 3, 2, 1]) });

/**
 * @param {number[]} happiness
 * @param {number} k
 * @returns {number}
 */
function maximumHappinessSum(happiness, k) {
  happiness.sort((a, b) => b - a);
  let totalHappinessSum = 0,
    turns = 0;

  for (let idx = 0; idx < k; idx++) {
    totalHappinessSum += Math.max(happiness[idx] - turns++, 0);
  }

  return totalHappinessSum;
}
console.log({ maximumHappinessSum: maximumHappinessSum([1, 2, 3], 2) });

/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number[]}
 */
function kthSmallestPrimeFraction(arr, k) {
  let left = 0,
    right = 1,
    res = [];

  while (left <= right) {
    const mid = left + (right - left) / 2,
      n = arr.length;
    let j = 1,
      total = 0,
      num = 0,
      den = 0,
      maxFrac = 0;

    for (let i = 0; i < n; i++) {
      while (j < n && arr[i] > arr[j] * mid) {
        j++;
      }

      total += n - j;

      if (j < n && maxFrac < (arr[i] * 1.0) / arr[j]) {
        maxFrac = (arr[i] * 1.0) / arr[j];
        num = i;
        den = j;
      }
    }

    if (total === k) {
      res = [arr[num], arr[den]];
      break;
    }

    if (total > k) right = mid;
    else left = mid;
  }

  return res;
}
console.log({
  kthSmallestPrimeFraction: kthSmallestPrimeFraction([1, 2, 3, 5], 3),
});

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function findDisappearedNumbers(nums) {
  for (const num of nums) {
    const index = Math.abs(num) - 1;
    if (nums[index] > 0) nums[index] = -nums[index];
  }

  const result = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 0) result.push(i + 1);
  }

  return result;
}
console.log({
  findDisappearedNumbers: findDisappearedNumbers([4, 3, 2, 7, 8, 2, 3, 1]),
});

/**
 * @param {number[][]} grid
 * @param {number} x
 * @param {number} y
 * @returns {number}
 */
function findMax(grid, x, y) {
  let maxElement = 0;

  for (let i = x; i < x + 3; i++) {
    for (let j = y; j < y + 3; j++) {
      maxElement = Math.max(maxElement, grid[i][j]);
    }
  }

  return maxElement;
}

/**
 * @param {number[][]} grid
 * @returns {number[][]}
 */
function largestLocal(grid) {
  const N = grid.length,
    maxLocal = [];

  for (let i = 0; i < N - 2; i++) {
    maxLocal[i] = [];

    for (let j = 0; j < N - 2; j++) {
      maxLocal[i][j] = findMax(grid, i, j);
    }
  }

  return maxLocal;
}
console.log({
  largestLocal: largestLocal([
    [9, 9, 8, 1],
    [5, 6, 2, 6],
    [8, 2, 6, 4],
    [6, 2, 2, 2],
  ]),
});

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function matrixScore(grid) {
  let m = grid.length,
    n = grid[0].length;

  for (let i = 0; i < m; i++) {
    if (grid[i][0] === 0) {
      for (let j = 0; j < n; j++) {
        grid[i][j] = 1 - grid[i][j];
      }
    }
  }

  for (let j = 1; j < n; j++) {
    let countZero = 0;

    for (let i = 0; i < m; i++) {
      if (grid[i][j] === 0) countZero++;
    }

    if (countZero > m - countZero) {
      for (let i = 0; i < m; i++) {
        grid[i][j] = 1 - grid[i][j];
      }
    }
  }

  let score = 0;

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let columnScore = grid[i][j] << (n - j - 1);
      score += columnScore;
    }
  }

  return score;
}
console.log({
  matrixScore: matrixScore([
    [0, 0, 1, 1],
    [1, 0, 1, 0],
    [1, 1, 0, 0],
  ]),
});

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function getMaximumGold(grid) {
  const row = grid.length,
    col = grid[0].length;
  let maxGold = 0;

  /**
   * @param {number} i
   * @param {number} j
   * @param {number} currentGold
   * @returns {number}
   */
  function dfsBacktrack(i, j, currentGold) {
    if (i < 0 || j < 0 || i >= row || j >= col || grid[i][j] === 0) return;

    const goldInCurrentCell = grid[i][j];
    currentGold += goldInCurrentCell;

    grid[i][j] = 0;

    maxGold = Math.max(maxGold, currentGold);

    dfsBacktrack(i + 1, j, currentGold);
    dfsBacktrack(i - 1, j, currentGold);
    dfsBacktrack(i, j + 1, currentGold);
    dfsBacktrack(i, j - 1, currentGold);

    grid[i][j] = goldInCurrentCell;
  }

  for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
      if (grid[i][j] !== 0) dfsBacktrack(i, j, 0);
    }
  }

  return maxGold;
}
console.log({
  getMaximumGold: getMaximumGold([
    [0, 6, 0],
    [5, 8, 7],
    [0, 9, 0],
  ]),
});

/**
 * @param {string} s
 * @returns {number}
 */
function balancedStringSplit(s) {
  let count = 0,
    result = 0;

  for (const char of s) {
    if (char === 'L') count++;
    else count--;
    if (count === 0) result++;
  }

  return result;
}
console.log({ balancedStringSplit: balancedStringSplit('RLRRLLRLRL') });

/**
 * @param {TreeNode | null} root
 * @returns {boolean}
 */
function evaluateTree(root) {
  if (!root.left && !root.right) return root.val === 1;

  const leftTree = evaluateTree(root.left);
  const rightTree = evaluateTree(root.right);

  let status = null;

  if (root.val === 2) status = leftTree || rightTree;
  else status = leftTree && rightTree;
  return status;
}

/**
 *
 * @param {TreeNode | null} root
 * @param {number} target
 * @returns {TreeNode | null}
 */
function removeLeafNodes(root, target) {
  if (!root) return null;

  root.left = removeLeafNodes(root.left, target);
  root.right = removeLeafNodes(root.right, target);

  if (!root.left && !root.right && root.val === target) return null;
  return root;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function distributeCoins(root) {
  let noOfMoves = 0;

  /**
   * @param {TreeNode | null} node
   * @returns {number}
   */
  function getMoves(node) {
    if (!node) return 0;
    const leftExtra = getMoves(node.left);
    const rightExtra = getMoves(node.right);
    const extraCoins = node.val + leftExtra + rightExtra - 1;
    noOfMoves += Math.abs(extraCoins);
    return extraCoins;
  }

  getMoves(root);
  return noOfMoves;
}

/**
 * @param {number[][]} matrix
 * @returns {number[][]}
 */
function flipRows(matrix) {
  for (let row = 0; row < matrix.length; row++) {
    let start = 0,
      end = matrix[row].length - 1;

    while (start <= end) {
      const temp = matrix[row][start];
      matrix[row][start] = matrix[row][end];
      matrix[row][end] = temp;
      start++;
      end--;
    }
  }

  return matrix;
}

/**
 * @param {number[][]} matrix
 * @returns {number[][]}
 */
function invertRows(matrix) {
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      matrix[row][col] ^= 1;
    }
  }

  return matrix;
}

/**
 * @param {number[][]} image
 * @returns {number[][]}
 */
function flipAndInvertImage(image) {
  return invertRows(flipRows(image));
}
console.log({
  flipAndInvertImage: flipAndInvertImage([
    [1, 1, 0],
    [1, 0, 1],
    [0, 0, 0],
  ]),
});

/**
 * @param {string} s
 * @returns {number}
 */
function countGoodSubstrings(s) {
  let count = 0;
  const limit = 3;

  for (let idx = 0; idx < s.length - 2; idx++) {
    const first = s[idx],
      second = s[idx + 1],
      third = s[idx + 2];
    const charSet = new Set([first, second, third]);
    if (charSet.size === limit) count++;
  }

  return count;
}
console.log({ countGoodSubstrings: countGoodSubstrings('xyzzaz') });

/**
 * @param {string[]} words
 * @param {string} pref
 * @returns {number}
 */
function prefixCount(words, pref) {
  let wordCount = 0;

  for (const word of words) {
    let idx = 0;

    while (idx < pref.length) {
      if (word[idx] === pref[idx]) idx++;
      else break;
    }

    if (idx === pref.length) wordCount++;
  }

  return wordCount;
}
console.log({
  prefixCount: prefixCount(['pay', 'attention', 'practice', 'attend'], 'at'),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function subsetXORSum(nums) {
  let result = 0;

  for (const num of nums) {
    result |= num;
  }

  return result << (nums.length - 1);
}
console.log({ subsetXORSum: subsetXORSum([1, 3]) });

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number[][]}
 */
function findDifference(nums1, nums2) {
  const first = new Set(nums1),
    second = new Set(nums2);
  const result = [[], []];

  for (const num of first) {
    if (!second.has(num)) result[0].push(num);
  }

  for (const num of second) {
    if (!first.has(num)) result[1].push(num);
  }

  return result;
}
console.log({ findDifference: findDifference([1, 2, 3], [2, 4, 6]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minMaxGame(nums) {
  while (nums.length > 1) {
    let newNums = [],
      n = 1;

    for (let idx = 0; idx < nums.length; idx += 2) {
      if (n % 2 !== 0) newNums.push(Math.min(nums[idx], nums[idx + 1]));
      else newNums.push(Math.max(nums[idx], nums[idx + 1]));
      n++;
    }

    nums = [...newNums];
    n = 1;
  }

  return nums[0];
}
console.log({ minMaxGame: minMaxGame([1, 3, 5, 2, 4, 8, 2, 2]) });

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[]} nums3
 * @returns {number[]}
 */
function twoOutOfThree(nums1, nums2, nums3) {
  const numCount = {},
    result = [];
  const set1 = new Set(nums1),
    set2 = new Set(nums2),
    set3 = new Set(nums3);

  for (const num of set1) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (const num of set2) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (const num of set3) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (const num in numCount) {
    if (numCount[num] >= 2) result.push(+num);
  }

  return result;
}
console.log({ twoOutOfThree: twoOutOfThree([1, 1, 3, 2], [2, 3], [3]) });

/**
 * @param {string[]} logs
 * @returns {number}
 */
function minOperations(logs) {
  let distance = 0;

  for (const path of logs) {
    if (path === './' || (path === '../' && distance === 0)) continue;
    else if (path === '../') distance--;
    else distance++;
  }

  return distance;
}
console.log({
  minOperations: minOperations(['d1/', 'd2/', '../', 'd21/', './']),
});

/**
 * @param {string} str
 * @param {number} left
 * @param {number} right
 * @returns {boolean}
 */
function isSubStrPalindrome(str, left, right) {
  while (left < right) {
    if (str[left++] !== str[right--]) return false;
  }

  return true;
}

/**
 * @param {string} s
 * @returns {string[][]}
 */
function partition(s) {
  const result = [];

  /**
   * @param {number} idx
   * @param {string[]} part
   * @returns
   */
  function getSubStrings(idx, part) {
    if (idx >= s.length) {
      result.push([...part]);
      return;
    }

    for (let pos = idx; pos < s.length; pos++) {
      if (isSubStrPalindrome(s, idx, pos)) {
        part.push(s.slice(idx, pos + 1));
        getSubStrings(pos + 1, part);
        part.pop();
      }
    }
  }

  getSubStrings(0, []);
  return result;
}
console.log({ partition: partition('aab') });

/**
 * @param {number[]} arr
 * @returns {number}
 */
function findLucky(arr) {
  const numCount = {};
  let largestLuckyNumber = -1;

  for (const num of arr) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (const num in numCount) {
    if (+num === numCount[num])
      largestLuckyNumber = Math.max(largestLuckyNumber, +num);
  }

  return largestLuckyNumber;
}
console.log({ findLucky: findLucky([2, 2, 3, 4]) });

/**
 * @param {string} char
 * @returns {boolean}
 */
function isLetter(char) {
  const charCode = char.charCodeAt(0);
  const isUpperCaseLetter = charCode <= 90 && charCode >= 65;
  const isLowerCaseLetter = charCode <= 122 && charCode >= 97;
  return isUpperCaseLetter || isLowerCaseLetter;
}

/**
 * @param {string} s
 * @returns {string}
 */
function reverseOnlyLetters(s) {
  let start = 0,
    end = s.length - 1;
  const result = s.split('');

  while (start < end) {
    if (isLetter(s[start]) && isLetter(s[end]))
      [result[start++], result[end--]] = [result[end], result[start]];
    else if (!isLetter(s[start])) start++;
    else if (!isLetter(s[end])) end--;
  }

  return result.join('');
}
console.log({ reverseOnlyLetters: reverseOnlyLetters('ab-cd') });

/**
 * @param {string} text
 * @returns {number}
 */
function maxNumberOfBalloons(text) {
  const charCount = { a: 0, b: 0, l: 0, n: 0, o: 0 };

  for (const char of text) {
    if (char === 'a') charCount[char]++;
    else if (char === 'b') charCount[char]++;
    else if (char === 'l') charCount[char]++;
    else if (char === 'n') charCount[char]++;
    else if (char === 'o') charCount[char]++;
  }

  return Math.min(
    charCount.a,
    charCount.b,
    Math.floor(charCount.l / 2),
    Math.floor(charCount.o / 2),
    charCount.n,
  );
}
console.log({ maxNumberOfBalloons: maxNumberOfBalloons('nlaebolko') });

/**
 *
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function beautifulSubsets(nums, k) {
  const numCount = {};

  for (const num of nums) {
    numCount[num] = 0;
  }

  /**
   * @param {number} idx
   * @returns {number}
   */
  function countBeautifulSubsets(idx) {
    if (idx === nums.length) return 1;

    let totalCount = countBeautifulSubsets(idx + 1);

    if (!numCount[nums[idx] + k] && !numCount[nums[idx] - k]) {
      numCount[nums[idx]]++;
      totalCount += countBeautifulSubsets(idx + 1);
      numCount[nums[idx]]--;
    }

    return totalCount;
  }

  return countBeautifulSubsets(0) - 1;
}
console.log({ beautifulSubsets: beautifulSubsets([2, 4, 6], 2) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findClosestNumber(nums) {
  let closestNumber = Number.MAX_SAFE_INTEGER;

  for (const num of nums) {
    const absNum = Math.abs(closestNumber);
    if (Math.abs(num) < absNum) closestNumber = num;
    else if (num === absNum) closestNumber = num;
  }

  return closestNumber;
}
console.log({ findClosestNumber: findClosestNumber([-4, -2, 1, 4, 8]) });

/**
 * @param {string} coordinates
 * @returns {boolean}
 */
function squareIsWhite(coordinates) {
  const char = coordinates[0].charCodeAt(0) - 97,
    number = +coordinates[1];
  return (
    (char % 2 !== 0 && number % 2 !== 0) || (char % 2 === 0 && number % 2 === 0)
  );
}
console.log({ squareIsWhite: squareIsWhite('a1') });

/**
 * @param {TreeNode | null} root
 * @returns {number[]}
 */
function averageOfLevels(root) {
  const average = [],
    nodes = [root];

  while (nodes.length) {
    const length = nodes.length;
    let sum = 0;

    for (let idx = 0; idx < length; idx++) {
      const node = nodes.shift();
      sum += node.val;
      if (node.left) nodes.push(node.left);
      if (node.right) nodes.push(node.right);
    }

    average.push(sum / length);
  }

  return average;
}

/**
 * @param {string} s
 * @returns {string}
 */
function sortSentence(s) {
  return s
    .split(' ')
    .sort((a, b) => +a[a.length - 1] - +b[b.length - 1])
    .map((word) => word.slice(0, word.length - 1))
    .join(' ');
}
console.log({ sortSentence: sortSentence('is2 sentence4 This1 a3') });

/**
 * @param {string} s
 * @returns {boolean}
 */
function areNumbersAscending(s) {
  const digits = s.split(' ').filter((word) => +word >= 0);

  for (let idx = 0; idx < digits.length - 1; idx++) {
    const current = +digits[idx],
      next = +digits[idx + 1];
    if (current >= next) return false;
  }

  return true;
}
console.log({
  areNumbersAscending: areNumbersAscending(
    '1 box has 3 blue 4 red 6 green and 12 yellow marbles',
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function specialArray(nums) {
  nums.sort((a, b) => a - b);
  let prevNum = -1,
    totalRight = nums.length,
    idx = 0;

  while (idx < nums.length) {
    if (
      nums[idx] === totalRight ||
      (prevNum < totalRight && totalRight < nums[idx])
    )
      return totalRight;

    while (idx + 1 < nums.length && nums[idx] === nums[idx + 1]) idx++;

    prevNum = nums[idx];
    idx++;
    totalRight = nums.length - idx;
  }

  return -1;
}
console.log({ specialArray: specialArray([3, 5]) });

/**
 * @param {string} s
 * @param {string} t
 * @param {number} maxCost
 * @returns {number}
 */
function equalSubstring(s, t, maxCost) {
  let currentCost = 0,
    left = 0,
    result = 0;

  for (let right = 0; right < s.length; right++) {
    currentCost += Math.abs(s[right].charCodeAt(0) - t[right].charCodeAt(0));

    while (currentCost > maxCost) {
      currentCost -= Math.abs(s[left].charCodeAt(0) - t[left].charCodeAt(0));
      left++;
    }

    result = Math.max(result, right - left + 1);
  }

  return result;
}
console.log({ equalSubstring: equalSubstring('abcd', 'bcdf', 3) });

/**
 * @param {string} s
 * @returns {number}
 */
function numSteps(s) {
  let stepCount = 0,
    carry = 0;

  for (let idx = s.length - 1; idx >= 1; idx--) {
    const digit = (parseInt(s[idx]) + carry) % 2;

    if (digit === 0) stepCount++;
    else if (digit === 1) {
      carry = 1;
      stepCount += 2;
    }
  }

  return stepCount + carry;
}
console.log({ numSteps: numSteps('1101') });

/**
 * @param {number[]} arr
 * @returns {number}
 */
function countTriplets(arr) {
  let result = 0;

  for (let i = 0; i < arr.length - 1; i++) {
    let cur = arr[i];

    for (let k = i + 1; k < arr.length; k++) {
      cur ^= arr[k];

      if (cur === 0) result += k - i;
    }
  }

  return result;
}
console.log({ countTriplets: countTriplets([2, 3, 1, 6, 7]) });

/**
 * @param {string} s
 * @returns {number}
 */
function scoreOfString(s) {
  let score = 0;

  for (let idx = 0; idx < s.length - 1; idx++) {
    const current = s[idx].charCodeAt(0),
      next = s[idx + 1].charCodeAt(0);
    score += Math.abs(current - next);
  }

  return score;
}
console.log({ scoreOfString: scoreOfString('hello') });

/**
 * @param {string} s
 * @returns {string}
 */
function reverseVowels(s) {
  const chars = s.split('');
  let left = 0,
    right = s.length - 1;

  while (left <= right) {
    if (!isVowel(chars[left].toLowerCase())) left++;
    else if (!isVowel(chars[right].toLowerCase())) right--;
    else if (
      isVowel(chars[left].toLowerCase()) &&
      isVowel(chars[right].toLowerCase())
    )
      [chars[left++], chars[right--]] = [chars[right], chars[left]];
  }

  return chars.join('');
}
console.log({ reverseVowels: reverseVowels('IceCreAm') });

/**
 * @param {string} s
 */
function reverseString(s) {
  let left = 0,
    right = s.length - 1;

  while (left <= right) {
    [s[left++], s[right--]] = [s[right], s[left]];
  }
}

/**
 * @param {string} s
 * @returns {string}
 */
function finalString(s) {
  const result = [];

  for (const char of s) {
    if (char === 'i') reverseString(result);
    else result.push(char);
  }

  return result.join('');
}
console.log({ finalString: finalString('leetcode is the best platform') });

/**
 * @param {string} s
 * @param {string} t
 * @returns {number}
 */
function appendCharacters(s, t) {
  let first = 0,
    second = 0;

  while (first < s.length && second < t.length) {
    if (s[first] === t[second]) {
      first++;
      second++;
    } else first++;
  }

  return t.length - second;
}
console.log({ appendCharacters: appendCharacters('coaching', 'coding') });

/**
 * @param {string} s
 * @returns {number}
 */
function longestPalindrome(s) {
  const charSeen = new Set();
  let length = 0;

  for (const char of s) {
    if (charSeen.has(char)) {
      charSeen.delete(char);
      length += 2;
    } else charSeen.add(char);
  }

  return charSeen.size > 0 ? length + 1 : length;
}
console.log({ longestPalindrome: longestPalindrome('abccccdd') });

/**
 * @param {string[]} words
 * @returns {string[]}
 */
function commonChars(words) {
  const commonCharCounts = new Array(26).fill(0),
    currentCharCounts = new Array(26);
  const result = [];

  for (const char of words[0]) {
    commonCharCounts[char.charCodeAt(0) - 97]++;
  }

  for (let idx = 1; idx < words.length; idx++) {
    currentCharCounts.fill(0);

    for (const char of words[idx]) {
      currentCharCounts[char.charCodeAt(0) - 97]++;
    }

    for (let letter = 0; letter < 26; letter++) {
      commonCharCounts[letter] = Math.min(
        commonCharCounts[letter],
        currentCharCounts[letter],
      );
    }
  }

  for (let letter = 0; letter < 26; letter++) {
    for (let count = 0; count < commonCharCounts[letter]; count++) {
      result.push(String.fromCharCode(letter + 97));
    }
  }

  return result;
}
console.log({ commonChars: commonChars(['bella', 'label', 'roller']) });

/**
 * @param {number[]} hand
 * @param {number} groupSize
 * @returns {boolean}
 */
function isNStraightHand(hand, groupSize) {
  if (hand.length % groupSize !== 0) return false;

  const count = new Map();

  for (const card of hand) {
    count.set(card, (count.get(card) || 0) + 1);
  }

  const sortedKeys = Array.from(count.keys()).sort((a, b) => a - b);

  for (const key of sortedKeys) {
    if (count.get(key) > 0) {
      const num = count.get(key);

      for (let i = 0; i < groupSize; i++) {
        if ((count.get(key + i) || 0) < num) return false;
        count.set(key + i, count.get(key + i) - num);
      }
    }
  }

  return true;
}
console.log({
  isNStraightHand: isNStraightHand([1, 2, 3, 6, 2, 3, 4, 7, 8], 3),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {boolean}
 */
function checkSubarraySum(nums, k) {
  let prefixMod = 0;
  const modSeen = { 0: -1 };

  for (let i = 0; i < nums.length; i++) {
    prefixMod = (prefixMod + nums[i]) % k;

    if (prefixMod in modSeen) {
      if (i - modSeen[prefixMod] > 1) return true;
    } else modSeen[prefixMod] = i;
  }

  return false;
}
console.log({ checkSubarraySum: checkSubarraySum([23, 2, 4, 6, 7], 6) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function subarraySum(nums, k) {
  let count = 0,
    currentSum = 0;
  const prefixSum = { 0: 1 };

  for (const num of nums) {
    currentSum += num;
    const difference = currentSum - k;
    count += prefixSum[difference] || 0;
    prefixSum[currentSum] = 1 + (prefixSum[currentSum] || 0);
  }

  return count;
}
console.log({ subarraySum: subarraySum([1, 1, 1], 2) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function subarraysDivByK(nums, k) {
  let prefixSum = 0,
    count = 0;
  const remainderCount = { 0: 1 };

  for (const num of nums) {
    prefixSum += num;
    const remainder = ((prefixSum % k) + k) % k;

    if (remainder in remainderCount) {
      count += remainderCount[remainder];
      remainderCount[remainder]++;
    } else remainderCount[remainder] = 1;
  }

  return count;
}
console.log({ subarraysDivByK: subarraysDivByK([4, 5, 0, -2, -3, 1], 5) });

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @returns {number[]}
 */
function relativeSortArray(arr1, arr2) {
  const maxElement = Math.max(...arr1);
  const numCount = new Array(maxElement + 1).fill(0);
  const result = [];

  for (const num of arr1) {
    numCount[num]++;
  }

  for (const num of arr2) {
    while (numCount[num]) {
      result.push(num);
      numCount[num]--;
    }
  }

  for (let idx = 0; idx <= maxElement; idx++) {
    while (numCount[idx]) {
      result.push(idx);
      numCount[idx]--;
    }
  }

  return result;
}
console.log({
  relativeSortArray: relativeSortArray(
    [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
    [2, 1, 4, 3, 9, 6],
  ),
});

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function sortColors(nums) {
  let low = 0,
    high = nums.length - 1,
    mid = 0;

  while (mid <= high) {
    if (nums[mid] === 0) [nums[low++], nums[mid++]] = [nums[mid], nums[low]];
    else if (nums[mid] === 1) mid++;
    else [nums[high--], nums[mid]] = [nums[mid], nums[high]];
  }

  return nums;
}
console.log({ sortColors: sortColors([2, 0, 2, 1, 1, 0]) });

/**
 * @param {number[]} seats
 * @param {number[]} students
 * @returns {number}
 */
function minMovesToSeat(seats, students) {
  seats.sort((a, b) => a - b);
  students.sort((a, b) => a - b);
  let moves = 0;

  for (let idx = 0; idx < seats.length; idx++) {
    moves += Math.abs(seats[idx] - students[idx]);
  }

  return moves;
}
console.log({ minMovesToSeat: minMovesToSeat([3, 1, 5], [2, 7, 4]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minOperations(nums) {
  let moves = 0;

  for (let idx = 1; idx < nums.length; idx++) {
    const previous = nums[idx - 1],
      current = nums[idx];

    if (current <= previous) {
      const value = Math.max(current, previous + 1);
      nums[idx] = value;
      moves += value - current;
    }
  }

  return moves;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minIncrementForUnique(nums) {
  nums.sort((a, b) => a - b);
  return minOperations(nums);
}
console.log({
  minIncrementForUnique: minIncrementForUnique([3, 2, 1, 2, 1, 7]),
});

/**
 * @param {string} columnTitle
 * @returns {number}
 */
function titleToNumber(columnTitle) {
  let columnNumber = 0;
  const length = columnTitle.length;

  for (let idx = 0; idx < length; idx++) {
    columnNumber +=
      26 ** (length - idx - 1) * (columnTitle[idx].charCodeAt(0) - 64);
  }

  return columnNumber;
}
console.log({ titleToNumber: titleToNumber('AB') });

/**
 * @param {string} pattern
 * @param {string} s
 * @returns {boolean}
 */
function wordPattern(pattern, s) {
  const words = s.split(' ');

  if (pattern.length !== words.length) return false;

  const charMap = {};
  const isWordSeen = new Set();

  for (let idx = 0; idx < pattern.length; idx++) {
    const char = pattern[idx],
      word = words[idx];
    if (!charMap[char] && !isWordSeen.has(word)) {
      charMap[char] = word;
      isWordSeen.add(word);
    }
  }

  for (let idx = 0; idx < pattern.length; idx++) {
    if (charMap[pattern[idx]] !== words[idx]) return false;
  }

  return true;
}
console.log({ wordPattern: wordPattern('abba', 'dog cat cat dog') });

/**
 * @param {number} num
 * @returns {boolean}
 */
function isPerfectSquare(num) {
  let start = 0,
    end = num;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (mid * mid === num) return true;
    else if (mid * mid > num) end = mid - 1;
    else start = mid + 1;
  }

  return false;
}
console.log({ isPerfectSquare: isPerfectSquare(16) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function sumOfSquares(nums) {
  let specialSum = 0;

  for (let i = 1; i <= nums.length; i++) {
    if (nums.length % i === 0) specialSum += nums[i - 1] ** 2;
  }

  return specialSum;
}
console.log({ sumOfSquares: sumOfSquares([1, 2, 3, 4]) });

/**
 * @param {number} c
 * @returns {boolean}
 */
function judgeSquareSum(c) {
  let start = 0,
    end = Math.floor(Math.sqrt(c));

  while (start <= end) {
    const sumSquared = start ** 2 + end ** 2;

    if (sumSquared === c) return true;
    else if (sumSquared > c) end--;
    else start++;
  }

  return false;
}
console.log({ judgeSquareSum: judgeSquareSum(5) });

/**
 * @param {number[]} difficulty
 * @param {number[]} profit
 * @param {number[]} worker
 * @returns {number}
 */
function maxProfitAssignment(difficulty, profit, worker) {
  let maxProfit = 0,
    currentIdx = 0;
  let currentDifficulty = 0;
  worker.sort((a, b) => a - b);

  const difficultyWithProfit = [];

  for (let idx = 0; idx < difficulty.length; idx++) {
    difficultyWithProfit.push([difficulty[idx], profit[idx]]);
  }
  difficultyWithProfit.sort((a, b) => a[0] - b[0]);

  for (let workerIdx = 0; workerIdx < worker.length; workerIdx++) {
    for (let idx = currentIdx; idx < difficultyWithProfit.length; idx++) {
      if (worker[workerIdx] >= difficultyWithProfit[idx][0]) {
        currentIdx = idx;
        currentDifficulty = Math.max(
          currentDifficulty,
          difficultyWithProfit[idx][1],
        );
      }
    }
    maxProfit += currentDifficulty;
  }

  return maxProfit;
}
console.log({
  maxProfitAssignment: maxProfitAssignment(
    [2, 4, 6, 8, 10],
    [10, 20, 30, 40, 50],
    [4, 5, 6, 7],
  ),
});

/**
 * @param {number[]} bloomDay
 * @param {number} mid
 * @param {number} k
 * @returns {number}
 */
function getNumOfBouquets(bloomDay, mid, k) {
  let numOfBouquets = 0,
    count = 0;

  for (let i = 0; i < bloomDay.length; i++) {
    if (bloomDay[i] <= mid) count++;
    else count = 0;

    if (count === k) {
      numOfBouquets++;
      count = 0;
    }
  }

  return numOfBouquets;
}

/**
 * @param {number[]} bloomDay
 * @param {number} m
 * @param {number} k
 * @returns {number}
 */
function minDays(bloomDay, m, k) {
  let start = 0,
    end = 0;

  for (const day of bloomDay) {
    end = Math.max(end, day);
  }

  let minDays = -1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (getNumOfBouquets(bloomDay, mid, k) >= m) {
      minDays = mid;
      end = mid - 1;
    } else {
      start = mid + 1;
    }
  }

  return minDays;
}
console.log({ minDays: minDays([1, 10, 3, 10, 2], 3, 1) });

/**
 * @param {number[]} nums
 * @param {number} mid
 * @returns {number}
 */
function getDivisor(nums, mid) {
  let total = 0;

  for (const num of nums) {
    total += Math.ceil(num / mid);
  }

  return total;
}

/**
 * @param {number[]} piles
 * @param {number} h
 * @returns {number}
 */
function minEatingSpeed(piles, h) {
  let start = 0,
    end = Math.max(...piles);

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);

    if (getDivisor(piles, mid) > h) start = mid + 1;
    else end = mid;
  }

  return start;
}
console.log({ minEatingSpeed: minEatingSpeed([3, 6, 7, 11], 8) });

/**
 * @param {number[]} nums
 * @param {number} threshold
 * @returns {number}
 */
function smallestDivisor(nums, threshold) {
  let start = 0,
    end = Math.max(...nums);

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);

    if (getDivisor(nums, mid) > threshold) start = mid + 1;
    else end = mid;
  }

  return start;
}
console.log({ smallestDivisor: smallestDivisor([1, 2, 5, 9], 6) });

/**
 * @param {number[]} arr
 * @param {number} dist
 * @param {number} balls
 * @returns {boolean}
 */
function canPlace(arr, dist, balls) {
  let count = 1,
    lastPlaced = arr[0];

  for (let idx = 1; idx < arr.length; idx++) {
    if (arr[idx] - lastPlaced >= dist) {
      count++;
      lastPlaced = arr[idx];
    }

    if (count >= balls) return true;
  }

  return false;
}

/**
 * @param {number[]} position
 * @param {number} m
 * @returns {number}
 */
function maxDistance(position, m) {
  position.sort((a, b) => a - b);

  let low = 1,
    result = 1;
  let high = Math.floor(
    (position[position.length - 1] - position[0]) / (m - 1),
  );

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);

    if (canPlace(position, mid, m)) {
      result = mid;
      low = mid + 1;
    } else high = mid - 1;
  }

  return result;
}
console.log({ maxDistance: maxDistance([1, 2, 8, 4, 9], 3) });

/**
 * @param {number[]} customers
 * @param {number[]} grumpy
 * @param {number} minutes
 * @returns {number}
 */
function maxSatisfied(customers, grumpy, minutes) {
  let left = 0,
    satisfied = 0;
  let currentWindow = 0,
    maxWindow = 0;

  for (let right = 0; right < customers.length; right++) {
    if (grumpy[right]) currentWindow += customers[right];
    else satisfied += customers[right];

    if (right - left + 1 > minutes) {
      if (grumpy[left]) currentWindow -= customers[left];
      left++;
    }

    maxWindow = Math.max(maxWindow, currentWindow);
  }

  return satisfied + maxWindow;
}
console.log({
  maxSatisfied: maxSatisfied(
    [1, 0, 1, 2, 1, 1, 7, 5],
    [0, 1, 0, 1, 0, 1, 0, 1],
    3,
  ),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function numberOfSubarrays(nums, k) {
  let count = 0,
    oddNums = 0;
  let left = 0,
    middle = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] % 2 === 1) oddNums++;

    while (oddNums > k) {
      if (nums[left] % 2 === 1) oddNums--;
      middle = ++left;
    }

    if (oddNums === k) {
      while (nums[middle] % 2 === 0) middle++;
      count += middle - left + 1;
    }
  }

  return count;
}
console.log({ numberOfSubarrays: numberOfSubarrays([1, 1, 2, 1, 1], 3) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function getPivot(nums) {
  let start = 0,
    end = nums.length - 1;

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);
    if (nums[mid] > nums[end]) start = mid + 1;
    else end = mid;
  }

  return start;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findMin(nums) {
  const pivot = getPivot(nums);
  return nums[pivot];
}
console.log({ findMin: findMin([2, 2, 2, 0, 1]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findMin(nums) {
  const pivot = getPivot(nums);
  return nums[pivot] > nums[0] ? nums[0] : nums[pivot];
}
console.log({ findMin: findMin([2, 2, 2, 0, 1]) });

/**
 * @param {number[]} nums
 * @param {number} target
 * @returns {boolean}
 */
function search(nums, target) {
  let start = 0,
    end = nums.length - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);
    if (nums[mid] === target) return true;

    if (nums[start] === nums[mid] && nums[mid] === nums[end]) {
      start++;
      end--;
      continue;
    }

    if (nums[start] <= nums[mid]) {
      if (nums[start] <= target && target <= nums[mid]) end = mid - 1;
      else start = mid + 1;
    } else {
      if (nums[mid] <= target && target <= nums[end]) start = mid + 1;
      else end = mid - 1;
    }
  }

  return false;
}
console.log({ search: search([4, 5, 6, 7, 0, 1, 2], 0) });

/**
 * @param {TreeNode | null} root
 * @returns {TreeNode | null}
 */
function bstToGst(root) {
  let nodeSum = 0;

  /**
   * @param {TreeNode | null} node
   */
  function bstToGstHelper(node) {
    if (!node) return;

    bstToGstHelper(node.right);
    nodeSum += node.val;
    node.val = nodeSum;
    bstToGstHelper(node.left);
  }

  bstToGstHelper(root);
  return root;
}

/**
 * @param {TreeNode | null} root
 * @returns {TreeNode | null}
 */
function convertBST(root) {
  let nodeSum = 0;

  /**
   * @param {TreeNode | null} node
   */
  function bstToGstHelper(node) {
    if (!node) return;

    bstToGstHelper(node.right);
    nodeSum += node.val;
    node.val = nodeSum;
    bstToGstHelper(node.left);
  }

  bstToGstHelper(root);
  return root;
}

/**
 * @param {number[][]} nums
 * @returns {number}
 */
function numberOfPoints(nums) {
  const points = new Set();

  for (const num of nums) {
    while (num[0] <= num[1]) points.add(num[0]++);
  }

  return points.size;
}
console.log({
  numberOfPoints: numberOfPoints([
    [1, 3],
    [2, 5],
  ]),
});

/**
 * @param {number[]} mountain
 * @returns {number[]}
 */
function findPeaks(mountain) {
  const peakIndices = [];

  for (let idx = 1; idx < mountain.length - 1; idx++) {
    const prev = mountain[idx - 1],
      curr = mountain[idx],
      next = mountain[idx + 1];
    if (curr > prev && curr > next) peakIndices.push(idx);
  }

  return peakIndices;
}
console.log({ findPeaks: findPeaks([2, 4, 4]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findPeakElement(nums) {
  let start = 0,
    end = nums.length - 1;

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);
    if (nums[mid] < nums[mid + 1]) start = mid + 1;
    else end = mid;
  }

  return start;
}
console.log({ findPeakElement: findPeakElement([1, 2, 3, 1]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countHillValley(nums) {
  const uniqueNums = [];

  for (let idx = 0; idx < nums.length; idx++) {
    if (nums[idx] === nums[idx + 1]) continue;
    else uniqueNums.push(nums[idx]);
  }

  let count = 0;

  for (let idx = 1; idx < uniqueNums.length - 1; idx++) {
    const prev = uniqueNums[idx - 1],
      curr = uniqueNums[idx],
      next = uniqueNums[idx + 1];
    if ((curr > prev && curr > next) || (curr < prev && curr < next)) count++;
  }

  return count;
}
console.log({ countHillValley: countHillValley([2, 4, 1, 1, 6, 5]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function separateDigits(nums) {
  const digits = [];

  for (let idx = 0; idx < nums.length; idx++) {
    let num = nums[idx];
    const currentDigits = [];

    while (num > 0) {
      currentDigits.unshift(num % 10);
      num = Math.floor(num / 10);
    }

    digits.push(...currentDigits);
  }

  return digits;
}
console.log({ separateDigits: separateDigits([13, 25, 83, 77]) });

/**
 * @param {number[]} arr
 * @returns {boolean}
 */
function threeConsecutiveOdds(arr) {
  if (arr.length < 3) return false;

  for (let idx = 0; idx < arr.length - 2; idx++) {
    if (arr[idx] % 2 === 1 && arr[idx + 1] % 2 === 1 && arr[idx + 2] % 2 === 1)
      return true;
  }

  return false;
}
console.log({ threeConsecutiveOdds: threeConsecutiveOdds([2, 6, 4, 1]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minDifference(nums) {
  if (nums.length <= 4) return 0;

  nums.sort((a, b) => a - b);

  let minDiff = Number.MAX_SAFE_INTEGER;

  for (let left = 0, right = nums.length - 4; left < 4; left++, right++) {
    minDiff = Math.min(minDiff, nums[right] - nums[left]);
  }

  return minDiff;
}
console.log({ minDifference: minDifference([5, 3, 2, 4]) });

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function mergeNodes(head) {
  let valuePtr = head;
  let resultList = null;
  let sum = 0;
  let isFirstNode = true;
  let currentResultNode = null;

  while (valuePtr) {
    sum += valuePtr.val;

    if (valuePtr.val === 0) {
      if (isFirstNode) {
        resultList = new ListNode(sum);
        currentResultNode = resultList;
        isFirstNode = false;
      } else {
        currentResultNode.next = new ListNode(sum);
        currentResultNode = currentResultNode.next;
      }
      sum = 0;
    }

    valuePtr = valuePtr.next;
  }

  return resultList.next;
}

/**
 * @param {ListNode | null} head
 * @returns {number[]}
 */
function nodesBetweenCriticalPoints(head) {
  const distance = [-1, -1];
  let current = head.next,
    previous = head;
  let currentIndex = 1,
    previousCriticalIndex = 0,
    firstCriticalIndex = 0;
  let minDistance = Number.MAX_SAFE_INTEGER;

  while (current.next) {
    const left = previous.val;
    const center = current.val;
    const right = current.next.val;

    if (
      (center > left && center > right) ||
      (center < left && center < right)
    ) {
      if (previousCriticalIndex === 0) {
        previousCriticalIndex = currentIndex;
        firstCriticalIndex = currentIndex;
      } else {
        minDistance = Math.min(
          minDistance,
          currentIndex - previousCriticalIndex,
        );
        previousCriticalIndex = currentIndex;
      }
    }

    previous = current;
    current = current.next;
    currentIndex++;
  }

  if (minDistance !== Number.MAX_SAFE_INTEGER) {
    distance[0] = minDistance;
    distance[1] = previousCriticalIndex - firstCriticalIndex;
  }

  return distance;
}

/**
 * @param {number} n
 * @param {number} time
 * @returns {number}
 */
function passThePillow(n, time) {
  const rounds = Math.floor(time / (n - 1));
  const remainder = time % (n - 1);
  return rounds % 2 === 1 ? n - remainder : remainder + 1;
}
console.log({ passThePillow: passThePillow(10, 2) });

/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @returns {number}
 */
function numWaterBottles(numBottles, numExchange) {
  if (numExchange > numBottles) return numBottles;

  let emptyBottles = numBottles,
    extraBottles = 0;

  while (emptyBottles > 0) {
    emptyBottles = emptyBottles - numExchange + 1;
    if (emptyBottles > 0) extraBottles++;
  }

  return numBottles + extraBottles;
}
console.log({ numWaterBottles: numWaterBottles(9, 3) });

/**
 * @param {number} n
 * @param {number} k
 * @returns {number}
 */
function findTheWinner(n, k) {
  let ans = 0;

  for (let idx = 2; idx <= n; idx++) {
    ans = (ans + k) % idx;
  }

  return ans + 1;
}
console.log({ findTheWinner: findTheWinner(5, 2) });

/**
 * @param {number[][]} customers
 * @returns {number}
 */
function averageWaitingTime(customers) {
  let waitingTime = 0,
    currentTime = 0;

  for (const [arrival, wait] of customers) {
    currentTime = Math.max(currentTime, arrival) + wait;
    waitingTime += currentTime - arrival;
  }

  return waitingTime / customers.length;
}
console.log({
  averageWaitingTime: averageWaitingTime([
    [1, 2],
    [2, 5],
    [4, 3],
  ]),
});

/**
 * @param {string} s
 * @returns {string[]}
 */
function cellsInRange(s) {
  const cells = [];

  for (
    let charIdx = s[0].charCodeAt(0);
    charIdx <= s[3].charCodeAt(0);
    charIdx++
  ) {
    for (let numIdx = +s[1]; numIdx <= +s[4]; numIdx++) {
      cells.push(`${String.fromCharCode(charIdx)}${numIdx}`);
    }
  }

  return cells;
}
console.log({ cellsInRange: cellsInRange('K1:L2') });

/**
 * @param {string[]} arr
 * @param {number} left
 * @param {number} right
 */
function reverseInterval(arr, left, right) {
  while (left < right) {
    [arr[left++], arr[right--]] = [arr[right], arr[left]];
  }
}

/**
 * @param {string} s
 * @returns {string}
 */
function reverseParentheses(s) {
  const result = s.split('');
  const closingStack = [];

  for (let idx = result.length - 1; idx >= 0; idx--) {
    if (s.at(idx) === ')') closingStack.push(idx);

    if (s.at(idx) === '(') {
      const last = closingStack.pop();
      result[idx] = null;
      result[last] = null;
      reverseInterval(result, idx + 1, last - 1);
    }
  }

  return result.join('');
}
console.log({ reverseParentheses: reverseParentheses('(abcd)') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumOperations(nums) {
  let operations = 0;

  for (const num of nums) {
    operations += Math.min(num % 3, 3 - (num % 3));
  }

  return operations;
}
console.log({ minimumOperations: minimumOperations([1, 2, 3, 4, 5, 6]) });

/**
 * @param {number[][]} descriptions
 * @returns {TreeNode | null}
 */
function createBinaryTree(descriptions) {
  const childrens = new Set();
  const nodes = {};

  for (const [parent, child, isLeft] of descriptions) {
    childrens.add(child);

    if (!nodes[parent]) nodes[parent] = new TreeNode(parent);
    if (!nodes[child]) nodes[child] = new TreeNode(child);

    if (isLeft) nodes[parent].left = nodes[child];
    else nodes[parent].right = nodes[child];
  }

  for (const [parent] of descriptions) {
    if (!childrens.has(parent)) return nodes[parent];
  }
}
console.log({
  createBinaryTree: createBinaryTree([
    [20, 15, 1],
    [20, 17, 0],
    [50, 20, 1],
    [50, 80, 0],
    [80, 19, 1],
  ]),
});

/**
 * @param {TreeNode | null} node
 * @param {number} target
 * @param {string[]} path
 * @returns {boolean}
 */
function findPath(node, target, path) {
  if (!node) return false;
  if (node.val === target) return true;

  path.push('L');
  if (findPath(node.left, target, path)) return true;
  path.pop();

  path.push('R');
  if (findPath(node.right, target, path)) return true;
  path.pop();

  return false;
}

/**
 * @param {TreeNode | null} root
 * @param {number} startValue
 * @param {number} destValue
 * @returns {string}
 */
function getDirections(root, startValue, destValue) {
  const startPath = [],
    destPath = [];

  findPath(root, startValue, startPath);
  findPath(root, destValue, destPath);

  let directions = '',
    commonPathLength = 0;
  const maxLength = Math.min(startPath.length, destPath.length);

  while (
    commonPathLength < maxLength &&
    startPath[commonPathLength] === destPath[commonPathLength]
  ) {
    commonPathLength++;
  }

  for (let i = 0; i < startPath.length - commonPathLength; i++) {
    directions += 'U';
  }

  for (let i = commonPathLength; i < destPath.length; i++) {
    directions += destPath[i];
  }

  return directions;
}

/**
 * @param {TreeNode | null} root
 * @param {number[]} to_delete
 * @returns {Array<TreeNode | null>}
 */
function delNodes(root, to_delete) {
  const toDelete = new Set(to_delete),
    res = [];

  /**
   * @param {TreeNode | null} node
   * @param {boolean} isRoot
   * @returns {TreeNode | null}
   */
  function dfs(node, isRoot) {
    if (!node) return null;

    const deleted = toDelete.has(node.val);

    if (isRoot && !deleted) res.push(node);

    node.left = dfs(node.left, deleted);
    node.right = dfs(node.right, deleted);

    return deleted ? null : node;
  }

  dfs(root, true);

  return res;
}

/**
 * @param {TreeNode | null} root
 * @param {number} distance
 * @returns {number}
 */
function countPairs(root, distance) {
  let ans = 0;

  /**
   * @param {TreeNode | null} node
   * @returns {number[]}
   */
  function dfs(node) {
    if (!node) return [];
    if (!node.left && !node.right) return [0];

    const leftDistances = dfs(node.left);
    const rightDistances = dfs(node.right);

    for (const l of leftDistances) {
      for (const r of rightDistances) {
        if (l + r + 2 <= distance) ans++;
      }
    }

    const distances = [];

    for (const l of leftDistances) distances.push(l + 1);
    for (const r of rightDistances) distances.push(r + 1);

    return distances;
  }

  dfs(root);
  return ans;
}

/**
 * @param {number[][]} matrix
 * @returns {number[]}
 */
function luckyNumbers(matrix) {
  const minValues = [],
    maxValues = [],
    luckyNumber = [];

  for (const row of matrix) {
    minValues.push(Math.min(...row));
  }

  for (let colIdx = 0; colIdx < matrix[0].length; colIdx++) {
    const colValues = [];

    for (let rowIdx = 0; rowIdx < matrix.length; rowIdx++) {
      colValues.push(matrix[rowIdx][colIdx]);
    }

    maxValues.push(Math.max(...colValues));
  }

  for (let rowIdx = 0; rowIdx < minValues.length; rowIdx++) {
    for (let colIdx = 0; colIdx < maxValues.length; colIdx++) {
      if (minValues[rowIdx] === maxValues[colIdx]) {
        luckyNumber.push(minValues[rowIdx]);
        break;
      }
    }
  }

  return luckyNumber;
}
console.log({
  luckyNumbers: luckyNumbers([
    [3, 7, 8],
    [9, 11, 13],
    [15, 16, 17],
  ]),
});

/**
 * @param {number[]} rowSum
 * @param {number[]} colSum
 * @returns {number[][]}
 */
function restoreMatrix(rowSum, colSum) {
  const ROWS = rowSum.length,
    COLS = colSum.length;
  const res = Array.from({ length: ROWS }, () => Array(COLS).fill(0));

  for (let row = 0; row < ROWS; row++) {
    res[row][0] = rowSum[row];
  }

  for (let col = 0; col < COLS; col++) {
    let curColSum = 0;

    for (let row = 0; row < ROWS; row++) {
      curColSum += res[row][col];
    }

    let row = 0;

    while (curColSum > colSum[col]) {
      const diff = curColSum - colSum[col];
      const maxShift = Math.min(res[row][col], diff);
      res[row][col] -= maxShift;
      res[row][col + 1] += maxShift;
      curColSum -= maxShift;
      row++;
    }
  }

  return res;
}
console.log({ restoreMatrix: restoreMatrix([3, 8], [4, 7]) });

/**
 * @param {string[]} words
 * @param {string} x
 * @returns {number[]}
 */
function findWordsContaining(words, x) {
  const indices = [];

  for (let idx = 0; idx < words.length; idx++) {
    const word = words[idx];
    let start = 0,
      end = word.length - 1;

    while (start <= end) {
      if (word[start++] === x || word[end--] === x) {
        indices.push(idx);
        break;
      }
    }
  }

  return indices;
}
console.log({
  findWordsContaining: findWordsContaining(['leet', 'code'], 'e'),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function differenceOfSum(nums) {
  let digitSum = 0;

  const elementSum = nums.reduce((acc, cur) => {
    let curNum = cur;

    while (curNum > 0) {
      const digit = curNum % 10;
      curNum = Math.floor(curNum / 10);
      digitSum += digit;
    }

    return cur + acc;
  }, 0);

  return Math.abs(digitSum - elementSum);
}
console.log({ differenceOfSum: differenceOfSum([1, 15, 6, 3]) });

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number}
 */
function addedInteger(nums1, nums2) {
  return Math.min(...nums2) - Math.min(...nums1);
}
console.log({ addedInteger: addedInteger([5, 7, 3], [2, 6, 8]) });

/**
 * @param {number[]} nums
 * @param {number} target
 * @returns {number[]}
 */
function targetIndices(nums, target) {
  let cnt1 = 0,
    cnt2 = 0;

  for (const num of nums) {
    if (num < target) {
      cnt1++;
    } else if (num === target) {
      cnt2++;
    }
  }

  const res = [];

  for (let i = cnt1; i < cnt1 + cnt2; i++) {
    res.push(i);
  }

  return res;
}
console.log({ targetIndices: targetIndices([1, 2, 5, 2, 3], 2) });

/**
 * @param {number[]} mapping
 * @param {number[]} nums
 * @returns {number[]}
 */
function sortJumbled(mapping, nums) {
  const mappedNums = new Map();

  for (const num of nums) {
    const numStr = `${num}`;
    let mappedNum = '';

    for (let i = 0; i < numStr.length; i++) {
      mappedNum += mapping[+numStr.charAt(i)];
    }

    mappedNums.set(num, +mappedNum);
  }

  return nums.sort((a, b) => mappedNums.get(a) - mappedNums.get(b));
}
console.log({
  sortJumbled: sortJumbled([8, 9, 4, 0, 2, 1, 3, 5, 7, 6], [991, 338, 38]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function triangularSum(nums) {
  while (nums.length > 1) {
    const newNums = [];

    for (let idx = 0; idx < nums.length - 1; idx++) {
      newNums.push((nums[idx] + nums[idx + 1]) % 10);
    }

    nums = [...newNums];
  }

  return nums[0];
}
console.log({ triangularSum: triangularSum([1, 2, 3, 4, 5]) });

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function digitSum(s, k) {
  while (s.length > k) {
    const nums = [];
    let num = 0,
      count = 0;

    for (let idx = 0; idx < s.length; idx++) {
      num += +s[idx];
      count++;

      if (count === k) {
        nums.push(num);
        num = 0;
        count = 0;
      }
    }

    if (count > 0) nums.push(num);

    s = nums.join('');
  }

  return s;
}
console.log({ digitSum: digitSum('11111222223', 3) });

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function insertGreatestCommonDivisors(head) {
  if (!head || !head.next) return head;

  /**
   * @param {number} a
   * @param {number} b
   * @returns {number}
   */
  function gcd(a, b) {
    while (b) {
      const temp = b;
      b = a % b;
      a = temp;
    }

    return a;
  }

  const nums = [];
  let current = head;

  while (current) {
    nums.push(current.val);
    current = current.next;
  }

  const divisors = [];

  for (let i = 0; i < nums.length - 1; i++) {
    divisors.push(gcd(nums[i], nums[i + 1]));
  }

  const newHead = new ListNode();
  let newCurrent = newHead;

  for (let i = 0; i < nums.length; i++) {
    newCurrent.next = new ListNode(nums[i]);
    newCurrent = newCurrent.next;

    if (i < divisors.length) {
      newCurrent.next = new ListNode(divisors[i]);
      newCurrent = newCurrent.next;
    }
  }

  return newHead.next;
}

/**
 * @param {number} n
 * @param {number} m
 * @returns {number}
 */
function differenceOfSums(n, m) {
  const x = Math.floor(n / m);
  return (n * (n + 1)) / 2 - (2 * m * x * (x + 1)) / 2;
}
console.log({ differenceOfSums: differenceOfSums(10, 2) });

/**
 * @param {string[]} details
 * @returns {number}
 */
function countSeniors(details) {
  let seniorCount = 0;

  for (const detail of details) {
    const age = +`${detail[11]}${detail[12]}`;
    if (age > 60) seniorCount++;
  }

  return seniorCount;
}
console.log({
  countSeniors: countSeniors([
    '7868190130M7522',
    '5303914400F9211',
    '9273338290F4010',
  ]),
});

/**
 * @param {number[]} nums
 * @param {number} pivot
 * @returns {number[]}
 */
function pivotArray(nums, pivot) {
  const result = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < pivot) result.push(nums[i]);
  }

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === pivot) result.push(nums[i]);
  }

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > pivot) result.push(nums[i]);
  }

  return result;
}
console.log({ pivotArray: pivotArray([2, 3, 1, 4, 5], 3) });

/**
 * @param {number} n
 * @returns {number}
 */
function minOperations(n) {
  return n ** 2 / 4;
}
console.log({ minOperations: minOperations(10) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minSwaps(nums) {
  const length = nums.length,
    totalOnes = nums.filter((num) => num === 1).length;
  let left = 0,
    windowOnes = 0,
    maxWindowOnes = 0;

  for (let right = 0; right < 2 * length; right++) {
    if (nums[right % length]) windowOnes++;
    if (right - left + 1 > totalOnes) windowOnes -= nums[left++ % length];
    maxWindowOnes = Math.max(maxWindowOnes, windowOnes);
  }

  return totalOnes - maxWindowOnes;
}
console.log({ minSwaps: minSwaps([0, 1, 0, 1, 1, 0, 0]) });

/**
 * @param {number[]} target
 * @param {number[]} arr
 * @returns {boolean}
 */
function canBeEqual(target, arr) {
  const targetCount = new Map();

  for (const num of arr) {
    targetCount.set(num, (targetCount.get(num) || 0) + 1);
  }

  for (const num of target) {
    if (!targetCount.get(num)) return false;

    targetCount.set(num, targetCount.get(num) - 1);
    if (targetCount.get(num) === 0) targetCount.delete(num);
  }

  return targetCount.size === 0;
}
console.log({ canBeEqual: canBeEqual([1, 2, 3, 4], [2, 4, 1, 3]) });

/**
 * @param {number[]} nums
 * @param {number} n
 * @param {number} left
 * @param {number} right
 * @returns {number}
 */
function rangeSum(nums, n, left, right) {
  const subArraySum = [],
    MOD = 10 ** 9 + 7;

  for (let i = 0; i < n; i++) {
    let currentSum = 0;

    for (let j = i; j < n; j++) {
      currentSum += nums[j];
      subArraySum.push(currentSum);
    }
  }

  subArraySum.sort((a, b) => a - b);

  let rangeSum = 0;

  for (let i = left - 1; i < right; i++) {
    rangeSum = (rangeSum + subArraySum[i]) % MOD;
  }

  return rangeSum;
}
console.log({ rangeSum: rangeSum([1, 2, 3, 4], 4, 1, 5) });

/**
 * @param {string[]} arr
 * @param {number} k
 * @returns {string}
 */
function kthDistinct(arr, k) {
  const strCount = new Map();

  for (const str of arr) {
    strCount.set(str, (strCount.get(str) || 0) + 1);
  }

  let distinctCount = 0;

  for (const [str, count] of strCount) {
    if (count === 1) if (++distinctCount === k) return str;
  }

  return '';
}
console.log({ kthDistinct: kthDistinct(['d', 'b', 'c', 'b', 'c', 'a'], 2) });

/**
 * @param {string} word
 * @returns {number}
 */
function minimumPushes(word) {
  const charCount = new Array(26).fill(0);

  for (const char of word) {
    charCount[char.charCodeAt(0) - 'a'.charCodeAt(0)]++;
  }

  charCount.sort((a, b) => b - a);

  let result = 0;

  for (let idx = 0; idx < charCount.length; idx++) {
    result += charCount[idx] * (1 + Math.floor(idx / 8));
  }

  return result;
}
console.log({ minimumPushes: minimumPushes('abcde') });

/**
 * @param {string} s
 * @param {string} t
 * @returns {number}
 */
function findPermutationDifference(s, t) {
  let difference = 0;
  const charIndexInS = new Map();

  for (let idx = 0; idx < s.length; idx++) {
    charIndexInS.set(s[idx], idx);
  }

  for (let idx = 0; idx < t.length; idx++) {
    difference += Math.abs(charIndexInS.get(t[idx]) - idx);
  }

  return difference;
}
console.log({
  findPermutationDifference: findPermutationDifference('abc', 'bac'),
});

/**
 * @param {number} num
 * @returns {string}
 */
function numberToWords(num) {
  if (num === 0) return 'Zero';

  const ones = {
    1: 'One',
    2: 'Two',
    3: 'Three',
    4: 'Four',
    5: 'Five',
    6: 'Six',
    7: 'Seven',
    8: 'Eight',
    9: 'Nine',
    10: 'Ten',
    11: 'Eleven',
    12: 'Twelve',
    13: 'Thirteen',
    14: 'Fourteen',
    15: 'Fifteen',
    16: 'Sixteen',
    17: 'Seventeen',
    18: 'Eighteen',
    19: 'Nineteen',
  };

  const tens = {
    20: 'Twenty',
    30: 'Thirty',
    40: 'Forty',
    50: 'Fifty',
    60: 'Sixty',
    70: 'Seventy',
    80: 'Eighty',
    90: 'Ninety',
  };

  function getString(n) {
    const res = [];
    const hundreds = Math.floor(n / 100);

    if (hundreds) res.push(ones[hundreds] + ' Hundred');

    const lastTwo = n % 100;

    if (lastTwo >= 20) {
      const tensDigit = Math.floor(lastTwo / 10),
        onesDigit = lastTwo % 10;
      res.push(tens[tensDigit * 10]);
      if (onesDigit) res.push(ones[onesDigit]);
    } else if (lastTwo) res.push(ones[lastTwo]);

    return res.join(' ');
  }

  const postfix = ['', ' Thousand', ' Million', ' Billion'];
  let idx = 0;

  const res = [];

  while (num) {
    const digits = num % 1000;
    const str = getString(digits);
    if (str) res.push(str + postfix[idx]);
    num = Math.floor(num / 1000);
    idx++;
  }

  return res.reverse().join(' ');
}
console.log({ numberToWords: numberToWords(123) });

/**
 * @param {number} rows
 * @param {number} cols
 * @param {number} rStart
 * @param {number} cStart
 * @returns {number[][]}
 */
function spiralMatrixIII(rows, cols, rStart, cStart) {
  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  const res = [];

  for (let step = 1, direction = 0; res.length < rows * cols; ) {
    for (let i = 0; i < 2; ++i) {
      for (let j = 0; j < step; ++j) {
        if (rStart >= 0 && rStart < rows && cStart >= 0 && cStart < cols)
          res.push([rStart, cStart]);
        rStart += directions[direction][0];
        cStart += directions[direction][1];
      }

      direction = (direction + 1) % 4;
    }

    ++step;
  }

  return res;
}
console.log({ spiralMatrixIII: spiralMatrixIII(1, 4, 0, 0) });

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function numMagicSquaresInside(grid) {
  const rows = grid.length,
    cols = grid[0].length;

  /**
   * @param {number} row
   * @param {number} col
   * @returns {0 | 1}
   */
  function magic(row, col) {
    const values = new Set();

    for (let i = row; i < row + 3; i++) {
      for (let j = col; j < col + 3; j++) {
        if (values.has(grid[i][j]) || grid[i][j] < 1 || grid[i][j] > 9)
          return 0;
        values.add(grid[i][j]);
      }
    }

    for (let i = row; i < row + 3; i++) {
      if (grid[i][col] + grid[i][col + 1] + grid[i][col + 2] !== 15) return 0;
    }

    for (let i = col; i < col + 3; i++) {
      if (grid[row][i] + grid[row + 1][i] + grid[row + 2][i] !== 15) return 0;
    }

    if (
      grid[row][col] + grid[row + 1][col + 1] + grid[row + 2][col + 2] !== 15 ||
      grid[row][col + 2] + grid[row + 1][col + 1] + grid[row + 2][col] !== 15
    )
      return 0;

    return 1;
  }

  let result = 0;

  for (let row = 0; row < rows - 2; row++) {
    for (let col = 0; col < cols - 2; col++) {
      result += magic(row, col);
    }
  }

  return result;
}
console.log({
  numMagicSquaresInside: numMagicSquaresInside([
    [4, 3, 8, 4],
    [9, 5, 1, 9],
    [2, 7, 6, 2],
  ]),
});

/**
 * @param {string[]} grid
 * @returns {number}
 */
function regionsBySlashes(grid) {
  const matrix = Array.from({ length: grid.length * 3 }, () =>
    Array(grid[0].length * 3),
  );
  const mapChar = {
    ' ': [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ],
    '/': [
      [0, 0, 1],
      [0, 1, 0],
      [1, 0, 0],
    ],
    '\\': [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
  };

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      const seq = mapChar[grid[i][j]];

      for (let k = 0; k < 3; k++) {
        for (let l = 0; l < 3; l++) {
          matrix[i * 3 + k][j * 3 + l] = seq[k][l];
        }
      }
    }
  }

  let count = 0;
  const DIRECTIONS = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  /**
   * @param {number} i
   * @param {number} j
   * @returns {boolean}
   */
  function dfs(i, j) {
    if (matrix[i][j] !== 0) return false;
    matrix[i][j] = -1;

    for (const [dy, dx] of DIRECTIONS) {
      const newRow = i + dy;
      const newCol = j + dx;

      if (
        newRow < 0 ||
        newCol < 0 ||
        newRow === matrix.length ||
        newCol === matrix[0].length ||
        matrix[newRow][newCol] !== 0
      ) {
        continue;
      }

      dfs(newRow, newCol);
    }

    return true;
  }

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[0].length; j++) {
      if (dfs(i, j)) count++;
    }
  }

  return count;
}
console.log({ regionsBySlashes: regionsBySlashes([' /', '/ ']) });

class KthLargest {
  constructor(k, nums) {
    this.k = k;
    this.minHeap = [];

    for (const num of nums) {
      this.add(num);
    }
  }

  add(val) {
    if (this.minHeap.length < this.k || this.minHeap[0] < val) {
      pushHeap(this.minHeap, val);
      if (this.minHeap.length > this.k) {
        popHeap(this.minHeap);
      }
    }
    return this.minHeap[0];
  }
}

/**
 * @param {number[]} arr
 * @param {number} value
 */
function pushHeap(arr, value) {
  arr.push(value);
  let index = arr.length - 1;

  while (index > 0) {
    const parentIndex = Math.floor((index - 1) / 2);
    if (arr[parentIndex] <= arr[index]) break;
    [arr[index], arr[parentIndex]] = [arr[parentIndex], arr[index]];
    index = parentIndex;
  }
}

/**
 * @param {number[]} arr
 * @returns {number | void}
 */
function popHeap(arr) {
  if (arr.length === 0) return;
  const root = arr[0];
  arr[0] = arr.pop();
  heapify(arr, 0);
  return root;
}

/**
 * @param {number[]} arr
 * @param {number} index
 */
function heapify(arr, index) {
  let smallest = index;
  const left = 2 * index + 1;
  const right = 2 * index + 2;

  if (left < arr.length && arr[left] < arr[smallest]) {
    smallest = left;
  }

  if (right < arr.length && arr[right] < arr[smallest]) {
    smallest = right;
  }

  if (smallest !== index) {
    [arr[index], arr[smallest]] = [arr[smallest], arr[index]];
    heapify(arr, smallest);
  }
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function smallestDistancePair(nums, k) {
  nums.sort((a, b) => a - b);

  let start = 0,
    end = Math.max(...nums);

  /**
   * @param {number} dist
   * @returns {number}
   */
  function getPairs(dist) {
    let left = 0,
      pairs = 0;

    for (let right = 0; right < nums.length; right++) {
      while (nums[right] - nums[left] > dist) {
        left++;
      }

      pairs += right - left;
    }

    return pairs;
  }

  while (start < end) {
    const mid = start + Math.floor((end - start) / 2);
    const pairs = getPairs(mid);
    pairs >= k ? (end = mid) : (start = mid + 1);
  }

  return start;
}
console.log({ smallestDistancePair: smallestDistancePair([1, 3, 1], 1) });

/**
 * @param {number[][]} arrays
 * @returns {number}
 */
function maxDistance(arrays) {
  let currentMin = arrays[0][0],
    currentMax = arrays[0][arrays[0].length - 1];
  let result = 0;

  for (let idx = 1; idx < arrays.length; idx++) {
    const num = arrays[idx];
    result = Math.max(
      result,
      num[num.length - 1] - currentMin,
      currentMax - num[0],
    );
    currentMax = Math.max(currentMax, num[num.length - 1]);
    currentMin = Math.min(currentMin, num[0]);
  }

  return result;
}
console.log({
  maxDistance: maxDistance([
    [1, 2, 3],
    [4, 5],
    [1, 2, 3],
  ]),
});

/**
 * @param {string} allowed
 * @param {string[]} words
 * @returns {number}
 */
function countConsistentStrings(allowed, words) {
  let count = 0;
  const allowedChars = new Set(allowed);

  for (const word of words) {
    const distinctChars = new Set(word);
    let isPresent = true;

    for (const char of distinctChars) {
      if (!allowedChars.has(char)) isPresent = false;
    }

    if (isPresent) count++;
  }

  return count;
}
console.log({
  countConsistentStrings: countConsistentStrings('ab', [
    'ad',
    'bd',
    'aaab',
    'baa',
    'badab',
  ]),
});

/**
 * @param {number} n
 * @param {number} start
 * @returns {number}
 */
function xorOperation(n, start) {
  const nums = Array.from({ length: n }, (_, idx) => start + 2 * idx);
  let result = 0;

  nums.forEach((num) => (result ^= num));

  return result;
}
console.log({ xorOperation: xorOperation(5, 0) });

/**
 * @param {string} s
 * @param {string} letter
 * @returns {number}
 */
function percentageLetter(s, letter) {
  let letterCount = 0;

  for (const char of s) {
    if (char === letter) letterCount++;
  }

  return Math.floor((letterCount / s.length) * 100);
}
console.log({ percentageLetter: percentageLetter('hello', 'o') });

/**
 * @param {number} num
 * @returns {number}
 */
function findComplement(num) {
  let m = num,
    mask = 0;

  if (num === 0) return 1;

  while (m !== 0) {
    mask = (mask << 1) | 1;
    m = m >> 1;
  }

  let ans = ~num & mask;

  return ans;
}
console.log({ findComplement: findComplement(5) });

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number[]}
 */
function findIntersectionValues(nums1, nums2) {
  let answer1 = 0,
    answer2 = 0;
  const uniqueNums1 = new Set(nums1),
    uniqueNums2 = new Set(nums2);

  for (const num of nums1) {
    if (uniqueNums2.has(num)) answer1++;
  }

  for (const num of nums2) {
    if (uniqueNums1.has(num)) answer2++;
  }

  return [answer1, answer2];
}
console.log({
  findIntersectionValues: findIntersectionValues(
    [1, 2, 3, 4, 5],
    [2, 4, 6, 8, 10],
  ),
});

/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function getCommonDivisor(a, b) {
  while (b) {
    [a, b] = [b, a % b];
  }
  return Math.abs(a);
}

/**
 * @param {string} expression
 * @returns {string}
 */
function fractionAddition(expression) {
  const digits = [];
  let idx = 0;

  while (idx < expression.length) {
    const char = expression[idx],
      nextChar = expression[idx + 1];

    if (+char > 1 && +char < 10) {
      digits.push(+char);
      idx++;
    } else if (char === '1' && nextChar === '0') {
      digits.push(+`${char}${nextChar}`);
      idx++;
    } else if (char === '1') {
      digits.push(+char);
      idx++;
    } else {
      const digit = expression[idx + 1],
        nextDigit = expression[idx + 2];

      if (char === '-' || char === '+') {
        if (digit === '1' && nextDigit === '0') {
          digits.push(+`${char}${digit}${nextDigit}`);
          idx++;
        } else digits.push(+`${char}${digit}`);
      }

      if (char === '/') {
        if (digit === '1' && nextDigit === '0') {
          digits.push(+`${digit}${nextDigit}`);
          idx++;
        } else digits.push(+digit);
      }

      idx += 2;
    }
  }

  const L_C_M = [...new Set(digits.filter((_, idx) => idx % 2 === 1))].reduce(
    (acc, curr) => (acc *= curr),
    1,
  );

  const numeratorSum = digits.reduce((acc, curr, idx) => {
    if (idx % 2 === 0) acc += curr * (L_C_M / digits[idx + 1]);
    return acc;
  }, 0);

  const commonDivisor = getCommonDivisor(numeratorSum, L_C_M);
  const numerator = numeratorSum / commonDivisor;
  const denominator = L_C_M / commonDivisor;

  return numeratorSum === 0 ? '0/1' : `${numerator}/${denominator}`;
}
console.log({ fractionAddition: fractionAddition('-1/2+1/2') });

/**
 * @param {string[]} words
 * @returns {number}
 */
function similarPairs(words) {
  let pairsCount = 0;

  for (let i = 0; i < words.length; i++) {
    const wordOne = new Set(words[i]);

    for (let j = i + 1; j < words.length; j++) {
      const wordTwo = new Set(words[j]);

      if (
        wordOne.size === wordTwo.size &&
        new Set([...wordOne, ...wordTwo]).size === wordOne.size
      )
        pairsCount++;
    }
  }

  return pairsCount;
}
console.log({ similarPairs: similarPairs('eat', 'beat', 'ate') });

/**
 * @param {_Node | null} root
 * @returns {number[]}
 */
function postorder(root) {
  /**
   * @param {_Node | null} node
   * @param {number[]} values
   * @returns {number[]}
   */
  function getValues(node, values) {
    if (!node) return values;

    for (const child of node.children) {
      getValues(child, values);
    }

    values.push(node.val);

    return values;
  }

  return getValues(root, []);
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {boolean}
 */
function isPossibleDivide(nums, k) {
  if (nums.length % k !== 0) return false;

  const count = new Map();

  for (const card of nums) {
    count.set(card, (count.get(card) || 0) + 1);
  }

  const sortedKeys = Array.from(count.keys()).sort((a, b) => a - b);

  for (const key of sortedKeys) {
    if (count.get(key) > 0) {
      const num = count.get(key);

      for (let i = 0; i < k; i++) {
        if ((count.get(key + i) || 0) < num) return false;
        count.set(key + i, count.get(key + i) - num);
      }
    }
  }

  return true;
}
console.log({
  isPossibleDivide: isPossibleDivide([1, 2, 3, 3, 4, 4, 5, 6], 4),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function mostFrequentEven(nums) {
  const numCount = {};

  for (const num of nums) {
    if (num % 2 === 0) numCount[num] = (numCount[num] || 0) + 1;
  }

  const maxCount = Object.values(numCount).reduce(
    (acc, curr) => Math.max(acc, curr),
    0,
  );
  const minElement = Object.keys(numCount).filter((num) => {
    if (numCount[num] === maxCount) return numCount[num];
  });

  if (minElement.length) return +minElement[0];
  return -1;
}
console.log({ mostFrequentEven: mostFrequentEven([0, 1, 2, 2, 4, 4, 1]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function frequencySort(nums) {
  const sortedNums = [],
    numCount = {};

  for (const num of nums) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  const sortedNumCount = Object.entries(numCount).sort((a, b) => {
    if (a[1] === b[1]) return +b[0] - +a[0];
    return a[1] - b[1];
  });

  for (const num of sortedNumCount) {
    for (let idx = 0; idx < num[1]; idx++) {
      sortedNums.push(+num[0]);
    }
  }

  return sortedNums;
}
console.log({ frequencySort: frequencySort([2, 1, 2, 3, 4, 5, 6, 4, 2, 3]) });

/**
 * @param {number[]} arr
 * @returns {boolean}
 */
function validMountainArray(arr) {
  const n = arr.length;
  if (n < 3) return false;

  let i = 0;

  while (i + 1 < n && arr[i] < arr[i + 1]) {
    i++;
  }

  if (i === 0 || i === n - 1) return false;

  while (i + 1 < n && arr[i] > arr[i + 1]) {
    i++;
  }

  return i === n - 1;
}
console.log({ validMountainArray: validMountainArray([0, 3, 2, 1]) });

/**
 * @typedef {Array<MultidimensionalArray | number>} MultidimensionalArray
 */
/**
 * @param {MultidimensionalArray} arr
 * @returns {Generator<number, void, unknown>}
 */
function* inorderTraversal(arr) {
  for (let idx = 0; idx < arr.length; idx++) {
    const element = arr[idx];
    if (Array.isArray(element)) yield* inorderTraversal(element);
    else yield element;
  }
}
console.log({
  inorderTraversal: inorderTraversal([1, [2, 3], [[4, 5], 6], 7]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countQuadruplets(nums) {
  const length = nums.length;
  let count = 0;

  for (let a = 0; a < length; a++) {
    for (let b = a + 1; b < length; b++) {
      for (let c = b + 1; c < length; c++) {
        for (let d = c + 1; d < length; d++) {
          if (nums[a] + nums[b] + nums[c] === nums[d]) count++;
        }
      }
    }
  }

  return count;
}
console.log({
  countQuadruplets: countQuadruplets([9, 6, 7, 7, 6, 5, 4, 3, 2, 1]),
});

/**
 * @param {number[]} original
 * @param {number} m
 * @param {number} n
 * @returns {number[][]}
 */
function construct2DArray(original, m, n) {
  if (original.length !== m * n) return [];

  const result = Array.from({ length: m }, () => new Array(n).fill(0));
  let idx = 0;

  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      result[row][col] = original[idx++];
    }
  }

  return result;
}
console.log({ construct2DArray: construct2DArray([1, 2, 3, 4], 2, 2) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function numberOfPairs(nums) {
  const numCount = {};
  let pairs = 0,
    leftOvers = 0;

  for (const num of nums) {
    numCount[num] = (numCount[num] || 0) + 1;
  }

  for (const num in numCount) {
    pairs += Math.floor(numCount[num] / 2);
    leftOvers += numCount[num] % 2;
  }

  return [pairs, leftOvers];
}
console.log({ numberOfPairs: numberOfPairs([1, 3, 2, 1, 3, 2, 2]) });

/**
 * @param {number[]} chalk
 * @param {number} k
 * @returns {number}
 */
function chalkReplacer(chalk, k) {
  let sum = 0;

  for (let i = 0; i < chalk.length; i++) {
    sum += chalk[i];
    if (sum > k) break;
  }

  k = k % sum;

  for (let i = 0; i < chalk.length; i++) {
    if (k < chalk[i]) return i;
    k = k - chalk[i];
  }

  return 0;
}
console.log({ chalkReplacer: chalkReplacer([5, 1, 5], 22) });

/**
 * @param {string} s
 * @param {number} k
 * @returns {number}
 */
function getLucky(s, k) {
  let digitSum = 0;

  for (const char of s) {
    let digit = char.charCodeAt(0) - 96;

    while (digit > 0) {
      digitSum += digit % 10;
      digit = Math.floor(digit / 10);
    }
  }

  for (let i = 1; i < k; i++) {
    let result = 0;

    while (digitSum > 0) {
      result += digitSum % 10;
      digitSum = Math.floor(digitSum / 10);
    }

    digitSum = result;
  }

  return digitSum;
}
console.log({ getLucky: getLucky('abc', 1) });

/**
 * @param {number[]} commands
 * @param {number[][]} obstacles
 * @returns {number}
 */
function robotSim(commands, obstacles) {
  const modes = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  let direction = 0;
  let x = 0,
    y = 0;
  const obstacleSet = new Set(obstacles.map(([ox, oy]) => `${ox},${oy}`));
  let maxDistSq = 0;

  for (const command of commands) {
    if (command === -2) direction = (direction + 3) % 4;
    else if (command === -1) direction = (direction + 1) % 4;
    else {
      for (let step = 0; step < command; step++) {
        const nx = x + modes[direction][0];
        const ny = y + modes[direction][1];

        if (obstacleSet.has(`${nx},${ny}`)) break;

        x = nx;
        y = ny;

        maxDistSq = Math.max(maxDistSq, x * x + y * y);
      }
    }
  }

  return maxDistSq;
}
console.log({
  robotSim: robotSim(
    [4, -1, 3, 1],
    [
      [2, 4],
      [3, 6],
    ],
  ),
});

/**
 * @param {number[]} rolls
 * @param {number} mean
 * @param {number} n
 * @returns {number[]}
 */
function missingRolls(rolls, mean, n) {
  const noOfRolls = rolls.length,
    totalSum = mean * (noOfRolls + n);
  let missingSum = totalSum - rolls.reduce((acc, cur) => (acc += cur), 0);

  if (missingSum > 6 * n || missingSum < n) return [];

  const result = [];

  while (n) {
    const dice = Math.min(6, missingSum - n + 1);
    result.push(dice);
    missingSum -= dice;
    n--;
  }

  return result;
}
console.log({ missingRolls: missingRolls([3, 2, 4, 3], 4, 2) });

/**
 * @param {number[]} nums
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function modifiedList(nums, head) {
  const uniqueNums = new Set(nums);
  const current = new ListNode(0, head);
  let previous = current;

  while (previous.next) {
    if (uniqueNums.has(previous.next.val)) previous.next = previous.next.next;
    else previous = previous.next;
  }

  return current.next;
}

/**
 * @param {TreeNode | null} node
 * @param {ListNode | null} head
 * @returns {boolean}
 */
function checkPath(node, head) {
  if (!node) return false;
  if (dfs(node, head)) return true;
  return checkPath(node.left, head) || checkPath(node.right, head);
}

/**
 * @param {TreeNode | null} node
 * @param {ListNode | null} head
 * @returns {boolean}
 */

function dfs(node, head) {
  if (!head) return true;
  if (!node) return false;
  if (node.val !== head.val) return false;
  return dfs(node.left, head.next) || dfs(node.right, head.next);
}

/**
 * @param {ListNode | null} head
 * @param {TreeNode | null} root
 * @returns {boolean}
 */
function isSubPath(head, root) {
  return checkPath(root, head);
}

/**
 * @param {ListNode | null} head
 * @param {number} k
 * @returns {Array<ListNode | null>}
 */
function splitListToParts(head, k) {
  const ans = new Array(k);
  let size = 0,
    current = head;

  while (current) {
    size++;
    current = current.next;
  }

  const splitSize = Math.floor(size / k);
  let numRemainingParts = size % k;

  current = head;

  for (let i = 0; i < k; i++) {
    const newPart = new ListNode(0);
    let tail = newPart;
    let currentSize = splitSize;

    if (numRemainingParts > 0) {
      numRemainingParts--;
      currentSize++;
    }

    for (let j = 0; j < currentSize; j++) {
      tail.next = new ListNode(current.val);
      tail = tail.next;
      current = current.next;
    }

    ans[i] = newPart.next;
  }

  return ans;
}

/**
 * @param {string} s
 * @returns {string}
 */
function removeStars(s) {
  const chars = [];

  for (const char of s) {
    if (char === '*') chars.pop();
    else chars.push(char);
  }

  return chars.join('');
}
console.log({ removeStars: removeStars('leet**cod*e') });

/**
 * @param {number} start
 * @param {number} goal
 * @returns {number}
 */
function minBitFlips(start, goal) {
  let updatedNum = start ^ goal,
    result = 0;

  while (updatedNum) {
    result += updatedNum & 1;
    updatedNum >>= 1;
  }

  return result;
}
console.log({ minBitFlips: minBitFlips(10, 7) });

/**
 * @param {number[]} arr
 * @param {number[][]} queries
 * @returns {number[]}
 */
function xorQueries(arr, queries) {
  const prefix = [0];

  for (const num of arr) {
    prefix.push(prefix[prefix.length - 1] ^ num);
  }

  const result = [];

  for (const [left, right] of queries) {
    result.push(prefix[right + 1] ^ prefix[left]);
  }

  return result;
}
console.log({
  xorQueries: xorQueries(
    [1, 3, 4, 8],
    [
      [0, 1],
      [1, 2],
      [0, 3],
      [3, 3],
    ],
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function longestSubarray(nums) {
  let size = 0,
    res = 0,
    curMax = 0;

  for (const num of nums) {
    if (num > curMax) {
      curMax = num;
      size = 1;
      res = 0;
    } else if (num === curMax) size++;
    else size = 0;

    res = Math.max(res, size);
  }

  return res;
}
console.log({
  longestSubarray: longestSubarray([1, 4, 5, 6, 23, 54, 45, 44, 46, 56, 3]),
});

/**
 * @param {string[]} timePoints
 * @returns {number}
 */
function findMinDifference(timePoints) {
  const minutes = [];
  let min = Infinity;

  for (const timePoint of timePoints) {
    const [hour, min] = timePoint.split(':');
    if (hour === '00' && min === '00') minutes.push(24 * 60);
    else minutes.push(+hour * 60 + +min);
  }

  minutes.sort((a, b) => a - b);

  for (let idx = 1; idx < minutes.length; idx++) {
    min = Math.min(min, minutes[idx] - minutes[idx - 1]);
  }

  return Math.min(min, 24 * 60 - minutes[minutes.length - 1] + minutes[0]);
}
console.log({ findMinDifference: findMinDifference(['23:59', '00:00']) });

class RecentCounter {
  constructor() {
    this.pings = [];
  }

  ping(t) {
    this.pings.push(t);

    while (this.pings.length > 0 && this.pings[0] < t - 3000) {
      this.pings.shift();
    }

    return this.pings.length;
  }
}

/**
 * @param {string} s1
 * @param {string} s2
 * @returns {string[]}
 */
function uncommonFromSentences(s1, s2) {
  const wordCount = {};
  const wordsFromS1 = s1.split(' '),
    wordsFromS2 = s2.split(' ');
  const unCommonWords = [];

  for (const word of wordsFromS1) {
    wordCount[word] = (wordCount[word] || 0) + 1;
  }

  for (const word of wordsFromS2) {
    wordCount[word] = (wordCount[word] || 0) + 1;
  }

  for (const word in wordCount) {
    if (wordCount[word] === 1) unCommonWords.push(word);
  }

  return unCommonWords;
}
console.log({
  uncommonFromSentences: uncommonFromSentences(
    'this apple is sweet',
    'this apple is sour',
  ),
});

/**
 * @param {number[]} nums
 * @returns {string}
 */
function largestNumber(nums) {
  const strNums = Array.from(
    { length: nums.length },
    (_, idx) => `${nums[idx]}`,
  );

  strNums.sort((a, b) => {
    if (a + b > b + a) return -1;
    else return 1;
  });

  if (strNums[0] === '0') return '0';
  return strNums.join('');
}
console.log({ largestNumber: largestNumber([3, 30, 34, 5, 9]) });

/**
 * @param {string} expression
 * @returns {number[]}
 */
function diffWaysToCompute(expression) {
  const operations = {
    '+': (x, y) => x + y,
    '-': (x, y) => x - y,
    '*': (x, y) => x * y,
  };

  function evaluateExpressions(left, right) {
    const result = [];

    for (let idx = left; idx <= right; idx++) {
      const operation = expression[idx];

      if (operation in operations) {
        const leftValues = evaluateExpressions(left, idx - 1);
        const rightValues = evaluateExpressions(idx + 1, right);

        for (const num1 of leftValues) {
          for (const num2 of rightValues) {
            result.push(operations[operation](num1, num2));
          }
        }
      }
    }

    if (result.length === 0) {
      const numberStr = expression.slice(left, right + 1);
      result.push(Number(numberStr));
    }

    return result;
  }

  return evaluateExpressions(0, expression.length - 1);
}
console.log({ diffWaysToCompute: diffWaysToCompute('2*3-4*5') });

/**
 * @param {string} s
 * @returns {string}
 */
function shortestPalindrome(s) {
  let prefix = 0,
    suffix = 0,
    lastIndex = 0,
    power = 1;
  const base = 29,
    mod = 10 ** 9 + 7;

  for (let idx = 0; idx < s.length; idx++) {
    const char = s[idx].charCodeAt(0) - 'a'.charCodeAt(0) + 1;

    prefix = (prefix * base) % mod;
    prefix = (prefix + char) % mod;

    suffix = (suffix + char * power) % mod;
    power = (power * base) % mod;

    if (prefix === suffix) lastIndex = idx;
  }

  return (
    s
      .slice(lastIndex + 1)
      .split('')
      .reverse()
      .join('') + s
  );
}
console.log({ shortestPalindrome: shortestPalindrome('aacecaaa') });

/**
 * @param {number} limit
 * @returns {number}
 */
function countEven(limit) {
  let count = 0;

  for (let idx = 1; idx <= limit; idx++) {
    let digitSum = 0,
      num = idx;

    while (num > 0) {
      digitSum += num % 10;
      num = Math.floor(num / 10);
    }

    if (digitSum % 2 === 0) count++;
  }

  return count;
}
console.log({ countEven: countEven(10) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findNonMinOrMax(nums) {
  const maxNum = Math.max(...nums),
    minNum = Math.min(...nums);
  return nums.find((num) => num !== minNum && num !== maxNum) ?? -1;
}
console.log({ findNonMinOrMax: findNonMinOrMax([1, 2, 3, 4]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function thirdMax(nums) {
  nums.sort((a, b) => b - a);

  let count = 0,
    maxNum = -Infinity;

  for (const num of nums) {
    if (maxNum !== num) {
      maxNum = num;
      count++;
    }

    if (count === 3) return maxNum;
  }

  return nums[0];
}
console.log({ thirdMax: thirdMax([3, 2, 1]) });

/**
 * @param {number} n
 * @returns {boolean}
 */
function isHappy(n) {
  const seen = new Set();

  while (n !== 1 && !seen.has(n)) {
    seen.add(n);
    let sum = 0;

    while (n > 0) {
      const digit = n % 10;
      sum += digit * digit;
      n = Math.floor(n / 10);
    }

    n = sum;
  }

  return n === 1;
}
console.log({ isHappy: isHappy(19) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function isArraySpecial(nums) {
  for (let idx = 0; idx < nums.length - 1; idx++) {
    if (nums[idx] % 2 === nums[idx + 1] % 2) return false;
  }

  return true;
}
console.log({ isArraySpecial: isArraySpecial([1, 2, 3, 4, 5, 6]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function countPairs(nums, k) {
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j] && (i * j) % k === 0) count++;
    }
  }

  return count;
}
console.log({ countPairs: countPairs([1, 2, 3, 4, 5, 6], 3) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function leftRightDifference(nums) {
  const differences = [];
  let leftSum = 0,
    rightSum = nums.reduce((p, c) => p + c, 0);

  for (const num of nums) {
    rightSum -= num;
    differences.push(Math.abs(rightSum - leftSum));
    leftSum += num;
  }

  return differences;
}
console.log({ leftRightDifference: leftRightDifference([2, 3, 1, 5, 4]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function getSneakyNumbers(nums) {
  for (let idx = 0; idx < nums.length; idx++) {
    nums[idx] += 1;
  }

  const sneakyNumbers = [];

  for (const num of nums) {
    const index = Math.abs(num);
    if (nums[index] < 0) sneakyNumbers.push(index - 1);
    else nums[index] = -nums[index];
  }

  return sneakyNumbers;
}
console.log({ getSneakyNumbers: getSneakyNumbers([4, 3, 2, 7, 8, 2, 3, 1]) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function canAliceWin(nums) {
  let singleDigitSum = 0,
    doubleDigitSum = 0;

  for (const num of nums) {
    if (num < 10) singleDigitSum += num;
    else doubleDigitSum += num;
  }

  return singleDigitSum !== doubleDigitSum;
}
console.log({ canAliceWin: canAliceWin([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) });

/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {boolean}
 */
function canArrange(arr, k) {
  const remainderCount = {};

  for (const num of arr) {
    const rem = ((num % k) + k) % k;
    remainderCount[rem] = (remainderCount[rem] || 0) + 1;
  }

  for (const num of arr) {
    const rem = ((num % k) + k) % k;

    if (rem === 0) {
      if (remainderCount[rem] % 2 === 1) return false;
    } else if (remainderCount[rem] !== remainderCount[k - rem]) {
      return false;
    }
  }

  return true;
}
console.log({ canArrange: canArrange([1, 2, 3, 4, 5, 10, 6, 7, 8, 9], 5) });

/**
 * @param {number[]} arr
 * @returns {number[]}
 */
function arrayRankTransform(arr) {
  const temp = [...new Set(arr)].sort((a, b) => a - b);
  const rankMap = new Map();
  let rank = 1;

  temp.forEach((num) => rankMap.set(num, rank++));

  arr.forEach((_, idx) => (arr[idx] = rankMap.get(arr[idx])));

  return arr;
}
console.log({ arrayRankTransform: arrayRankTransform([40, 10, 20, 30]) });

/**
 * @param {number[]} nums
 * @param {number} p
 * @returns {number}
 */
function minSubarray(nums, p) {
  const total = nums.reduce((acc, cur) => acc + cur);
  const remainder = total % p;

  if (remainder === 0) return remainder;

  let result = nums.length,
    curSum = 0;
  const remainderIndex = { 0: -1 };

  nums.forEach((num, idx) => {
    curSum = (curSum + num) % p;
    const prefix = (curSum - remainder + p) % p;

    if (prefix in remainderIndex) {
      const length = idx - remainderIndex[prefix];
      result = Math.min(result, length);
    }

    remainderIndex[curSum] = idx;
  });

  return result !== nums.length ? result : -1;
}
console.log({ minSubarray: minSubarray([3, 1, 4, 2], 6) });

/**
 * @param {number[]} skill
 * @returns {number}
 */
function dividePlayers(skill) {
  const n = skill.length;
  let totalSkill = 0;
  const skillMap = {};

  for (const s of skill) {
    totalSkill += s;
    skillMap[s] = (skillMap[s] || 0) + 1;
  }

  if (totalSkill % (n / 2) !== 0) return -1;

  const targetSkill = totalSkill / (n / 2);
  let totalChemistry = 0;

  for (const currSkill in skillMap) {
    const currFreq = skillMap[currSkill];
    const partnerSkill = targetSkill - Number(currSkill);

    if (!(partnerSkill in skillMap) || currFreq !== skillMap[partnerSkill])
      return -1;

    totalChemistry += Number(currSkill) * partnerSkill * currFreq;
  }

  return totalChemistry / 2;
}
console.log({ dividePlayers: dividePlayers([1, 2, 3, 4, 5, 6]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumProduct(nums) {
  let a = -Infinity,
    b = a,
    c = a,
    x = Infinity,
    y = x;

  for (const num of nums) {
    if (num > a) {
      c = b;
      b = a;
      a = num;
    } else if (num > b) {
      c = b;
      b = num;
    } else if (num > c) c = num;
    if (num < x) {
      y = x;
      x = num;
    } else if (num < y) y = num;
  }

  return Math.max(a * b * c, a * x * y);
}
console.log({ maximumProduct: maximumProduct([1, 2, 3, 4]) });

/**
 * @param {string} sentence1
 * @param {string} sentence2
 * @returns {boolean}
 */
function areSentencesSimilar(sentence1, sentence2) {
  const s1Words = sentence1.split(' '),
    s2Words = sentence2.split(' ');
  let start = 0,
    ends1 = s1Words.length - 1,
    ends2 = s2Words.length - 1;

  if (s1Words.length > s2Words.length)
    return areSentencesSimilar(sentence2, sentence1);

  while (start < s1Words.length && s1Words[start] === s2Words[start]) {
    start++;
  }

  while (ends1 >= 0 && s1Words[ends1] === s2Words[ends2]) {
    ends1--;
    ends2--;
  }

  return ends1 < start;
}
console.log({
  areSentencesSimilar: areSentencesSimilar('My name is Haley', 'My Haley'),
});

/**
 * @param {string} s
 * @returns {number}
 */
function minLength(s) {
  const updatedString = [];

  for (let idx = 0; idx < s.length; idx++) {
    const curr = s[idx];
    const top = updatedString[updatedString.length - 1];

    if (updatedString.length === 0) {
      updatedString.push(curr);
      continue;
    }

    if ((top === 'A' && curr === 'B') || (top === 'C' && curr === 'D'))
      updatedString.pop();
    else updatedString.push(curr);
  }

  return updatedString.length;
}
console.log({ minLength: minLength('ABCD') });

/**
 * @param {TreeNode | null} node
 * @returns {number}
 */
function countNodes(node) {
  if (!node) return 0;
  return 1 + countNodes(node.left) + countNodes(node.right);
}

/**
 * @param {TreeNode | null} node
 * @param {number} index
 * @param {number} count
 * @returns {boolean}
 */
function isCBT(node, index, count) {
  if (!node) return true;

  if (index >= count) return false;
  else {
    const left = isCBT(node.left, 2 * index + 1, count);
    const right = isCBT(node.right, 2 * index + 2, count);
    return left && right;
  }
}

/**
 * @param {TreeNode | null} root
 * @returns {boolean}
 */
function isCompleteTree(root) {
  let idx = 0;
  const totalCount = countNodes(root);
  return isCBT(root, idx, totalCount);
}

/**
 * @param {string} s
 * @returns {number}
 */
function minAddToMakeValid(s) {
  let openBrackets = 0,
    minAddsRequired = 0;

  for (const char of s) {
    if (char == '(') openBrackets++;
    else openBrackets > 0 ? openBrackets-- : minAddsRequired++;
  }

  return minAddsRequired + openBrackets;
}
console.log({ minAddToMakeValid: minAddToMakeValid('())') });

/**
 * @param {number[][]} intervals
 * @returns {number}
 */
function minGroups(intervals) {
  const start = [],
    end = [];

  intervals.forEach(([left, right]) => {
    start.push(left);
    end.push(right);
  });

  start.sort((a, b) => a - b);
  end.sort((a, b) => a - b);

  let first = 0,
    second = 0;
  let result = 0;

  while (first < intervals.length) {
    if (start[first] <= end[second]) first++;
    else second++;
    result = Math.max(result, first - second);
  }

  return result;
}
console.log({
  minGroups: minGroups([
    [1, 2],
    [2, 3],
    [2, 3],
    [3, 4],
    [1, 3],
  ]),
});

/**
 * @param {TreeNode | null} node
 * @param {number[]} nodes
 * @returns {number[]}
 */
function getNodes(node, nodes) {
  if (!node) return nodes;

  getNodes(node.left, nodes);
  nodes.push(node.val);
  getNodes(node.right, nodes);

  return nodes;
}

/**
 * @param {TreeNode | null} root
 * @returns {number[]}
 */
function findMode(root) {
  const nodes = getNodes(root, []);
  let maxStreak = 0,
    currStreak = 0,
    currNum = 0,
    ans = [];

  for (const num of nodes) {
    if (num === currNum) currStreak += 1;
    else currStreak = 1;

    currNum = num;

    if (currStreak > maxStreak) {
      ans = [];
      maxStreak = currStreak;
    }

    if (currStreak === maxStreak) ans.push(num);
  }

  return ans;
}

/**
 * @param {TreeNode | null} root
 * @returns {boolean}
 */
function isUnivalTree(root) {
  const leftCorrect =
    root.left === null ||
    (root.val === root.left.val && isUnivalTree(root.left));
  const rightCorrect =
    root.right === null ||
    (root.val === root.right.val && isUnivalTree(root.right));
  return leftCorrect && rightCorrect;
}

/**
 * @param {number[][]} times
 * @param {number} targetFriend
 * @returns {number}
 */
function smallestChair(times, targetFriend) {
  const events = [];

  for (let i = 0; i < times.length; i++) {
    events.push([times[i][0], i]);
    events.push([times[i][1], ~i]);
  }

  events.sort((a, b) => a[0] - b[0]);

  const availableChairs = new MinHeap((a, b) => a - b);

  for (let i = 0; i < times.length; i++) {
    availableChairs.push(i);
  }

  const occupiedChairs = new MinHeap((a, b) => a[0] - b[0]);

  for (const event of events) {
    const [time, friend] = event;

    while (occupiedChairs.size > 0 && occupiedChairs.peek()[0] <= time) {
      const [, chair] = occupiedChairs.pop();
      availableChairs.push(chair);
    }

    if (friend >= 0) {
      const chair = availableChairs.pop();
      if (friend === targetFriend) {
        return chair;
      }
      occupiedChairs.push([times[friend][1], chair]);
    }
  }

  return -1;
}

/**
 * @param {TreeNode | null} root
 * @param {number} x
 * @param {number} y
 * @returns {boolean}
 */
function isCousins(root, x, y) {
  if (!root) return false;

  const nodesQueue = [[root, null]];

  while (nodesQueue.length) {
    const size = nodesQueue.length;
    let xParent = null;
    let yParent = null;

    for (let idx = 0; idx < size; idx++) {
      const [node, parent] = nodesQueue.shift();

      if (node.val === x) xParent = parent;
      if (node.val === y) yParent = parent;

      if (node.left) nodesQueue.push([node.left, node]);
      if (node.right) nodesQueue.push([node.right, node]);
    }

    if (xParent && yParent) return xParent !== yParent;

    if (xParent || yParent) return false;
  }

  return false;
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function maxKelements(nums, k) {
  const maxHeap = new MaxHeap((a, b) => a - b);

  for (const num of nums) {
    maxHeap.push(num);
  }

  let score = 0;

  while (k > 0) {
    k--;
    const num = maxHeap.pop();
    score += num;
    maxHeap.push(Math.ceil(num / 3));
  }

  return score;
}

/**
 * @param {string} s
 * @returns {number}
 */
function minimumSteps(s) {
  let steps = 0,
    left = 0,
    right = s.length - 1;

  while (left <= right) {
    if (s[right] === '1') right--;
    else if (s[left] === '0') left++;
    else steps += right-- - left++;
  }

  return steps;
}
console.log({ minimumSteps: minimumSteps('110') });

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @returns {string}
 */
function longestDiverseString(a, b, c) {
  const maxHeap = new MaxHeap((a, b) => a[0] - b[0]);

  if (a > 0) maxHeap.push([a, 'a']);
  if (b > 0) maxHeap.push([b, 'b']);
  if (c > 0) maxHeap.push([c, 'c']);

  let result = '';

  while (maxHeap.size) {
    let [count, char] = maxHeap.pop();

    if (
      result.length >= 2 &&
      result[result.length - 1] === char &&
      result[result.length - 2] === char
    ) {
      if (maxHeap.size === 0) break;

      const [tempCount, tempChar] = maxHeap.pop();
      result += tempChar;

      if (tempCount - 1 > 0) maxHeap.push([tempCount - 1, tempChar]);
    } else {
      count--;
      result = result + char;
    }

    if (count > 0) maxHeap.push([count, char]);
  }

  return result;
}

/**
 * @param {number} num
 * @returns {number}
 */
function maximumSwap(num) {
  const digits = `${num}`.split('');
  let maxDigitIdx = -1,
    swapIdx1 = -1,
    swapIdx2 = -1;

  for (let idx = digits.length - 1; idx >= 0; --idx) {
    if (maxDigitIdx == -1 || digits[idx] > digits[maxDigitIdx]) {
      maxDigitIdx = idx;
    } else if (digits[idx] < digits[maxDigitIdx]) {
      swapIdx1 = idx;
      swapIdx2 = maxDigitIdx;
    }
  }

  [digits[swapIdx1], digits[swapIdx2]] = [digits[swapIdx2], digits[swapIdx1]];

  return +digits.join('');
}
console.log({ maximumSwap: maximumSwap(2736) });

/**
 * @param {number} num
 * @returns {string}
 */
function decimalToBinary(num) {
  let binary = '';

  while (num > 0) {
    binary = (num % 2) + binary;
    num = Math.floor(num / 2);
  }

  return binary;
}

/**
 * @param {string} date
 * @returns {string}
 */
function convertDateToBinary(date) {
  const [year, month, day] = date.split('-');
  return `${decimalToBinary(+year)}-${decimalToBinary(+month)}-${decimalToBinary(+day)}`;
}
console.log({ convertDateToBinary: convertDateToBinary('2021-09-01') });

/**
 * @param {number} n
 * @param {number} k
 * @returns {string}
 */
function findKthBit(n, k) {
  let length = 2 ** n - 1,
    inverted = false;

  while (length > 1) {
    const half = Math.floor(length / 2);

    if (k <= half) length = half;
    else if (k > half + 1) {
      k = 1 + length - k;
      length = half;
      inverted = !inverted;
    } else return !inverted ? '1' : '0';
  }

  return !inverted ? '0' : '1';
}
console.log({ findKthBit: findKthBit(4, 11) });

/**
 * @param {number[][]} boxTypes
 * @param {number} truckSize
 * @returns {number}
 */
function maximumUnits(boxTypes, truckSize) {
  let maxUnits = 0;
  boxTypes.sort((a, b) => b[1] - a[1]);

  for (let idx = 0; idx < boxTypes.length; idx++) {
    const boxType = boxTypes[idx];

    if (truckSize > 0) {
      maxUnits += Math.min(truckSize, boxType[0]) * boxType[1];
      truckSize -= boxType[0];
    } else break;
  }

  return maxUnits;
}
console.log({
  maximumUnits: maximumUnits(
    [
      [1, 3],
      [2, 2],
      [3, 1],
    ],
    4,
  ),
});

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function truncateSentence(s, k) {
  return s.split(' ').slice(0, k).join(' ');
}
console.log({
  truncateSentence: truncateSentence('Hello how are you Contestant', 4),
});

/**
 * @param {TreeNode | null} root
 * @returns {TreeNode | null}
 */
function replaceValueInTree(root) {
  const nodesQueue = [root],
    rowSum = [];

  while (nodesQueue.length) {
    const size = nodesQueue.length;
    let sum = 0;

    for (let idx = 0; idx < size; idx++) {
      const node = nodesQueue.shift();
      sum += node.val;
      if (node.left) nodesQueue.push(node.left);
      if (node.right) nodesQueue.push(node.right);
    }

    rowSum.push(sum);
  }

  nodesQueue.push(root);
  root.val = 0;
  let row = 0;

  while (nodesQueue.length) {
    const size = nodesQueue.length;

    for (let idx = 0; idx < size; idx++) {
      const node = nodesQueue.shift();

      let childSum = 0;

      if (node.left) childSum += node.left.val;
      if (node.right) childSum += node.right.val;
      if (node.left) {
        node.left.val = rowSum[row + 1] - childSum;
        nodesQueue.push(node.left);
      }
      if (node.right) {
        node.right.val = rowSum[row + 1] - childSum;
        nodesQueue.push(node.right);
      }
    }

    row++;
  }

  return root;
}

/**
 * @param {TreeNode | null} root
 * @param {number} k
 * @returns {number}
 */
function kthLargestLevelSum(root, k) {
  const nodesQueue = [root];
  const maxHeap = new MaxHeap((a, b) => a - b);

  while (nodesQueue.length) {
    const size = nodesQueue.length;
    let sum = 0;

    for (let idx = 0; idx < size; idx++) {
      const node = nodesQueue.shift();
      sum += node.val;
      if (node.left) nodesQueue.push(node.left);
      if (node.right) nodesQueue.push(node.right);
    }

    maxHeap.push(sum);
  }

  if (maxHeap.size < k) return -1;

  for (let idx = 0; idx < k - 1; idx++) maxHeap.pop();

  return maxHeap.peek();
}

/**
 * @param {TreeNode | null} root1
 * @param {TreeNode | null} root2
 * @returns {boolean}
 */
function flipEquiv(root1, root2) {
  if (!root1 && !root2) return true;
  if (!root1 || !root2) return false;
  if (root1.val !== root2.val) return false;

  return (
    (flipEquiv(root1.left, root2.left) &&
      flipEquiv(root1.right, root2.right)) ||
    (flipEquiv(root1.left, root2.right) && flipEquiv(root1.right, root2.left))
  );
}

/**
 * @param {string} s
 * @returns {number}
 */
function countKeyChanges(s) {
  let count = 0;

  for (let idx = 0; idx < s.length - 1; idx++) {
    const currentChar = s[idx].toLowerCase(),
      nextChar = s[idx + 1].toLowerCase();
    if (currentChar !== nextChar) count++;
  }

  return count;
}
console.log({ countKeyChanges: countKeyChanges('aAaAaA') });

/**
 * @param {string[]} words
 * @param {string} s
 * @returns {boolean}
 */
function isAcronym(words, s) {
  const acronym = [];
  words.forEach((word) => acronym.push(word[0]));
  return acronym.join('') === s;
}
console.log({ isAcronym: isAcronym(['a', 'b', 'c'], 'abc') });

/**
 * @param {number} num
 * @returns {number}
 */
function minimumSum(num) {
  const digits = [];

  while (num) {
    digits.push(num % 10);
    num = Math.floor(num / 10);
  }

  digits.sort((a, b) => a - b);

  const firstNum = digits[0] * 10 + digits[2];
  const secondNum = digits[1] * 10 + digits[3];

  return firstNum + secondNum;
}
console.log({ minimumSum: minimumSum(2932) });

/**
 * @param {number} n
 * @returns {number}
 */
function sumOfMultiples(n) {
  let sum = 0;

  for (let idx = 1; idx <= n; idx++) {
    if (idx % 3 === 0 || idx % 5 === 0 || idx % 7 === 0) sum += idx;
  }

  return sum;
}
console.log({ sumOfMultiples: sumOfMultiples(15) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function numberGame(nums) {
  const minHeap = new MinHeap((a, b) => a - b);
  let idx = 0;

  nums.forEach((num) => minHeap.push(num));

  while (minHeap.size) {
    const firstNum = minHeap.pop();
    const secondNum = minHeap.pop();

    [nums[idx + 1], nums[idx]] = [firstNum, secondNum];
    idx += 2;
  }

  return nums;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function getLastNegativeIndex(nums) {
  let left = 0,
    right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] < 0) left = mid + 1;
    else right = mid - 1;
  }

  return left - 1;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function getFirstPositiveIndex(nums) {
  let left = 0,
    right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] > 0) right = mid - 1;
    else left = mid + 1;
  }

  return right + 1;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumCount(nums) {
  const lastNegative = getLastNegativeIndex(nums);
  const firstPositive = getFirstPositiveIndex(nums);

  const negativeCount = lastNegative + 1;
  const positiveCount = nums.length - firstPositive;

  return Math.max(negativeCount, positiveCount);
}
console.log({ maximumCount: maximumCount([-2, -1, -1, 1, 2, 3]) });

/**
 * @param {number} year
 * @returns {boolean}
 */
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * @param {string} date
 * @returns {number}
 */
function dayOfYear(date) {
  const DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const [year, month, day] = date.split('-');
  let totalDays = +day;

  for (let m = 1; m < +month; m++) {
    totalDays += DAYS[m];
  }

  if (isLeapYear(+year) && +month > 2) totalDays++;

  return totalDays;
}
console.log({ dayOfYear: dayOfYear('2019-01-09') });

/**
 * @param {string} s
 * @returns {string}
 */
function makeFancyString(s) {
  const chars = [];
  let count = 0,
    currChar = '';

  for (let idx = 0; idx < s.length; idx++) {
    const char = s[idx];

    if (char === currChar) count++;
    else {
      currChar = char;
      count = 1;
    }

    if (count < 3) chars.push(char);
  }

  return chars.join('');
}
console.log({ makeFancyString: makeFancyString('pppq') });

/**
 * @param {string} sentence
 * @returns {boolean}
 */
function isCircularSentence(sentence) {
  for (let idx = 0; idx < sentence.length; idx++) {
    if (sentence[idx] === ' ' && sentence[idx - 1] !== sentence[idx + 1])
      return false;
  }

  return sentence[0] === sentence[sentence.length - 1];
}
console.log({ isCircularSentence: isCircularSentence('leetcod ees true') });

/**
 * @param {number} num
 * @param {number} k
 * @returns {number}
 */
function divisorSubstrings(num, k) {
  const numStr = num.toString();
  let count = 0;

  for (let i = 0; i <= numStr.length - k; i++) {
    const currentSubstring = numStr.substring(i, i + k);
    const currentNum = Number(currentSubstring);

    if (currentNum !== 0 && num % currentNum === 0) count++;
  }

  return count;
}
console.log({ divisorSubstrings: divisorSubstrings(100, 5) });

/**
 * @param {string} word
 * @returns {string}
 */
function compressedString(word) {
  const newString = [];
  let currChar = '',
    count = 0;

  for (let idx = 0; idx < word.length; idx++) {
    const char = word[idx];

    if (char === currChar) {
      count++;
    } else {
      if (count > 0) newString.push(`${Math.min(count, 9)}${currChar}`);
      currChar = char;
      count = 1;
    }

    if (count === 9) {
      newString.push(`9${currChar}`);
      count = 0;
    }
  }

  if (count > 0) newString.push(`${Math.min(count, 9)}${currChar}`);

  return newString.join('');
}
console.log({ compressedString: compressedString('aaaaaaaaaaaaaabb') });

/**
 * @param {string} s
 * @returns {number}
 */
function minChanges(s) {
  let changes = 0;

  for (let idx = 0; idx < s.length; idx += 2) {
    if (s[idx] !== s[idx + 1]) changes++;
  }

  return changes;
}
console.log({ minChanges: minChanges('1001') });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function canSortArray(nums) {
  /**
   * @param {number} n
   * @returns {number}
   */
  function countBits(n) {
    let res = 0;

    while (n) {
      res += n & 1;
      n >>= 1;
    }

    return res;
  }

  let curMin = nums[0],
    curMax = nums[0];
  let prevMax = 0;

  for (const num of nums) {
    if (countBits(num) === countBits(curMin)) {
      curMin = Math.min(curMin, num);
      curMax = Math.max(curMax, num);
    } else {
      if (curMin < prevMax) return false;
      prevMax = curMax;
      curMin = num;
      curMax = num;
    }
  }

  return !(curMin < prevMax);
}
console.log({ canSortArray: canSortArray([1, 2, 3, 4, 5]) });

/**
 * @param {number[]} candidates
 * @returns {number}
 */
function largestCombination(candidates) {
  let size = 0;

  for (let idx = 0; idx < 32; idx++) {
    let count = 0;

    for (const candidate of candidates) {
      count += (1 << idx) & candidate ? 1 : 0;
    }

    size = Math.max(size, count);
  }

  return size;
}
console.log({
  largestCombination: largestCombination([16, 17, 71, 62, 12, 24, 14]),
});

/**
 * @param {number[]} nums
 * @param {number} maximumBit
 * @returns {number[]}
 */
function getMaximumXor(nums, maximumBit) {
  let xor = nums.reduce((acc, cur) => (acc ^= cur), 0);
  const answer = [],
    mask = (1 << maximumBit) - 1;

  for (let idx = nums.length - 1; idx >= 0; idx--) {
    answer.push(xor ^ mask);
    xor ^= nums[idx];
  }

  return answer;
}
console.log({ getMaximumXor: getMaximumXor([0, 1, 1, 3], 2) });

/**
 * @param {number} n
 * @param {number} x
 * @returns {number}
 */
function minEnd(n, x) {
  let result = BigInt(x),
    remaining = BigInt(n - 1),
    position = 1n;

  while (remaining > 0n) {
    if ((BigInt(x) & position) === 0n) {
      result |= (remaining & 1n) * position;
      remaining >>= 1n;
    }

    position <<= 1n;
  }

  return Number(result);
}
console.log({ minEnd: minEnd(3, 4) });

/**
 * @param {(number | null)[][]} values
 * @returns {boolean}
 */
function isLevelSymmetric(values) {
  for (let idx = 0; idx < values.length; idx++) {
    const row = values[idx];
    let left = 0,
      right = row.length - 1;

    while (left < right) {
      if (row[left++] !== row[right--]) return false;
    }
  }

  return true;
}

/**
 * @param {TreeNode | null} root
 * @returns {boolean}
 */
function isSymmetric(root) {
  const nodeValues = [];
  const nodesQueue = [root];

  while (nodesQueue.length) {
    const size = nodesQueue.length;
    const values = [];

    for (let idx = 0; idx < size; idx++) {
      const node = nodesQueue.shift();

      if (node) {
        values.push(node.val);
        nodesQueue.push(node.left);
        nodesQueue.push(node.right);
      } else {
        values.push(null);
      }
    }

    nodeValues.push(values);
  }

  return isLevelSymmetric(nodeValues);
}

/**
 * @param {number} x
 * @returns {boolean}
 */
function checkPrime(x) {
  for (let i = 2; i <= Math.sqrt(x); i++) {
    if (x % i === 0) return false;
  }

  return true;
}

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function primeSubOperation(nums) {
  for (let i = 0; i < nums.length; i++) {
    let bound;

    if (i === 0) bound = nums[0];
    else bound = nums[i] - nums[i - 1];

    if (bound <= 0) return false;

    let largestPrime = 0;

    for (let j = bound - 1; j >= 2; j--) {
      if (checkPrime(j)) {
        largestPrime = j;
        break;
      }
    }

    nums[i] = nums[i] - largestPrime;
  }

  return true;
}
console.log({ primeSubOperation: primeSubOperation([6, 8, 11, 12]) });

/**
 * @param {string} s
 * @returns {number}
 */
function lengthOfLongestSubstring(s) {
  const charIndexMap = new Map();
  let maxLength = 0;
  let start = 0;

  for (let end = 0; end < s.length; end++) {
    const char = s[end];

    if (charIndexMap.has(char)) {
      start = Math.max(start, charIndexMap.get(char) + 1);
    }

    charIndexMap.set(char, end);

    maxLength = Math.max(maxLength, end - start + 1);
  }

  return maxLength;
}
console.log({ lengthOfLongestSubstring: lengthOfLongestSubstring('abcabcbb') });

/**
 * @param {number[]} stones
 * @returns {number}
 */
function lastStoneWeight(stones) {
  const maxHeap = new MaxHeap((a, b) => a - b);
  stones.forEach((stone) => maxHeap.push(stone));

  while (maxHeap.size > 1) {
    const first = maxHeap.pop(),
      second = maxHeap.pop();

    if (first !== second) {
      const result = first - second;
      maxHeap.push(result);
    }
  }

  return maxHeap.peek() ?? 0;
}

/**
 * @param {number[][]} items
 * @param {number} targetPrice
 * @returns {number}
 */
function findBeauty(items, targetPrice) {
  let start = 0,
    end = items.length - 1;
  let maxBeauty = 0;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (items[mid][0] > targetPrice) {
      end = mid - 1;
    } else {
      maxBeauty = Math.max(maxBeauty, items[mid][1]);
      start = mid + 1;
    }
  }

  return maxBeauty;
}

/**
 * @param {number[][]} items
 * @param {number[]} queries
 * @returns {number[]}
 */
function maximumBeauty(items, queries) {
  items.sort((a, b) => a[0] - b[0]);
  let maxBeauty = 0;
  const itemBeauty = [];

  for (const item of items) {
    maxBeauty = Math.max(maxBeauty, item[1]);
    item[1] = maxBeauty;
  }

  for (const price of queries) {
    itemBeauty.push(findBeauty(items, price));
  }

  return itemBeauty;
}
console.log({
  maximumBeauty: maximumBeauty(
    [
      [1, 2],
      [3, 2],
      [2, 4],
      [5, 6],
      [3, 5],
    ],
    [1, 2, 3, 4, 5, 6],
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumOperations(nums) {
  return new Set(nums.filter((x) => x > 0)).size;
}
console.log({ minimumOperations: minimumOperations([1, 5, 0, 3, 5]) });

/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @returns {number}
 */
function countFairPairs(nums, lower, upper) {
  /**
   * @param {number} left
   * @param {number} right
   * @param {number} target
   * @returns {number}
   */
  function findIndex(left, right, target) {
    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (nums[mid] >= target) right = mid - 1;
      else left = mid + 1;
    }

    return right;
  }

  nums.sort((a, b) => a - b);
  let count = 0;

  nums.forEach((num, idx) => {
    const low = lower - num,
      up = upper - num;
    count +=
      findIndex(idx + 1, nums.length - 1, up + 1) -
      findIndex(idx + 1, nums.length - 1, low);
  });

  return count;
}
console.log({ countFairPairs: countFairPairs([0, 1, 7, 4, 4, 5], 3, 6) });

/**
 * @param {number} storeCount
 * @param {number} x
 * @param {number[]} quantities
 * @returns {boolean}
 */
function canDistribute(storeCount, x, quantities) {
  let stores = 0;
  quantities.forEach((quantity) => (stores += Math.ceil(quantity / x)));
  return stores <= storeCount;
}

/**
 * @param {number} n
 * @param {number[]} quantities
 * @returns {number}
 */
function minimizedMaximum(n, quantities) {
  let start = 0,
    end = Math.max(...quantities),
    result = 0;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (canDistribute(n, mid, quantities)) {
      result = mid;
      end = mid - 1;
    } else start = mid + 1;
  }

  return result;
}
console.log({ minimizedMaximum: minimizedMaximum(6, [11, 6]) });

/**
 * @param {number[]} arr
 * @returns {number}
 */
function findLengthOfShortestSubarray(arr) {
  let right = arr.length - 1;

  while (right > 0 && arr[right] >= arr[right - 1]) {
    right--;
  }

  let ans = right,
    left = 0;

  while (left < right && (left === 0 || arr[left - 1] <= arr[left])) {
    while (right < arr.length && arr[left] > arr[right]) {
      right++;
    }

    ans = Math.min(ans, right - left - 1);
    left++;
  }

  return ans;
}
console.log({
  findLengthOfShortestSubarray: findLengthOfShortestSubarray([
    1, 2, 3, 10, 4, 2, 3, 5,
  ]),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number[]}
 */
function resultsArray(nums, k) {
  const length = nums.length;
  const result = new Array(length - k + 1);

  for (let start = 0; start <= length - k; start++) {
    let isConsecutiveAndSorted = true;

    for (let index = start; index < start + k - 1; index++) {
      if (nums[index + 1] !== nums[index] + 1) {
        isConsecutiveAndSorted = false;
        break;
      }
    }

    if (isConsecutiveAndSorted) result[start] = nums[start + k - 1];
    else result[start] = -1;
  }

  return result;
}
console.log({ resultsArray: resultsArray([1, 2, 3, 4, 3, 2, 5], 3) });

/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */
function findKthPositive(arr, k) {
  let start = 0,
    end = arr.length - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);
    const missingCount = arr[mid] - mid - 1;

    if (missingCount >= k) end = mid - 1;
    else start = mid + 1;
  }

  return start + k;
}
console.log({ findKthPositive: findKthPositive([2, 3, 4, 7, 11], 5) });

/**
 * @param {number[]} code
 * @param {number} k
 * @returns {number[]}
 */
function decrypt(code, k) {
  const length = code.length,
    decrypted = code.map(() => 0);
  const limit = Math.abs(k);
  let left = 0,
    curSum = 0;

  for (let right = 0; right < length + limit; right++) {
    curSum += code[right % length];

    if (right - left + 1 > limit) {
      curSum -= code[left % length];
      left = (left + 1) % length;
    }

    if (right - left + 1 === limit) {
      if (k > 0) decrypted[(left - 1 + length) % length] = curSum;
      else if (k < 0) decrypted[(right + 1) % length] = curSum;
    }
  }

  return decrypted;
}
console.log({ decrypt: decrypt([5, 7, 1, 4], 3) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function maximumSubarraySum(nums, k) {
  let ans = 0,
    currentSum = 0,
    begin = 0,
    end = 0;
  const numToIndex = new Map();

  while (end < nums.length) {
    const currNum = nums[end];
    const lastOccurrence = numToIndex.has(currNum)
      ? numToIndex.get(currNum)
      : -1;

    while (begin <= lastOccurrence || end - begin + 1 > k) {
      currentSum -= nums[begin];
      begin++;
    }

    numToIndex.set(currNum, end);
    currentSum += nums[end];

    if (end - begin + 1 === k) {
      ans = Math.max(ans, currentSum);
    }

    end++;
  }

  return ans;
}
console.log({
  maximumSubarraySum: maximumSubarraySum([1, 5, 4, 2, 9, 9, 9], 3),
});

/**
 * @param {string} s
 * @param {number} k
 * @returns {number}
 */
function takeCharacters(s, k) {
  const count = [0, 0, 0],
    n = s.length;

  for (const c of s) {
    count[c.charCodeAt(0) - 'a'.charCodeAt(0)]++;
  }

  if (Math.min(...count) < k) return -1;

  let left = 0,
    minWindow = n + 1;

  for (let right = 0; right < n; right++) {
    count[s.charCodeAt(right) - 'a'.charCodeAt(0)]--;

    while (Math.min(...count) < k) {
      count[s.charCodeAt(left) - 'a'.charCodeAt(0)]++;
      left++;
    }

    minWindow = Math.min(minWindow, n - (right - left + 1));
  }

  return minWindow;
}
console.log({ takeCharacters: takeCharacters('aabaaaacaabc', 2) });

/**
 * @param {number[]} height
 * @param {number} threshold
 * @returns {number[]}
 */
function stableMountains(height, threshold) {
  const indices = [];

  for (let idx = 1; idx < height.length; idx++) {
    if (height[idx - 1] > threshold) indices.push(idx);
  }

  return indices;
}
console.log({ stableMountains: stableMountains([1, 2, 3, 4, 5], 2) });

/**
 * @param {number[][]} matrix
 * @returns {number}
 */
function maxEqualRowsAfterFlips(matrix) {
  const rowCount = new Map();

  for (const row of matrix) {
    let rowKey = `${row}`;

    if (+rowKey[0] === 1) rowKey = `${row.map((num) => (num === 1 ? 0 : 1))}`;

    rowCount.set(rowKey, (rowCount.get(rowKey) || 0) + 1);
  }

  return Math.max(...rowCount.values());
}
console.log({
  maxEqualRowsAfterFlips: maxEqualRowsAfterFlips([
    [0, 1],
    [1, 1],
  ]),
});

/**
 * @param {string[][]} box
 * @returns {string[][]}
 */
function rotateTheBox(box) {
  const ROWS = box.length,
    COLS = box[0].length;

  for (let right = 0; right < ROWS; right++) {
    let left = COLS - 1;

    for (let col = COLS - 1; col >= 0; col--) {
      if (box[right][col] === '#') {
        [box[right][col], box[right][left]] = [
          box[right][left],
          box[right][col],
        ];
        left--;
      } else if (box[right][col] === '*') left = col - 1;
    }
  }

  const result = [];

  for (let col = 0; col < COLS; col++) {
    const column = [];

    for (let row = ROWS - 1; row >= 0; row--) {
      column.push(box[row][col]);
    }

    result.push(column);
  }

  return result;
}
console.log({ rotateTheBox: rotateTheBox([['#', '.', '#']]) });

/**
 * @param {string} paragraph
 * @param {string[]} banned
 * @returns {string}
 */
function mostCommonWord(paragraph, banned) {
  const bannedWords = new Set(banned);
  const wordCount = new Map();
  const updatedParagraph = paragraph
    .replace(/[!?',;.]/g, ' ')
    .toLowerCase()
    .split(' ');
  let maxOccurence = 0;

  for (const word of updatedParagraph) {
    if (word.length) {
      if (!bannedWords.has(word)) {
        wordCount.set(word, (wordCount.get(word) || 0) + 1);
        maxOccurence = Math.max(wordCount.get(word) || 0, maxOccurence);
      }
    }
  }

  for (const [word, count] of wordCount) {
    if (count === maxOccurence) return word;
  }
}
console.log({ mostCommonWord: mostCommonWord('a.', []) });

/**
 * @param {string[]} words
 * @returns {string[]}
 */
function findWords(words) {
  const firstRow = new Set('qwertyuiop');
  const secondRow = new Set('asdfghjkl');
  const thirdRow = new Set('zxcvbnm');
  const possibleWords = [];

  for (const word of words) {
    const lowerCaseWord = word.toLowerCase().split('');
    const isFirst = lowerCaseWord.every((char) => firstRow.has(char));
    const isSecond = lowerCaseWord.every((char) => secondRow.has(char));
    const isThird = lowerCaseWord.every((char) => thirdRow.has(char));
    if (isFirst || isSecond || isThird) possibleWords.push(word);
  }

  return possibleWords;
}
console.log({ findWords: findWords(['Hello', 'Alaska', 'Dad', 'Peace']) });

/**
 * @param {string[]} list1
 * @param {string[]} list2
 * @returns {string[]}
 */
function findRestaurant(list1, list2) {
  const wordIndex = new Map();
  const commonWords = [];
  let minSum = Number.MAX_VALUE;

  list1.forEach((word, idx) => wordIndex.set(word, idx));

  list2.forEach((word, idx) => {
    if (wordIndex.has(word)) {
      const sum = idx + wordIndex.get(word);
      if (sum < minSum) {
        commonWords.length = 0;
        commonWords.push(word);
        minSum = sum;
      } else if (sum === minSum) {
        commonWords.push(word);
      }
    }
  });

  return commonWords;
}
console.log({
  findRestaurant: findRestaurant(
    ['happy', 'sad', 'good'],
    ['sad', 'happy', 'good'],
  ),
});

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @returns {number}
 */
function numberOfPairs(nums1, nums2, k) {
  let count = 0;
  const hashTable = new Map();

  nums2.forEach((num2) => {
    const multiple = num2 * k;
    hashTable.set(multiple, (hashTable.get(multiple) || 0) + 1);
  });

  nums1.forEach((num1) => {
    hashTable.forEach((freq, multiple) => {
      if (num1 % multiple === 0) count += freq;
    });
  });

  return count;
}
console.log({ numberOfPairs: numberOfPairs([1, 3, 4], [1, 3, 4], 1) });

/**
 * @param {string} key
 * @param {string} message
 * @returns {string}
 */
function decodeMessage(key, message) {
  const charMap = new Map();
  const decodedMessage = [];
  let count = 0;

  for (let idx = 0; idx < key.length; idx++) {
    const char = key[idx];
    if (char !== ' ')
      if (!charMap.has(char))
        charMap.set(char, String.fromCharCode(97 + count++));
  }

  for (const char of message) {
    if (char === ' ') decodedMessage.push(' ');
    else decodedMessage.push(charMap.get(char));
  }

  return decodedMessage.join('');
}
console.log({
  decodeMessage: decodeMessage(
    'the quick brown fox jumps over the lazy dog',
    'vkbs bs t suepuv',
  ),
});

/**
 * @param {number[]} arr
 * @returns {boolean}
 */
function checkIfExist(arr) {
  const nums = new Set();

  for (const num of arr) {
    if (nums.has(num * 2) || (num % 2 === 0 && nums.has(num / 2))) return true;
    nums.add(num);
  }

  return false;
}
console.log({ checkIfExist: checkIfExist([10, 2, 5, 3]) });

/**
 * @param {string} sentence
 * @param {string} searchWord
 * @returns {number}
 */
function isPrefixOfWord(sentence, searchWord) {
  const words = sentence.trim().split(' ');

  for (let idx = 0; idx < words.length; idx++) {
    if (words[idx].startsWith(searchWord)) return idx + 1;
  }

  return -1;
}
console.log({ isPrefixOfWord: isPrefixOfWord('i love eating burger', 'burg') });

/**
 * @param {string[]} s
 * @param {number[]} spaces
 * @returns {string}
 */
function addSpaces(s, spaces) {
  const result = [];
  let count = 0;

  for (let idx = 0; idx < s.length; idx++) {
    if (idx === spaces[count]) {
      count++;
      result.push(' ');
    }
    result.push(s[idx]);
  }

  return result.join('');
}
console.log({ addSpaces: addSpaces('LeetcodeHelpsMeLearn', [8, 13, 15]) });

/**
 * @param {string} str1
 * @param {string} str2
 * @returns {boolean}
 */
function canMakeSubsequence(str1, str2) {
  let first = 0,
    second = 0;

  while (first < str1.length && second < str2.length) {
    if (
      str1[first] === str2[second] ||
      str1.charCodeAt(first) + 1 === str2.charCodeAt(second) ||
      str1.charCodeAt(first) - 25 === str2.charCodeAt(second)
    ) {
      second++;
    }
    first++;
  }

  return second === str2.length;
}
console.log({ canMakeSubsequence: canMakeSubsequence('abc', 'ad') });

/**
 * @param {string} start
 * @param {string} target
 * @returns {boolean}
 */
function canChange(start, target) {
  if (start === target) return true;
  let waitL = 0,
    waitR = 0;

  for (let i = 0; i < start.length; i++) {
    const curr = start[i];
    const goal = target[i];

    if (curr === 'R') {
      if (waitL > 0) return false;
      waitR++;
    }
    if (goal === 'L') {
      if (waitR > 0) return false;
      waitL++;
    }
    if (goal === 'R') {
      if (waitR === 0) return false;
      waitR--;
    }
    if (curr === 'L') {
      if (waitL === 0) return false;
      waitL--;
    }
  }

  return waitL === 0 && waitR === 0;
}
console.log({ canChange: canChange('_L__R__R_', 'L______RR') });

/**
 * @param {number[]} banned
 * @param {number} n
 * @param {number} maxSum
 * @returns {number}
 */
function maxCount(banned, n, maxSum) {
  const bannedNums = new Set();
  let count = 0;

  banned.forEach((num) => {
    if (num <= n) bannedNums.add(num);
  });

  for (let num = 1; num <= n; num++) {
    if (!bannedNums.has(num)) {
      if (maxSum - num < 0) return count;
      maxSum -= num;
      count++;
    }
  }

  return count;
}
console.log({ maxCount: maxCount([1, 6, 5], 5, 6) });

/**
 * @param {number[]} nums
 * @param {number} maxOperations
 * @returns {number}
 */
function minimumSize(nums, maxOperations) {
  /**
   * @param {number} maxBallsInBag
   * @returns {boolean}
   */
  function canDivide(maxBallsInBag) {
    let operations = 0;

    for (const num of nums) {
      operations += Math.ceil(num / maxBallsInBag) - 1;
      if (operations > maxOperations) return false;
    }

    return true;
  }

  let left = 1,
    right = Math.max(...nums);

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (canDivide(mid)) right = mid;
    else left = mid + 1;
  }

  return left;
}
console.log({ minimumSize: minimumSize([9], 2) });

/**
 * @param {number[][]} logs
 * @returns {number}
 */
function maximumPopulation(logs) {
  const shift = 1950,
    yearsCount = 2050 - 1950 + 1;
  const population = Array(yearsCount).fill(0);

  for (const [start, end] of logs) {
    population[start - shift] += 1;
    population[end - shift] -= 1;
  }

  let cur = 0,
    max = 0,
    earliestYear = shift;

  for (let i = 0; i < population.length; i++) {
    cur += population[i];

    if (cur > max) {
      max = cur;
      earliestYear = i + shift;
    }
  }

  return earliestYear;
}
console.log({
  maximumPopulation: maximumPopulation([
    [1993, 1999],
    [2000, 2010],
  ]),
});

/**
 * @param {number[]} arr
 * @returns {number[][]}
 */
function minimumAbsDifference(arr) {
  arr.sort((a, b) => a - b);
  let minDiff = Infinity;
  const result = [];

  for (let idx = 0; idx < arr.length - 1; idx++) {
    minDiff = Math.min(arr[idx + 1] - arr[idx], minDiff);
  }

  for (let idx = 0; idx < arr.length - 1; idx++) {
    if (arr[idx + 1] - arr[idx] === minDiff)
      result.push([arr[idx], arr[idx + 1]]);
  }

  return result;
}
console.log({ minimumAbsDifference: minimumAbsDifference([4, 2, 1, 3]) });

/**
 * @param {string} s
 * @returns {number}
 */
function maximumLength(s) {
  const count = new Map();
  let substringLength = 0;

  for (let start = 0; start < s.length; start++) {
    const character = s[start];
    substringLength = 0;

    for (let end = start; end < s.length; end++) {
      if (character === s[end]) {
        substringLength++;
        const key = `${character},${substringLength}`;
        count.set(key, (count.get(key) || 0) + 1);
      } else break;
    }
  }

  let maxLength = 0;

  for (const [key, frequency] of count) {
    const [, len] = key.split(',').map(Number);
    if (frequency >= 3 && len > maxLength) maxLength = len;
  }

  return maxLength === 0 ? -1 : maxLength;
}
console.log({ maximumLength: maximumLength('aaaa') });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function maximumBeauty(nums, k) {
  nums.sort((a, b) => a - b);

  let result = 0,
    left = 0;

  for (let right = 0; right < nums.length; right++) {
    while (nums[right] - nums[left] > 2 * k) {
      left++;
    }

    result = Math.max(result, right - left + 1);
  }

  return result;
}
console.log({ maximumBeauty: maximumBeauty([4, 6, 1, 2], 2) });

/**
 * @param {number[]} gifts
 * @param {number} k
 * @returns {number}
 */
function pickGifts(gifts, k) {
  const maxHeap = new MaxHeap((a, b) => a - b);

  for (const gift of gifts) {
    maxHeap.push(gift);
  }

  while (k > 0) {
    const pile = maxHeap.pop();
    const result = Math.floor(Math.sqrt(pile));
    maxHeap.push(result);
    k--;
  }

  let numberOfGifts = 0;

  while (maxHeap.size) {
    const numberOfGift = maxHeap.pop();
    numberOfGifts += numberOfGift;
  }

  return numberOfGifts;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findScore(nums) {
  let ans = 0;
  const marked = new Array(nums.length).fill(false);

  /**
   * @param {[number, number]} a
   * @param {[number, number]} b
   * @returns {number}
   */
  function compare(a, b) {
    if (a[0] !== b[0]) {
      return a[0] - b[0];
    }
    return a[1] - b[1];
  }

  const heap = new MinHeap(compare);

  for (let i = 0; i < nums.length; i++) {
    heap.push([nums[i], i]);
  }

  while (heap.size > 0) {
    const [value, index] = heap.pop();

    if (!marked[index]) {
      ans += value;
      marked[index] = true;

      if (index - 1 >= 0) {
        marked[index - 1] = true;
      }
      if (index + 1 < nums.length) {
        marked[index + 1] = true;
      }
    }
  }

  return ans;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function continuousSubarrays(nums) {
  let right = 0,
    left = 0;
  let curMin, curMax;
  let windowLen = 0,
    total = 0;

  curMin = curMax = nums[right];

  for (right = 0; right < nums.length; right++) {
    curMin = Math.min(curMin, nums[right]);
    curMax = Math.max(curMax, nums[right]);

    if (curMax - curMin > 2) {
      windowLen = right - left;
      total += (windowLen * (windowLen + 1)) / 2;

      left = right;
      curMin = curMax = nums[right];

      while (left > 0 && Math.abs(nums[right] - nums[left - 1]) <= 2) {
        left--;
        curMin = Math.min(curMin, nums[left]);
        curMax = Math.max(curMax, nums[left]);
      }

      if (left < right) {
        windowLen = right - left;
        total -= (windowLen * (windowLen + 1)) / 2;
      }
    }
  }

  windowLen = right - left;
  total += (windowLen * (windowLen + 1)) / 2;

  return total;
}
console.log({ continuousSubarrays: continuousSubarrays([5, 4, 2, 4]) });

/**
 * @param {string[][]} items
 * @param {string} ruleKey
 * @param {string} ruleValue
 * @returns {number}
 */
function countMatches(items, ruleKey, ruleValue) {
  let count = 0;

  for (const [type, color, name] of items) {
    if (ruleKey === 'type') {
      if (ruleValue === type) count++;
    } else if (ruleKey === 'color') {
      if (ruleValue === color) count++;
    } else if (ruleKey === 'name') {
      if (ruleValue === name) count++;
    }
  }

  return count;
}
console.log({
  countMatches: countMatches(
    [
      ['phone', 'blue', 'pixel'],
      ['computer', 'silver', 'lenovo'],
      ['phone', 'gold', 'iphone'],
    ],
    'color',
    'silver',
  ),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @returns {number[]}
 */
function getFinalState(nums, k, multiplier) {
  const minHeap = new MinHeap((a, b) => {
    if (a[0] === b[0]) return a[1] - b[1];
    return a[0] - b[0];
  });

  nums.forEach((num, idx) => minHeap.push([num, idx]));

  while (k--) {
    const [, idx] = minHeap.pop();
    nums[idx] *= multiplier;
    minHeap.push([nums[idx], idx]);
  }

  return nums;
}

/**
 * @param {string} s
 * @param {number} repeatLimit
 * @returns {string}
 */
function repeatLimitedString(s, repeatLimit) {
  const charCount = new Map();

  for (const char of s) {
    charCount.set(char, (charCount.get(char) || 0) + 1);
  }

  const maxHeap = new MaxHeap((a, b) => a.localeCompare(b));

  for (const [char] of charCount) {
    maxHeap.push(char);
  }

  const result = [];

  while (maxHeap.size) {
    const char = maxHeap.pop();
    const count = charCount.get(char);
    const use = Math.min(count, repeatLimit);

    result.push(char.repeat(use));
    charCount.set(char, count - use);

    if (charCount.get(char) && maxHeap.size) {
      const nextChar = maxHeap.pop();
      result.push(nextChar);

      const nextCount = charCount.get(nextChar);
      charCount.set(nextChar, nextCount - 1);

      if (charCount.get(nextChar)) {
        maxHeap.push(nextChar);
      }

      maxHeap.push(char);
    }
  }

  return result.join('');
}

/**
 * @param {number[]} prices
 * @returns {number[]}
 */
function finalPrices(prices) {
  const result = [...prices],
    stack = [];

  for (let i = 0; i < prices.length; i++) {
    while (stack.length && prices[stack[stack.length - 1]] >= prices[i]) {
      result[stack.pop()] -= prices[i];
    }

    stack.push(i);
  }

  return result;
}
console.log({ finalPrices: finalPrices([8, 4, 6, 2, 3]) });

/**
 * @param {number[]} arr
 * @returns {number}
 */
function maxChunksToSorted(arr) {
  let curMax = -1,
    chunksCount = 0;

  for (let idx = 0; idx < arr.length; idx++) {
    curMax = Math.max(curMax, arr[idx]);
    if (curMax === idx) chunksCount += 1;
  }

  return chunksCount;
}
console.log({ maxChunksToSorted: maxChunksToSorted([4, 3, 2, 1, 0]) });

/**
 * @param {TreeNode | null} root
 * @returns {TreeNode | null}
 */
function reverseOddLevels(root) {
  const nodesQueue = [root];
  let idx = 0;

  while (nodesQueue.length) {
    if (idx & 1) {
      let left = 0,
        right = nodesQueue.length - 1;

      while (left < right) {
        [nodesQueue[left++].val, nodesQueue[right--].val] = [
          nodesQueue[right].val,
          nodesQueue[left].val,
        ];
      }
    }

    const size = nodesQueue.length;

    for (let idx = 0; idx < size; idx++) {
      const node = nodesQueue.shift();

      if (node.left) nodesQueue.push(node.left);
      if (node.right) nodesQueue.push(node.right);
    }

    idx++;
  }

  return root;
}

/**
 * @param {number[]} nums
 * @returns {TreeNode | null}
 */
function sortedArrayToBST(nums) {
  /**
   * @param {number} left
   * @param {number} right
   * @returns {TreeNode | null}
   */
  function constructBST(left, right) {
    if (left > right) return null;

    const mid = left + Math.floor((right - left) / 2);
    const root = new TreeNode(nums[mid]);

    root.left = constructBST(left, mid - 1);
    root.right = constructBST(mid + 1, right);

    return root;
  }

  return constructBST(0, nums.length - 1);
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {boolean}
 */
function containsNearbyDuplicate(nums, k) {
  const seen = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (seen.has(nums[i])) return true;
    seen.add(nums[i]);
    if (seen.size > k) seen.delete(nums[i - k]);
  }

  return false;
}
console.log({
  containsNearbyDuplicate: containsNearbyDuplicate([1, 2, 3, 1], 3),
});

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function minimumOperations(root) {
  const queue = [root];
  let totalSwaps = 0;

  /**
   * @param {number[]} original
   * @returns {number}
   */
  function getMinSwaps(original) {
    let swaps = 0;
    const target = [...original].sort((a, b) => a - b);

    const pos = new Map();

    for (let i = 0; i < original.length; i++) {
      pos.set(original[i], i);
    }

    for (let i = 0; i < original.length; i++) {
      if (original[i] !== target[i]) {
        swaps++;

        const curPos = pos.get(target[i]);
        pos.set(original[i], curPos);
        [original[curPos], original[i]] = [original[i], original[curPos]];
      }
    }

    return swaps;
  }

  while (queue.length > 0) {
    const levelSize = queue.length;
    const levelValues = new Array(levelSize);

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      levelValues[i] = node.val;

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    totalSwaps += getMinSwaps(levelValues);
  }

  return totalSwaps;
}

/**
 * @param {number[]} encoded
 * @param {number} first
 * @returns {number[]}
 */
function decode(encoded, first) {
  const original = [first];
  encoded.forEach((num, idx) => original.push(num ^ original[idx]));
  return original;
}
console.log({ decode: decode([1, 2, 3], 1) });

/**
 * @param {TreeNode | null} root
 * @returns {number[]}
 */
function largestValues(root) {
  const nodesQueue = [root],
    maxValues = [];
  if (!root) return maxValues;

  while (nodesQueue.length) {
    const size = nodesQueue.length;
    let value = -Infinity;

    for (let idx = 0; idx < size; idx++) {
      const node = nodesQueue.shift();
      value = Math.max(value, node.val);

      if (node.left) nodesQueue.push(node.left);
      if (node.right) nodesQueue.push(node.right);
    }

    maxValues.push(value);
  }

  return maxValues;
}

/**
 * @param {TreeNode | null} original
 * @param {TreeNode | null} cloned
 * @param {TreeNode | null} target
 * @returns {TreeNode | null}
 */
function getTargetCopy(original, cloned, target) {
  /**
   * @param {TreeNode | null} node1
   * @param {TreeNode | null} node2
   * @returns {TreeNode | null}
   */
  function getNode(node1, node2) {
    if (!node1 || !node2) return null;

    if (node1.val === target.val) return node2;

    const leftResult = getNode(node1.left, node2.left);
    if (leftResult) return leftResult;

    return getNode(node1.right, node2.right);
  }

  return getNode(original, cloned);
}

/**
 * @param {number[]} values
 * @returns {number}
 */
function maxScoreSightseeingPair(values) {
  let maxScore = 0,
    curMax = values[0] - 1;

  for (let idx = 1; idx < values.length; idx++) {
    maxScore = Math.max(maxScore, values[idx] + curMax);
    curMax = Math.max(curMax - 1, values[idx] - 1);
  }

  return maxScore;
}
console.log({
  maxScoreSightseeingPair: maxScoreSightseeingPair([8, 1, 5, 2, 6]),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function sumIndicesWithKSetBits(nums, k) {
  return nums.reduce((sum, num, idx) => {
    let count = 0;

    while (idx) {
      count += idx & 1;
      idx >>= 1;
    }

    if (count === k) sum += num;
    return sum;
  }, 0);
}
console.log({
  sumIndicesWithKSetBits: sumIndicesWithKSetBits([5, 10, 1, 5, 2], 1),
});

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function decompressRLElist(nums) {
  const result = [];

  for (let idx = 0; idx < nums.length - 1; idx += 2) {
    while (nums[idx]--) {
      result.push(nums[idx + 1]);
    }
  }

  return result;
}
console.log({ decompressRLElist: decompressRLElist([1, 2, 3, 4]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumAverage(nums) {
  nums.sort((a, b) => a - b);

  let average = Infinity,
    left = 0,
    right = nums.length - 1;

  while (left < right) {
    average = Math.min(average, (nums[left++] + nums[right--]) / 2);
  }

  return average;
}
console.log({ minimumAverage: minimumAverage([7, 8, 3, 4, 15, 13, 4, 1]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function minOperations(nums, k) {
  return nums.reduce((res, num) => {
    if (num < k) res++;
    return res;
  }, 0);
}
console.log({ minOperations: minOperations([2, 11, 10, 1, 3], 10) });

/**
 * @param {number[]} nums
 * @param {number} target
 * @returns {number}
 */
function searchInsert(nums, target) {
  let start = 0,
    end = nums.length - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);

    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) start = mid + 1;
    else end = mid - 1;
  }

  return start;
}
console.log({ searchInsert: searchInsert([1, 3, 5, 6], 5) });

/**
 * @param {number[]} nums
 * @param {number} diff
 * @returns {number}
 */
function arithmeticTriplets(nums, diff) {
  const uniqueNums = new Set();
  let count = 0;

  for (const num of nums) {
    if (uniqueNums.has(num - diff) && uniqueNums.has(num - 2 * diff)) count++;
    uniqueNums.add(num);
  }

  return count;
}
console.log({ arithmeticTriplets: arithmeticTriplets([0, 1, 4, 6, 7, 10], 3) });

/**
 * @param {string[]} words
 * @param {number[][]} queries
 * @returns {number[]}
 */
function vowelStrings(words, queries) {
  const ans = new Array(queries.length);
  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  const prefixSum = new Array(words.length);
  let sum = 0;

  for (let i = 0; i < words.length; i++) {
    const currentWord = words[i];

    if (
      vowels.has(currentWord.charAt(0)) &&
      vowels.has(currentWord.charAt(currentWord.length - 1))
    ) {
      sum++;
    }

    prefixSum[i] = sum;
  }

  for (let i = 0; i < queries.length; i++) {
    const currentQuery = queries[i];
    ans[i] =
      prefixSum[currentQuery[1]] -
      (currentQuery[0] === 0 ? 0 : prefixSum[currentQuery[0] - 1]);
  }

  return ans;
}
console.log({
  vowelStrings: vowelStrings(
    ['aba', 'bcb', 'ece', 'aa', 'e'],
    [
      [0, 2],
      [1, 4],
      [1, 1],
    ],
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function waysToSplitArray(nums) {
  const prefixSum = nums.reduce((sum, nums) => sum + nums, 0);
  let leftSum = 0,
    count = 0;

  for (let idx = 0; idx < nums.length - 1; idx++) {
    leftSum += nums[idx];
    const rightSum = prefixSum - leftSum;
    if (leftSum >= rightSum) count++;
  }

  return count;
}
console.log({ waysToSplitArray: waysToSplitArray([10, 4, -8, 7]) });

/**
 * @param {string} s
 * @returns {number}
 */
function countPalindromicSubsequence(s) {
  const letters = new Set();

  for (const c of s) {
    letters.add(c);
  }

  let ans = 0;

  for (const letter of letters) {
    let i = -1,
      j = 0;

    for (let k = 0; k < s.length; k++) {
      if (s[k] === letter) {
        if (i === -1) i = k;
        j = k;
      }
    }

    const between = new Set();

    for (let k = i + 1; k < j; k++) {
      between.add(s[k]);
    }

    ans += between.size;
  }

  return ans;
}
console.log({
  countPalindromicSubsequence: countPalindromicSubsequence('aabca'),
});

/**
 * @param {string} s
 * @param {number[][]} shifts
 * @returns {string}
 */
function shiftingLetters(s, shifts) {
  const prefixDiff = Array.from({ length: s.length + 1 }, () => 0);

  for (const [left, right, diff] of shifts) {
    prefixDiff[right + 1] -= diff * 2 - 1;
    prefixDiff[left] += diff * 2 - 1;
  }

  let diff = 0;
  const result = [];

  for (let idx = 0; idx < s.length; idx++) {
    diff += prefixDiff[idx];
    const charCode = s.charCodeAt(idx) - 97;
    result.push(String.fromCharCode(97 + ((charCode + (diff % 26) + 26) % 26)));
  }

  return result.join('');
}
console.log({
  shiftingLetters: shiftingLetters('abc', [
    [0, 1, 0],
    [1, 2, 1],
    [0, 2, 1],
  ]),
});

/**
 * @param {string} boxes
 * @returns {number[]}
 */
function minOperations(boxes) {
  const operations = Array.from({ length: boxes.length }, () => 0);
  let balls = 0,
    moves = 0;

  for (let idx = 0; idx < boxes.length; idx++) {
    operations[idx] = balls + moves;
    moves += balls;
    balls += +boxes[idx];
  }

  balls = 0;
  moves = 0;

  for (let idx = boxes.length - 1; idx >= 0; idx--) {
    operations[idx] += balls + moves;
    moves += balls;
    balls += +boxes[idx];
  }

  return operations;
}
console.log({ minOperations: minOperations('001011') });

/**
 * @param {string[]} words
 * @returns {string[]}
 */
function stringMatching(words) {
  const matchedWords = [];

  for (let i = 0; i < words.length; i++) {
    for (let j = 0; j < words.length; j++) {
      if (i === j) continue;

      if (words[j].includes(words[i])) {
        matchedWords.push(words[i]);
        break;
      }
    }
  }

  return matchedWords;
}
console.log({
  stringMatching: stringMatching(['mass', 'as', 'hero', 'superhero']),
});

/**
 * @param {string} str1
 * @param {string} str2
 * @returns {boolean}
 */
function isPrefixAndSuffix(str1, str2) {
  return str2.startsWith(str1) && str2.endsWith(str1);
}

/**
 * @param {string[]} words
 * @returns {number}
 */
function countPrefixSuffixPairs(words) {
  let count = 0;

  for (let i = 0; i < words.length; i++) {
    for (let j = i + 1; j < words.length; j++) {
      if (isPrefixAndSuffix(words[i], words[j])) count++;
    }
  }

  return count;
}
console.log({
  countPrefixSuffixPairs: countPrefixSuffixPairs(['a', 'aba', 'ababa', 'aa']),
});

/**
 * @param {string[]} S
 * @returns {number[]}
 */
function count(S) {
  const ans = new Array(26).fill(0);
  for (const c of S) {
    ans[c.charCodeAt(0) - 'a'.charCodeAt(0)]++;
  }
  return ans;
}

/**
 * @param {string[]} A
 * @param {string[]} B
 * @returns {string[]}
 */
function wordSubsets(A, B) {
  const bmax = count('');

  for (const b of B) {
    const bCount = count(b);
    for (let i = 0; i < 26; ++i) {
      bmax[i] = Math.max(bmax[i], bCount[i]);
    }
  }

  return A.filter((a) => {
    const aCount = count(a);
    for (let i = 0; i < 26; ++i) {
      if (aCount[i] < bmax[i]) return false;
    }
    return true;
  });
}
console.log({
  wordSubsets: wordSubsets(
    ['amazon', 'apple', 'facebook', 'google', 'leetcode'],
    ['e', 'o'],
  ),
});

/**
 * @param {string} s
 * @param {number} k
 * @returns {boolean}
 */
function canConstruct(s, k) {
  if (k > s.length) return false;

  const charCount = {};

  for (const char of s) {
    charCount[char] = (charCount[char] || 0) + 1;
  }

  let oddCount = 0;

  for (const key in charCount) {
    oddCount += charCount[key] % 2;
  }

  return oddCount <= k;
}
console.log({ canConstruct: canConstruct('annabelle', 2) });

/**
 * @param {string} s
 * @param {string} locked
 * @returns {boolean}
 */
function canBeValid(s, locked) {
  const length = s.length;
  if (length % 2 === 1) return false;

  let openBrackets = 0,
    unlocked = 0;

  for (let i = 0; i < length; i++) {
    if (locked[i] === '0') {
      unlocked++;
    } else if (s[i] === '(') {
      openBrackets++;
    } else if (s[i] === ')') {
      if (openBrackets > 0) {
        openBrackets--;
      } else if (unlocked > 0) {
        unlocked--;
      } else {
        return false;
      }
    }
  }

  let balance = 0;

  for (let i = length - 1; i >= 0; i--) {
    if (locked[i] === '0') {
      balance--;
      unlocked--;
    } else if (s[i] === '(') {
      balance++;
      openBrackets--;
    } else if (s[i] === ')') {
      balance--;
    }

    if (balance > 0) {
      return false;
    }

    if (unlocked === 0 && openBrackets === 0) {
      break;
    }
  }

  if (openBrackets > 0) return false;

  return true;
}
console.log({ canBeValid: canBeValid('))()))', '010100') });

/**
 * @param {string} s
 * @returns {number}
 */
function minimumLength(s) {
  const charCount = {};

  for (const char of s) {
    charCount[char] = (charCount[char] || 0) + 1;
  }

  let deleteCount = 0;

  for (const char in charCount) {
    const count = charCount[char];
    if (count % 2 === 0) deleteCount += count - 2;
    else deleteCount += count - 1;
  }

  return s.length - deleteCount;
}
console.log({ minimumLength: minimumLength('abaacbcbb') });

/**
 * @param {number[]} A
 * @param {number[]} B
 * @returns {number[]}
 */
function findThePrefixCommonArray(A, B) {
  const prefixCommonArray = new Array(A.length);
  const frequency = new Array(A.length + 1).fill(0);
  let commonCount = 0;

  for (let currentIndex = 0; currentIndex < A.length; ++currentIndex) {
    if (++frequency[A[currentIndex]] === 2) ++commonCount;

    if (++frequency[B[currentIndex]] === 2) ++commonCount;

    prefixCommonArray[currentIndex] = commonCount;
  }

  return prefixCommonArray;
}
console.log({
  findThePrefixCommonArray: findThePrefixCommonArray(
    [1, 3, 2, 4],
    [3, 1, 2, 4],
  ),
});

/**
 * @param {number} num1
 * @param {number} num2
 * @returns {number}
 */
function minimizeXor(num1, num2) {
  /**
   * @param {number} num
   * @returns {number}
   */
  function countBits(num) {
    let count = 0;

    while (num > 0) {
      count += num & 1;
      num >>= 1;
    }

    return count;
  }

  let count1 = countBits(num1),
    count2 = countBits(num2);
  let result = num1,
    idx = 0;

  while (count1 !== count2) {
    if (count2 < count1 && result & (1 << idx)) {
      count1--;
      result ^= 1 << idx;
    }

    if (count1 < count2 && (result & (1 << idx)) === 0) {
      count1++;
      result |= 1 << idx;
    }

    idx++;
  }

  return result;
}
console.log({ minimizeXor: minimizeXor(3, 5) });

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number}
 */
function xorAllNums(nums1, nums2) {
  let result = 0;

  if (nums1.length % 2 === 1) {
    nums2.forEach((num) => (result ^= num));
  }

  if (nums2.length % 2 === 1) {
    nums1.forEach((num) => (result ^= num));
  }

  return result;
}
console.log({ xorAllNums: xorAllNums([2, 1, 3], [10, 2, 5, 0]) });

/**
 * @param {number[]} derived
 * @returns {boolean}
 */
function doesValidArrayExist(derived) {
  return derived.reduce((num, sum) => (sum ^= num), 0) === 0;
}
console.log({ doesValidArrayExist: doesValidArrayExist([1, 1, 0]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function countKDifference(nums, k) {
  let count = 0;
  const numCount = new Map();

  for (const num of nums) {
    count += (numCount.get(num - k) || 0) + (numCount.get(num + k) || 0);
    numCount.set(num, (numCount.get(num) || 0) + 1);
  }

  return count;
}
console.log({ countKDifference: countKDifference([1, 2, 2, 1], 1) });

/**
 * @param {string} num
 * @returns {boolean}
 */
function isBalanced(num) {
  let evenSum = 0,
    oddSum = 0;

  for (let idx = 0; idx < num.length; idx++) {
    if (idx % 2 === 0) evenSum += +num[idx];
    else oddSum += +num[idx];
  }

  return evenSum === oddSum;
}
console.log({ isBalanced: isBalanced('1234') });

/**
 * @param {number[]} arr
 * @param {number[][]} mat
 * @returns {number}
 */
function firstCompleteIndex(arr, mat) {
  const ROWS = mat.length,
    COLS = mat[0].length;
  const numPosition = {};

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      numPosition[mat[row][col]] = [row, col];
    }
  }

  const rowCount = new Array(ROWS).fill(0);
  const colCount = new Array(COLS).fill(0);

  for (let idx = 0; idx < arr.length; idx++) {
    const [row, col] = numPosition[arr[idx]];
    rowCount[row]++;
    colCount[col]++;

    if (colCount[col] === ROWS || rowCount[row] === COLS) return idx;
  }
}
console.log({
  firstCompleteIndex: firstCompleteIndex(
    [1, 3, 4, 2],
    [
      [1, 4],
      [2, 3],
    ],
  ),
});

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function gridGame(grid) {
  let firstRowSum = grid[0].reduce((acc, val) => acc + val, 0),
    secondRowSum = 0;
  let minimumSum = Number.MAX_SAFE_INTEGER;

  for (let turnIndex = 0; turnIndex < grid[0].length; ++turnIndex) {
    firstRowSum -= grid[0][turnIndex];
    minimumSum = Math.min(minimumSum, Math.max(firstRowSum, secondRowSum));
    secondRowSum += grid[1][turnIndex];
  }

  return minimumSum;
}
console.log({
  gridGame: gridGame([
    [2, 5, 4],
    [1, 5, 1],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minElement(nums) {
  let result = 1e5;

  for (let num of nums) {
    let sum = 0;

    while (num > 0) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }

    result = Math.min(result, sum);
  }

  return result;
}
console.log({ minElement: minElement([10, 12, 13, 14]) });

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function countServers(grid) {
  const rowCounts = new Array(grid.length).fill(0);
  const colCounts = new Array(grid[0].length).fill(0);

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col] === 1) {
        rowCounts[row]++;
        colCounts[col]++;
      }
    }
  }

  let communicableServersCount = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col] === 1) {
        if (rowCounts[row] > 1 || colCounts[col] > 1) {
          communicableServersCount++;
        }
      }
    }
  }

  return communicableServersCount;
}
console.log({
  countServers: countServers([
    [1, 0],
    [0, 1],
  ]),
});

/**
 * @param {string[]} words
 * @returns {number}
 */
function maximumNumberOfStringPairs(words) {
  const wordCount = new Set();
  let count = 0;

  for (const word of words) {
    if (wordCount.has(`${word[1]}${word[0]}`)) count++;
    else wordCount.add(word);
  }

  return count;
}
console.log({
  maximumNumberOfStringPairs: maximumNumberOfStringPairs([
    'cd',
    'ac',
    'dc',
    'ca',
    'zz',
  ]),
});

const urlMap = {};

/**
 * Encodes a URL to a shortened URL.
 * @param {string} longUrl
 * @returns {string}.
 */
function encode(longUrl) {
  const shortUrl = `http://tinyurl.com/${Math.floor(Math.random() * 1000000)}`;
  if (shortUrl in urlMap) return shortUrl;
  urlMap[shortUrl] = longUrl;
  return shortUrl;
}

/**
 * Decodes a shortened URL to its original URL.
 * @param {string} shortUrl
 * @returns {string}.
 */
function decode(shortUrl) {
  return urlMap[shortUrl];
}

/**
 * @param {string[]} words
 * @returns {number}
 */
function uniqueMorseRepresentations(words) {
  const MORSE = [
    '.-',
    '-...',
    '-.-.',
    '-..',
    '.',
    '..-.',
    '--.',
    '....',
    '..',
    '.---',
    '-.-',
    '.-..',
    '--',
    '-.',
    '---',
    '.--.',
    '--.-',
    '.-.',
    '...',
    '-',
    '..-',
    '...-',
    '.--',
    '-..-',
    '-.--',
    '--..',
  ];

  const seen = new Set();

  for (const word of words) {
    const morseCode = [];

    for (const char of word) {
      morseCode.push(MORSE[char.charCodeAt(0) - 97]);
    }

    seen.add(morseCode.join(''));
  }

  return seen.size;
}
console.log({
  uniqueMorseRepresentations: uniqueMorseRepresentations([
    'gin',
    'zen',
    'gig',
    'msg',
  ]),
});

/**
 * @param {string} s
 * @returns {string}
 */
function replaceDigits(s) {
  const result = [];
  let idx = 0;

  while (idx < s.length) {
    const currChar = s[idx];
    const nextCharPosition = idx + 1;

    if (nextCharPosition >= s.length) {
      result.push(currChar);
      break;
    }

    const nextChar = String.fromCharCode(
      currChar.charCodeAt(0) + +s[nextCharPosition],
    );

    result.push(currChar, nextChar);

    idx += 2;
  }

  return result.join('');
}
console.log({ replaceDigits: replaceDigits('a1c1e1') });

/**
 * @param {string} s
 * @returns {string}
 */
function freqAlphabets(s) {
  const result = [];
  let idx = s.length - 1;

  while (idx >= 0) {
    const currentChar = s[idx];

    if (currentChar === '#') {
      result.unshift(String.fromCharCode(96 + +`${s[idx - 2]}${s[idx - 1]}`));
      idx -= 3;
    } else {
      result.unshift(String.fromCharCode(96 + +currentChar));
      idx--;
    }
  }

  return result.join('');
}
console.log({ freqAlphabets: freqAlphabets('10#11#12') });

/**
 * @param {string} s
 * @returns {string}
 */
function removeOuterParentheses(s) {
  let depth = 0;
  const updatedString = [];

  for (const char of s) {
    if (char === '(') {
      depth++;
      if (depth > 1) updatedString.push(char);
    } else if (char === ')') {
      if (depth > 1) updatedString.push(char);
      depth--;
    }
  }

  return updatedString.join('');
}
console.log({ removeOuterParentheses: removeOuterParentheses('()()') });

/**
 * @param {string} word
 * @returns {boolean}
 */
function detectCapitalUse(word) {
  if (word[0].toLowerCase() === word[0]) {
    for (let i = 1; i < word.length; i++) {
      if (word[i].toUpperCase() === word[i]) return false;
    }

    return true;
  }

  let allUppercase = word[1] && word[1].toUpperCase() === word[1];

  for (let i = 2; i < word.length; i++) {
    if (
      (allUppercase && word[i].toLowerCase() === word[i]) ||
      (!allUppercase && word[i].toUpperCase() === word[i])
    )
      return false;
  }

  return true;
}
console.log({ detectCapitalUse: detectCapitalUse('Leetcode') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxAscendingSum(nums) {
  let cur = nums[0],
    maxSum = cur;

  for (let idx = 1; idx < nums.length; idx++) {
    if (nums[idx - 1] < nums[idx]) cur += nums[idx];
    else cur = nums[idx];
    maxSum = Math.max(maxSum, cur);
  }

  return maxSum;
}
console.log({ maxAscendingSum: maxAscendingSum([10, 20, 30, 5, 10, 50]) });

/**
 * @param {string} s1
 * @param {string} s2
 * @returns {boolean}
 */
function areAlmostEqual(s1, s2) {
  const indexes = [];

  for (let idx = 0; idx < s1.length; idx++) {
    if (s1[idx] !== s2[idx]) indexes.push(idx);
    if (indexes.length > 2) return false;
  }

  if (indexes.length === 2) {
    const [i, j] = indexes;
    return s1[i] === s2[j] && s1[j] === s2[i];
  }

  return indexes.length === 0;
}
console.log({ areAlmostEqual: areAlmostEqual('bank', 'kanb') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function tupleSameProduct(nums) {
  const productCount = new Map();
  const pairCount = new Map();

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const product = nums[i] * nums[j];
      pairCount.set(
        product,
        (pairCount.get(product) || 0) + (productCount.get(product) || 0),
      );
      productCount.set(product, (productCount.get(product) || 0) + 1);
    }
  }

  let count = 0;

  for (const countValue of pairCount.values()) {
    count += 8 * countValue;
  }

  return count;
}
console.log({ tupleSameProduct: tupleSameProduct([2, 3, 4, 6]) });

/**
 * @param {number} num
 * @returns {number}
 */
function assignBox(num) {
  let sum = 0;

  while (num) {
    sum += num % 10;
    num = Math.floor(num / 10);
  }

  return sum;
}

/**
 * @param {number} lowLimit
 * @param {number} highLimit
 * @returns {number}
 */
function countBalls(lowLimit, highLimit) {
  const ballCount = new Map();
  let maxCount = 0;

  while (lowLimit <= highLimit) {
    const box = assignBox(lowLimit);

    if (!ballCount.has(box)) ballCount.set(box, 0);
    ballCount.set(box, ballCount.get(box) + 1);
    maxCount = Math.max(maxCount, ballCount.get(box));

    lowLimit++;
  }

  return maxCount;
}
console.log({ countBalls: countBalls(1, 10) });

/**
 * @param {number} limit
 * @param {number} queries
 * @returns {number}
 */
function queryResults(limit, queries) {
  const totalCount = [];
  const coloredBalls = new Map();
  const colorCount = new Map();

  for (const [ball, color] of queries) {
    if (coloredBalls.has(ball)) {
      const prevColor = coloredBalls.get(ball);

      colorCount.set(prevColor, colorCount.get(prevColor) - 1);
      if (colorCount.get(prevColor) === 0) colorCount.delete(prevColor);
    }

    coloredBalls.set(ball, color);
    colorCount.set(color, (colorCount.get(color) || 0) + 1);
    totalCount.push(colorCount.size);
  }

  return totalCount;
}
console.log({
  queryResults: queryResults(4, [
    [1, 4],
    [2, 5],
    [1, 3],
    [3, 4],
  ]),
});

class NumberContainers {
  constructor() {
    this.indexToNumbers = new Map();
    this.numberToIndices = new Map();
  }

  change(index, number) {
    this.indexToNumbers.set(index, number);

    if (!this.numberToIndices.has(number))
      this.numberToIndices.set(number, new MinHeap((a, b) => a - b));

    this.numberToIndices.get(number).push(index);
  }

  find(number) {
    if (!this.numberToIndices.has(number)) return -1;

    const minHeap = this.numberToIndices.get(number);

    while (minHeap.size > 0) {
      const index = minHeap.peek();
      if (this.indexToNumbers.get(index) === number) return index;
      minHeap.pop();
    }

    return -1;
  }
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countBadPairs(nums) {
  let totalPairs = 0,
    goodPairs = 0;
  const count = {};

  for (let idx = 0; idx < nums.length; idx++) {
    totalPairs += idx;
    goodPairs += count[nums[idx] - idx] || 0;
    count[nums[idx] - idx] = (count[nums[idx] - idx] || 0) + 1;
  }

  return totalPairs - goodPairs;
}
console.log({ countBadPairs: countBadPairs([4, 1, 3, 3]) });

/**
 * @param {string} s
 * @returns {string}
 */
function clearDigits(s) {
  const result = [];

  for (const char of s) {
    if (+char >= 0 && +char <= 9) result.pop();
    else result.push(char);
  }

  return result.join('');
}
console.log({ clearDigits: clearDigits('cb34') });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function minOperations(nums, k) {
  const minHeap = new MinHeap((a, b) => a - b);
  let numOperation = 0;

  nums.forEach((num) => minHeap.push(num));

  while (minHeap.peek() < k) {
    const firstNum = minHeap.pop(),
      secondNum = minHeap.pop();
    minHeap.push(firstNum * 2 + secondNum);
    numOperation++;
  }

  return numOperation;
}

class ProductOfNumbers {
  constructor() {
    this.prefixSum = [1];
    this.size = 0;
  }

  add(num) {
    if (num === 0) {
      this.prefixSum = [1];
      this.size = 0;
    } else {
      this.prefixSum.push(this.prefixSum[this.size] * num);
      this.size++;
    }
  }

  getProduct(k) {
    if (k > this.size) return 0;
    return this.prefixSum[this.size] / this.prefixSum[this.size - k];
  }
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function subarraySum(nums) {
  const n = nums.length;
  const pre = new Array(n);

  pre[0] = nums[0];

  for (let i = 1; i < n; i++) {
    pre[i] = pre[i - 1] + nums[i];
  }

  let ans = 0;

  for (let i = 0; i < n; i++) {
    const s = Math.max(0, i - nums[i]);
    ans += pre[i];
    if (s - 1 >= 0) ans -= pre[s - 1];
  }

  return ans;
}
console.log({ subarraySum: subarraySum([2, 3, 1]) });

/**
 * @param {number[]} timeSeries
 * @param {number} duration
 * @returns {number}
 */
function findPoisonedDuration(timeSeries, duration) {
  let poisonedDuration = 0;

  for (let i = 0; i < timeSeries.length - 1; i++) {
    poisonedDuration += Math.min(timeSeries[i + 1] - timeSeries[i], duration);
  }

  return poisonedDuration + duration;
}
console.log({ findPoisonedDuration: findPoisonedDuration([1, 4], 2) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function arrayPairSum(nums) {
  nums.sort((a, b) => a - b);

  let sum = 0;

  for (let idx = 0; idx < nums.length; idx += 2) {
    sum += nums[idx];
  }

  return sum;
}
console.log({ arrayPairSum: arrayPairSum([6, 2, 6, 5, 1, 2]) });

/**
 * @param {number[]} arr
 * @returns {number}
 */
function sumOddLengthSubarrays(arr) {
  let answer = 0;

  for (let i = 0; i < arr.length; i++) {
    const left = i,
      right = arr.length - i - 1;
    answer += arr[i] * (Math.floor(left / 2) + 1) * (Math.floor(right / 2) + 1);
    answer += arr[i] * Math.floor((left + 1) / 2) * Math.floor((right + 1) / 2);
  }

  return answer;
}
console.log({ sumOddLengthSubarrays: sumOddLengthSubarrays([1, 4, 2, 5, 3]) });

function smallestRange(nums) {
  let maxVal = -Infinity,
    rangeStart = 0,
    rangeEnd = Infinity;
  const minHeap = new MinHeap((a, b) => a.data - b.data);

  for (let row = 0; row < nums.length; row++) {
    const data = nums[row][0];
    maxVal = Math.max(maxVal, data);
    minHeap.push({ data, row, col: 0 });
  }

  while (minHeap.size) {
    const { data: minVal, row, col } = minHeap.pop();

    if (maxVal - minVal < rangeEnd - rangeStart) {
      rangeStart = minVal;
      rangeEnd = maxVal;
    }

    if (col + 1 < nums[row].length) {
      const data = nums[row][col + 1];
      maxVal = Math.max(maxVal, data);
      minHeap.push({ data, row, col: col + 1 });
    } else break;
  }

  return [rangeStart, rangeEnd];
}

/**
 * @param {string[]} nums
 * @returns {string}
 */
function findDifferentBinaryString(nums) {
  const binaryString = [];

  for (let i = 0; i < nums.length; i++) {
    binaryString.push(nums[i][i] === '0' ? '1' : '0');
  }

  return binaryString.join('');
}
console.log({
  findDifferentBinaryString: findDifferentBinaryString(['01', '10']),
});

class FindElements {
  constructor(root) {
    this.treeVals = new Set();
    this.recoverTree(root, 0);
  }

  find(target) {
    return this.treeVals.has(target);
  }

  recoverTree(node, val) {
    if (!node) return;

    this.treeVals.add(val);
    this.recoverTree(node.left, 2 * val + 1);
    this.recoverTree(node.right, 2 * val + 2);
  }
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function duplicateNumbersXOR(nums) {
  const numCount = {};
  let result = 0;

  for (const num of nums) {
    if (numCount[num]) result ^= num;
    else numCount[num] = 1;
  }

  return result;
}
console.log({ duplicateNumbersXOR: duplicateNumbersXOR([1, 2, 1, 3]) });

/**
 * @param {number[]} preorder
 * @param {number[]} postorder
 * @returns {TreeNode | null}
 */
function constructFromPrePost(preorder, postorder) {
  let preIndex = 0,
    postIndex = 0;

  /**
   * @param {number[]} preorder
   * @param {number[]} postorder
   * @returns {TreeNode | null}
   */
  function constructTree(preorder, postorder) {
    const root = new TreeNode(preorder[preIndex++]);

    if (root.val !== postorder[postIndex])
      root.left = constructTree(preorder, postorder);

    if (root.val !== postorder[postIndex])
      root.right = constructTree(preorder, postorder);

    postIndex++;

    return root;
  }

  return constructTree(preorder, postorder);
}

/**
 * @param {number[]} candyType
 * @returns {number}
 */
function distributeCandies(candyType) {
  const uniqueCandyType = new Set(candyType);
  const half = candyType.length / 2;
  return Math.min(uniqueCandyType.size, half);
}
console.log({ distributeCandies: distributeCandies([1, 1, 2, 2, 3, 3]) });

/**
 * @param {number[]} arr
 * @returns {number}
 */
function numOfSubarrays(arr) {
  let curSum = 0,
    evenCount = 0,
    oddCount = 0,
    count = 0;
  const MOD = 10 ** 9 + 7;

  for (const num of arr) {
    curSum += num;

    if (curSum & 1) {
      count = (count + 1 + evenCount) % MOD;
      oddCount++;
    } else {
      count = (count + oddCount) % MOD;
      evenCount++;
    }
  }

  return count;
}
console.log({ numOfSubarrays: numOfSubarrays([1, 3, 5]) });

/**
 * @param {number} num
 * @returns {string}
 */
function intToRoman(num) {
  const thousands = ['', 'M', 'MM', 'MMM'];
  const hundreds = ['', 'C', 'CC', 'CCC', 'CD', 'D', 'DC', 'DCC', 'DCCC', 'CM'];
  const tens = ['', 'X', 'XX', 'XXX', 'XL', 'L', 'LX', 'LXX', 'LXXX', 'XC'];
  const ones = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
  const thousand = thousands[Math.floor(num / 1000)];
  const hundred = hundreds[Math.floor((num % 1000) / 100)];
  const ten = tens[Math.floor((num % 100) / 10)];
  const one = ones[num % 10];
  return `${thousand}${hundred}${ten}${one}`;
}
console.log({ intToRoman: intToRoman(3749) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxAbsoluteSum(nums) {
  let minPrefixSum = 0,
    maxPrefixSum = 0;
  let prefixSum = 0;

  for (let i = 0; i < nums.length; i++) {
    prefixSum += nums[i];

    minPrefixSum = Math.min(minPrefixSum, prefixSum);
    maxPrefixSum = Math.max(maxPrefixSum, prefixSum);
  }

  return maxPrefixSum - minPrefixSum;
}
console.log({ maxAbsoluteSum: maxAbsoluteSum([1, -3, 2, 3, -4]) });

/**
 * @param {number} n
 * @returns {boolean}
 */
function checkPowersOfThree(n) {
  let i = 0;

  while (3 ** (i + 1) <= n) {
    i++;
  }

  while (i >= 0) {
    const power = 3 ** i;
    if (power <= n) n -= power;
    i--;
  }

  return n === 0;
}
console.log({ checkPowersOfThree: checkPowersOfThree(12) });

/**
 * @param {number} n
 * @returns {number}
 */
function coloredCells(n) {
  return 1 + 2 * n * (n - 1);
}
console.log({ coloredCells: coloredCells(2) });

/**
 * @param {number[][]} grid
 * @returns {number[]}
 */
function findMissingAndRepeatedValues(grid) {
  const result = [0, 0];
  const seenNums = new Set();

  for (const nums of grid) {
    for (const num of nums) {
      if (seenNums.has(num)) result[0] = num;
      else seenNums.add(num);
    }
  }

  let count = 1;

  while (count <= grid.length ** 2) {
    if (!seenNums.has(count)) {
      result[1] = count;
      break;
    }
    count++;
  }

  return result;
}
console.log({
  findMissingAndRepeatedValues: findMissingAndRepeatedValues([
    [1, 3],
    [2, 2],
  ]),
});

/**
 * @param {number} left
 * @param {number} right
 * @returns {number[]}
 */
function closestPrimes(left, right) {
  /**
   * @returns {number[]}
   */
  function getPrimes() {
    const isPrime = new Array(right + 1).fill(true);
    isPrime[0] = isPrime[1] = false;

    for (let n = 2; n <= Math.floor(Math.sqrt(right)); n++) {
      if (!isPrime[n]) continue;
      for (let m = 2 * n; m <= right; m += n) {
        isPrime[m] = false;
      }
    }

    const primes = [];

    for (let idx = 0; idx < isPrime.length; idx++) {
      if (isPrime[idx] && idx >= left) primes.push(idx);
    }

    return primes;
  }

  const result = [-1, -1],
    primes = getPrimes();
  let diff = right - left + 1;

  for (let idx = 1; idx < primes.length; idx++) {
    if (primes[idx] - primes[idx - 1] < diff) {
      diff = primes[idx] - primes[idx - 1];
      result[0] = primes[idx - 1];
      result[1] = primes[idx];
    }
  }

  return result;
}
console.log({ closestPrimes: closestPrimes(10, 19) });

/**
 * @param {string} word
 * @returns {number}
 */
function countVowelSubstrings(word) {
  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  let left = 0,
    vowelStart = 0,
    count = 0;
  const freq = new Map();

  for (let right = 0; right < word.length; right++) {
    let char = word[right];

    if (!vowels.has(char)) {
      freq.clear();
      left = vowelStart = right + 1;
      continue;
    }

    freq.set(char, (freq.get(char) || 0) + 1);

    while (freq.size === 5) {
      const leftChar = word[vowelStart];
      freq.set(leftChar, freq.get(leftChar) - 1);
      if (freq.get(leftChar) === 0) {
        freq.delete(leftChar);
      }
      vowelStart++;
    }

    count += vowelStart - left;
  }

  return count;
}
console.log({ countVowelSubstrings: countVowelSubstrings('aeiouu') });

/**
 * @param {string} s
 * @returns {number}
 */
function numberOfSubstrings(s) {
  let left = 0,
    result = 0;
  const count = [0, 0, 0];

  for (let right = 0; right < s.length; right++) {
    count[s[right].charCodeAt(0) - 'a'.charCodeAt(0)]++;

    while (count[0] && count[1] && count[2]) {
      result += s.length - right;
      count[s[left].charCodeAt(0) - 'a'.charCodeAt(0)]--;
      left++;
    }
  }

  return result;
}
console.log({ numberOfSubstrings: numberOfSubstrings('abcabc') });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function transformArray(nums) {
  const numCount = [0, 0];

  nums.forEach((num) => numCount[num % 2]++);

  return [...Array(numCount[0]).fill(0), ...Array(numCount[1]).fill(1)];
}
console.log({ transformArray: transformArray([1, 2, 3, 4, 5]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function pivotIndex(nums) {
  const rightSum = nums.reduce((sum, num) => (sum += num), 0);
  let leftSum = 0;

  for (let idx = 0; idx < nums.length; idx++) {
    if (leftSum === rightSum - leftSum - nums[idx]) return idx;
    leftSum += nums[idx];
  }

  return -1;
}
console.log({ pivotIndex: pivotIndex([1, 7, 3, 6, 5, 6]) });

/**
 * @param {number[]} ranks
 * @param {number} cars
 * @returns {number}
 */
function repairCars(ranks, cars) {
  /**
   * @param {number} time
   * @returns {number}
   */
  function countRepaired(time) {
    let count = 0;

    for (const rank of ranks) {
      count += Math.floor(Math.sqrt(time / rank));
    }

    return count;
  }

  let left = 1,
    right = ranks[0] * cars ** 2,
    result = -1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const repaired = countRepaired(mid);

    if (repaired >= cars) {
      result = mid;
      right = mid - 1;
    } else left = mid + 1;
  }

  return result;
}
console.log({ repairCars: repairCars([4, 2, 3, 1], 10) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function divideArray(nums) {
  const numSet = new Set();

  for (const num of nums) {
    if (numSet.has(num)) numSet.delete(num);
    else numSet.add(num);
  }

  return numSet.size === 0;
}
console.log({ divideArray: divideArray([3, 2, 3, 2, 2, 2]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function longestNiceSubarray(nums) {
  let maxLength = 0,
    cur = 0,
    left = 0;

  for (let right = 0; right < nums.length; right++) {
    while (cur & nums[right]) {
      cur ^= nums[left++];
    }

    maxLength = Math.max(maxLength, right - left + 1);
    cur ^= nums[right];
  }

  return maxLength;
}
console.log({ longestNiceSubarray: longestNiceSubarray([1, 3, 8, 48, 10]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minOperations(nums) {
  let idx = 0,
    count = 0;

  while (idx < nums.length - 2) {
    if (nums[idx] === 0) {
      nums[idx] ^= 1;
      nums[idx + 1] ^= 1;
      nums[idx + 2] ^= 1;
      count++;
    }

    idx++;
  }

  return nums.every((num) => num === 1) ? count : -1;
}
console.log({ minOperations: minOperations([0, 1, 1, 1, 0, 0]) });

/**
 * @param {number[]} arr
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @returns {number}
 */
function countGoodTriplets(arr, a, b, c) {
  let count = 0;
  const n = arr.length;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (Math.abs(arr[i] - arr[j]) > a) continue;

      for (let k = j + 1; k < n; k++) {
        if (Math.abs(arr[j] - arr[k]) <= b && Math.abs(arr[i] - arr[k]) <= c)
          count++;
      }
    }
  }

  return count;
}
console.log({
  countGoodTriplets: countGoodTriplets([3, 0, 1, 1, 9, 7], 7, 2, 3),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function unequalTriplets(nums) {
  let count = 0;
  const n = nums.length;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (nums[i] === nums[j]) continue;

      for (let k = j + 1; k < n; k++) {
        if (nums[i] !== nums[k] && nums[j] !== nums[k]) count++;
      }
    }
  }

  return count;
}
console.log({ unequalTriplets: unequalTriplets([4, 4, 2, 4, 3]) });

/**
 * @param {number[]} nums
 * @returns {boolean[]}
 */
function prefixesDivBy5(nums) {
  const result = new Array(nums.length).fill(false);
  let currentModulo = 0;

  for (let i = 0; i < nums.length; i++) {
    currentModulo = (currentModulo * 2 + nums[i]) % 5;
    if (currentModulo === 0) result[i] = true;
  }

  return result;
}
console.log({ prefixesDivBy5: prefixesDivBy5([0, 1, 1]) });

/**
 * @param {number} n
 * @param {string[]} commands
 * @returns {number}
 */
function finalPositionOfSnake(n, commands) {
  let row = 0,
    col = 0;

  for (const command of commands) {
    if (command === 'UP') row--;
    else if (command === 'DOWN') row++;
    else if (command === 'LEFT') col--;
    else col++;
  }

  return row * n + col;
}
console.log({
  finalPositionOfSnake: finalPositionOfSnake(2, ['RIGHT', 'DOWN']),
});

/**
 * @param {number} days
 * @param {number[][]} meetings
 * @returns {number}
 */
function countDays(days, meetings) {
  meetings.sort((a, b) => a[0] - b[0]);

  let prevEnd = 0;

  for (const [start, end] of meetings) {
    const currentStart = Math.max(start, prevEnd + 1);
    const length = end - currentStart + 1;
    days -= Math.max(length, 0);
    prevEnd = Math.max(prevEnd, end);
  }

  return days;
}
console.log({
  countDays: countDays(10, [
    [5, 7],
    [1, 3],
    [9, 10],
  ]),
});

/**
 * @param {number} n
 * @param {number[][]} rectangles
 * @returns {boolean}
 */
function checkValidCuts(n, rectangles) {
  const x = rectangles.map((rectangle) => [rectangle[0], rectangle[2]]);
  const y = rectangles.map((rectangle) => [rectangle[1], rectangle[3]]);

  x.sort((a, b) => a[0] - b[0]);
  y.sort((a, b) => a[0] - b[0]);

  /**
   * @param {number[][]} intervals
   * @returns {number}
   */
  function countNonOverlapping(intervals) {
    let count = 0,
      prevEnd = -1;

    for (const [start, end] of intervals) {
      if (prevEnd <= start) count++;
      prevEnd = Math.max(prevEnd, end);
    }

    return count;
  }

  return Math.max(countNonOverlapping(x), countNonOverlapping(y)) >= 3;
}
console.log({
  checkValidCuts: checkValidCuts(5, [
    [1, 0, 5, 2],
    [0, 2, 2, 4],
    [3, 2, 5, 3],
    [0, 4, 4, 5],
  ]),
});

class NeighborSum {
  constructor(grid) {
    this.numLoc = {};
    this.grid = grid;

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        this.numLoc[grid[row][col]] = [row, col];
      }
    }
  }

  adjacentSum(value) {
    const [row, col] = this.numLoc[value];
    let sum = 0;

    if (row - 1 >= 0) sum += this.grid[row - 1][col];
    if (row + 1 < this.grid.length) sum += this.grid[row + 1][col];
    if (col - 1 >= 0) sum += this.grid[row][col - 1];
    if (col + 1 < this.grid[row].length) sum += this.grid[row][col + 1];

    return sum;
  }

  diagonalSum(value) {
    const [row, col] = this.numLoc[value];
    let sum = 0;

    if (row - 1 >= 0 && col - 1 >= 0) sum += this.grid[row - 1][col - 1];
    if (row - 1 >= 0 && col + 1 < this.grid.length)
      sum += this.grid[row - 1][col + 1];
    if (row + 1 < this.grid.length && col - 1 >= 0)
      sum += this.grid[row + 1][col - 1];
    if (row + 1 < this.grid.length && col + 1 < this.grid[row].length)
      sum += this.grid[row + 1][col + 1];

    return sum;
  }
}

/**
 * @param {number[][]} grid
 * @param {number} x
 * @returns {number}
 */
function minOperations(grid, x) {
  for (const row of grid) {
    for (const col of row) {
      if (col % x !== grid[0][0] % x) return -1;
    }
  }

  const nums = grid.flatMap((num) => num).sort((a, b) => a - b);

  let prefix = 0,
    result = Infinity;
  const totalSum = nums.reduce((sum, num) => (sum += num), 0);

  for (let idx = 0; idx < nums.length; idx++) {
    const costLeft = nums[idx] * idx - prefix;
    const costRight = totalSum - prefix - nums[idx] * (nums.length - idx);
    const operations = Math.floor((costLeft + costRight) / x);
    result = Math.min(result, operations);
    prefix += nums[idx];
  }

  return result;
}
console.log({
  minOperations: minOperations(
    [
      [2, 4],
      [6, 8],
    ],
    2,
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumIndex(nums) {
  const firstMap = new Map();
  const secondMap = new Map();

  for (const num of nums) {
    secondMap.set(num, (secondMap.get(num) || 0) + 1);
  }

  for (let index = 0; index < nums.length; index++) {
    const num = nums[index];

    secondMap.set(num, secondMap.get(num) - 1);
    firstMap.set(num, (firstMap.get(num) || 0) + 1);

    if (
      firstMap.get(num) * 2 > index + 1 &&
      secondMap.get(num) * 2 > nums.length - index - 1
    ) {
      return index;
    }
  }

  return -1;
}
console.log({ minimumIndex: minimumIndex([1, 2, 2, 2]) });

/**
 * @param {string} patterns
 * @param {string} word
 * @returns {number}
 */
function numOfStrings(patterns, word) {
  let count = 0;

  for (const pattern of patterns) {
    if (word.includes(pattern)) count++;
  }

  return count;
}
console.log({ numOfStrings: numOfStrings(['a', 'abc', 'bc', 'd'], 'abc') });

/**
 * @param {number[][]} items1
 * @param {number[][]} items2
 * @returns {number[][]}
 */
function mergeSimilarItems(items1, items2) {
  const keyToValue = new Map();
  const result = [];

  items1.forEach(([num, value]) => keyToValue.set(num, value));

  items2.forEach(([num, value]) => {
    if (keyToValue.has(num)) keyToValue.set(num, keyToValue.get(num) + value);
    else keyToValue.set(num, value);
  });

  keyToValue.forEach((value, num) => result.push([num, value]));

  return result.sort((a, b) => a[0] - b[0]);
}
console.log({
  mergeSimilarItems: mergeSimilarItems(
    [
      [1, 1],
      [4, 5],
      [3, 8],
    ],
    [
      [3, 1],
      [1, 5],
    ],
  ),
});

/**
 * @param {number[][]} nums1
 * @param {number[][]} nums2
 * @returns {number[][]}
 */
function mergeArrays(nums1, nums2) {
  const result = [];
  let first = 0,
    second = 0;

  while (first < nums1.length && second < nums2.length) {
    const firstPair = nums1[first],
      secondPair = nums2[second];

    if (firstPair[0] === secondPair[0]) {
      result.push([firstPair[0], firstPair[1] + secondPair[1]]);
      first++;
      second++;
    } else if (firstPair[0] < secondPair[0]) {
      result.push(firstPair);
      first++;
    } else {
      result.push(secondPair);
      second++;
    }
  }

  while (first < nums1.length) {
    result.push(nums1[first]);
    first++;
  }

  while (second < nums2.length) {
    result.push(nums2[second]);
    second++;
  }

  return result;
}
console.log({
  mergeArrays: mergeArrays(
    [
      [1, 2],
      [2, 3],
      [4, 5],
    ],
    [
      [1, 4],
      [3, 2],
      [4, 1],
    ],
  ),
});

/**
 * @param {string} s
 * @returns {number[]}
 */
function partitionLabels(s) {
  const lastIndex = new Map();
  const size = [];

  for (let idx = 0; idx < s.length; idx++) {
    lastIndex.set(s[idx], idx);
  }

  let start = 0,
    end = 0;

  for (let idx = 0; idx < s.length; idx++) {
    start++;
    end = Math.max(end, lastIndex.get(s[idx]));

    if (idx === end) {
      size.push(start);
      start = 0;
    }
  }

  return size;
}
console.log({ partitionLabels: partitionLabels('eccbbbbdec') });

/**
 * @param {number[]} weights
 * @param {number} k
 * @returns {number}
 */
function putMarbles(weights, k) {
  if (k === 0) return 0;

  const splits = [];

  for (let idx = 0; idx < weights.length - 1; idx++) {
    splits.push(weights[idx] + weights[idx + 1]);
  }

  splits.sort((a, b) => a - b);

  let score = 0;

  for (let idx = 0; idx < k - 1; idx++) {
    score += splits[weights.length - 2 - idx] - splits[idx];
  }

  return score;
}
console.log({ putMarbles: putMarbles([1, 3], 2) });

class OrderedStream {
  constructor(n) {
    this.limit = n;
    this.lastInsertedKey = 0;
    this.keyToValue = new Map();
  }

  insert(idKey, value) {
    this.keyToValue.set(idKey, value);

    const values = [];

    while (this.keyToValue.has(this.lastInsertedKey + 1)) {
      this.lastInsertedKey++;
      values.push(this.keyToValue.get(this.lastInsertedKey));
    }

    return values;
  }
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumTripletValue(nums) {
  let result = 0,
    left = nums[0];

  for (let j = 1; j < nums.length; j++) {
    if (nums[j] > left) left = nums[j];

    for (let k = j + 1; k < nums.length; k++) {
      result = Math.max(result, (left - nums[j]) * nums[k]);
    }
  }

  return result;
}
console.log({ maximumTripletValue: maximumTripletValue([12, 6, 1, 2, 7]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumTripletValue(nums) {
  let result = 0,
    maxDiff = 0,
    prefixMax = nums[0];

  for (let k = 1; k < nums.length; k++) {
    result = Math.max(result, maxDiff * nums[k]);
    maxDiff = Math.max(maxDiff, prefixMax - nums[k]);
    prefixMax = Math.max(prefixMax, nums[k]);
  }

  return result;
}
console.log({ maximumTripletValue: maximumTripletValue([12, 6, 1, 2, 7]) });

/**
 * @param {string} s
 * @returns {number[]}
 */
function diStringMatch(s) {
  const result = [];
  let first = 0,
    second = s.length;

  for (let i = 0; i < s.length; i++) {
    if (s[i] === 'I') result.push(first++);
    else result.push(second--);
  }

  result.push(first);

  return result;
}
console.log({ diStringMatch: diStringMatch('III') });

/**
 * @param {string} s
 * @returns {number}
 */
function reverseDegree(s) {
  let score = 0;

  for (let idx = 0; idx < s.length; idx++) {
    score += (26 - (s[idx].charCodeAt(0) - 97)) * (idx + 1);
  }

  return score;
}
console.log({ reverseDegree: reverseDegree('abc') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumOperations(nums) {
  const seen = new Array(101).fill(false);

  for (let idx = nums.length - 1; idx >= 0; idx--) {
    if (seen[nums[idx]]) return Math.floor(idx / 3) + 1;
    else seen[nums[idx]] = true;
  }

  return 0;
}
console.log({
  minimumOperations: minimumOperations([1, 2, 3, 4, 2, 3, 3, 5, 7]),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function minOperations(nums, k) {
  const seen = new Set();

  for (const num of nums) {
    if (num < k) return -1;
    else if (num > k) seen.add(num);
  }

  return seen.size;
}
console.log({ minOperations: minOperations([2, 1, 2]) });

/**
 * @param {number[]} cost
 * @returns {number[]}
 */
function minCosts(cost) {
  const result = [cost[0]];

  for (let idx = 1; idx < cost.length; idx++) {
    if (result[idx - 1] > cost[idx]) result.push(cost[idx]);
    else result.push(result[idx - 1]);
  }

  return result;
}
console.log({ minCosts: minCosts([5, 3, 4, 1, 3, 2]) });

/**
 * @param {number} low
 * @param {number} high
 * @returns {number}
 */
function countSymmetricIntegers(low, high) {
  let count = 0;

  for (let num = low; num <= high; num++) {
    if (num < 100 && num % 11 === 0) count++;
    else if (1000 <= num && num < 10000) {
      const left = Math.floor(num / 1000) + Math.floor((num % 1000) / 100);
      const right = Math.floor((num % 100) / 10) + (num % 10);
      if (left === right) count++;
    }
  }

  return count;
}
console.log({ countSymmetricIntegers: countSymmetricIntegers(1, 100) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countPartitions(nums) {
  const total = nums.reduce((num, sum) => (sum += num), 0);
  let count = 0,
    leftSum = 0;

  for (let idx = 0; idx < nums.length - 1; idx++) {
    leftSum += nums[idx];
    const rightSum = total - leftSum;

    if ((leftSum - rightSum) % 2 === 0) count++;
  }

  return count;
}
console.log({ countPartitions: countPartitions([1, 2, 2]) });

/**
 * @param {number} n
 * @returns {number}
 */
function countGoodNumbers(n) {
  const MOD = 1000000007n;

  /**
   * @param {bigint} base
   * @param {bigint} exp
   * @returns {bigint}
   */
  function pow(base, exp) {
    let result = 1n;

    while (exp > 0n) {
      if (exp % 2n === 1n) result = (result * base) % MOD;
      base = (base * base) % MOD;
      exp /= 2n;
    }

    return result;
  }

  return Number((pow(5n, BigInt(n + 1) / 2n) * pow(4n, BigInt(n) / 2n)) % MOD);
}
console.log({ countGoodNumbers: countGoodNumbers(50) });

/**
 * @param {string} s
 * @returns {number}
 */
function myAtoi(s) {
  s = s.trim();

  let sign = 1,
    idx = 0,
    result = 0;

  if (s[idx] === '-') {
    sign = -1;
    idx++;
  } else if (s[idx] === '+') {
    idx++;
  }

  while (idx < s.length && s[idx] >= '0' && s[idx] <= '9') {
    result = result * 10 + +s[idx];

    if (sign * result > 2 ** 31 - 1) return 2 ** 31 - 1;
    if (sign * result < -(2 ** 31)) return -(2 ** 31);

    idx++;
  }

  return sign * result;
}
console.log({ myAtoi: myAtoi('42') });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function minOperations(nums, k) {
  return nums.reduce((num, sum) => (sum += num), 0) % k;
}
console.log({ minOperations: minOperations([3, 9, 7], 5) });

/**
 * @param {number[]} answers
 * @returns {number}
 */
function numRabbits(answers) {
  const map = new Map();

  for (const answer of answers) {
    map.set(answer, (map.get(answer) ?? 0) + 1);
  }

  let total = 0;

  for (const [answer, count] of map.entries()) {
    const groupSize = answer + 1;
    const groups = Math.ceil(count / groupSize);
    total += groups * groupSize;
  }

  return total;
}
console.log({ numRabbits: numRabbits([1, 1, 2]) });

/**
 * @param {number[]} differences
 * @param {number} lower
 * @param {number} upper
 * @returns {number}
 */
function numberOfArrays(differences, lower, upper) {
  let start = 0,
    min = 0,
    max = 0;

  for (const difference of differences) {
    start += difference;
    min = Math.min(min, start);
    max = Math.max(max, start);

    if (max - min > upper - lower) return 0;
  }

  return upper - lower - (max - min) + 1;
}
console.log({ numberOfArrays: numberOfArrays([1, -3, 4], 1, 6) });

Array.prototype.snail = function (rowsCount, colsCount) {
  const total = this.length;
  if (rowsCount * colsCount !== total) return [];

  const result = new Array(rowsCount)
    .fill(0)
    .map(() => new Array(colsCount).fill(0));
  let isReversed = false;

  for (let idx = 0; idx < total; idx++) {
    const row = !isReversed
      ? idx % rowsCount
      : rowsCount - 1 - (idx % rowsCount);
    const col = Math.floor(idx / rowsCount);

    result[row][col] = this[idx];

    if (idx % rowsCount === rowsCount - 1) isReversed = !isReversed;
  }

  return result;
};

/**
 * @param {number} n
 * @returns {number}
 */
function countLargestGroup(n) {
  const digitCount = new Map();
  let groupCount = 0,
    largestGroup = 0;

  for (let i = 1; i <= n; i++) {
    let num = i,
      sum = 0;

    while (num) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }

    digitCount.set(sum, (digitCount.get(sum) || 0) + 1);
    largestGroup = Math.max(largestGroup, digitCount.get(sum));
  }

  for (const count of digitCount.values()) {
    if (largestGroup === count) groupCount++;
  }

  return groupCount;
}
console.log({ countLargestGroup: countLargestGroup(13) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countCompleteSubarrays(nums) {
  const totalUnique = new Set(nums).size;
  let left = 0,
    result = 0;
  const numCount = new Map();

  for (let right = 0; right < nums.length; right++) {
    numCount.set(nums[right], (numCount.get(nums[right]) || 0) + 1);

    while (numCount.size === totalUnique) {
      result += nums.length - right;

      numCount.set(nums[left], numCount.get(nums[left]) - 1);

      if (numCount.get(nums[left]) === 0) numCount.delete(nums[left]);

      left++;
    }
  }

  return result;
}
console.log({
  countCompleteSubarrays: countCompleteSubarrays([1, 3, 1, 2, 2]),
});

/**
 * @param {number[]} nums
 * @param {number} modulo
 * @param {number} k
 * @returns {number}
 */
function countInterestingSubarrays(nums, modulo, k) {
  let res = 0,
    prefix = 0;
  const cnt = new Map();
  cnt.set(0, 1);

  for (let i = 0; i < nums.length; i++) {
    prefix += nums[i] % modulo === k ? 1 : 0;
    res += cnt.get((prefix - k + modulo) % modulo) || 0;
    cnt.set(prefix % modulo, (cnt.get(prefix % modulo) || 0) + 1);
  }

  return res;
}
console.log({
  countInterestingSubarrays: countInterestingSubarrays([3, 2, 4], 2, 1),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countSubarrays(nums) {
  let count = 0;

  for (let idx = 0; idx < nums.length - 2; idx++) {
    if (nums[idx + 1] === (nums[idx] + nums[idx + 2]) * 2) count++;
  }

  return count;
}
console.log({ countSubarrays: countSubarrays([1, 2, 1, 4, 1]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function countSubarrays(nums, k) {
  let res = 0,
    total = 0;

  for (let i = 0, j = 0; j < nums.length; j++) {
    total += nums[j];

    while (i <= j && total * (j - i + 1) >= k) {
      total -= nums[i];
      i++;
    }

    res += j - i + 1;
  }

  return res;
}
console.log({ countSubarrays: countSubarrays([1, 1, 1], 5) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findNumbers(nums) {
  let count = 0;

  for (const num of nums) {
    if (
      (num >= 10 && num <= 99) ||
      (num >= 1000 && num <= 9999) ||
      num === 100000
    )
      count++;
  }

  return count;
}
console.log({ findNumbers: findNumbers([12, 345, 2, 6, 7896]) });

/**
 * @param {number} nums
 * @param {number} k
 * @returns {number}
 */
function findMaxAverage(nums, k) {
  let sum = 0,
    left = 0,
    avg = -Infinity;

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];

    if (right - left + 1 === k) {
      avg = Math.max(avg, sum / k);
      sum -= nums[left];
      left++;
    }
  }

  return avg;
}
console.log({ findMaxAverage: findMaxAverage([1, 12, -5, -6, 50, 3], 4) });

/**
 * @param {string[]} words
 * @param {string} separator
 * @returns {string[]}
 */
function splitWordsBySeparator(words, separator) {
  const result = [];

  for (const word of words) {
    result.push(...word.split(separator).filter(Boolean));
  }

  return result;
}
console.log({ splitWordsBySeparator: splitWordsBySeparator(['|||'], '|') });

/**
 * @param {number[][]} points
 * @returns {boolean}
 */
function isBoomerang(points) {
  const first = points[0],
    second = points[1],
    third = points[2];
  const area =
    (1 / 2) *
    Math.abs(
      first[0] * (second[1] - third[1]) +
        second[0] * (third[1] - first[1]) +
        third[0] * (first[1] - second[1]),
    );
  return area !== 0;
}
console.log({
  isBoomerang: isBoomerang([
    [1, 1],
    [2, 3],
    [3, 2],
  ]),
});

/**
 * @param {number[]} fruits
 * @returns {number}
 */
function totalFruit(fruits) {
  const typeCount = new Map();
  let maxCount = 0,
    left = 0;

  for (let right = 0; right < fruits.length; right++) {
    const type = fruits[right];
    typeCount.set(type, (typeCount.get(type) || 0) + 1);

    while (typeCount.size > 2) {
      const type = fruits[left];
      typeCount.set(type, typeCount.get(type) - 1);

      if (typeCount.get(type) === 0) typeCount.delete(type);

      left++;
    }

    maxCount = Math.max(maxCount, right - left + 1);
  }

  return maxCount;
}
console.log({ totalFruit: totalFruit([1, 2, 1]) });

/**
 * @param {number[][]} dominoes
 * @returns {number}
 */
function numEquivDominoPairs(dominoes) {
  const num = new Array(100).fill(0);
  let count = 0;

  for (const domino of dominoes) {
    const val =
      domino[0] < domino[1]
        ? domino[0] * 10 + domino[1]
        : domino[1] * 10 + domino[0];
    count += num[val];
    num[val]++;
  }

  return count;
}
console.log({
  numEquivDominoPairs: numEquivDominoPairs([
    [1, 2],
    [2, 1],
    [3, 4],
    [5, 6],
  ]),
});

/**
 * @param {string} s
 * @returns {number}
 */
function countSegments(s) {
  let segmentCount = 0;

  for (let i = 0; i < s.length; i++) {
    if ((i == 0 || s.charAt(i - 1) == ' ') && s.charAt(i) !== ' ') {
      segmentCount++;
    }
  }

  return segmentCount;
}
console.log({ countSegments: countSegments('Hello, my name is John') });

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function licenseKeyFormatting(s, k) {
  const formattedString = [];
  let count = 0;

  for (let idx = s.length - 1; idx >= 0; idx--) {
    const char = s[idx];

    if (char !== '-') {
      formattedString.push(char.toUpperCase());
      count++;

      if (count === k) {
        formattedString.push('-');
        count = 0;
      }
    }
  }

  if (
    formattedString.length &&
    formattedString[formattedString.length - 1] === '-'
  ) {
    formattedString.pop();
  }

  return formattedString.reverse().join('');
}
console.log({ licenseKeyFormatting: licenseKeyFormatting('5F3Z-2e-9-w', 4) });

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function findSecondMinimumValue(root) {
  const uniqueValues = new Set();

  /**
   * @param {TreeNode | null} node
   * @returns {void}
   */
  function getValues(node) {
    if (!node) return;

    uniqueValues.add(node.val);
    getValues(node.left);
    getValues(node.right);
  }

  getValues(root);

  const min = root.val;
  let result = Infinity;

  for (const value of uniqueValues) {
    if (min < value && value < result) result = value;
  }

  return result < Infinity ? result : -1;
}

/**
 * @param {string} s
 * @returns {number}
 */
function minimumChairs(s) {
  let minChair = 0,
    totalChairs = 0;

  for (const char of s) {
    if (char === 'E') {
      totalChairs++;
      minChair = Math.max(minChair, totalChairs);
    } else totalChairs--;
  }

  return minChair;
}
console.log({ minimumChairs: minimumChairs('EEEEEEE') });

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number}
 */
function minSum(nums1, nums2) {
  let sum1 = 0,
    sum2 = 0;
  let zero1 = 0,
    zero2 = 0;

  for (const num of nums1) {
    sum1 += num;
    if (num === 0) {
      sum1++;
      zero1++;
    }
  }

  for (const num of nums2) {
    sum2 += num;
    if (num === 0) {
      sum2++;
      zero2++;
    }
  }

  if ((zero1 === 0 && sum2 > sum1) || (zero2 === 0 && sum1 > sum2)) {
    return -1;
  }

  return Math.max(sum1, sum2);
}
console.log({ minSum: minSum([3, 2, 0, 1, 0], [6, 5, 0]) });

/**
 * @param {number[]} digits
 * @returns {number[]}
 */
function findEvenNumbers(digits) {
  const nums = new Set();
  const n = digits.length;

  for (let i = 0; i < n; ++i) {
    for (let j = 0; j < n; ++j) {
      for (let k = 0; k < n; ++k) {
        if (i === j || j === k || i === k) continue;

        const num = digits[i] * 100 + digits[j] * 10 + digits[k];

        if (num >= 100 && num % 2 === 0) nums.add(num);
      }
    }
  }

  return Array.from(nums).sort((a, b) => a - b);
}
console.log({ findEvenNumbers: findEvenNumbers([2, 1, 3, 0]) });

/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function gcd(a, b) {
  if (a === b) return a;
  if (a === 0) return b;
  if (b === 0) return a;
  if (a > b) return gcd(a - b, b);
  else return gcd(a, b - a);
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findGCD(nums) {
  let min = Infinity,
    max = -Infinity;

  nums.forEach((num) => {
    min = Math.min(min, num);
    max = Math.max(max, num);
  });

  return gcd(max, min);
}
console.log({ findGCD: findGCD([2, 5, 6, 9, 10]) });

/**
 * @param {string} word
 * @returns {string}
 */
function getNum(word) {
  let result = '';

  for (const char of word) {
    result += `${char.charCodeAt(0) - 97}`;
  }

  return result;
}

/**
 * @param {string} firstWord
 * @param {string} secondWord
 * @param {string} targetWord
 * @returns {boolean}
 */
function isSumEqual(firstWord, secondWord, targetWord) {
  const firstNum = getNum(firstWord),
    secondNum = getNum(secondWord),
    thirdNum = getNum(targetWord);
  return +firstNum + +secondNum === +thirdNum;
}
console.log({ isSumEqual: isSumEqual('acb', 'cba', 'cdb') });

/**
 * @param {string[]} words
 * @param {number[]} groups
 * @returns {string[]}
 */
function getLongestSubsequence(words, groups) {
  const result = [];

  for (let i = 0; i < words.length; i++) {
    if (i === 0 || groups[i] !== groups[i - 1]) result.push(words[i]);
  }

  return result;
}
console.log({ getLongestSubsequence: getLongestSubsequence(['c'], 0) });

/**
 * @param {string[]} words
 * @param {string} s
 * @returns {number}
 */
function countPrefixes(words, s) {
  return words.reduce((num, word) => {
    if (s.startsWith(word)) num++;
    return num;
  }, 0);
}
console.log({ countPrefixes: countPrefixes(['a', 'a'], 'aa') });

/**
 * @param {number[]} nums
 * @returns {string}
 */
function triangleType(nums) {
  nums.sort((a, b) => a - b);

  if (nums[0] + nums[1] <= nums[2]) return 'none';
  else if (nums[0] === nums[2]) return 'equilateral';
  else if (nums[0] === nums[1] || nums[1] === nums[2]) return 'isosceles';
  else return 'scalene';
}
console.log({ triangleType: triangleType([3, 3, 3]) });

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @returns {boolean}
 */
function isZeroArray(nums, queries) {
  const deltaArray = new Array(nums.length + 1).fill(0);

  for (const [left, right] of queries) {
    deltaArray[left] += 1;
    deltaArray[right + 1] -= 1;
  }

  const operationCounts = [];
  let currentOperations = 0;

  for (const delta of deltaArray) {
    currentOperations += delta;
    operationCounts.push(currentOperations);
  }

  for (let i = 0; i < nums.length; i++) {
    if (operationCounts[i] < nums[i]) return false;
  }

  return true;
}
console.log({ isZeroArray: isZeroArray([1, 0, 1], [[0, 2]]) });

/**
 * @param {string[]} strs
 * @returns {number}
 */
function maximumValue(strs) {
  let maxValue = 0;

  for (const word of strs) {
    const length = isNaN(+word) ? word.length : +word;
    maxValue = Math.max(maxValue, length);
  }

  return maxValue;
}
console.log({
  maximumValue: maximumValue(['alic3', 'bob', '3', '4', '00000']),
});

/**
 * @param {number[]} nums
 * @param {number} original
 * @returns {number}
 */
function findFinalValue(nums, original) {
  const uniqueNums = new Set(nums);

  while (uniqueNums.has(original)) {
    original *= 2;
  }

  return original;
}
console.log({ findFinalValue: findFinalValue([5, 3, 6, 1, 12], 3) });

/**
 * @param {string[]} words
 * @returns {number}
 */
function longestPalindrome(words) {
  const revCount = new Map();
  let ans = 0;

  for (const word of words) {
    const reversed = word[1] + word[0];

    if (revCount.get(reversed)) {
      ans += 2;
      revCount.set(reversed, (revCount.get(reversed) || 0) - 1);
    } else revCount.set(word, (revCount.get(word) || 0) + 1);
  }

  for (const [key, count] of revCount.entries()) {
    if (count > 0 && key[0] === key[1]) {
      ans += 1;
      break;
    }
  }

  return ans << 1;
}
console.log({ longestPalindrome: longestPalindrome(['lc', 'cl', 'gg']) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function smallestRangeI(nums, k) {
  let min = Infinity,
    max = -Infinity;

  for (const num of nums) {
    min = Math.min(min, num);
    max = Math.max(max, num);
  }

  return Math.max(max - min - 2 * k, 0);
}
console.log({ smallestRangeI: smallestRangeI([1], 0) });

/**
 * @param {number} n
 * @returns {number[]}
 */
function sumZero(n) {
  const result = [];
  const limit = n % 2 === 1 ? n - 1 : n;
  let currentNum = 1;

  for (let idx = 0; idx < limit; idx += 2) {
    result.push(currentNum, -currentNum);
    currentNum++;
  }

  if (n % 2 === 1) result.push(0);

  return result;
}
console.log({ sumZero: sumZero(5) });

/**
 * @param {string} s
 * @returns {boolean}
 */
function areOccurrencesEqual(s) {
  const charsCount = new Map();

  for (let idx = 0; idx < s.length; idx++) {
    charsCount.set(s[idx], (charsCount.get(s[idx]) || 0) + 1);
  }

  const charCount = charsCount.get(s[0]);

  for (const count of charsCount.values()) {
    if (charCount !== count) return false;
  }

  return true;
}
console.log({ areOccurrencesEqual: areOccurrencesEqual('abacbc') });

/**
 * @param {string} text
 * @param {string} brokenLetters
 * @returns {boolean}
 */
function canBeTypedWords(text, brokenLetters) {
  const words = text.split(' ');
  let count = 0;

  for (const word of words) {
    let isPossible = true;
    const wordChars = new Set(word);

    for (const letter of brokenLetters) {
      if (wordChars.has(letter)) {
        isPossible = false;
        break;
      }
    }

    if (isPossible) count++;
  }

  return count;
}
console.log({ canBeTypedWords: canBeTypedWords('hello world', 'ad') });

/**
 * @param {string} s
 * @returns {number}
 */
function maxFreqSum(s) {
  const charCount = new Array(26).fill(0);
  let maxVowelCount = 0,
    maxConsonantCount = 0;

  for (const char of s) {
    const charIndex = char.charCodeAt(0) - 97;
    charCount[charIndex]++;

    if (
      charIndex === 0 ||
      charIndex === 4 ||
      charIndex === 8 ||
      charIndex === 14 ||
      charIndex === 20
    )
      maxConsonantCount = Math.max(maxConsonantCount, charCount[charIndex]);
    else maxVowelCount = Math.max(maxVowelCount, charCount[charIndex]);
  }

  return maxVowelCount + maxConsonantCount;
}
console.log({ maxFreqSum: maxFreqSum('successes') });

/**
 * @param {number[][]} grid
 * @returns {boolean}
 */
function satisfiesConditions(grid) {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (
        (row + 1 < grid.length && grid[row][col] !== grid[row + 1][col]) ||
        (col + 1 < grid[row].length && grid[row][col] === grid[row][col + 1])
      )
        return false;
    }
  }

  return true;
}
console.log({ satisfiesConditions: satisfiesConditions([[1], [2], [3]]) });

/**
 * @param {number[]} arr
 * @returns {number[]}
 */
function sortByBits(arr) {
  const result = [];
  const bitStore = new Map();

  for (const num of arr) {
    let currentNum = num,
      count = 0;

    while (currentNum) {
      count += currentNum & 1;
      currentNum >>= 1;
    }

    if (bitStore.has(count)) {
      const values = bitStore.get(count);
      values.push(num);
      bitStore.set(count, values);
    } else bitStore.set(count, [num]);
  }

  const sortedBits = [...bitStore.keys()].sort((a, b) => a - b);

  for (const sortedBit of sortedBits) {
    result.push(...bitStore.get(sortedBit).sort((a, b) => a - b));
  }

  return result;
}
console.log({ sortByBits: sortByBits([0, 1, 2, 3, 4, 5, 6, 7, 8]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function returnToBoundaryCount(nums) {
  let movement = 0,
    count = 0;

  for (const num of nums) {
    movement += num;
    count += movement === 0 ? 1 : 0;
  }

  return count;
}
console.log({ returnToBoundaryCount: returnToBoundaryCount([2, 3, -5]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function sortArrayByParityII(nums) {
  const result = new Array(nums.length);
  let evenIdx = 0,
    oddIdx = 1;

  for (const num of nums) {
    if (num % 2 === 0) {
      result[evenIdx] = num;
      evenIdx += 2;
    } else {
      result[oddIdx] = num;
      oddIdx += 2;
    }
  }

  return result;
}
console.log({ sortArrayByParityII: sortArrayByParityII([4, 2, 5, 7]) });

/**
 * @param {number} year
 * @returns {boolean}
 */
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * @param {string} date
 * @returns {number}
 */
function getDays(date) {
  const [year, month, day] = date.split('-');
  const DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let totalDays = +day;

  for (let idx = 1900; idx < +year; idx++) {
    totalDays += 365 + (isLeapYear(idx) ? 1 : 0);
  }

  for (let idx = 1; idx < +month; idx++) {
    totalDays += DAYS[idx];
  }

  totalDays += isLeapYear(+year) && +month > 2 ? 1 : 0;

  return totalDays;
}

/**
 * @param {string} date1
 * @param {string} date2
 * @returns {number}
 */
function daysBetweenDates(date1, date2) {
  return Math.abs(getDays(date1) - getDays(date2));
}
console.log({ daysBetweenDates: daysBetweenDates('2019-06-29', '2019-06-30') });

/**
 * @param {string} s
 * @param {number[]} distance
 * @returns {boolean}
 */
function checkDistances(s, distance) {
  const charIndex = Array.from({ length: 26 }, () => [false, 0]);

  for (let idx = 0; idx < s.length; idx++) {
    const charCode = s[idx].charCodeAt(0) - 97;
    if (!charIndex[charCode][0]) charIndex[charCode] = [true, idx];
  }

  for (let idx = 0; idx < s.length; idx++) {
    const charCode = s[idx].charCodeAt(0) - 97;
    if (idx !== charIndex[charCode][1])
      if (idx - charIndex[charCode][1] - 1 !== distance[charCode]) return false;
  }

  return true;
}
console.log({
  checkDistances: checkDistances(
    'abaccb',
    [
      1, 3, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0,
    ],
  ),
});

/**
 * @param {string} char
 * @returns {boolean}
 */
function isVowel(char) {
  return (
    char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'
  );
}

/**
 * @param {string[]} words
 * @param {number} left
 * @param {number} right
 * @returns {number}
 */
function vowelStrings(words, left, right) {
  let count = 0;

  for (let idx = left; idx <= right; idx++) {
    const word = words[idx];
    if (isVowel(word[0]) && isVowel(word[word.length - 1])) count++;
  }

  return count;
}
console.log({ vowelStrings: vowelStrings(['are', 'amy', 'u'], 0, 2) });

/**
 * @param {string} s
 * @returns {number}
 */
function maxDifference(s) {
  const charsCount = new Map();
  let evenCount = Infinity,
    oddCount = 0;

  for (const char of s) {
    charsCount.set(char, (charsCount.get(char) || 0) + 1);
  }

  for (const charCount of charsCount.values()) {
    if (charCount % 2 === 0) evenCount = Math.min(evenCount, charCount);
    else oddCount = Math.max(oddCount, charCount);
  }

  return oddCount - evenCount;
}
console.log({ maxDifference: maxDifference('aaaaabbc') });

/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @returns {boolean}
 */
function canPlaceFlowers(flowerbed, n) {
  for (let i = 0; i < flowerbed.length; i++) {
    if (flowerbed[i] === 0) {
      const emptyLeft = i === 0 || flowerbed[i - 1] === 0;
      const emptyRight = i === flowerbed.length - 1 || flowerbed[i + 1] === 0;

      if (emptyLeft && emptyRight) {
        flowerbed[i] = 1;
        n--;
        if (n === 0) return true;
      }
    }
  }

  return n <= 0;
}
console.log({ canPlaceFlowers: canPlaceFlowers([1, 0, 0, 0, 1], 1) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxAdjacentDistance(nums) {
  let difference = Math.abs(nums[0] - nums[nums.length - 1]);

  for (let idx = 1; idx < nums.length; idx++) {
    difference = Math.max(difference, Math.abs(nums[idx - 1] - nums[idx]));
  }

  return difference;
}
console.log({ maxAdjacentDistance: maxAdjacentDistance([1, 2, 4]) });

/**
 * @param {number} num
 * @returns {number}
 */
function minMaxDifference(num) {
  let s = num.toString(),
    t = s,
    pos = 0;

  while (pos < s.length && s[pos] === '9') {
    pos++;
  }

  if (pos < s.length) {
    s = s.replace(new RegExp(s[pos], 'g'), '9');
  }

  t = t.replace(new RegExp(t[0], 'g'), '0');

  return parseInt(s) - parseInt(t);
}
console.log({ minMaxDifference: minMaxDifference(11891) });

/**
 * @param {number} num
 * @returns {number[]}
 */
function getNums(num) {
  const s = num.toString();
  const maxDigitToReplace = s.split('').find((d) => d !== '9');
  const maxStr = maxDigitToReplace
    ? s.replace(new RegExp(maxDigitToReplace, 'g'), '9')
    : s;

  let minStr = s;
  if (s[0] !== '1') {
    minStr = s.replace(new RegExp(s[0], 'g'), '1');
  } else {
    const digitToReplace = s
      .slice(1)
      .split('')
      .find((d) => d !== '0' && d !== '1');
    if (digitToReplace) {
      minStr = s.replace(new RegExp(digitToReplace, 'g'), '0');
    }
  }

  return [+maxStr, +minStr];
}

/**
 * @param {number} num
 * @returns {number}
 */
function maxDiff(num) {
  const [maxNum, minNum] = getNums(num);
  return maxNum - minNum;
}
console.log({ maxDiff: maxDiff(555) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumDifference(nums) {
  let maxDiff = -1,
    minNum = nums[0];

  for (let idx = 1; idx < nums.length; idx++) {
    if (nums[idx] > minNum) maxDiff = Math.max(maxDiff, nums[idx] - minNum);
    else minNum = nums[idx];
  }

  return maxDiff;
}
console.log({ maximumDifference: maximumDifference([7, 1, 5, 4]) });

/**
 * @param {number[][]} mat
 * @param {number} r
 * @param {number} c
 * @returns {number[][]}
 */
function matrixReshape(mat, r, c) {
  const m = mat.length;
  const n = mat[0].length;

  if (r * c !== m * n) return mat;

  const reshaped = Array.from({ length: r }, () => Array(c));

  for (let i = 0; i < r * c; i++) {
    reshaped[Math.floor(i / c)][i % c] = mat[Math.floor(i / n)][i % n];
  }

  return reshaped;
}
console.log({
  matrixReshape: matrixReshape(
    [
      [1, 2],
      [3, 4],
    ],
    1,
    4,
  ),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function partitionArray(nums, k) {
  nums.sort((a, b) => a - b);
  let ans = 1,
    rec = nums[0];

  for (const num of nums) {
    if (num - rec > k) {
      ans++;
      rec = num;
    }
  }

  return ans;
}
console.log({ partitionArray: partitionArray([3, 6, 1, 2, 5], 2) });

/**
 * @param {string} s
 * @returns {boolean}
 */
function hasSameDigits(s) {
  while (s.length > 2) {
    let sum = '';

    for (let idx = 0; idx < s.length - 1; idx++) {
      const first = +s[idx],
        second = +s[idx + 1];
      sum += `${(first + second) % 10}`;
    }

    s = sum;
  }

  return s[0] === s[1];
}
console.log({ hasSameDigits: hasSameDigits('3902') });

/**
 * @param {string} word
 * @param {number} k
 * @returns {number}
 */
function minimumDeletions(word, k) {
  const charsCount = new Map();

  for (const char of word) {
    charsCount.set(char, (charsCount.get(char) || 0) + 1);
  }

  let res = word.length;

  for (const a of charsCount.values()) {
    let deleted = 0;

    for (const b of charsCount.values()) {
      if (a > b) {
        deleted += b;
      } else if (b > a + k) {
        deleted += b - (a + k);
      }
    }

    res = Math.min(res, deleted);
  }

  return res;
}
console.log({ minimumDeletions: minimumDeletions('aabcaba', 0) });

/**
 * @param {string} s
 * @param {number} k
 * @param {string} fill
 * @returns {string[]}
 */
function divideString(s, k, fill) {
  const result = [];
  const groups = Math.ceil(s.length / k);
  let groupCount = 0;

  while (groupCount < groups) {
    result[groupCount] = '';

    for (let idx = 0; idx < k; idx++) {
      result[groupCount] += s[groupCount * k + idx] || fill;
    }

    groupCount++;
  }

  return result;
}
console.log({ divideString: divideString('abcdefghi', 3, 'x') });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number[]}
 */
function maxSubsequence(nums, k) {
  const maxHeap = new MaxHeap((a, b) => a[0] - b[0]);
  const indices = [];

  nums.forEach((_, idx) => maxHeap.push([nums[idx], idx]));

  while (k--) {
    const idx = maxHeap.pop()[1];
    indices.push(idx);
  }

  indices.sort((a, b) => a - b);

  return indices.map((idx) => nums[idx]);
}

/**
 * @param {number[]} nums
 * @param {number} key
 * @param {number} k
 * @returns {number[]}
 */
function findKDistantIndices(nums, key, k) {
  const indices = [];

  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < nums.length; j++) {
      if (Math.abs(i - j) <= k && nums[j] === key) {
        indices.push(i);
        break;
      }
    }
  }

  return indices;
}
console.log({
  findKDistantIndices: findKDistantIndices([2, 2, 2, 2, 2], 2, 2),
});

/**
 * @param {string} word
 * @returns {number}
 */
function possibleStringCount(word) {
  let count = 1;

  for (let idx = 1; idx < word.length; idx++) {
    if (word[idx - 1] === word[idx]) count++;
  }

  return count;
}
console.log({ possibleStringCount: possibleStringCount('abbcccc') });

/**
 * @param {number} n
 * @returns {string}
 */
function thousandSeparator(n) {
  if (n === 0) return '0';

  const result = [];
  let count = 1;

  while (n) {
    result.unshift(`${n % 10}`);
    n = Math.floor(n / 10);
    if (count++ % 3 === 0 && n) result.unshift('.');
  }

  return result.join('');
}
console.log({ thousandSeparator: thousandSeparator(987) });

/**
 * @param {number[]} widths
 * @param {string} text
 * @returns {number[]}
 */
function numberOfLines(widths, text) {
  const MAX_LINE_WIDTH = 100,
    CHAR_CODE_OFFSET = 97;
  let currentLineWidth = 0,
    lineCount = 0;

  for (const char of text) {
    const charCode = char.charCodeAt(0);
    const charWidth = widths[charCode - CHAR_CODE_OFFSET];
    currentLineWidth += charWidth;

    if (currentLineWidth > MAX_LINE_WIDTH) {
      lineCount++;
      currentLineWidth = charWidth;
    }
  }

  const totalLines = lineCount + (currentLineWidth > 0 ? 1 : 0);

  return [totalLines, currentLineWidth];
}
console.log({
  numberOfLines: numberOfLines(
    [
      3, 4, 10, 4, 8, 7, 3, 3, 4, 9, 8, 2, 9, 6, 2, 8, 4, 9, 9, 10, 2, 4, 9, 10,
      8, 2,
    ],
    'mqb',
  ),
});

/**
 * @param {string} word
 * @returns {boolean}
 */
function isValid(word) {
  if (word.length < 3) return false;

  let hasVowel = false,
    hasConsonant = false;

  for (const char of word) {
    if (/[a-zA-Z]/.test(char)) {
      const ch = char.toLowerCase();
      if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u')
        hasVowel = true;
      else hasConsonant = true;
    } else if (!/\d/.test(char)) return false;
  }

  return hasVowel && hasConsonant;
}
console.log({ isValid: isValid('234Adas') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumLength(nums) {
  let res = 0;
  const patterns = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ];

  for (const pattern of patterns) {
    let cnt = 0;

    for (const num of nums) {
      if (num % 2 === pattern[cnt % 2]) {
        cnt++;
      }
    }

    res = Math.max(res, cnt);
  }

  return res;
}
console.log({ maximumLength: maximumLength([1, 2, 3, 4]) });

/**
 * @param {number[]} arr
 * @returns {number[]}
 */
function replaceElements(arr) {
  let prevMax = -1;

  for (let idx = arr.length - 1; idx >= 0; idx--) {
    const current = arr[idx];
    arr[idx] = prevMax;
    prevMax = Math.max(prevMax, current);
  }

  return arr;
}
console.log({ replaceElements: replaceElements([17, 18, 5, 4, 6, 1]) });

/**
 * @param {number[]} arr
 * @returns {number}
 */
function trimMean(arr) {
  arr.sort((a, b) => a - b);

  const limit = 0.05 * arr.length;
  let sum = 0;

  for (let idx = limit; idx < arr.length - limit; idx++) {
    sum += arr[idx];
  }

  return sum / (arr.length - 2 * limit);
}
console.log({
  trimMean: trimMean([
    1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3,
  ]),
});

/**
 * @param {string} s
 * @returns {string}
 */
function greatestLetter(s) {
  const chars = new Set(s);

  for (let idx = 122; idx >= 97; idx--) {
    const lowercase = String.fromCharCode(idx);
    const uppercase = lowercase.toUpperCase();
    if (chars.has(lowercase) && chars.has(uppercase)) return uppercase;
  }

  return '';
}
console.log({ greatestLetter: greatestLetter('lEeTcOdE') });

/**
 * @param {string} num
 * @returns {string}
 */
function removeTrailingZeros(num) {
  let stopIdx = num.length - 1;

  while (stopIdx >= 0) {
    if (num[stopIdx] !== '0') break;
    stopIdx--;
  }

  return num.slice(0, stopIdx + 1);
}
console.log({ removeTrailingZeros: removeTrailingZeros('123') });

/**
 * @param {string} caption
 * @returns {string}
 */
function generateTag(caption) {
  const words = caption.trim().split(' ');
  const firstWord = words[0].toLowerCase();
  const result = ['#', firstWord];

  for (let idx = 1; idx < words.length; idx++) {
    const currentWord = words[idx];
    if (!currentWord) continue;
    result.push(
      `${currentWord[0].toUpperCase()}${currentWord.slice(1).toLowerCase()}`,
    );
  }

  return result.join('').slice(0, 100);
}
console.log({ generateTag: generateTag('can I Go There') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxSum(nums) {
  const unique = new Set(nums);
  let maxNum = -Infinity,
    hasPositive = false;
  let sum = 0;

  unique.forEach((num) => {
    if (num < 0) {
      maxNum = Math.max(maxNum, num);
    } else {
      sum += num;
      hasPositive = true;
    }
  });

  return hasPositive ? sum : maxNum;
}
console.log({ maxSum: maxSum([1, 2, 3, 4, 5]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function minSubsequence(nums) {
  nums.sort((a, b) => b - a);

  let currentSum = 0;
  const sum = nums.reduce((num, sum) => (sum += num), 0);
  const result = [];

  for (let idx = 0; idx < nums.length; idx++) {
    result.push(nums[idx]);
    currentSum += nums[idx];
    if (2 * currentSum > sum) return result;
  }

  return result;
}
console.log({ minSubsequence: minSubsequence([4, 3, 10, 9, 8]) });

/**
 * @param {number} num
 * @returns {number}
 */
function maximum69Number(num) {
  const digits = `${num}`.split('');

  for (let idx = 0; idx < digits.length; idx++) {
    if (digits[idx] === '6') {
      digits[idx] = '9';
      break;
    }
  }

  return +digits.join('');
}
console.log({ maximum69Number: maximum69Number(9669) });

/**
 * @param {number[][]} matrix
 * @returns {boolean}
 */
function checkValid(matrix) {
  for (const col of matrix) {
    const uniqueDigits = new Set(col);
    if (matrix.length !== uniqueDigits.size) return false;
  }

  for (let col = 0; col < matrix[0].length; col++) {
    const digits = [];

    for (let row = 0; row < matrix.length; row++) {
      digits.push(matrix[row][col]);
    }

    const uniqueDigits = new Set(digits);
    if (matrix.length !== uniqueDigits.size) return false;
  }

  return true;
}
console.log({
  checkValid: checkValid([
    [1, 2, 3],
    [3, 1, 2],
    [2, 3, 1],
  ]),
});

/**
 * @param {string[][]} board
 * @returns {boolean}
 */
function isValidSudoku(board) {
  const seen = new Set();

  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const value = board[row][col];
      if (value === '.') continue;

      const rowKey = `row${row}_val${value}`;
      const colKey = `col${col}_val${value}`;
      const boxIndex = Math.floor(row / 3) * 3 + Math.floor(col / 3);
      const boxKey = `box${boxIndex}_val${value}`;

      if (seen.has(rowKey) || seen.has(colKey) || seen.has(boxKey)) {
        return false;
      }

      seen.add(rowKey);
      seen.add(colKey);
      seen.add(boxKey);
    }
  }

  return true;
}
console.log({
  isValidSudoku: isValidSudoku([
    ['5', '3', '.', '.', '7', '.', '.', '.', '.'],
    ['6', '.', '.', '1', '9', '5', '.', '.', '.'],
    ['.', '9', '8', '.', '.', '.', '.', '6', '.'],
    ['8', '.', '.', '.', '6', '.', '.', '.', '3'],
    ['4', '.', '.', '8', '.', '3', '.', '.', '1'],
    ['7', '.', '.', '.', '2', '.', '.', '.', '6'],
    ['.', '6', '.', '.', '.', '.', '2', '8', '.'],
    ['.', '.', '.', '4', '1', '9', '.', '.', '5'],
    ['.', '.', '.', '.', '8', '.', '.', '7', '9'],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findTheArrayConcVal(nums) {
  const updatedNums = [];
  let left = 0,
    right = nums.length - 1;

  while (left < right) {
    const updatedNum = `${nums[left]}${nums[right]}`;
    updatedNums.push(+updatedNum);
    left++;
    right--;
  }

  if (nums.length % 2 === 1) updatedNums.push(nums[left]);

  return updatedNums.reduce((num, sum) => sum + num, 0);
}
console.log({ findTheArrayConcVal: findTheArrayConcVal([7, 52, 2, 4]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function longestSubarray(nums) {
  let zeroCount = 0,
    longestWindow = 0,
    start = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 0) zeroCount++;

    while (zeroCount > 1) {
      if (nums[start] === 0) zeroCount--;
      start++;
    }

    longestWindow = Math.max(longestWindow, i - start);
  }

  return longestWindow;
}
console.log({ longestSubarray: longestSubarray([1, 1, 0, 1]) });

/**
 * @param {number[][]} mat
 * @returns {number[]}
 */
function findDiagonalOrder(mat) {
  let row = 0,
    column = 0,
    direction = 1,
    r = 0;
  const result = [];

  while (row < mat.length && column < mat[0].length) {
    result[r++] = mat[row][column];

    let newRow = row + (direction === 1 ? -1 : 1);
    let newColumn = column + (direction === 1 ? 1 : -1);

    if (
      newRow < 0 ||
      newRow === mat.length ||
      newColumn < 0 ||
      newColumn === mat[0].length
    ) {
      if (direction === 1) {
        row += column === mat[0].length - 1 ? 1 : 0;
        column += column < mat[0].length - 1 ? 1 : 0;
      } else {
        column += row === mat.length - 1 ? 1 : 0;
        row += row < mat.length - 1 ? 1 : 0;
      }

      direction = 1 - direction;
    } else {
      row = newRow;
      column = newColumn;
    }
  }

  return result;
}
console.log({
  findDiagonalOrder: findDiagonalOrder([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]),
});

/**
 * @param {number[][]} dimensions
 * @returns {number}
 */
function areaOfMaxDiagonal(dimensions) {
  let maxDiaSq = 0,
    maxArea = 0;

  for (const dimension of dimensions) {
    const length = dimension[0],
      width = dimension[1];
    const diaSq = length * length + width * width,
      area = length * width;

    if (diaSq > maxDiaSq) {
      maxDiaSq = diaSq;
      maxArea = area;
    } else if (diaSq === maxDiaSq) {
      maxArea = Math.max(maxArea, area);
    }
  }

  return maxArea;
}
console.log({
  areaOfMaxDiagonal: areaOfMaxDiagonal([
    [9, 3],
    [8, 6],
  ]),
});

/**
 * @param {number[][]} mat
 * @returns {number[]}
 */
function rowAndMaximumOnes(mat) {
  let rowIdx = 0,
    maxCount = 0;

  for (let idx = 0; idx < mat.length; idx++) {
    const row = mat[idx];
    let count = 0;

    for (const val of row) {
      if (val === 1) count++;
    }

    if (count > maxCount) {
      maxCount = count;
      rowIdx = idx;
    }
  }

  return [rowIdx, maxCount];
}
console.log({
  rowAndMaximumOnes: rowAndMaximumOnes([
    [0, 1],
    [1, 0],
  ]),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function maximizeSum(nums, k) {
  let maxNum = Math.max(...nums),
    score = 0;

  while (k) {
    score += maxNum++;
    k--;
  }

  return score;
}
console.log({ maximizeSum: maximizeSum([1, 2, 3, 4, 5], 3) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function smallestIndex(nums) {
  for (let idx = 0; idx < nums.length; idx++) {
    let num = nums[idx],
      sum = 0;

    while (num > 0) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }

    if (sum === idx) return idx;
  }

  return -1;
}
console.log({ smallestIndex: smallestIndex([1, 3, 2]) });

/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @returns {number}
 */
function findClosest(x, y, z) {
  const leftDistance = Math.abs(x - z);
  const rightDistance = Math.abs(y - z);
  const closestPerson = leftDistance < rightDistance ? 1 : 2;
  return leftDistance === rightDistance ? 0 : closestPerson;
}
console.log({ findClosest: findClosest(2, 7, 4) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function smallestEqual(nums) {
  for (let idx = 0; idx < nums.length; idx++) {
    if (idx % 10 === nums[idx]) return idx;
  }

  return -1;
}
console.log({ smallestEqual: smallestEqual([0, 1, 2]) });

/**
 * @param {number} n
 * @returns {number[]}
 */
function getNoZeroIntegers(n) {
  let start = 0,
    end = n;
  const result = [];

  /**
   * @param {number} num
   * @returns {boolean}
   */
  function hasZero(num) {
    if (num === 0) return true;

    while (num) {
      const digit = num % 10;
      if (digit === 0) return true;
      num = Math.floor(num / 10);
    }

    return false;
  }

  while (start <= end) {
    if (!hasZero(start) && !hasZero(end) && start + end === n) {
      result.push(start, end);
      break;
    }

    start++;
    end--;
  }

  return result;
}
console.log({ getNoZeroIntegers: getNoZeroIntegers(11) });

/**
 * @param {number} n
 * @returns {boolean}
 */
function canWinNim(n) {
  return n % 4 !== 0;
}
console.log({ canWinNim: canWinNim(4) });

/**
 * @param {string} s
 * @returns {string}
 */
function repeatedCharacter(s) {
  const seen = new Set();

  for (const char of s) {
    if (seen.has(char)) return char;
    seen.add(char);
  }
}
console.log({ repeatedCharacter: repeatedCharacter('abccbaacz') });

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} ops
 * @returns {number}
 */
function maxCount(m, n, ops) {
  let minRow = m;
  let minCol = n;

  for (const [a, b] of ops) {
    minRow = Math.min(minRow, a);
    minCol = Math.min(minCol, b);
  }

  return minRow * minCol;
}
console.log({
  maxCount: maxCount(3, 3, [
    [2, 2],
    [3, 3],
  ]),
});

/**
 * @param {string} s
 * @returns {number}
 */
function minimizedStringLength(s) {
  return new Set(s).size;
}
console.log({ minimizedStringLength: minimizedStringLength('aaabc') });

/**
 * @param {string} title
 * @returns {string}
 */
function capitalizeTitle(title) {
  const words = title.split(' ');

  for (let idx = 0; idx < words.length; idx++) {
    if (words[idx].length < 3) words[idx] = words[idx].toLowerCase();
    else
      words[idx] =
        `${words[idx][0].toUpperCase()}${words[idx].slice(1).toLowerCase()}`;
  }

  return words.join(' ');
}
console.log({ capitalizeTitle: capitalizeTitle('i lOve leetcode') });

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function getEncryptedString(s, k) {
  return Array.from(s)
    .map((_, i) => s[(i + k) % s.length])
    .join('');
}
console.log({ getEncryptedString: getEncryptedString('dart', 3) });

/**
 * @param {number} num
 * @returns {number}
 */
function countDigits(num) {
  let count = 0,
    originalNum = num;

  while (num) {
    const digit = num % 10;
    num = Math.floor(num / 10);
    count += originalNum % digit === 0 ? 1 : 0;
  }

  return count;
}
console.log({ countDigits: countDigits(1248) });

/**
 * @param {number} numerator
 * @param {number} denominator
 * @returns {string}
 */
function fractionToDecimal(numerator, denominator) {
  if (numerator === 0) return '0';

  let result = '';

  if (numerator < 0 !== denominator < 0) result += '-';

  let num = Math.abs(numerator),
    den = Math.abs(denominator);
  result += Math.floor(num / den);
  let remainder = num % den;

  if (remainder === 0) return result;

  result += '.';

  const map = new Map();

  while (remainder !== 0) {
    if (map.has(remainder)) {
      let idx = map.get(remainder);
      result = result.slice(0, idx) + '(' + result.slice(idx) + ')';
      return result;
    }

    map.set(remainder, result.length);
    remainder *= 10;
    result += Math.floor(remainder / den);
    remainder %= den;
  }

  return result;
}
console.log({ fractionToDecimal: fractionToDecimal(4, 333) });

/**
 * @param {string} char
 * @returns {boolean}
 */
function isVowel(char) {
  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  return vowels.has(char.toLowerCase());
}

/**
 * @param {string} sentence
 * @returns {string}
 */
function toGoatLatin(sentence) {
  const words = sentence.split(' ');
  const result = [];
  let suffix = '';

  for (const word of words) {
    suffix += 'a';

    let transformed = '';
    if (isVowel(word[0])) {
      transformed = word;
    } else {
      transformed = word.slice(1) + word[0];
    }

    result.push(transformed + 'ma' + suffix);
  }

  return result.join(' ');
}
console.log({ toGoatLatin: toGoatLatin('I speak Goat Latin') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function triangleNumber(nums) {
  let count = 0;
  nums.sort((a, b) => a - b);

  for (let third = nums.length - 1; third >= 2; third--) {
    let left = 0,
      right = third - 1;

    while (left < right) {
      if (nums[left] + nums[right] > nums[third]) {
        count += right - left;
        right--;
      } else {
        left++;
      }
    }
  }

  return count;
}
console.log({ triangleNumber: triangleNumber([2, 2, 3, 4]) });

/**
 * @param {number[][]} points
 * @returns {number}
 */
function largestTriangleArea(points) {
  let maxArea = 0;

  for (let i = 0; i < points.length - 2; i++) {
    for (let j = i + 1; j < points.length - 1; j++) {
      for (let k = j + 1; k < points.length; k++) {
        const point1 = points[i],
          point2 = points[j],
          point3 = points[k];
        const area =
          0.5 *
          Math.abs(
            point1[0] * (point2[1] - point3[1]) +
              point2[0] * (point3[1] - point1[1]) +
              point3[0] * (point1[1] - point2[1]),
          );
        maxArea = Math.max(maxArea, area);
      }
    }
  }

  return maxArea;
}
console.log({
  largestTriangleArea: largestTriangleArea([
    [1, 0],
    [0, 0],
    [0, 1],
  ]),
});

/**
 * @param {string} s
 * @returns {string}
 */
function sortString(s) {
  const charCount = Array(26).fill(0);

  for (const char of s) {
    charCount[char.charCodeAt(0) - 97]++;
  }

  const result = [];
  const count = s.length;

  while (result.length < count) {
    for (let idx = 0; idx < 26; idx++) {
      if (charCount[idx] > 0) {
        result.push(String.fromCharCode(idx + 97));
        charCount[idx]--;
      }
    }

    for (let idx = 25; idx >= 0; idx--) {
      if (charCount[idx] > 0) {
        result.push(String.fromCharCode(idx + 97));
        charCount[idx]--;
      }
    }
  }

  return result.join('');
}
console.log({ sortString: sortString('rat') });

/**
 * @param {string} rings
 * @returns {number}
 */
function countPoints(rings) {
  const masks = Array(10).fill(0);

  for (let i = 0; i < rings.length; i += 2) {
    const color = rings[i];
    const rod = parseInt(rings[i + 1]);
    let maskValue = 0;

    if (color === 'R') maskValue = 1;
    else if (color === 'G') maskValue = 2;
    else if (color === 'B') maskValue = 4;

    masks[rod] |= maskValue;
  }

  let count = 0;

  for (let i = 0; i < 10; i++) {
    if (masks[i] === 7) count++;
  }

  return count;
}
console.log({ countPoints: countPoints('B0B6G0R6R0R6G9') });

/**
 * @param {number[]} order
 * @param {number[]} friends
 * @returns {number[]}
 */
function recoverOrder(order, friends) {
  const position = new Set(friends);
  const result = [];

  for (const rank of order) {
    if (position.has(rank)) result.push(rank);
  }

  return result;
}
console.log({ recoverOrder: recoverOrder([3, 1, 2, 5, 4], [1, 3, 4]) });

/**
 * @param {number} spell
 * @param {number[]} potions
 * @param {number} success
 * @returns {number}
 */
function getIndex(spell, potions, success) {
  let start = 0,
    end = potions.length - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);
    const strength = potions[mid] * spell;

    if (strength >= success) end = mid - 1;
    else start = mid + 1;
  }

  return potions.length - start;
}

/**
 * @param {number[]} spells
 * @param {number[]} potions
 * @param {number} success
 * @returns {number[]}
 */
function successfulPairs(spells, potions, success) {
  potions.sort((a, b) => a - b);
  const result = new Array(spells.length);

  for (let idx = 0; idx < spells.length; idx++) {
    const spell = spells[idx];
    result[idx] = getIndex(spell, potions, success);
  }

  return result;
}
console.log({
  successfulPairs: successfulPairs([5, 1, 3], [1, 2, 3, 4, 5], 7),
});

/**
 * @param {number[][]} tasks
 * @returns {number}
 */
function earliestTime(tasks) {
  let minTime = 201;

  for (const task of tasks) {
    minTime = Math.min(minTime, task[1] + task[0]);
  }

  return minTime;
}
console.log({
  earliestTime: earliestTime([
    [1, 6],
    [2, 3],
  ]),
});

/**
 * @param {number} num
 * @param {number[]} arr
 * @returns {number}
 */
function getIndex(num, arr) {
  let start = 0,
    end = arr.length - 1;

  while (start <= end) {
    const mid = start + Math.floor((end - start) / 2);
    if (arr[mid] >= num) end = mid - 1;
    else start = mid + 1;
  }

  return start;
}

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @param {number} d
 * @returns {number}
 */
function findTheDistanceValue(arr1, arr2, d) {
  arr2.sort((a, b) => a - b);
  let count = 0;

  for (const num of arr1) {
    const index = getIndex(num, arr2);
    if (
      (index < arr2.length && Math.abs(num - arr2[index]) <= d) ||
      (index > 0 && Math.abs(num - arr2[index - 1]) <= d)
    ) {
      count++;
    }
  }

  return arr1.length - count;
}
console.log({
  findTheDistanceValue: findTheDistanceValue([4, 5, 8], [10, 9, 1, 8], 2),
});

class MedianFinder {
  constructor() {
    this.median = 0;
    this.maxHeap = new MaxHeap((a, b) => a - b);
    this.minHeap = new MinHeap((a, b) => a - b);
  }

  addNum(num) {
    switch (this.signum(this.maxHeap.size, this.minHeap.size)) {
      case 0: {
        if (num > this.median) {
          this.minHeap.push(num);
          this.median = this.minHeap.peek();
        } else {
          this.maxHeap.push(num);
          this.median = this.maxHeap.peek();
        }
        break;
      }
      case 1: {
        if (num > this.median) {
          this.minHeap.push(num);
        } else {
          this.minHeap.push(this.maxHeap.pop());
          this.maxHeap.push(num);
        }
        this.median = (this.minHeap.peek() + this.maxHeap.peek()) / 2;
        break;
      }
      case -1: {
        if (num > this.median) {
          this.maxHeap.push(this.minHeap.pop());
          this.minHeap.push(num);
        } else {
          this.maxHeap.push(num);
        }
        this.median = (this.minHeap.peek() + this.maxHeap.peek()) / 2;
        break;
      }
      default:
        break;
    }
  }

  findMedian() {
    return this.median;
  }

  signum(a, b) {
    return a === b ? 0 : a > b ? 1 : -1;
  }
}

/**
 * @param {string} s
 * @returns {string}
 */
function reorganizeString(s) {
  const maxHeap = new MaxHeap((a, b) => a[1] - b[1]);
  const charCount = new Map();

  for (const char of s) {
    charCount.set(char, (charCount.get(char) || 0) + 1);
  }

  for (const [char, count] of charCount) {
    maxHeap.push([char, count]);
  }

  if (maxHeap.peek()?.[1] > Math.ceil(s.length / 2)) {
    return '';
  }

  const result = [];
  let previousChar = null;

  while (maxHeap.size) {
    const [char, count] = maxHeap.pop();

    result.push(char);

    if (previousChar && previousChar[1] > 0) {
      maxHeap.push(previousChar);
    }

    if (count - 1 > 0) previousChar = [char, count - 1];
    else previousChar = null;
  }

  return result.join('');
}

/**
 * @param {number} num
 * @returns {number}
 */
function largestInteger(num) {
  const oddDigits = new MaxHeap((a, b) => a - b);
  const evenDigits = new MaxHeap((a, b) => a - b);
  let givenNum = num;

  while (givenNum > 0) {
    const digit = givenNum % 10;
    if (digit % 2 === 0) evenDigits.push(digit);
    else oddDigits.push(digit);
    givenNum = Math.floor(givenNum / 10);
  }

  const numString = `${num}`;
  let updatedNum = '';

  for (const digit of numString) {
    if (+digit % 2 === 0) {
      const evenDigit = evenDigits.pop();
      updatedNum += `${evenDigit}`;
    } else {
      const oddDigit = oddDigits.pop();
      updatedNum += `${oddDigit}`;
    }
  }

  return +updatedNum;
}

/**
 * @param {CustomFunction} customfunction
 * @param {number} z
 * @returns {number[][]}
 */
function findSolution(customfunction, z) {
  let left = 1,
    right = z;
  const result = [];

  while (left <= z && right >= 1) {
    const value = customfunction.f(left, right);

    if (value === z) {
      result.push([left, right]);
      left++;
      right--;
    } else if (value < z) left++;
    else right--;
  }

  return result;
}

/**
 * @param {string} word1
 * @param {string} word2
 * @returns {boolean}
 */
function checkAlmostEquivalent(word1, word2) {
  const charCount = new Array(26).fill(0);

  for (let idx = 0; idx < word1.length; idx++) {
    charCount[word1[idx].charCodeAt(0) - 97]++;
    charCount[word2[idx].charCodeAt(0) - 97]--;
  }

  for (const count of charCount) {
    if (Math.abs(count) > 3) return false;
  }

  return true;
}
console.log({ checkAlmostEquivalent: checkAlmostEquivalent('aaaa', 'bccb') });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function sumDivisibleByK(nums, k) {
  const numCount = new Array(101).fill(0);
  let sum = 0;

  for (const num of nums) {
    numCount[num]++;
  }

  for (let idx = 0; idx < numCount.length; idx++) {
    const count = numCount[idx];
    if (count > 0 && count % k === 0) sum += count * idx;
  }

  return sum;
}
console.log({ sumDivisibleByK: sumDivisibleByK([1, 2, 2, 3, 3, 3, 3, 4], 2) });

/**
 * @param {number[]} batteryPercentages
 * @returns {number}
 */
function countTestedDevices(batteryPercentages) {
  let deviceCount = 0,
    minBattery = 0;

  for (let i = 0; i < batteryPercentages.length; i++) {
    let currentBattery = batteryPercentages[i];
    currentBattery -= minBattery;

    if (currentBattery > 0) {
      deviceCount++;
      minBattery++;
    }
  }

  return deviceCount;
}
console.log({ countTestedDevices: countTestedDevices([1, 1, 2, 1, 3]) });

/**
 * @param {string} word1
 * @param {string} word2
 * @returns {boolean}
 */
function compare(word1, word2) {
  const freq = new Array(26).fill(0);

  for (const ch of word1) {
    freq[ch.charCodeAt(0) - 97]++;
  }

  for (const ch of word2) {
    freq[ch.charCodeAt(0) - 97]--;
  }

  return freq.every((x) => x === 0);
}

/**
 * @param {string[]} words
 * @returns {string[]}
 */
function removeAnagrams(words) {
  const res = [words[0]];

  for (let i = 1; i < words.length; i++) {
    if (!compare(words[i], words[i - 1])) {
      res.push(words[i]);
    }
  }

  return res;
}
console.log({
  removeAnagrams: removeAnagrams(['abba', 'baba', 'bbaa', 'cd', 'cd']),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {boolean}
 */
function hasIncreasingSubarrays(nums, k) {
  const n = nums.length;
  if (n < 2 * k) return false;

  const lengths = Array.from({ length: n }, () => [1, 1]);

  for (let i = 1; i < n; i++) {
    if (nums[i] > nums[i - 1]) {
      lengths[i][0] = lengths[i - 1][0] + 1;
    }
  }

  for (let i = n - 2; i >= 0; i--) {
    if (nums[i] < nums[i + 1]) {
      lengths[i][1] = lengths[i + 1][1] + 1;
    }
  }

  for (let i = 0; i < n - 1; i++) {
    if (lengths[i][0] >= k && lengths[i + 1][1] >= k) {
      return true;
    }
  }

  return false;
}
console.log({
  hasIncreasingSubarrays: hasIncreasingSubarrays(
    [2, 5, 7, 8, 9, 2, 3, 4, 3, 1],
    3,
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxIncreasingSubarrays(nums) {
  const n = nums.length;
  let cnt = 1,
    precnt = 0,
    ans = 0;

  for (let i = 1; i < n; ++i) {
    if (nums[i] > nums[i - 1]) {
      ++cnt;
    } else {
      precnt = cnt;
      cnt = 1;
    }

    ans = Math.max(ans, Math.min(precnt, cnt));
    ans = Math.max(ans, Math.floor(cnt / 2));
  }

  return ans;
}
console.log({
  maxIncreasingSubarrays: maxIncreasingSubarrays([
    2, 5, 7, 8, 9, 2, 3, 4, 3, 1,
  ]),
});

/**
 * @param {number[]} nums
 * @param {number} value
 * @returns {number}
 */
function findSmallestInteger(nums, value) {
  const mp = new Array(value).fill(0);

  for (const num of nums) {
    const v = ((num % value) + value) % value;
    mp[v]++;
  }

  let mex = 0;

  while (mp[mex % value] > 0) {
    mp[mex % value]--;
    mex++;
  }

  return mex;
}
console.log({
  findSmallestInteger: findSmallestInteger([1, -10, 7, 13, 6, 8], 5),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number[]}
 */
function topKFrequent(nums, k) {
  const numCount = new Map();

  for (const num of nums) {
    numCount.set(num, (numCount.get(num) || 0) + 1);
  }

  const maxHeap = new MaxHeap((a, b) => b[1] - a[1]);

  for (const [num, count] of numCount) {
    maxHeap.push([num, count]);
    if (maxHeap.size > k) maxHeap.pop();
  }

  const result = [];

  while (maxHeap.size > 0) {
    const [num] = maxHeap.pop();
    result.push(num);
  }

  return result;
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function maxDistinctElements(nums, k) {
  nums.sort((a, b) => a - b);
  let cnt = 0;
  let prev = -Number.MAX_SAFE_INTEGER;

  for (const num of nums) {
    const curr = Math.min(Math.max(num - k, prev + 1), num + k);

    if (curr > prev) {
      cnt++;
      prev = curr;
    }
  }

  return cnt;
}
console.log({
  maxDistinctElements: maxDistinctElements([1, 2, 2, 3, 3, 4], 2),
});

/**
 * @param {number[]} hours
 * @returns {number}
 */
function countCompleteDayPairs(hours) {
  const remainderCount = new Map();
  let count = 0;

  for (const hour of hours) {
    const remainder = hour % 24;
    const complement = (24 - remainder) % 24;

    count += remainderCount.get(complement) || 0;
    remainderCount.set(remainder, (remainderCount.get(remainder) || 0) + 1);
  }

  return count;
}
console.log({
  countCompleteDayPairs: countCompleteDayPairs([12, 12, 30, 24, 24]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function alternatingSum(nums) {
  return nums.reduce((sum, num, idx) => (sum += idx % 2 === 0 ? num : -num), 0);
}
console.log({ alternatingSum: alternatingSum([1, 3, 5, 7]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function evenNumberBitwiseORs(nums) {
  let sum = 0;

  for (const num of nums) {
    if (num % 2 === 0) sum |= num;
  }

  return sum;
}
console.log({ evenNumberBitwiseORs: evenNumberBitwiseORs([1, 2, 3, 4, 5, 6]) });

/**
 * @param {number} num1
 * @param {number} num2
 * @returns {number}
 */
function countOperations(num1, num2) {
  let count = 0;

  while (num1 > 0 && num2 > 0) {
    if (num1 >= num2) {
      count += Math.floor(num1 / num2);
      num1 %= num2;
    } else {
      count += Math.floor(num2 / num1);
      num2 %= num1;
    }
  }

  return count;
}
console.log({ countOperations: countOperations(2, 3) });

/**
 * @param {number} num
 * @returns {number}
 */
function encrypt(num) {
  let maxDigit = 0,
    count = 0;

  while (num > 0) {
    maxDigit = Math.max(maxDigit, num % 10);
    num = Math.floor(num / 10);
    count++;
  }

  return Number(`${maxDigit}`.repeat(count));
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function sumOfEncryptedInt(nums) {
  let sum = 0;

  for (const num of nums) {
    sum += encrypt(num);
  }

  return sum;
}
console.log({ sumOfEncryptedInt: sumOfEncryptedInt([10, 21, 31]) });

class Bank {
  constructor(balance) {
    this.balance = balance;
  }

  transfer(account1, account2, money) {
    if (
      account1 > this.balance.length ||
      account2 > this.balance.length ||
      this.balance[account1 - 1] < money
    ) {
      return false;
    }
    this.balance[account2 - 1] += money;
    this.balance[account1 - 1] -= money;
    return true;
  }

  deposit(account, money) {
    if (account > this.balance.length) return false;
    this.balance[account - 1] += money;
    return true;
  }

  withdraw(account, money) {
    if (account > this.balance.length || this.balance[account - 1] < money)
      return false;
    this.balance[account - 1] -= money;
    return true;
  }
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countValidSelections(nums) {
  let n = nums.length,
    ans = 0;
  const sum = nums.reduce((a, b) => a + b, 0);
  let left = 0,
    right = sum;

  for (let i = 0; i < n; i++) {
    if (nums[i] === 0) {
      if (left - right >= 0 && left - right <= 1) ans++;
      if (right - left >= 0 && right - left <= 1) ans++;
    } else {
      left += nums[i];
      right -= nums[i];
    }
  }

  return ans;
}
console.log({ countValidSelections: countValidSelections([1, 0, 2, 0, 3]) });

/**
 * @param {number} n
 * @returns {number}
 */
function smallestNumber(n) {
  let num = 1;

  while (num < n) {
    num = num * 2 + 1;
  }

  return num;
}
console.log({ smallestNumber: smallestNumber(5) });

/**
 * @param {number[][]} matrix
 * @returns {number[][]}
 */
function modifiedMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  for (let col = 0; col < cols; col++) {
    let hasNegativeOne = false,
      maxValue = -1;

    for (let row = 0; row < rows; row++) {
      const value = matrix[row][col];

      if (value === -1) hasNegativeOne = true;
      else if (value > maxValue) maxValue = value;
    }

    if (hasNegativeOne) {
      for (let row = 0; row < rows; row++) {
        if (matrix[row][col] === -1) {
          matrix[row][col] = maxValue;
        }
      }
    }
  }

  return matrix;
}
console.log({
  modifiedMatrix: modifiedMatrix([
    [3, -1],
    [5, 2],
  ]),
});

/**
 * @param {string} date
 * @returns {string}
 */
function reformatDate(date) {
  const [day, mon, year] = date.split(' ');

  const month = {
    Jan: '01',
    Feb: '02',
    Mar: '03',
    Apr: '04',
    May: '05',
    Jun: '06',
    Jul: '07',
    Aug: '08',
    Sep: '09',
    Oct: '10',
    Nov: '11',
    Dec: '12',
  }[mon];

  return `${year}-${month}-${day.replace(/\D/g, '').padStart(2, '0')}`;
}
console.log({ reformatDate: reformatDate('20th Oct 2052') });

/**
 * @param {string} colors
 * @param {number[]} neededTime
 * @returns {number}
 */
function minCost(colors, neededTime) {
  let n = colors.length,
    sum = 0;

  for (let i = 1; i < n; i++) {
    if (colors[i] === colors[i - 1]) {
      sum += Math.min(neededTime[i], neededTime[i - 1]);
      neededTime[i] = Math.max(neededTime[i], neededTime[i - 1]);
    }
  }

  return sum;
}
console.log({ minCost: minCost('abaac', [1, 2, 3, 4, 5]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @returns {number[]}
 */
function findXSum(nums, k, x) {
  const n = nums.length;
  const ans = [];

  for (let i = 0; i <= n - k; i++) {
    const cnt = new Map();

    for (let j = i; j < i + k; j++) {
      cnt.set(nums[j], (cnt.get(nums[j]) || 0) + 1);
    }

    const freq = Array.from(cnt.entries()).map(([num, count]) => [count, num]);

    freq.sort((a, b) => (b[0] !== a[0] ? b[0] - a[0] : b[1] - a[1]));

    let xsum = 0;

    for (let j = 0; j < x && j < freq.length; j++) {
      xsum += freq[j][0] * freq[j][1];
    }

    ans.push(xsum);
  }

  return ans;
}
console.log({ findXSum: findXSum([1, 1, 2, 2, 3, 4, 2, 3], 6, 2) });

/**
 * @param {string[]} words1
 * @param {string[]} words2
 * @returns {number}
 */
function countWords(words1, words2) {
  if (words2.length > words1.length) return countWords(words2, words1);

  const count1 = new Map();
  const count2 = new Map();

  for (const word of words1) {
    count1.set(word, (count1.get(word) || 0) + 1);
  }

  for (const word of words2) {
    count2.set(word, (count2.get(word) || 0) + 1);
  }

  let totalCount = 0;

  for (const [word, count] of count1) {
    if (count === 1 && count2.get(word) === 1) {
      totalCount++;
    }
  }

  return totalCount;
}
console.log({ countWords: countWords(['a', 'ab'], ['a', 'a', 'a', 'ab']) });

/**
 * @param {string[]} emails
 * @returns {number}
 */
function numUniqueEmails(emails) {
  const uniqueEmails = new Set();

  for (const email of emails) {
    const [localPart, domain] = email.split('@');
    const [localName] = localPart.split('+');
    const cleanedLocalName = localName.replace(/\./g, '');
    const normalizedEmail = `${cleanedLocalName}@${domain}`;
    uniqueEmails.add(normalizedEmail);
  }

  return uniqueEmails.size;
}
console.log({
  numUniqueEmails: numUniqueEmails([
    'a@leetcode.com',
    'b@leetcode.com',
    'c@leetcode.com',
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function findMissingElements(nums) {
  let minNum = 101,
    maxNum = 0;

  for (const num of nums) {
    minNum = Math.min(minNum, num);
    maxNum = Math.max(maxNum, num);
  }

  const missingNumbers = [];
  const existingNumbers = new Set(nums);

  for (let num = minNum; num <= maxNum; num++) {
    if (!existingNumbers.has(num)) missingNumbers.push(num);
  }

  return missingNumbers;
}
console.log({ findMissingElements: findMissingElements([5, 1]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number[]}
 */
function maxKDistinct(nums, k) {
  nums.sort((a, b) => b - a);
  const uniqueNums = new Set(nums);

  const result = [];

  for (const num of uniqueNums) {
    if (k > 0) {
      result.push(num);
      k--;
    }
  }

  return result;
}
console.log({ maxKDistinct: maxKDistinct([84, 93, 100, 77, 90], 3) });

/**
 * @param {number[]} costs
 * @param {number} coins
 * @returns {number}
 */
function maxIceCream(costs, coins) {
  const maxCost = Math.max(...costs);
  const countArr = new Array(maxCost + 1).fill(0);

  for (const cost of costs) {
    countArr[cost]++;
  }

  let count = 0;

  for (let cost = 1; cost <= maxCost && coins >= cost; cost++) {
    if (countArr[cost] === 0) continue;

    const buy = Math.min(countArr[cost], Math.floor(coins / cost));
    count += buy;
    coins -= buy * cost;
  }

  return count;
}
console.log({ maxIceCream: maxIceCream([1, 3, 2, 4, 1], 7) });

/**
 * @param {number} n
 * @returns {number}
 */
function getLeastFrequentDigit(n) {
  const digitsCount = new Array(10).fill(0);
  let minDigit = -1,
    minDigitCount = Infinity;

  while (n) {
    const digit = n % 10;
    digitsCount[digit]++;
    n = Math.floor(n / 10);
  }

  for (let i = 0; i < 10; i++) {
    if (digitsCount[i] > 0 && digitsCount[i] < minDigitCount) {
      minDigitCount = digitsCount[i];
      minDigit = i;
    }
  }

  return minDigit;
}
console.log({ getLeastFrequentDigit: getLeastFrequentDigit(11) });

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function minDepth(root) {
  if (!root) return 0;

  const queue = [root];
  let depth = 1;

  while (queue.length > 0) {
    const levelSize = queue.length;

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();

      if (!node.left && !node.right) return depth;

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    depth++;
  }

  return depth;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function getMinimumDifference(root) {
  let minDiff = Infinity,
    prevValue = null;

  /**
   * @param {TreeNode | null} node
   * @returns {void}
   */
  function inOrder(node) {
    if (!node) return;

    inOrder(node.left);

    if (prevValue !== null) {
      const diff = node.val - prevValue;
      minDiff = Math.min(minDiff, diff);
    }

    prevValue = node.val;

    inOrder(node.right);
  }

  inOrder(root);

  return minDiff;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function minDiffInBST(root) {
  let minDiff = Infinity,
    prevValue = null;

  /**
   * @param {TreeNode | null} node
   * @returns {void}
   */
  function inOrder(node) {
    if (!node) return;

    inOrder(node.left);

    if (prevValue !== null) {
      const diff = node.val - prevValue;
      minDiff = Math.min(minDiff, diff);
    }

    prevValue = node.val;

    inOrder(node.right);
  }

  inOrder(root);

  return minDiff;
}

/**
 * @param {string} s
 * @returns {number}
 */
function maxOperations(s) {
  let countOne = 0,
    ans = 0,
    i = 0;

  while (i < s.length) {
    if (s[i] === '0') {
      while (i + 1 < s.length && s[i + 1] === '0') {
        i++;
      }

      ans += countOne;
    } else {
      countOne++;
    }

    i++;
  }

  return ans;
}
console.log({ maxOperations: maxOperations('1001101') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minMoves(nums) {
  const maxSum = Math.max(...nums) * nums.length;
  const sum = nums.reduce((sum, num) => (sum += num), 0);
  return maxSum - sum;
}
console.log({ minMoves: minMoves([2, 1, 3]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findMiddleIndex(nums) {
  let totalSum = nums.reduce((sum, num) => (sum += num), 0);
  let sum = 0;

  for (let idx = 0; idx < nums.length; idx++) {
    totalSum -= nums[idx];
    if (sum === totalSum) return idx;
    sum += nums[idx];
  }

  return -1;
}
console.log({ findMiddleIndex: findMiddleIndex([2, 3, -1, 8, 4]) });

/**
 * @param {string} s
 * @returns {number}
 */
function numSub(s) {
  let consecutive = 0,
    result = 0;
  const MOD = 10 ** 9 + 7;

  for (const char of s) {
    if (char === '1') {
      consecutive += 1;
      result = (result + consecutive) % MOD;
    } else consecutive = 0;
  }

  return result;
}
console.log({ numSub: numSub('0110111') });

/**
 * @param {number[]} groupSizes
 * @returns {number[][]}
 */
function groupThePeople(groupSizes) {
  const size = groupSizes.length;
  const result = [];
  const sizeBuckets = Array.from({ length: size + 1 }, () => []);

  for (let i = 0; i < size; i++) {
    const size = groupSizes[i];
    sizeBuckets[size].push(i);

    if (sizeBuckets[size].length === size) {
      result.push([...sizeBuckets[size]]);
      sizeBuckets[size] = [];
    }
  }

  return result;
}
console.log({ groupThePeople: groupThePeople([2, 2, 1, 1, 1, 1, 1, 1]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {boolean}
 */
function kLengthApart(nums, k) {
  let last = -1;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      if (last !== -1 && i - last - 1 < k) return false;
      last = i;
    }
  }

  return true;
}
console.log({ kLengthApart: kLengthApart([0, 1], 1) });

/**
 * @param {number[]} bits
 * @returns {boolean}
 */
function isOneBitCharacter(bits) {
  let idx = 0;

  while (idx < bits.length - 1) {
    idx += bits[idx] + 1;
  }

  return idx === bits.length - 1;
}
console.log({ isOneBitCharacter: isOneBitCharacter([1, 0, 0]) });

/**
 * @param {number[][]} intervals
 * @returns {number}
 */
function intersectionSizeTwo(intervals) {
  let res = 0;
  intervals.sort((a, b) => (a[1] !== b[1] ? a[1] - b[1] : b[0] - a[0]));

  let p1 = -1,
    p2 = -1;

  for (const [left, right] of intervals) {
    if (p2 < left) {
      res += 2;
      p1 = right - 1;
      p2 = right;
    } else if (p1 < left) {
      res += 1;
      p1 = p2;
      p2 = right;
    }
  }

  return res;
}
console.log({
  intersectionSizeTwo: intersectionSizeTwo([
    [1, 3],
    [3, 7],
    [8, 9],
  ]),
});

/**
 * @param {number[]} plants
 * @param {number} capacity
 * @returns {number}
 */
function wateringPlants(plants, capacity) {
  let steps = 0,
    usage = 0;

  plants.forEach((plant, position) => {
    if (usage >= plant) {
      steps++;
    } else {
      usage = capacity;
      steps += 2 * position + 1;
    }

    usage -= plant;
  });

  return steps;
}
console.log({ wateringPlants: wateringPlants([2, 2, 3, 3], 5) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxSumDivThree(nums) {
  let total = 0,
    smallestOne = Infinity,
    smallestTwo = Infinity;

  for (const num of nums) {
    total += num;

    if (num % 3 === 1) {
      smallestTwo = Math.min(smallestTwo, num + smallestOne);
      smallestOne = Math.min(smallestOne, num);
    }

    if (num % 3 === 2) {
      smallestOne = Math.min(smallestOne, num + smallestTwo);
      smallestTwo = Math.min(smallestTwo, num);
    }
  }

  if (total % 3 === 0) return total;
  if (total % 3 === 1) return total - smallestOne;
  if (total % 3 === 2) return total - smallestTwo;
}
console.log({ maxSumDivThree: maxSumDivThree([3, 6, 5, 1, 8]) });

/**
 * @param {number} k
 * @returns {number}
 */
function smallestRepunitDivByK(k) {
  if (k % 2 === 0 || k % 5 === 0) return -1;

  let remainder = 1 % k,
    count = 1;

  while (remainder !== 0) {
    remainder = (remainder * 10 + 1) % k;
    count++;
  }

  return count;
}
console.log({ smallestRepunitDivByK: smallestRepunitDivByK(5) });

/**
 * @param {number} n
 * @returns {string}
 */
function generateTheString(n) {
  return n % 2 === 1 ? 'a'.repeat(n) : `${'a'.repeat(n - 1)}b`;
}
console.log({ generateTheString: generateTheString(7) });

/**
 * @param {string[]} paths
 * @returns {string[][]}
 */
function findDuplicate(paths) {
  const contentToFilePaths = new Map();
  const duplicates = [];

  for (const entry of paths) {
    const [directoryPath, ...fileEntries] = entry.split(' ');

    for (const fileEntry of fileEntries) {
      const fileName = fileEntry.split('(')[0];
      const fileContent = fileEntry.split('(')[1].split(')')[0];
      const fullFilePath = `${directoryPath}/${fileName}`;

      if (!contentToFilePaths.has(fileContent)) {
        contentToFilePaths.set(fileContent, []);
      }

      contentToFilePaths.get(fileContent).push(fullFilePath);
    }
  }

  for (const filePaths of contentToFilePaths.values()) {
    if (filePaths.length > 1) duplicates.push(filePaths);
  }

  return duplicates;
}
console.log({
  findDuplicate: findDuplicate([
    'root/a 1.txt(abcd) 2.txt(efgh)',
    'root/c 3.txt(abcd)',
    'root/c/d 4.txt(efgh)',
  ]),
});

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function deleteGreatestValue(grid) {
  for (const row of grid) {
    row.sort((a, b) => a - b);
  }

  let totalSum = 0,
    columnIndex = grid[0].length - 1;

  for (let round = 0; round < grid[0].length; round++) {
    let roundMax = 0;

    for (let rowIndex = 0; rowIndex < grid.length; rowIndex++) {
      roundMax = Math.max(roundMax, grid[rowIndex][columnIndex]);
    }

    totalSum += roundMax;
    columnIndex--;
  }

  return totalSum;
}
console.log({ deleteGreatestValue: deleteGreatestValue([[10]]) });

/**
 * @param {number} n
 * @returns {number}
 */
function gcdOfOddEvenSums(n) {
  return n;
}
console.log({ gcdOfOddEvenSums: gcdOfOddEvenSums(45) });

/**
 * @param {number} n
 * @returns {boolean}
 */
function isSameAfterReversals(num) {
  return num === 0 || num % 10 !== 0;
}
console.log({ isSameAfterReversals: isSameAfterReversals(100) });

/**
 * @param {number} left
 * @param {number} right
 * @returns {number[]}
 */
function selfDividingNumbers(left, right) {
  const result = [];

  for (let num = left; num <= right; num++) {
    let currentNum = num,
      isDivisible = true;

    while (currentNum > 0) {
      const digit = currentNum % 10;

      if (digit === 0 || num % digit !== 0) {
        isDivisible = false;
        break;
      }

      currentNum = Math.floor(currentNum / 10);
    }

    if (isDivisible) result.push(num);
  }

  return result;
}
console.log({ selfDividingNumbers: selfDividingNumbers(1, 10) });

/**
 * @param {number[]} piles
 * @returns {number}
 */
function maxCoins(piles) {
  piles.sort((a, b) => a - b);

  let count = 0,
    start = 0,
    end = piles.length - 1;

  while (start < end - 1) {
    count += piles[end - 1];
    start++;
    end -= 2;
  }

  return count;
}
console.log({ maxCoins: maxCoins([2, 4, 1, 2, 7, 8]) });

/**
 * @param {string} directions
 * @returns {number}
 */
function countCollisions(directions) {
  const n = directions.length;
  let l = 0,
    r = n - 1;

  while (l < n && directions[l] === 'L') {
    l++;
  }

  while (r >= l && directions[r] === 'R') {
    r--;
  }

  let res = 0;

  for (let i = l; i <= r; i++) {
    if (directions[i] !== 'S') res++;
  }

  return res;
}
console.log({ countCollisions: countCollisions('RLRSLL') });

/**
 * @param {number} n
 * @returns {number}
 */
function countTriples(n) {
  let res = 0;

  for (let a = 1; a <= n; a++) {
    for (let b = 1; b <= n; b++) {
      let c = Math.sqrt(a * a + b * b);
      if (c <= n && Number.isInteger(c)) res++;
    }
  }

  return res;
}
console.log({ countTriples: countTriples(5) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function specialTriplets(nums) {
  const numCnt = new Map();
  const numPartialCnt = new Map();
  const MOD = 1e9 + 7;

  for (const num of nums) {
    numCnt.set(num, (numCnt.get(num) ?? 0) + 1);
  }

  let ans = 0;

  for (const num of nums) {
    const target = num * 2;
    const lCnt = numPartialCnt.get(target) ?? 0;

    numPartialCnt.set(num, (numPartialCnt.get(num) ?? 0) + 1);
    const rCnt = (numCnt.get(target) ?? 0) - (numPartialCnt.get(target) ?? 0);

    ans += (lCnt * rCnt) % MOD;
    ans %= MOD;
  }

  return ans;
}
console.log({ specialTriplets: specialTriplets([6, 3, 6]) });

/**
 * @param {number[]} complexity
 * @returns {number}
 */
function countPermutations(complexity) {
  const n = complexity.length;

  for (let i = 1; i < n; i++) {
    if (complexity[i] <= complexity[0]) {
      return 0;
    }
  }

  let ans = 1;
  const mod = 1000000007;

  for (let i = 2; i < n; i++) {
    ans = (ans * i) % mod;
  }

  return ans;
}
console.log({ countPermutations: countPermutations([1, 2, 3]) });

/**
 * @param {number} n
 * @param {number[][]} buildings
 * @returns {number}
 */
function countCoveredBuildings(n, buildings) {
  const rowMinMax = new Map();
  const colMinMax = new Map();

  for (const [x, y] of buildings) {
    if (!rowMinMax.has(x)) rowMinMax.set(x, [y, y]);
    else
      rowMinMax.set(x, [
        Math.min(rowMinMax.get(x)[0], y),
        Math.max(rowMinMax.get(x)[1], y),
      ]);

    if (!colMinMax.has(y)) colMinMax.set(y, [x, x]);
    else
      colMinMax.set(y, [
        Math.min(colMinMax.get(y)[0], x),
        Math.max(colMinMax.get(y)[1], x),
      ]);
  }

  let count = 0;

  for (const [x, y] of buildings) {
    const [minY, maxY] = rowMinMax.get(x);
    const [minX, maxX] = colMinMax.get(y);

    if (minY < y && y < maxY && minX < x && x < maxX) count++;
  }

  return count;
}
console.log({
  countCoveredBuildings: countCoveredBuildings(3, [
    [1, 1],
    [1, 2],
    [2, 1],
    [2, 2],
  ]),
});

/**
 * @param {number} numberOfUsers
 * @param {string[][]} events
 * @returns {number[]}
 */
function countMentions(numberOfUsers, events) {
  events.sort((a, b) => {
    const timeA = parseInt(a[1]);
    const timeB = parseInt(b[1]);
    if (timeA !== timeB) return timeA - timeB;
    return (b[0] === 'MESSAGE' ? 0 : 1) - (a[0] === 'MESSAGE' ? 0 : 1);
  });

  const count = new Array(numberOfUsers).fill(0);
  const nextOnlineTime = new Array(numberOfUsers).fill(0);

  for (const event of events) {
    const curTime = parseInt(event[1]);
    const type = event[0];

    if (type === 'MESSAGE') {
      const target = event[2];
      if (target === 'ALL') {
        for (let i = 0; i < numberOfUsers; i++) {
          count[i]++;
        }
      } else if (target === 'HERE') {
        for (let i = 0; i < numberOfUsers; i++) {
          if (nextOnlineTime[i] <= curTime) {
            count[i]++;
          }
        }
      } else {
        const users = target.split(' ');
        for (const user of users) {
          const idx = parseInt(user.substring(2));
          count[idx]++;
        }
      }
    } else {
      const idx = parseInt(event[2]);
      nextOnlineTime[idx] = curTime + 60;
    }
  }

  return count;
}
console.log({
  countMentions: countMentions(2, [
    ['MESSAGE', '10', 'id1 id0'],
    ['OFFLINE', '11', '0'],
    ['MESSAGE', '71', 'HERE'],
  ]),
});

/**
 * @param {string[]} code
 * @param {string[]} businessLine
 * @param {boolean[]} isActive
 * @returns {string[]}
 */
function validateCoupons(code, businessLine, isActive) {
  const VALID_CODE_REGEX = /^[A-Za-z0-9_]+$/;
  const validBusinessOrder = [
    'electronics',
    'grocery',
    'pharmacy',
    'restaurant',
  ];

  const buckets = {
    electronics: [],
    grocery: [],
    pharmacy: [],
    restaurant: [],
  };

  code.forEach((currentCode, i) => {
    if (
      isActive[i] &&
      buckets[businessLine[i]] &&
      VALID_CODE_REGEX.test(currentCode)
    ) {
      buckets[businessLine[i]].push(currentCode);
    }
  });

  const result = [];

  for (const line of validBusinessOrder) {
    result.push(...buckets[line].sort());
  }

  return result;
}
console.log({
  validateCoupons: validateCoupons(
    ['SAVE20', '', 'PHARMA5', 'SAVE@20'],
    ['restaurant', 'grocery', 'pharmacy', 'restaurant'],
    [true, true, true, true],
  ),
});

/**
 * @param {number[]} prices
 * @returns {number}
 */
function getDescentPeriods(prices) {
  let count = 1,
    streak = 1;

  for (let i = 1; i < prices.length; i++) {
    if (prices[i - 1] - prices[i] === 1) streak++;
    else streak = 1;
    count += streak;
  }

  return count;
}
console.log({ getDescentPeriods: getDescentPeriods([3, 2, 1, 4]) });

/**
 * @param {number[]} deck
 * @returns {number[]}
 */
function deckRevealedIncreasing(deck) {
  deck.sort((a, b) => a - b);

  const deque = [];

  for (let i = deck.length - 1; i >= 0; i--) {
    if (deque.length > 0) {
      const bottom = deque.pop();
      deque.unshift(bottom);
    }

    deque.unshift(deck[i]);
  }

  return deque;
}
console.log({ deckRevealedIncreasing: deckRevealedIncreasing([1, 1000]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumStrongPairXor(nums) {
  const freq = new Array(101).fill(0);

  for (const num of nums) freq[num]++;

  let ans = 0;

  for (letx = 0; x <= 100; x++) {
    if (freq[x] === 0) continue;

    for (let y = x; y <= Math.min(100, 2 * x); y++) {
      if (freq[y] === 0) continue;

      ans = Math.max(ans, x ^ y);
    }
  }

  return ans;
}
console.log({ maximumStrongPairXor: maximumStrongPairXor([10, 100]) });

/**
 * @param {number[][]} ranges
 * @param {number} left
 * @param {number} right
 * @returns {boolean}
 */
function isCovered(ranges, left, right) {
  const diff = new Array(52).fill(0);

  for (const [start, end] of ranges) {
    diff[start] += 1;
    diff[end + 1] -= 1;
  }

  let coverage = 0;

  for (let i = 1; i <= 50; i++) {
    coverage += diff[i];
    if (i >= left && i <= right && coverage === 0) return false;
  }

  return true;
}
console.log({
  isCovered: isCovered(
    [
      [1, 2],
      [3, 4],
      [5, 6],
    ],
    2,
    5,
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function sumCounts(nums) {
  let result = 0;

  for (let i = 0; i < nums.length; i++) {
    const uniqueNums = new Set();

    for (let j = i; j < nums.length; j++) {
      uniqueNums.add(nums[j]);
      result += uniqueNums.size ** 2;
    }
  }

  return result;
}
console.log({ sumCounts: sumCounts([1, 2, 1]) });

/**
 * @param {string[]} strs
 * @returns {number}
 */
function minDeletionSize(strs) {
  let count = 0;

  if (strs.length === 1) return count;

  for (let col = 0; col < strs[0].length; col++) {
    for (let row = 1; row < strs.length; row++) {
      const currentChar = strs[row][col],
        previousChar = strs[row - 1][col];
      if (currentChar < previousChar) {
        count++;
        break;
      }
    }
  }

  return count;
}
console.log({ minDeletionSize: minDeletionSize(['a', 'b']) });

/**
 * @param {string[]} strs
 * @returns {number}
 */
function minDeletionSize(strs) {
  const n = strs.length,
    m = strs[0].length;
  let count = 0;

  const isSorted = new Array(n - 1).fill(false);

  for (let col = 0; col < m; col++) {
    let mustDelete = false;

    for (let row = 0; row < n - 1; row++) {
      if (!isSorted[row] && strs[row][col] > strs[row + 1][col]) {
        mustDelete = true;
        break;
      }
    }

    if (mustDelete) {
      count++;
      continue;
    }

    for (let row = 0; row < n - 1; row++) {
      if (!isSorted[row] && strs[row][col] < strs[row + 1][col]) {
        isSorted[row] = true;
      }
    }
  }

  return count;
}
console.log({ minDeletionSize: minDeletionSize(['ca', 'bb', 'ac']) });

/**
 * @param {number} n
 * @returns {number}
 */
function maxProduct(n) {
  let firstNum = 0,
    secondNum = 0;

  while (n) {
    const digit = n % 10;

    if (digit >= firstNum) {
      secondNum = firstNum;
      firstNum = digit;
    } else if (digit > secondNum) secondNum = digit;

    n = Math.floor(n / 10);
  }

  return firstNum * secondNum;
}
console.log({ maxProduct: maxProduct(22) });

/**
 * @param {string} s
 * @param {numstringer} k
 * @returns {number}
 */
function minDeletion(s, k) {
  const charFreq = new Array(26).fill(0);
  let deleteCount = 0,
    count = 0;

  for (const char of s) {
    const charCode = char.charCodeAt(0) - 97;
    charFreq[charCode]++;
    if (charFreq[charCode] === 1) count++;
  }

  charFreq.sort((a, b) => a - b);

  for (const freq of charFreq) {
    if (freq && count > k) {
      count--;
      deleteCount += freq;
    }
  }

  return deleteCount;
}
console.log({ minDeletion: minDeletion('abc', 2) });

/**
 * @param {number[]} apple
 * @param {number[]} capacity
 * @returns {number}
 */
function minimumBoxes(apple, capacity) {
  let boxCount = 0;
  let totalApples = apple.reduce((sum, count) => sum + count, 0);
  capacity.sort((a, b) => b - a);

  while (totalApples > 0) {
    totalApples -= capacity[boxCount];
    boxCount++;
  }

  return boxCount;
}
console.log({ minimumBoxes: minimumBoxes([1, 3, 2], [4, 3, 1, 5, 2]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function distinctDifferenceArray(nums) {
  const n = nums.length;
  const diff = new Array(n);
  const prefixSet = new Set();
  const suffixSet = new Set();

  for (let i = n - 1; i >= 0; i--) {
    diff[i] = suffixSet.size;
    suffixSet.add(nums[i]);
  }

  for (let i = 0; i < n; i++) {
    prefixSet.add(nums[i]);
    diff[i] = prefixSet.size - diff[i];
  }

  return diff;
}
console.log({
  distinctDifferenceArray: distinctDifferenceArray([1, 2, 3, 4, 5]),
});

/**
 * @param {string} customers
 * @returns {number}
 */
function bestClosingTime(customers) {
  let minPenaltyFound = 0,
    currentPenalty = 0;
  let bestClosingHour = 0;

  for (let hourIdx = 0; hourIdx < customers.length; hourIdx++) {
    if (customers[hourIdx] === 'Y') currentPenalty--;
    else currentPenalty++;

    if (currentPenalty < minPenaltyFound) {
      minPenaltyFound = currentPenalty;
      bestClosingHour = hourIdx + 1;
    }
  }

  return bestClosingHour;
}
console.log({ bestClosingTime: bestClosingTime('YYNY') });

/**
 * @param {number} n
 * @param {number[][]} meetings
 * @returns {number}
 */
function mostBooked(n, meetings) {
  const freeRoom = new CustomMinHeap((a, b) => a - b);
  const busyRoom = new CustomMinHeap((a, b) =>
    a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1],
  );
  const meetingCount = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    freeRoom.push(i);
  }

  meetings.sort((a, b) => a[0] - b[0]);

  for (const [start, end] of meetings) {
    while (busyRoom.size && busyRoom.peek()[0] <= start) {
      const popped = busyRoom.pop();
      const roomIndex = popped[1];
      freeRoom.push(roomIndex);
    }

    let roomIndex;
    let actualStart;

    if (freeRoom.size) {
      roomIndex = freeRoom.pop();
      actualStart = start;
    } else {
      const popped = busyRoom.pop();
      roomIndex = popped[1];
      actualStart = popped[0];
    }

    const newEnd = actualStart + (end - start);
    busyRoom.push([newEnd, roomIndex]);
    meetingCount[roomIndex]++;
  }

  let maxCount = -1,
    resultRoom = -1;

  for (let i = 0; i < n; i++) {
    if (meetingCount[i] > maxCount) {
      maxCount = meetingCount[i];
      resultRoom = i;
    }
  }

  return resultRoom;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function repeatedNTimes(nums) {
  for (let k = 1; k <= 3; ++k)
    for (let i = 0; i < nums.length - k; ++i)
      if (nums[i] === nums[i + k]) return nums[i];
}
console.log({ repeatedNTimes: repeatedNTimes([1, 2, 3, 3]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function absDifference(nums, k) {
  nums.sort((a, b) => a - b);
  let firstSum = 0,
    secondSum = 0;
  let count = 0;

  while (k) {
    firstSum += nums[count];
    secondSum += nums[nums.length - count - 1];
    count++;
    k--;
  }

  return Math.abs(firstSum - secondSum);
}
console.log({ absDifference: absDifference([5, 2, 2, 4], 2) });

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} indices
 * @returns {number}
 */
function oddCells(m, n, indices) {
  const rowCount = new Array(m).fill(0);
  const colCount = new Array(n).fill(0);

  for (const [row, col] of indices) {
    rowCount[row]++;
    colCount[col]++;
  }

  let oddRows = 0,
    oddCols = 0;

  for (const row of rowCount) {
    if (row & 1) oddRows++;
  }

  for (const col of colCount) {
    if (col & 1) oddCols++;
  }

  const evenRows = m - oddRows,
    evenCols = n - oddCols;

  return oddRows * evenCols + evenRows * oddCols;
}
console.log({
  oddCells: oddCells(2, 3, [
    [0, 1],
    [1, 1],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function sumFourDivisors(nums) {
  let totalSum = 0;

  for (const num of nums) {
    let divisorCount = 2,
      divisorSum = 1 + num;

    for (let i = 2; i * i <= num; i++) {
      if (num % i !== 0) continue;

      const paired = num / i;

      if (i === paired) {
        divisorCount += 1;
        divisorSum += i;
      } else {
        divisorCount += 2;
        divisorSum += i + paired;
      }

      if (divisorCount > 4) break;
    }

    if (divisorCount === 4) totalSum += divisorSum;
  }

  return totalSum;
}
console.log({ sumFourDivisors: sumFourDivisors([21, 4, 7]) });

/**
 * @param {number[][]} matrix
 * @returns {number}
 */
function maxMatrixSum(matrix) {
  let totalAbsSum = 0;
  let smallestAbsValue = Infinity;
  let negativeElements = 0;

  for (const row of matrix) {
    for (const element of row) {
      if (element < 0) negativeElements++;

      const absValue = Math.abs(element);
      totalAbsSum += absValue;
      smallestAbsValue = Math.min(smallestAbsValue, absValue);
    }
  }

  if (negativeElements % 2 === 0) return totalAbsSum;

  return totalAbsSum - 2 * smallestAbsValue;
}
console.log({
  maxMatrixSum: maxMatrixSum([
    [1, -1],
    [-1, 1],
  ]),
});

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function maxLevelSum(root) {
  const queue = [root];
  let maxSum = -100001,
    nodeLevel = 0,
    level = 1;

  while (queue.length) {
    const levelSize = queue.length;
    let sum = 0;

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      sum += node.val;

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    if (maxSum < sum) {
      maxSum = sum;
      nodeLevel = level;
    }

    level++;
  }

  return nodeLevel;
}

/**
 * @param {number[]} coins
 * @param {number} amount
 * @returns {number}
 */
function coinChange(coins, amount) {
  if (amount === 0) return 0;

  const minCoins = new Array(amount + 1).fill(10001);
  minCoins[0] = 0;

  for (let currentAmount = 1; currentAmount <= amount; currentAmount++) {
    for (const coin of coins) {
      if (currentAmount - coin >= 0) {
        minCoins[currentAmount] = Math.min(
          minCoins[currentAmount],
          minCoins[currentAmount - coin] + 1,
        );
      }
    }
  }

  return minCoins[amount] === 10001 ? -1 : minCoins[amount];
}
console.log({ coinChange: coinChange([1, 2, 5], 11) });

/**
 * @param {TreeNode | null} root
 * @returns {TreeNode | null}
 */
function subtreeWithAllDeepest(root) {
  /**
   * @param {TreeNode | null} node
   * @returns {[number, TreeNode | null]}
   */
  function dfs(node) {
    if (!node) return [0, null];

    const left = dfs(node.left);
    const right = dfs(node.right);

    if (left[0] > right[0]) return [left[0] + 1, left[1]];
    if (left[0] < right[0]) return [right[0] + 1, right[1]];

    return [left[0] + 1, node];
  }

  return dfs(root)[1];
}

/**
 * @param {number[][]} rectangles
 * @returns {number}
 */
function countGoodRectangles(rectangles) {
  let maxSquareSide = 0,
    countMaxSquares = 0;

  for (const [width, height] of rectangles) {
    const squareSide = Math.min(width, height);

    if (squareSide > maxSquareSide) {
      maxSquareSide = squareSide;
      countMaxSquares = 1;
    } else if (squareSide === maxSquareSide) {
      countMaxSquares++;
    }
  }

  return countMaxSquares;
}
console.log({
  countGoodRectangles: countGoodRectangles([
    [5, 8],
    [3, 9],
    [5, 12],
    [16, 5],
  ]),
});

/**
 * @param {number} squares
 * @returns {number}
 */
function separateSquares(squares) {
  const squareInfo = [];
  let totalArea = 0;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const [, y, side] of squares) {
    const bottom = y;
    const top = y + side;
    squareInfo.push([bottom, top, side]);
    totalArea += side ** 2;
    minY = Math.min(minY, bottom);
    maxY = Math.max(maxY, top);
  }

  while (maxY - minY > 1e-5) {
    const midY = (minY + maxY) / 2;
    let areaBelow = 0;

    for (const [bottom, top, side] of squareInfo) {
      if (midY >= top) areaBelow += side ** 2;
      else if (midY > bottom && midY < top) areaBelow += side * (midY - bottom);
    }

    if (areaBelow < totalArea / 2) minY = midY;
    else maxY = midY;
  }

  return (minY + maxY) / 2;
}
console.log({
  separateSquares: separateSquares([
    [0, 0, 1],
    [2, 2, 1],
  ]),
});

/**
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @param {number} queryTime
 * @returns {number}
 */
function busyStudent(startTime, endTime, queryTime) {
  let activeStudentsCount = 0;

  startTime.forEach((time, index) => {
    const end = endTime[index];
    if (time <= queryTime && queryTime <= end) activeStudentsCount++;
  });

  return activeStudentsCount;
}
console.log({ busyStudent: busyStudent([4], [4], 4) });

/**
 * @param {number[]} bars
 * @returns {number}
 */
function getLongestConsecutiveRun(bars) {
  bars.sort((a, b) => a - b);
  let currentRun = 1,
    maxRun = 1;

  for (let i = 1; i < bars.length; i++) {
    if (bars[i] === bars[i - 1] + 1) currentRun++;
    else currentRun = 1;
    maxRun = Math.max(maxRun, currentRun);
  }

  return maxRun;
}

/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} hBars
 * @param {number[]} vBars
 * @returns {number}
 */
function maximizeSquareHoleArea(n, m, hBars, vBars) {
  const maxVerticalRun = getLongestConsecutiveRun(hBars);
  const maxHorizontalRun = getLongestConsecutiveRun(vBars);
  const squareSide = Math.min(maxVerticalRun, maxHorizontalRun) + 1;

  return squareSide ** 2;
}
console.log({ maximizeSquareHoleArea: maximizeSquareHoleArea(1, 1, [2], [2]) });

/**
 * @param {number[]} fences
 * @param {number} border
 * @returns {Set<number>}
 */
function getEdges(fences, border) {
  const set = new Set();
  const list = [...fences];

  list.push(1);
  list.push(border);
  list.sort((a, b) => a - b);

  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      set.add(list[j] - list[i]);
    }
  }

  return set;
}

/**
 * @param {number} m
 * @param {number} n
 * @param {number[]} hFences
 * @param {number[]} vFences
 * @returns {number}
 */
function maximizeSquareArea(m, n, hFences, vFences) {
  const MOD = 1000000007;

  const hEdges = getEdges(hFences, m);
  const vEdges = getEdges(vFences, n);

  let res = 0;

  for (const edge of hEdges) {
    if (vEdges.has(edge)) res = Math.max(res, edge);
  }

  if (res === 0) return -1;
  return Number((BigInt(res) * BigInt(res)) % BigInt(MOD));
}
console.log({ maximizeSquareArea: maximizeSquareArea(4, 3, [2, 3], [2]) });

/**
 * @param {number[][]} bottomLeft
 * @param {number[][]} topRight
 * @returns {number}
 */
function largestSquareArea(bottomLeft, topRight) {
  const n = bottomLeft.length;
  let maxSide = 0;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const w =
        Math.min(topRight[i][0], topRight[j][0]) -
        Math.max(bottomLeft[i][0], bottomLeft[j][0]);
      const h =
        Math.min(topRight[i][1], topRight[j][1]) -
        Math.max(bottomLeft[i][1], bottomLeft[j][1]);

      maxSide = Math.max(maxSide, Math.min(w, h));
    }
  }

  return maxSide * maxSide;
}
console.log({
  largestSquareArea: largestSquareArea(
    [
      [1, 1],
      [2, 2],
      [3, 1],
    ],
    [
      [3, 3],
      [4, 4],
      [6, 6],
    ],
  ),
});

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function largestMagicSquare(grid) {
  const m = grid.length,
    n = grid[0].length;

  const rowSum = Array.from({ length: m }, () => new Array(n));
  for (let i = 0; i < m; i++) {
    rowSum[i][0] = grid[i][0];
    for (let j = 1; j < n; j++) {
      rowSum[i][j] = rowSum[i][j - 1] + grid[i][j];
    }
  }

  const colSum = Array.from({ length: m }, () => new Array(n));
  for (let j = 0; j < n; j++) {
    colSum[0][j] = grid[0][j];
    for (let i = 1; i < m; i++) {
      colSum[i][j] = colSum[i - 1][j] + grid[i][j];
    }
  }

  for (let edge = Math.min(m, n); edge >= 2; --edge) {
    for (let i = 0; i + edge <= m; ++i) {
      for (let j = 0; j + edge <= n; ++j) {
        const stdSum = rowSum[i][j + edge - 1] - (j > 0 ? rowSum[i][j - 1] : 0);
        let check = true;

        for (let ii = i + 1; ii < i + edge; ++ii) {
          const sum =
            rowSum[ii][j + edge - 1] - (j > 0 ? rowSum[ii][j - 1] : 0);

          if (sum !== stdSum) {
            check = false;
            break;
          }
        }

        if (!check) continue;

        for (let jj = j; jj < j + edge; ++jj) {
          const sum =
            colSum[i + edge - 1][jj] - (i > 0 ? colSum[i - 1][jj] : 0);

          if (sum !== stdSum) {
            check = false;
            break;
          }
        }

        if (!check) continue;

        let d1 = 0,
          d2 = 0;

        for (let k = 0; k < edge; ++k) {
          d1 += grid[i + k][j + k];
          d2 += grid[i + k][j + edge - 1 - k];
        }

        if (d1 === stdSum && d2 === stdSum) return edge;
      }
    }
  }

  return 1;
}
console.log({
  largestMagicSquare: largestMagicSquare([
    [5, 1, 3, 1],
    [9, 3, 3, 1],
    [1, 3, 3, 8],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function applyOperations(nums) {
  let write = 0;

  for (let i = 0; i < nums.length; i++) {
    if (i < nums.length - 1 && nums[i] === nums[i + 1]) {
      nums[i] *= 2;
      nums[i + 1] = 0;
    }

    if (nums[i] !== 0) {
      nums[write++] = nums[i];
    }
  }

  while (write < nums.length) {
    nums[write++] = 0;
  }

  return nums;
}
console.log({ applyOperations: applyOperations([0, 1]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function minBitwiseArray(nums) {
  const result = [];

  for (const num of nums) {
    if (num === 2) {
      result.push(-1);
    } else {
      let trailingOnes = 0;
      let temp = num;

      while (temp) {
        if (temp & 1) trailingOnes++;
        else break;
        temp >>= 1;
      }

      const minValue = num - 2 ** (trailingOnes - 1);
      result.push(minValue);
    }
  }

  return result;
}
console.log({ minBitwiseArray: minBitwiseArray([2, 3, 5, 7]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function minBitwiseArray(nums) {
  for (let i = 0; i < nums.length; i++) {
    let x = nums[i],
      res = -1,
      d = 1;

    while ((x & d) !== 0) {
      res = x - d;
      d <<= 1;
    }

    nums[i] = res;
  }

  return nums;
}
console.log({ minBitwiseArray: minBitwiseArray([2, 3, 5, 7]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumPairRemoval(nums) {
  let count = 0;

  while (nums.length > 1) {
    let isAscending = true;
    let minSum = Infinity;
    let targetIndex = -1;

    for (let i = 0; i < nums.length - 1; i++) {
      const sum = nums[i] + nums[i + 1];

      if (nums[i] > nums[i + 1]) isAscending = false;

      if (sum < minSum) {
        minSum = sum;
        targetIndex = i;
      }
    }

    if (isAscending) break;

    count++;
    nums[targetIndex] = minSum;
    nums.splice(targetIndex + 1, 1);
  }

  return count;
}
console.log({ minimumPairRemoval: minimumPairRemoval([5, 2, 3, 1]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function resultArray(nums) {
  const arr1 = [nums[0]],
    arr2 = [nums[1]];
  let count = 2;

  while (count < nums.length) {
    if (arr1[arr1.length - 1] > arr2[arr2.length - 1]) arr1.push(nums[count]);
    else arr2.push(nums[count]);
    count++;
  }

  return [...arr1, ...arr2];
}
console.log({ resultArray: resultArray([2, 1, 3]) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function hasTrailingZeros(nums) {
  let count = 0;

  for (const num of nums) {
    count += num % 2 === 0 ? 1 : 0;
  }

  return count >= 2;
}
console.log({ hasTrailingZeros: hasTrailingZeros([1, 2, 3, 4, 5]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function minimumDifference(nums, k) {
  nums.sort((a, b) => a - b);

  let min = Infinity;

  for (let i = 0; i < nums.length - k + 1; i++) {
    min = Math.min(min, nums[i + k - 1] - nums[i]);
  }

  return min;
}
console.log({ minimumDifference: minimumDifference([90], 1) });

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function reversePrefix(s, k) {
  const chars = s.split('');
  let start = 0,
    end = k - 1;

  while (start < end) {
    [chars[start++], chars[end--]] = [chars[end], chars[start]];
  }

  return chars.join('');
}
console.log({ reversePrefix: reversePrefix('abcd', 2) });

/**
 * @param {number} n
 * @returns {number}
 */
function mirrorDistance(n) {
  let reversedNumber = 0,
    originalNum = n;

  while (n) {
    const digit = n % 10;
    reversedNumber = reversedNumber * 10 + digit;
    n = Math.floor(n / 10);
  }

  return Math.abs(reversedNumber - originalNum);
}
console.log({ mirrorDistance: mirrorDistance(25) });

/**
 * @param {number} num1
 * @param {number} num2
 * @param {number} num3
 * @returns {number}
 */
function generateKey(num1, num2, num3) {
  let result = 0;
  const places = [1000, 100, 10, 1];

  for (let i = 0; i < 4; i++) {
    const digit1 = Math.floor(num1 / places[i]) % 10;
    const digit2 = Math.floor(num2 / places[i]) % 10;
    const digit3 = Math.floor(num3 / places[i]) % 10;

    result = result * 10 + Math.min(digit1, digit2, digit3);
  }

  return result;
}
console.log({ generateKey: generateKey(1, 2, 3) });

/**
 * @param {number} n
 * @returns {number}
 */
function removeZeros(n) {
  let result = 0,
    multiplier = 1;

  while (n > 0) {
    const digit = n % 10;
    if (digit > 0) result += digit * multiplier;
    n = Math.floor(n / 10);
    if (digit > 0) multiplier *= 10;
  }

  return result;
}
console.log({ removeZeros: removeZeros(1020030) });

/**
 * @param {number} weights
 * @param {number} days
 * @returns {number}
 */
function shipWithinDays(weights, days) {
  /**
   * @param {number} capacity
   * @returns {number}
   */
  function requiredDays(capacity) {
    let daysNeeded = 1,
      currentLoad = 0;

    for (const w of weights) {
      if (currentLoad + w > capacity) {
        daysNeeded++;
        currentLoad = 0;
      }

      currentLoad += w;
    }

    return daysNeeded;
  }

  const maxWeight = Math.max(...weights);
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let lo = maxWeight,
    hi = totalWeight;

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (requiredDays(mid) > days) lo = mid + 1;
    else hi = mid;
  }

  return lo;
}
console.log({ shipWithinDays: shipWithinDays([1, 2, 3, 1, 1], 4) });

/**
 * @param {string} s
 * @returns {string}
 */
function makeSmallestPalindrome(s) {
  const letters = s.split('');
  let start = 0,
    end = letters.length - 1;

  while (start < end) {
    const leftChar = letters[start];
    const rightChar = letters[end];

    if (leftChar > rightChar) letters[start] = rightChar;
    else if (rightChar > leftChar) letters[end] = leftChar;

    start++;
    end--;
  }

  return letters.join('');
}
console.log({ makeSmallestPalindrome: makeSmallestPalindrome('egcfe') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minStartValue(nums) {
  let sum = 0,
    minValue = 0;

  for (const num of nums) {
    sum += num;
    minValue = Math.min(minValue, sum);
  }

  return 1 - minValue;
}
console.log({ minStartValue: minStartValue([-3, 2, -3, 4, 2]) });

/**
 * @param {string} answerKey
 * @param {number} k
 * @returns {number}
 */
function maxConsecutiveAnswers(answerKey, k) {
  const charCount = new Map();
  let maxCount = 0,
    left = 0,
    res = 0;

  for (let right = 0; right < answerKey.length; right++) {
    const char = answerKey[right];
    charCount.set(char, (charCount.get(char) || 0) + 1);
    maxCount = Math.max(maxCount, charCount.get(char));

    while (right - left + 1 - maxCount > k) {
      const char = answerKey[left];
      charCount.set(char, charCount.get(char) - 1);
      left++;
    }

    res = Math.max(res, right - left + 1);
  }

  return res;
}
console.log({ maxConsecutiveAnswers: maxConsecutiveAnswers('TTFF', 2) });

/**
 * @param {string} s
 * @returns {boolean}
 */
function scoreBalance(s) {
  let prefixSum = 0;

  for (const char of s) {
    prefixSum += char.charCodeAt(0) - 96;
  }

  let suffixSum = 0;

  for (let idx = s.length - 1; idx > 0; idx--) {
    const score = s[idx].charCodeAt(0) - 96;
    suffixSum += score;
    prefixSum -= score;
    if (suffixSum === prefixSum) return true;
  }

  return false;
}
console.log({ scoreBalance: scoreBalance('adcb') });

/**
 * @param {string[]} letters
 * @param {string} target
 * @returns {string}
 */
function nextGreatestLetter(letters, target) {
  let left = 0;
  let right = letters.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (letters[mid] <= target) left = mid + 1;
    else right = mid - 1;
  }

  return letters[left % letters.length];
}
console.log({ nextGreatestLetter: nextGreatestLetter(['c', 'f', 'j'], 'a') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumCost(nums) {
  let smallest = 50,
    secondSmallest = 50;

  for (let i = 1; i < nums.length; i++) {
    const value = nums[i];

    if (value < smallest) {
      secondSmallest = smallest;
      smallest = value;
    } else if (value < secondSmallest) secondSmallest = value;
  }

  return nums[0] + smallest + secondSmallest;
}
console.log({ minimumCost: minimumCost([1, 2, 3, 12]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function sortEvenOdd(nums) {
  const evens = [];
  const odds = [];

  for (let i = 0; i < nums.length; i++) {
    (i % 2 === 0 ? evens : odds).push(nums[i]);
  }

  evens.sort((a, b) => a - b);
  odds.sort((a, b) => b - a);

  const result = [];
  const maxLen = Math.max(evens.length, odds.length);

  for (let i = 0; i < maxLen; i++) {
    if (i < evens.length) result.push(evens[i]);
    if (i < odds.length) result.push(odds[i]);
  }

  return result;
}
console.log({ sortEvenOdd: sortEvenOdd([4, 1, 2, 3]) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function isTrionic(nums) {
  const n = nums.length;
  let i = 1;

  while (i < n && nums[i - 1] < nums[i]) {
    i++;
  }

  const p = i - 1;

  while (i < n && nums[i - 1] > nums[i]) {
    i++;
  }

  const q = i - 1;

  while (i < n && nums[i - 1] < nums[i]) {
    i++;
  }

  const flag = i - 1;

  return p !== 0 && q !== p && flag === n - 1 && flag !== q;
}
console.log({ isTrionic: isTrionic([1, 3, 5, 4, 2, 6]) });

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function findChampion(grid) {
  let candidate = 0;
  const n = grid.length;

  for (let i = 1; i < n; i++) {
    if (grid[candidate][i] === 0) candidate = i;
  }

  for (let i = 0; i < n; i++) {
    if (i !== candidate && grid[candidate][i] === 0) return -1;
  }

  return candidate;
}
console.log({
  findChampion: findChampion([
    [0, 1],
    [0, 0],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function constructTransformedArray(nums) {
  const n = nums.length;
  const result = new Array(n);

  for (let idx = 0; idx < n; idx++) {
    const num = nums[idx];

    if (num === 0) {
      result[idx] = 0;
      continue;
    }

    let newIndex = (idx + num) % n;
    if (newIndex < 0) newIndex += n;

    result[idx] = nums[newIndex];
  }

  return result;
}
console.log({
  constructTransformedArray: constructTransformedArray([3, -2, 1, 1]),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function minRemoval(nums, k) {
  const n = nums.length;
  nums.sort((a, b) => a - b);

  let ans = n,
    right = 0;

  for (let left = 0; left < n; left++) {
    while (right < n && nums[right] <= nums[left] * k) {
      right++;
    }
    ans = Math.min(ans, n - (right - left));
  }

  return ans;
}
console.log({ minRemoval: minRemoval([2, 1, 5], 2) });

/**
 * @param {string} s
 * @returns {number}
 */
function minimumDeletions(s) {
  const n = s.length;
  let minDeletions = 0,
    bCount = 0;

  for (let i = 0; i < n; i++) {
    if (s[i] === 'b') bCount++;
    else minDeletions = Math.min(minDeletions + 1, bCount);
  }

  return minDeletions;
}
console.log({ minimumDeletions: minimumDeletions('aababbab') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function longestBalanced(nums) {
  let maxLength = 0;

  for (let start = 0; start < nums.length; start++) {
    const seenOdd = new Set();
    const seenEven = new Set();

    for (let end = start; end < nums.length; end++) {
      const set = nums[end] & 1 ? seenOdd : seenEven;
      set.add(nums[end]);

      if (seenOdd.size === seenEven.size)
        maxLength = Math.max(maxLength, end - start + 1);
    }
  }

  return maxLength;
}
console.log({ longestBalanced: longestBalanced([2, 5, 4, 3]) });

/**
 * @param {number[][]} grid
 * @param {number} x
 * @param {number} y
 * @param {number} k
 * @returns {number[][]}
 */
function reverseSubmatrix(grid, x, y, k) {
  for (let col = y; col < y + k; col++) {
    let start = x,
      end = x + k - 1;

    while (start <= end) {
      const temp = grid[start][col];
      grid[start][col] = grid[end][col];
      grid[end][col] = temp;
      start++;
      end--;
    }
  }

  return grid;
}
console.log({
  reverseSubmatrix: reverseSubmatrix(
    [
      [3, 4, 2, 3],
      [2, 3, 4, 2],
    ],
    0,
    2,
    2,
  ),
});

/**
 * @param {string} s
 * @returns {number}
 */
function longestBalanced(s) {
  let maxLength = 0;

  for (let i = 0; i < s.length; i++) {
    const charCount = new Array(26).fill(0);
    let distinctCount = 0;

    for (let j = i; j < s.length; j++) {
      const idx = s[j].charCodeAt(0) - 97;
      charCount[idx]++;
      if (charCount[idx] === 1) distinctCount++;

      const length = j - i + 1;

      if (length % distinctCount !== 0) continue;

      const target = length / distinctCount;
      let balanced = true;

      for (const count of charCount) {
        if (count !== 0 && count !== target) {
          balanced = false;
          break;
        }
      }

      if (balanced) maxLength = Math.max(maxLength, length);
    }
  }

  return maxLength;
}
console.log({ longestBalanced: longestBalanced('abbac') });

/**
 * @param {number} n
 * @returns {number}
 */
function alternateDigitSum(n) {
  let sum = 0,
    sign = 1,
    temp = n,
    digits = 0;

  while (temp > 0) {
    temp = Math.floor(temp / 10);
    digits++;
  }

  if (digits % 2 === 0) sign = -1;

  while (n > 0) {
    const digit = n % 10;
    sum += sign * digit;
    sign *= -1;
    n = Math.floor(n / 10);
  }

  return sum;
}
console.log({ alternateDigitSum: alternateDigitSum(521) });

/**
 * @param {number} n
 * @param {number} k
 * @returns {number}
 */
function sumBase(n, k) {
  let result = 0;

  while (n) {
    result += n % k;
    n = Math.floor(n / k);
  }

  return result;
}
console.log({ sumBase: sumBase(34, 6) });

/**
 * @param {number} n
 * @returns {number}
 */
function reverseBits(n) {
  let result = 0;

  for (let idx = 0; idx < 32; idx++) {
    const digit = n & 1;
    result = (result << 1) + digit;
    n >>= 1;
  }

  return result;
}
console.log({ reverseBits: reverseBits(43261596) });

/**
 * @param {number} turnedOn
 * @returns {string[]}
 */
function readBinaryWatch(turnedOn) {
  const ans = [];

  for (let h = 0; h < 12; h++) {
    for (let m = 0; m < 60; m++) {
      const hourBits = h.toString(2).split('0').join('').length;
      const minuteBits = m.toString(2).split('0').join('').length;

      if (hourBits + minuteBits === turnedOn) {
        ans.push(h + ':' + (m < 10 ? '0' : '') + m);
      }
    }
  }

  return ans;
}
console.log({ readBinaryWatch: readBinaryWatch(1) });

/**
 * @param {number} n
 * @returns {boolean}
 */
function hasAlternatingBits(n) {
  let prev = -1;

  while (n > 0) {
    const curr = n & 1;
    if (prev === curr) return false;
    prev = curr;
    n >>= 1;
  }

  return true;
}
console.log({ hasAlternatingBits: hasAlternatingBits(5) });

/**
 * @param {string} s
 * @returns {number}
 */
function countBinarySubstrings(s) {
  let ans = 0,
    prev = 0,
    cur = 1;

  for (let i = 1; i < s.length; i++) {
    if (s[i - 1] !== s[i]) {
      ans += Math.min(prev, cur);
      prev = cur;
      cur = 1;
    } else {
      cur++;
    }
  }

  return ans + Math.min(prev, cur);
}
console.log({ countBinarySubstrings: countBinarySubstrings('00110011') });

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @returns {number[]}
 */
function answerQueries(nums, queries) {
  nums.sort((a, b) => a - b);

  const prefixSums = [];

  for (const num of nums) {
    prefixSums.push((prefixSums[prefixSums.length - 1] || 0) + num);
  }

  return queries.map((query) => {
    let left = 0,
      right = prefixSums.length - 1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (prefixSums[mid] > query) right = mid - 1;
      else left = mid + 1;
    }

    return left;
  });
}
console.log({ answerQueries: answerQueries([4, 5, 2, 1], [3, 10, 21]) });

/**
 * @param {number} num
 * @returns {boolean}
 */
function hasPrimeSetBits(num) {
  const primeBitCounts = new Set([2, 3, 5, 7, 11, 13, 17, 19]);
  let setBitCount = 0;

  while (num) {
    if (num & 1) setBitCount++;
    num >>= 1;
  }

  return primeBitCounts.has(setBitCount);
}

/**
 * @param {number} left
 * @param {number} right
 * @returns {number}
 */
function countPrimeSetBits(left, right) {
  let totalWithPrimeBits = 0;

  for (let current = left; current <= right; current++) {
    if (hasPrimeSetBits(current)) totalWithPrimeBits++;
  }

  return totalWithPrimeBits;
}
console.log({ countPrimeSetBits: countPrimeSetBits(6, 10) });

/**
 * @param {number} n
 * @returns {number}
 */
function binaryGap(n) {
  let currentIdx = 0,
    lastOneIdx = -1,
    maxGap = 0;

  while (n) {
    if (n & 1) {
      if (lastOneIdx !== -1) {
        const gap = currentIdx - lastOneIdx;
        maxGap = Math.max(maxGap, gap);
      }

      lastOneIdx = currentIdx;
    }

    n >>= 1;
    currentIdx++;
  }

  return maxGap;
}
console.log({ binaryGap: binaryGap(22) });

/**
 * @param {number[]} aliceSizes
 * @param {number[]} bobSizes
 * @returns {number[]}
 */
function fairCandySwap(aliceSizes, bobSizes) {
  const totalAlice = aliceSizes.reduce((sum, candy) => sum + candy, 0);
  const totalBob = bobSizes.reduce((sum, candy) => sum + candy, 0);
  const delta = (totalAlice - totalBob) / 2;
  const bobSet = new Set(bobSizes);

  for (const aliceCandy of aliceSizes) {
    const bobTarget = aliceCandy - delta;
    if (bobSet.has(bobTarget)) return [aliceCandy, bobTarget];
  }
}
console.log({ fairCandySwap: fairCandySwap([2], [1, 3]) });

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function sumRootToLeaf(root) {
  /**
   * @param {TreeNode | null} node
   * @param {number} currentValue
   * @returns {number}
   */
  function dfs(node, currentValue) {
    if (!node) return 0;

    const newValue = currentValue * 2 + node.val;

    if (!node.left && !node.right) return newValue;

    const leftSum = dfs(node.left, newValue);
    const rightSum = dfs(node.right, newValue);
    return leftSum + rightSum;
  }

  return dfs(root, 0);
}

/**
 * @param {number} n
 * @returns {number}
 */
function concatenatedBinary(n) {
  const MOD = 1_000_000_007;
  let result = 0,
    bitCount = 0;

  for (let num = 1; num <= n; num++) {
    if (isPowerOfTwo(num)) bitCount++;
    result = (result * 2 ** bitCount + num) % MOD;
  }

  return result;
}
console.log({ concatenatedBinary: concatenatedBinary(12) });

/**
 * @param {string} n
 * @returns {number}
 */
function minPartitions(n) {
  let maxNum = 0;

  for (const char of n) {
    maxNum = Math.max(maxNum, +char);
  }

  return maxNum;
}
console.log({ minPartitions: minPartitions('32') });

/**
 * @param {number} n
 * @returns {number}
 */
function minimumFlips(n) {
  if (n === 0) return 0;

  const k = 32 - Math.clz32(n);
  let flips = 0,
    leftMask = 1 << (k - 1),
    rightMask = 1;

  while (leftMask > rightMask) {
    const leftBit = n & leftMask ? 1 : 0;
    const rightBit = n & rightMask ? 1 : 0;

    if (leftBit !== rightBit) flips += 2;

    leftMask >>= 1;
    rightMask <<= 1;
  }

  return flips;
}
console.log({ minimumFlips: minimumFlips(7) });

/**
 * @param {number} x
 * @param {number} y
 * @returns {number}
 */
function hammingDistance(x, y) {
  let updatedNum = x ^ y,
    result = 0;

  while (updatedNum) {
    result += updatedNum & 1;
    updatedNum >>= 1;
  }

  return result;
}
console.log({ hammingDistance: hammingDistance(1, 4) });

/**
 * @param {string} s
 * @returns {boolean}
 */
function checkOnesSegment(s) {
  for (let idx = 1; idx < s.length; idx++) {
    if (s[idx - 1] === '0' && s[idx] === '1') return false;
  }

  return true;
}
console.log({ checkOnesSegment: checkOnesSegment('1001') });

/**
 * @param {number[]} bulbs
 * @returns {number[]}
 */
function toggleLightBulbs(bulbs) {
  const state = new Uint8Array(101);

  for (const bulb of bulbs) {
    state[bulb] ^= 1;
  }

  const res = [];

  for (let i = 1; i <= 100; i++) {
    if (state[i]) res.push(i);
  }

  return res;
}
console.log({ toggleLightBulbs: toggleLightBulbs([10, 30, 20, 10]) });

/**
 * @param {string} s
 * @returns {number}
 */
function residuePrefixes(s) {
  let count = 0;
  const seen = new Set();

  for (let i = 0; i < s.length; i++) {
    seen.add(s[i]);
    if (seen.size === (i + 1) % 3) count++;
  }

  return count;
}
console.log({ residuePrefixes: residuePrefixes('abc') });

/**
 * @param {string} s
 * @returns {string}
 */
function majorityFrequencyGroup(s) {
  const charFrequency = new Map();

  for (const ch of s) {
    charFrequency.set(ch, (charFrequency.get(ch) ?? 0) + 1);
  }

  const frequencyGroups = new Map();
  let largestGroupSize = 0,
    selectedFrequency = 0;

  for (const [char, frequency] of charFrequency) {
    const group = frequencyGroups.get(frequency) ?? [];
    group.push(char);
    frequencyGroups.set(frequency, group);

    if (
      group.length > largestGroupSize ||
      (group.length === largestGroupSize && frequency > selectedFrequency)
    ) {
      largestGroupSize = group.length;
      selectedFrequency = frequency;
    }
  }

  return frequencyGroups.get(selectedFrequency).join('');
}
console.log({
  majorityFrequencyGroup: majorityFrequencyGroup('aaabbbccdddde'),
});

/**
 * @param {string} s
 * @returns {boolean}
 */
function isSubstringPresent(s) {
  const seenPairs = new Set();

  for (let i = 0; i < s.length - 1; i++) {
    const pair = `${s[i]}${s[i + 1]}`;
    const reversedPair = `${s[i + 1]}${s[i]}`;

    if (pair === reversedPair || seenPairs.has(reversedPair)) return true;

    seenPairs.add(pair);
  }

  return false;
}
console.log({ isSubstringPresent: isSubstringPresent('leetcode') });

/**
 * @param {string} word
 * @returns {number}
 */
function numberOfSpecialChars(word) {
  const seen = new Set();
  const counted = new Set();

  for (const char of word) {
    const lower = char.toLowerCase();
    const upper = char.toUpperCase();

    if (
      (char === lower && seen.has(upper)) ||
      (char === upper && seen.has(lower))
    ) {
      counted.add(lower);
    }

    seen.add(char);
  }

  return counted.size;
}
console.log({ numberOfSpecialChars: numberOfSpecialChars('aaAbcBC') });

/**
 * @param {string} word
 * @returns {boolean}
 */
function equalFrequency(word) {
  const letterCounts = new Uint8Array(26).fill(0);

  for (const char of word) {
    const index = char.charCodeAt(0) - 97;
    letterCounts[index]++;
  }

  for (let i = 0; i < letterCounts.length; i++) {
    if (letterCounts[i] === 0) continue;
    letterCounts[i]--;

    let minFreq = 101,
      maxFreq = 0;

    for (const freq of letterCounts) {
      if (freq === 0) continue;
      minFreq = Math.min(minFreq, freq);
      maxFreq = Math.max(maxFreq, freq);
    }

    if (minFreq === maxFreq) return true;

    letterCounts[i]++;
  }

  return false;
}
console.log({ equalFrequency: equalFrequency('abcc') });

/**
 * @param {string} s
 * @returns {number}
 */
function maxDistinct(s) {
  return new Set(s).size;
}
console.log({ maxDistinct: maxDistinct('abab') });

/**
 * @param {string[]} words
 * @param {number[]} weights
 * @returns {string}
 */
function mapWordWeights(words, weights) {
  const encodedChars = [];

  for (const word of words) {
    let totalWeight = 0;

    for (const letter of word) {
      const letterIndex = letter.charCodeAt(0) - 'a'.charCodeAt(0);
      totalWeight += weights[letterIndex];
    }

    const normalizedWeight = totalWeight % 26;
    const encodedChar = String.fromCharCode(
      'z'.charCodeAt(0) - normalizedWeight,
    );

    encodedChars.push(encodedChar);
  }

  return encodedChars.join('');
}
console.log({
  mapWordWeights: mapWordWeights(
    ['abcd'],
    [
      7, 5, 3, 4, 3, 5, 4, 9, 4, 2, 2, 7, 10, 2, 5, 10, 6, 1, 2, 2, 4, 1, 3, 4,
      4, 5,
    ],
  ),
});

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function projectionArea(grid) {
  let totalArea = 0;

  for (let i = 0; i < grid.length; i++) {
    let rowMax = 0,
      colMax = 0;

    for (let j = 0; j < grid.length; j++) {
      if (grid[i][j] > 0) totalArea++;
      rowMax = Math.max(rowMax, grid[i][j]);
      colMax = Math.max(colMax, grid[j][i]);
    }

    totalArea += rowMax + colMax;
  }

  return totalArea;
}
console.log({ projectionArea: projectionArea([[2]]) });

/**
 * @param {number[][]} grid
 * @param {number} k
 * @returns {number}
 */
function countSubmatrices(grid, k) {
  const n = grid.length;
  const m = grid[0].length;
  const cols = new Array(m).fill(0);
  let res = 0;

  for (let i = 0; i < n; i++) {
    let rows = 0;

    for (let j = 0; j < m; j++) {
      cols[j] += grid[i][j];
      rows += cols[j];

      if (rows <= k) res++;
    }
  }

  return res;
}
console.log({
  countSubmatrices: countSubmatrices(
    [
      [7, 6, 3],
      [6, 6, 1],
    ],
    18,
  ),
});

/**
 * @param {string[][]} grid
 * @returns {number}
 */
function numberOfSubmatrices(grid) {
  const m = grid.length,
    n = grid[0].length;
  const prefixX = Array.from({ length: m }, () => Array(n).fill(0));
  const prefixY = Array.from({ length: m }, () => Array(n).fill(0));

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      prefixX[i][j] =
        (i > 0 ? prefixX[i - 1][j] : 0) +
        (j > 0 ? prefixX[i][j - 1] : 0) -
        (i > 0 && j > 0 ? prefixX[i - 1][j - 1] : 0) +
        (grid[i][j] === 'X' ? 1 : 0);

      prefixY[i][j] =
        (i > 0 ? prefixY[i - 1][j] : 0) +
        (j > 0 ? prefixY[i][j - 1] : 0) -
        (i > 0 && j > 0 ? prefixY[i - 1][j - 1] : 0) +
        (grid[i][j] === 'Y' ? 1 : 0);
    }
  }

  let count = 0;

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (prefixX[i][j] === prefixY[i][j] && prefixX[i][j] > 0) count++;
    }
  }

  return count;
}
console.log({
  numberOfSubmatrices: numberOfSubmatrices([
    ['X', 'Y', '.'],
    ['Y', '.', '.'],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function firstUniqueEven(nums) {
  const numCount = new Array(101).fill(0);

  for (const num of nums) {
    if (num % 2 === 0) numCount[num]++;
  }

  for (const num of nums) {
    if (numCount[num] === 1) return num;
  }

  return -1;
}
console.log({ firstUniqueEven: firstUniqueEven([3, 4, 2, 5, 4, 6]) });

/**
 * @param {number[][]} mat
 */
function rotateMatrix(mat) {
  const n = mat.length;

  for (let i = 0; i < Math.floor(n / 2); i++) {
    for (let j = i; j < n - 1 - i; j++) {
      const temp = mat[i][j];
      mat[i][j] = mat[n - 1 - j][i];
      mat[n - 1 - j][i] = mat[n - 1 - i][n - 1 - j];
      mat[n - 1 - i][n - 1 - j] = mat[j][n - 1 - i];
      mat[j][n - 1 - i] = temp;
    }
  }
}

/**
 * @param {number[][]} mat
 * @param {number[][]} target
 * @returns {boolean}
 */
function matricesAreEqual(mat, target) {
  for (let row = 0; row < mat.length; row++) {
    for (let col = 0; col < mat[row].length; col++) {
      if (mat[row][col] !== target[row][col]) return false;
    }
  }

  return true;
}

/**
 * @param {number[][]} mat
 * @param {number[][]} target
 * @returns {boolean}
 */
function findRotation(mat, target) {
  for (let i = 0; i < 4; i++) {
    if (matricesAreEqual(mat, target)) return true;
    rotateMatrix(mat);
  }

  return false;
}
console.log({
  findRotation: findRotation(
    [
      [0, 1],
      [1, 0],
    ],
    [
      [1, 0],
      [0, 1],
    ],
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximizeExpressionOfThree(nums) {
  let minNum = 100,
    firstNum = -100,
    secondNum = -100;

  for (const num of nums) {
    minNum = Math.min(num, minNum);

    if (num > firstNum) {
      secondNum = firstNum;
      firstNum = num;
    } else if (num > secondNum) secondNum = num;
  }

  return firstNum + secondNum - minNum;
}
console.log({
  maximizeExpressionOfThree: maximizeExpressionOfThree([1, 4, 2, 5]),
});

/**
 * @param {number[][]} grid
 * @returns {number[][]}
 */
function constructProductMatrix(grid) {
  const MOD = 12345;
  const n = grid.length,
    m = grid[0].length;
  const p = Array.from({ length: n }, () => new Array(m).fill(0));

  let suffix = 1;

  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      p[i][j] = suffix;
      suffix = (suffix * grid[i][j]) % MOD;
    }
  }

  let prefix = 1;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      p[i][j] = (p[i][j] * prefix) % MOD;
      prefix = (prefix * grid[i][j]) % MOD;
    }
  }

  return p;
}
console.log({
  constructProductMatrix: constructProductMatrix([
    [1, 2],
    [3, 4],
  ]),
});

/**
 * @param {number[][]} grid
 * @returns {boolean}
 */
function canPartitionGrid(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let total = 0;

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      total += grid[i][j];
    }
  }

  if (total % 2 !== 0) return false;

  const target = total / 2;
  let curr = 0;

  for (let i = 0; i < m - 1; i++) {
    for (let j = 0; j < n; j++) {
      curr += grid[i][j];
    }

    if (curr === target) return true;
  }

  curr = 0;

  for (let j = 0; j < n - 1; j++) {
    for (let i = 0; i < m; i++) {
      curr += grid[i][j];
    }

    if (curr === target) return true;
  }

  return false;
}
console.log({
  canPartitionGrid: canPartitionGrid([
    [1, 4],
    [2, 3],
  ]),
});

/**
 * @param {number[]} nums1
 * @returns {boolean}
 */
function uniformArray(nums1) {
  return true;
}
console.log({ uniformArray: uniformArray([2, 3]) });

/**
 * @param {number[][]} mat
 * @param {number} k
 * @returns {boolean}
 */
function areSimilar(mat, k) {
  const m = mat.length;
  const n = mat[0].length;
  k %= n;

  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      if (mat[row][col] !== mat[row][(col + k) % n]) {
        return false;
      }
    }
  }

  return true;
}
console.log({
  areSimilar: areSimilar(
    [
      [2, 2],
      [2, 2],
    ],
    3,
  ),
});

/**
 * @param {number[]} capacity
 * @param {number} itemSize
 * @returns {number}
 */
function minimumIndex(capacity, itemSize) {
  let bestIndex = -1,
    smallestValidCapacity = 101;

  for (let idx = 0; idx < capacity.length; idx++) {
    const boxCapacity = capacity[idx];

    if (boxCapacity >= itemSize) {
      if (smallestValidCapacity > boxCapacity) {
        smallestValidCapacity = boxCapacity;
        bestIndex = idx;
      }
    }
  }

  return bestIndex;
}
console.log({ minimumIndex: minimumIndex([4], 5) });

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function minimumOperations(grid) {
  let count = 0;

  for (let col = 0; col < grid[0].length; col++) {
    let prev = grid[0][col];

    for (let row = 1; row < grid.length; row++) {
      const curr = grid[row][col];

      if (prev >= curr) count += prev - curr + 1;
      prev = Math.max(prev + 1, curr);
    }
  }

  return count;
}
console.log({
  minimumOperations: minimumOperations([
    [3, 2],
    [1, 3],
    [3, 4],
    [0, 1],
  ]),
});

/**
 * @param {string} s1
 * @param {string} s2
 * @returns {boolean}
 */
function canBeEqual(s1, s2) {
  const freq = Array.from({ length: 2 }, () => Array(26).fill(0));

  for (let i = 0; i < s1.length; i++) {
    const row = i % 2;
    freq[row][s1[i].charCodeAt(0) - 97]++;
    freq[row][s2[i].charCodeAt(0) - 97]--;
  }

  return freq.every((group) => group.every((count) => count === 0));
}
console.log({ canBeEqual: canBeEqual('abcd', 'cdab') });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function isPossibleToSplit(nums) {
  const frequency = new Map();

  for (const value of nums) {
    const count = (frequency.get(value) ?? 0) + 1;
    if (count > 2) return false;
    frequency.set(value, count);
  }

  return true;
}
console.log({ isPossibleToSplit: isPossibleToSplit([1, 1, 2, 2, 3, 4]) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function minDistinctFreqPair(nums) {
  if (nums.length < 3) return [-1, -1];

  const frequency = new Array(101).fill(0);
  let minNum = 101;

  for (const num of nums) {
    minNum = Math.min(minNum, num);
    frequency[num]++;
  }

  for (let i = 1; i < 101; i++) {
    if (frequency[i] !== 0 && frequency[minNum] !== frequency[i])
      return [minNum, i];
  }

  return [-1, -1];
}
console.log({ minDistinctFreqPair: minDistinctFreqPair([7]) });

/**
 * @param {number[][]} nums
 * @returns {number[]}
 */
function intersection(nums) {
  const numCount = new Array(1001).fill(0);

  for (const group of nums) {
    for (const num of group) {
      numCount[num]++;
    }
  }

  const result = [];

  for (let idx = 0; idx < numCount.length; idx++) {
    if (nums.length === numCount[idx]) result.push(idx);
  }

  return result;
}
console.log({
  intersection: intersection([
    [1, 2, 3],
    [4, 5, 6],
  ]),
});

/**
 * @param {string} char
 * @returns {boolean}
 */
function isLowerCaseChar(char) {
  return char >= 'a' && char <= 'z';
}

/**
 * @param {string[]} chars
 * @param {(c: string) => boolean} condition
 */
function reverseGroup(chars, condition) {
  let left = 0,
    right = chars.length - 1;

  while (left < right) {
    if (condition(chars[left]) && condition(chars[right]))
      [chars[left++], chars[right--]] = [chars[right], chars[left]];
    else if (!condition(chars[left])) left++;
    else right--;
  }
}

/**
 * @param {string} s
 * @returns {string}
 */
function reverseByType(s) {
  const chars = s.split('');

  reverseGroup(chars, isLowerCaseChar);
  reverseGroup(chars, (c) => !isLowerCaseChar(c));

  return chars.join('');
}
console.log({ reverseByType: reverseByType('z') });

/**
 * @param {string} s
 * @returns {string}
 */
function largestEven(s) {
  let lastIndex = -1;

  for (let idx = 0; idx < s.length; idx++) {
    if (s[idx] === '2') lastIndex = idx;
  }

  if (lastIndex === -1) return '';

  const result = [];

  for (let idx = 0; idx <= lastIndex; idx++) {
    result.push(s[idx]);
  }

  return result.join('');
}
console.log({ largestEven: largestEven('1') });

/**
 * @param {string} s
 * @returns {string}
 */
function trimTrailingVowels(s) {
  let lastIndex = -1;
  const vowels = new Set('aeiou');

  for (let idx = s.length - 1; idx >= 0; idx--) {
    if (vowels.has(s[idx])) lastIndex = idx;
    else break;
  }

  if (lastIndex === -1) return s;

  return s.slice(0, lastIndex);
}
console.log({ trimTrailingVowels: trimTrailingVowels('idea') });

/**
 * @param {string} time
 * @returns {number}
 */
function getTime(time) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

/**
 * @param {string} current
 * @param {string} correct
 * @returns {number}
 */
function convertTime(current, correct) {
  let diff = getTime(correct) - getTime(current);
  let count = 0;
  const steps = [60, 15, 5, 1];

  for (const step of steps) {
    const used = Math.floor(diff / step);
    count += used;
    diff -= used * step;
  }

  return count;
}
console.log({ convertTime: convertTime('11:00', '11:01') });

/**
 * @param {string} date
 * @returns {number}
 */
function getDays(date) {
  const daysBeforeMonth = [
    0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334,
  ];
  const [month, day] = date.split('-').map(Number);
  return daysBeforeMonth[month - 1] + day;
}

/**
 * @param {string} arriveAlice
 * @param {string} leaveAlice
 * @param {string} arriveBob
 * @param {string} leaveBob
 * @returns {number}
 */
function countDaysTogether(arriveAlice, leaveAlice, arriveBob, leaveBob) {
  const aliceStart = getDays(arriveAlice);
  const aliceEnd = getDays(leaveAlice);
  const bobStart = getDays(arriveBob);
  const bobEnd = getDays(leaveBob);

  const overlapStart = Math.max(aliceStart, bobStart);
  const overlapEnd = Math.min(aliceEnd, bobEnd);

  return overlapStart <= overlapEnd ? overlapEnd - overlapStart + 1 : 0;
}
console.log({
  countDaysTogether: countDaysTogether('10-01', '10-31', '11-01', '12-31'),
});

/**
 * @param {string} number
 * @returns {string}
 */
function reformatNumber(number) {
  const digits = [];

  for (const char of number) {
    if (char >= '0' && char <= '9') digits.push(char);
  }

  if (digits.length <= 3) return digits.join('');

  const result = [];
  let i = 0;

  while (i < digits.length) {
    const remaining = digits.length - i;

    if (remaining > 4) {
      result.push(digits[i], digits[i + 1], digits[i + 2], '-');
      i += 3;
    } else if (remaining === 4) {
      result.push(digits[i], digits[i + 1], '-', digits[i + 2], digits[i + 3]);
      i += 4;
    } else {
      if (remaining === 2) {
        result.push(digits[i], digits[i + 1]);
        i += 2;
      } else {
        result.push(digits[i], digits[i + 1], digits[i + 2]);
        i += 3;
      }
    }
  }

  return result.join('');
}
console.log({ reformatNumber: reformatNumber('1-2') });

class ATM {
  constructor() {
    this.notesAvailable = [20, 50, 100, 200, 500];
    this.notesCount = [0, 0, 0, 0, 0];
  }

  deposit(banknotesCount) {
    for (let i = 0; i < banknotesCount.length; i++) {
      this.notesCount[i] += banknotesCount[i];
    }
  }

  withdraw(amount) {
    const result = [0, 0, 0, 0, 0];

    for (let i = this.notesAvailable.length - 1; i >= 0; i--) {
      const denom = this.notesAvailable[i];
      const take = Math.min(Math.floor(amount / denom), this.notesCount[i]);
      result[i] = take;
      amount -= take * denom;
    }

    if (amount !== 0) return [-1];

    this.removeNotes(result);

    return result;
  }

  removeNotes(notesUsed) {
    for (let i = 0; i < this.notesCount.length; i++) {
      this.notesCount[i] -= notesUsed[i];
    }
  }
}

/**
 * @param {number} n
 * @returns {string[]}
 */
function validStrings(n) {
  const result = [];

  /**
   * @param {string} current
   * @returns {void}
   */
  function buildString(current) {
    if (current.length === n) {
      result.push(current);
      return;
    }

    const lastChar = current[current.length - 1];

    if (lastChar !== '0') buildString(current + '0');

    buildString(current + '1');
  }

  buildString('');

  return result;
}
console.log({ validStrings: validStrings(15) });

/**
 * @param {string} str
 * @returns {number[][]}
 */
function generateNodes(str) {
  const nodes = [];
  let depth = 0,
    i = 0,
    currNum = 0;

  while (i < str.length) {
    depth = 0;

    while (i < str.length && str[i] === '-') {
      depth++;
      i++;
    }

    currNum = 0;

    while (i < str.length && str[i] >= '0' && str[i] <= '9') {
      currNum = currNum * 10 + +str[i];
      i++;
    }

    nodes.push([depth, currNum]);
  }

  return nodes;
}

/**
 * @param {number[][]} nodes
 * @param {number} depth
 * @param {{ i: number;}} indexRef
 * @returns {TreeNode | null}
 */
function generateTree(nodes, depth, indexRef) {
  if (indexRef.i >= nodes.length || nodes[indexRef.i][0] !== depth) return null;

  const node = new TreeNode(nodes[indexRef.i][1]);
  indexRef.i++;
  node.left = generateTree(nodes, depth + 1, indexRef);
  node.right = generateTree(nodes, depth + 1, indexRef);

  return node;
}

/**
 * @param {string} traversal
 * @returns {TreeNode | null}
 */
function recoverFromPreorder(traversal) {
  return generateTree(generateNodes(traversal), 0, { i: 0 });
}

/**
 * @param {string} word
 * @param {Map<string, number>} availableLetters
 * @returns {boolean}
 */
function canFormWord(word, availableLetters) {
  const letterCount = new Map(availableLetters);

  for (const char of word) {
    if (!letterCount.has(char) || letterCount.get(char) <= 0) return false;
    letterCount.set(char, letterCount.get(char) - 1);
  }

  return true;
}

/**
 * @param {string[]} words
 * @param {string[]} letters
 * @param {number[]} score
 * @returns {number}
 */
function maxScoreWords(words, letters, score) {
  const letterCount = new Map();

  for (const letter of letters) {
    letterCount.set(letter, (letterCount.get(letter) || 0) + 1);
  }

  let maxScore = 0;

  /**
   * @param {number} index
   * @param {number} currentScore
   * @param {Map<string, number>} availableLetters
   * @returns {void}
   */
  function dfs(index, currentScore, availableLetters) {
    if (index === words.length) {
      maxScore = Math.max(maxScore, currentScore);
      return;
    }

    const word = words[index];

    dfs(index + 1, currentScore, availableLetters);

    if (canFormWord(word, availableLetters)) {
      const letterCount = new Map(availableLetters);

      for (const char of word) {
        letterCount.set(char, letterCount.get(char) - 1);
      }

      dfs(index + 1, currentScore + getWordScore(word, score), letterCount);
    }
  }

  dfs(0, 0, letterCount);

  return maxScore;
}

/**
 * @param {string} word
 * @param {number[]} score
 * @returns {number}
 */
function getWordScore(word, score) {
  let totalScore = 0;

  for (const char of word) {
    totalScore += score[char.charCodeAt(0) - 'a'.charCodeAt(0)];
  }

  return totalScore;
}
console.log({
  maxScoreWords: maxScoreWords(
    ['leetcode'],
    ['l', 'e', 't', 'c', 'o', 'd'],
    [
      0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0,
      0,
    ],
  ),
});

/**
 * @param {number[]} heights
 * @returns {number[]}
 */
function canSeePersonsCount(heights) {
  const size = heights.length;
  const result = new Array(size).fill(0);
  const blockers = [heights[size - 1]];

  for (let i = size - 2; i >= 0; i--) {
    const height = heights[i];
    let count = 0;

    while (blockers.length && height > blockers[blockers.length - 1]) {
      blockers.pop();
      count++;
    }

    if (blockers.length !== 0) count++;

    result[i] = count;

    blockers.push(height);
  }

  return result;
}
console.log({ canSeePersonsCount: canSeePersonsCount([5, 1, 2, 3, 10]) });

class Robot {
  constructor(width, height) {
    this.moved = false;
    this.idx = 0;
    this.pos = [];
    this.dir = [];
    this.toDir = new Map();
    this.toDir.set(0, 'East');
    this.toDir.set(1, 'North');
    this.toDir.set(2, 'West');
    this.toDir.set(3, 'South');

    for (let i = 0; i < width; ++i) {
      this.pos.push([i, 0]);
      this.dir.push(0);
    }
    for (let i = 1; i < height; ++i) {
      this.pos.push([width - 1, i]);
      this.dir.push(1);
    }
    for (let i = width - 2; i >= 0; --i) {
      this.pos.push([i, height - 1]);
      this.dir.push(2);
    }
    for (let i = height - 2; i > 0; --i) {
      this.pos.push([0, i]);
      this.dir.push(3);
    }

    this.dir[0] = 3;
  }

  step(num) {
    this.moved = true;
    this.idx = (this.idx + num) % this.pos.length;
  }

  getPos() {
    return this.pos[this.idx];
  }

  getDir() {
    if (!this.moved) return 'East';
    return this.toDir.get(this.dir[this.idx]);
  }
}

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @returns {number}
 */
function xorAfterQueries(nums, queries) {
  const MOD = 1e9 + 7;

  for (const query of queries) {
    const [l, r, k, v] = query;

    for (let i = l; i <= r; i += k) {
      nums[i] = Number((BigInt(nums[i]) * BigInt(v)) % BigInt(MOD));
    }
  }

  let res = 0;

  for (const num of nums) {
    res ^= num;
  }

  return res;
}
console.log({ xorAfterQueries: xorAfterQueries([1, 1, 1], [[0, 2, 1, 4]]) });

/**
 * @param {string} s
 * @returns {number}
 */
function firstMatchingIndex(s) {
  let start = 0,
    end = s.length - 1;

  while (start <= end) {
    if (s[start] === s[end]) return start;
    start++;
    end--;
  }

  return -1;
}
console.log({ firstMatchingIndex: firstMatchingIndex('abc') });

/**
 * @param {number} rows
 * @param {number} cols
 * @param {number} rCenter
 * @param {number} cCenter
 * @returns {number[][]}
 */
function allCellsDistOrder(rows, cols, rCenter, cCenter) {
  const result = [];
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const queue = [];
  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  queue.push([rCenter, cCenter]);
  visited[rCenter][cCenter] = true;

  while (queue.length > 0) {
    const [r, c] = queue.shift();
    result.push([r, c]);

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;

      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc]) {
        queue.push([nr, nc]);
        visited[nr][nc] = true;
      }
    }
  }

  return result;
}
console.log({ allCellsDistOrder: allCellsDistOrder(1, 2, 0, 0) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumDistance(nums) {
  if (nums.length < 3) return -1;
  const indexMap = Array.from({ length: 101 }, () => []);

  for (let i = 0; i < nums.length; i++) {
    indexMap[nums[i]].push(i);
  }

  let minDistance = Infinity;

  for (const indices of indexMap) {
    if (indices.length < 3) continue;

    for (let i = 0; i < indices.length - 2; i++) {
      minDistance = Math.min(minDistance, 2 * (indices[i + 2] - indices[i]));
    }
  }

  return minDistance !== Infinity ? minDistance : -1;
}
console.log({ minimumDistance: minimumDistance([1, 1, 2]) });

/**
 * @param {number[][]} grid
 * @returns {number[]}
 */
function findColumnWidth(grid) {
  const result = [];

  for (let col = 0; col < grid[0].length; col++) {
    let maxLength = 0;

    for (let row = 0; row < grid.length; row++) {
      let value = grid[row][col],
        digitCount = 0;

      if (value < 0) {
        digitCount++;
        value = -value;
      }

      if (value === 0) digitCount++;
      else {
        while (value) {
          digitCount++;
          value = Math.floor(value / 10);
        }
      }

      maxLength = Math.max(maxLength, digitCount);
    }

    result[col] = maxLength;
  }

  return result;
}
console.log({ findColumnWidth: findColumnWidth([[1], [22], [333]]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumDistance(nums) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    if (!map.has(nums[i])) map.set(nums[i], []);
    map.get(nums[i]).push(i);
  }

  let minDistance = Infinity;

  for (const indices of map.values()) {
    for (let i = 0; i + 2 < indices.length; i++) {
      minDistance = Math.min(minDistance, 2 * (indices[i + 2] - indices[i]));
    }
  }

  return minDistance === Infinity ? -1 : minDistance;
}
console.log({ minimumDistance: minimumDistance([3, 2, 2, 7, 4, 5, 2, 7]) });

/**
 * @param {number[][]} matrix
 * @param {number} k
 * @returns {number}
 */
function kthSmallest(matrix, k) {
  const n = matrix.length;
  let low = matrix[0][0],
    high = matrix[n - 1][n - 1];

  /**
   * @param {number} target
   * @returns {number}
   */
  function countLessEqual(target) {
    let count = 0,
      row = n - 1,
      col = 0;

    while (row >= 0 && col < n) {
      if (matrix[row][col] <= target) {
        count += row + 1;
        col++;
      } else row--;
    }

    return count;
  }

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);

    if (countLessEqual(mid) < k) low = mid + 1;
    else high = mid - 1;
  }

  return low;
}
console.log({ kthSmallest: kthSmallest([[-5]], 1) });

/**
 * @param {number[]} nums
 * @param {number} target
 * @param {number} start
 * @returns {number}
 */
function getMinDistance(nums, target, start) {
  let distance = Infinity;

  for (let idx = 0; idx < nums.length; idx++) {
    if (nums[idx] === target) {
      distance = Math.min(distance, Math.abs(idx - start));
    }
  }

  return distance;
}
console.log({ getMinDistance: getMinDistance([1], 1, 0) });

/**
 * @param {number[][]} brackets
 * @param {number} income
 * @returns {number}
 */
function calculateTax(brackets, income) {
  let totalTax = 0,
    previousLimit = 0;

  if (income === 0) return totalTax;

  for (const [upperLimit, taxRate] of brackets) {
    const taxableIncome = Math.min(income, upperLimit) - previousLimit;

    totalTax += (taxableIncome * taxRate) / 100;

    if (income <= upperLimit) break;

    previousLimit = upperLimit;
  }

  return totalTax;
}
console.log({ calculateTax: calculateTax([[2, 50]], 0) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function sumOfGoodNumbers(nums, k) {
  let sum = 0;

  for (let i = 0; i < nums.length; i++) {
    let isGood = true;

    if (i - k >= 0 && nums[i] <= nums[i - k]) isGood = false;
    if (i + k < nums.length && nums[i] <= nums[i + k]) isGood = false;

    if (isGood) sum += nums[i];
  }

  return sum;
}
console.log({ sumOfGoodNumbers: sumOfGoodNumbers([2, 1], 1) });

/**
 * @param {number[]} colors
 * @returns {number}
 */
function numberOfAlternatingGroups(colors) {
  let count = 0;
  const n = colors.length;

  for (let i = 0; i < n; i++) {
    const prev = colors[(i - 1 + n) % n],
      curr = colors[i],
      next = colors[(i + 1) % n];
    if (prev !== curr && curr !== next) count++;
  }

  return count;
}
console.log({
  numberOfAlternatingGroups: numberOfAlternatingGroups([1, 1, 1]),
});

/**
 * @param {string[]} words
 * @param {string} target
 * @param {number} startIndex
 * @returns {number}
 */
function closestTarget(words, target, startIndex) {
  const n = words.length;
  let minDistance = Infinity;

  for (let i = 0; i < n; i++) {
    if (words[i] !== target) continue;

    const direct = Math.abs(i - startIndex);
    const cyclic = n - direct;

    minDistance = Math.min(minDistance, direct, cyclic);
  }

  return minDistance !== Infinity ? minDistance : -1;
}
console.log({
  closestTarget: closestTarget(['i', 'eat', 'leetcode'], 'ate', 0),
});

/**
 * @param {string} s
 * @returns {boolean}
 */
function checkString(s) {
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] === 'b' && s[i + 1] === 'a') return false;
  }

  return true;
}
console.log({ checkString: checkString('aaabbb') });

/**
 * @param {string[]} moves
 * @returns {number}
 */
function furthestDistanceFromOrigin(moves) {
  let netDisplacement = 0,
    flexibleMoves = 0;

  for (const move of moves) {
    if (move === 'L') netDisplacement--;
    else if (move === 'R') netDisplacement++;
    else flexibleMoves++;
  }

  return Math.abs(netDisplacement) + flexibleMoves;
}
console.log({ furthestDistanceFromOrigin: furthestDistanceFromOrigin('_') });

/**
 * @param {string} word
 * @returns {number}
 */
function minTimeToType(word) {
  let totalTime = 0,
    prevChar = 'a';

  for (const char of word) {
    const directDistance = Math.abs(
      char.charCodeAt(0) - prevChar.charCodeAt(0),
    );
    totalTime += Math.min(directDistance, 26 - directDistance) + 1;
    prevChar = char;
  }

  return totalTime;
}
console.log({ minTimeToType: minTimeToType('zaybxc') });

/**
 * @param {string} coordinate1
 * @param {string} coordinate2
 * @returns {boolean}
 */
function checkTwoChessboards(coordinate1, coordinate2) {
  const a = coordinate1.charCodeAt(0) - 97;
  const b = +coordinate1[1];
  const c = coordinate2.charCodeAt(0) - 97;
  const d = +coordinate2[1];
  return (a + b) % 2 === (c + d) % 2;
}
console.log({ checkTwoChessboards: checkTwoChessboards('d1', 'h4') });

/**
 * @param {number[]} position
 * @returns {number}
 */
function minCostToMoveChips(position) {
  let evenPositions = 0,
    oddPositions = 0;

  for (const pos of position) {
    if (pos % 2 === 0) evenPositions++;
    else oddPositions++;
  }

  return Math.min(evenPositions, oddPositions);
}
console.log({ minCostToMoveChips: minCostToMoveChips([1, 2, 3, 4]) });

/**
 * @param {number[][]} grid
 * @returns {boolean}
 */
function hasValidPath(grid) {
  const m = grid.length;
  const n = grid[0].length;

  // 0: up, 1: right, 2: down, 3: left
  const dirs = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];
  const opposite = [2, 3, 0, 1];

  const typeMap = {
    1: [1, 3], // left, right
    2: [0, 2], // up, down
    3: [3, 2], // left, down
    4: [1, 2], // right, down
    5: [0, 3], // up, left
    6: [0, 1], // up, right
  };

  const visited = Array.from({ length: m }, () => Array(n).fill(false));

  /**
   * @param {number} x
   * @param {number} y
   * @returns {boolean}
   */
  function dfs(x, y) {
    if (x === m - 1 && y === n - 1) return true;

    visited[x][y] = true;

    const type = grid[x][y];

    for (const d of typeMap[type]) {
      const nx = x + dirs[d][0];
      const ny = y + dirs[d][1];

      if (nx < 0 || ny < 0 || nx >= m || ny >= n || visited[nx][ny]) continue;

      const nextType = grid[nx][ny];

      if (typeMap[nextType].includes(opposite[d])) {
        if (dfs(nx, ny)) return true;
      }
    }

    return false;
  }

  return dfs(0, 0);
}
console.log({
  hasValidPath: hasValidPath([
    [2, 4, 3],
    [6, 5, 2],
  ]),
});

/**
 * @param {number[][]} grid
 * @returns {number[][]}
 */
function onesMinusZeros(grid) {
  const rows = grid.length;
  const cols = grid[0].length;

  const rowOnes = new Array(rows).fill(0);
  const colOnes = new Array(cols).fill(0);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        rowOnes[r]++;
        colOnes[c]++;
      }
    }
  }

  const result = Array.from({ length: rows }, () => new Array(cols).fill(0));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      result[r][c] = 2 * rowOnes[r] + 2 * colOnes[c] - rows - cols;
    }
  }

  return result;
}
console.log({
  onesMinusZeros: onesMinusZeros([
    [1, 1, 1],
    [1, 1, 1],
  ]),
});

/**
 * @param {number} n
 * @param {number} limit
 * @returns {number}
 */
function distributeCandies(n, limit) {
  if (n > 3 * limit) return 0;

  /**
   * @param {number} x
   * @returns {number}
   */
  function comb2(x) {
    if (x < 2) return 0;
    return (x * (x - 1)) / 2;
  }

  return comb2(n + 2) - 3 * comb2(n - limit + 1) + 3 * comb2(n - 2 * limit);
}
console.log({ distributeCandies: distributeCandies(5, 2) });

/**
 * @param {string} s
 * @returns {number}
 */
function removePalindromeSub(s) {
  let left = 0,
    right = s.length - 1;

  while (left < right) {
    if (s[left++] !== s[right--]) return 2;
  }

  return 1;
}
console.log({ removePalindromeSub: removePalindromeSub('baabb') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxRotateFunction(nums) {
  const n = nums.length;
  const totalSum = nums.reduce((acc, val) => acc + val, 0);

  let currentValue = 0;

  for (let i = 0; i < n; i++) {
    currentValue += i * nums[i];
  }

  let maxValue = currentValue;

  for (let i = n - 1; i > 0; i--) {
    currentValue = currentValue + totalSum - n * nums[i];
    maxValue = Math.max(maxValue, currentValue);
  }

  return maxValue;
}
console.log({ maxRotateFunction: maxRotateFunction([4, 3, 2, 6]) });

/**
 * @param {number[][]} grid
 * @returns {number[][]}
 */
function sortMatrix(grid) {
  const n = grid.length;

  for (let i = 0; i < n; i++) {
    const tmp = [];

    for (let j = 0; i + j < n; j++) {
      tmp.push(grid[i + j][j]);
    }

    tmp.sort((a, b) => b - a);

    for (let j = 0; i + j < n; j++) {
      grid[i + j][j] = tmp[j];
    }
  }

  for (let j = 1; j < n; j++) {
    const tmp = [];

    for (let i = 0; j + i < n; i++) {
      tmp.push(grid[i][j + i]);
    }

    tmp.sort((a, b) => a - b);

    for (let i = 0; j + i < n; i++) {
      grid[i][j + i] = tmp[i];
    }
  }

  return grid;
}
console.log({
  sortMatrix: sortMatrix([
    [0, 1],
    [1, 2],
  ]),
});

/**
 * @param {number} n
 * @returns {number}
 */
function rotatedDigits(n) {
  let cnt = 0;

  for (let num = 1; num <= n; num++) {
    let check = num;
    let valid = true;
    let changed = false;

    while (check > 0 && valid) {
      const digit = check % 10;

      if (digit === 3 || digit === 4 || digit === 7) valid = false;
      else if (digit === 2 || digit === 5 || digit === 6 || digit === 9)
        changed = true;

      check = Math.floor(check / 10);
    }

    if (valid && changed) cnt++;
  }

  return cnt;
}
console.log({ rotatedDigits: rotatedDigits(10) });

/**
 * @param {number} n
 * @returns {number}
 */
function minCost(n) {
  return (n * (n - 1)) / 2;
}
console.log({ minCost: minCost(5) });

/**
 * @param {ListNode | null} head
 * @param {number} k
 * @returns {ListNode | null}
 */
function rotateRight(head, k) {
  if (!head || !head.next || k === 0) return head;

  let tail = head,
    length = 1;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k %= length;
  if (k === 0) return head;

  let stepsToNewTail = length - k - 1;
  let newTail = head;

  while (stepsToNewTail--) {
    newTail = newTail.next;
  }

  const newHead = newTail.next;
  tail.next = head;
  newTail.next = null;

  return newHead;
}

/**
 * @param {ListNode | null} head
 * @returns {number}
 */
function pairSum(head) {
  if (!head) return 0;

  let slow = head,
    fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let prev = null,
    curr = slow;

  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  let left = head,
    right = prev;
  let maxSum = 0;

  while (right) {
    maxSum = Math.max(maxSum, left.val + right.val);
    left = left.next;
    right = right.next;
  }

  return maxSum;
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function firstStableIndex(nums, k) {
  const n = nums.length;
  const prefixMax = new Array(n);
  const suffixMin = new Array(n);

  prefixMax[0] = nums[0];
  suffixMin[n - 1] = nums[n - 1];

  for (let i = 1; i < n; i++) {
    prefixMax[i] = Math.max(prefixMax[i - 1], nums[i]);

    const rightIndex = n - i - 1;
    suffixMin[rightIndex] = Math.min(
      suffixMin[rightIndex + 1],
      nums[rightIndex],
    );
  }

  for (let i = 0; i < n; i++) {
    const score = prefixMax[i] - suffixMin[i];
    if (score <= k) return i;
  }

  return -1;
}
console.log({ firstStableIndex: firstStableIndex([3, 2, 1], 1) });

/**
 * @param {ListNode | null} headA
 * @param {ListNode | null} headB
 * @returns {ListNode | null}
 */
function getIntersectionNode(headA, headB) {
  let listA = headA,
    listB = headB;

  while (listA !== listB) {
    listA = listA ? listA.next : headB;
    listB = listB ? listB.next : headA;
  }

  return listA;
}

/**
 * @param {number[]} colors
 * @returns {number}
 */
function maxDistance(colors) {
  let distance = 0;
  const n = colors.length;

  for (let i = 0; i < n - 1; i++) {
    if (colors[i] !== colors[n - 1])
      distance = Math.max(distance, i, n - 1 - i);
  }

  return distance;
}
console.log({ maxDistance: maxDistance([1, 2, 1, 1, 1]) });

/**
 * @param {number[]} digits
 * @returns {number}
 */
function totalNumbers(digits) {
  const available = new Array(10).fill(0);
  let hasEvenDigit = false;

  for (const digit of digits) {
    available[digit]++;
    if (digit % 2 === 0) hasEvenDigit = true;
  }

  if (!hasEvenDigit) return 0;

  let validCount = 0;

  for (let num = 100; num <= 998; num += 2) {
    const freq = new Array(10).fill(0);
    const hundreds = Math.floor(num / 100);
    const tens = Math.floor(num / 10) % 10;
    const ones = num % 10;

    freq[hundreds]++;
    freq[tens]++;
    freq[ones]++;

    let isValid = true;

    for (let digit = 0; digit < 10; digit++) {
      if (freq[digit] > available[digit]) {
        isValid = false;
        break;
      }
    }

    if (isValid) validCount++;
  }

  return validCount;
}
console.log({ totalNumbers: totalNumbers([0, 2, 2]) });

/**
 * @param {number} num
 * @returns {number}
 */
function splitNum(num) {
  const freq = new Array(10).fill(0);

  while (num > 0) {
    freq[num % 10]++;
    num = Math.floor(num / 10);
  }

  let num1 = 0,
    num2 = 0,
    turn = 0;

  for (let digit = 0; digit <= 9; digit++) {
    while (freq[digit] > 0) {
      if (turn % 2 === 0) num1 = num1 * 10 + digit;
      else num2 = num2 * 10 + digit;

      freq[digit]--;
      turn++;
    }
  }

  return num1 + num2;
}
console.log({ splitNum: splitNum(687) });

/**
 * @param {string[][]} board
 * @returns {number}
 */
function numRookCaptures(board) {
  let rookRow = 0,
    rookCol = 0;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === 'R') {
        rookRow = r;
        rookCol = c;
      }
    }
  }

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  let count = 0;

  for (const [dr, dc] of directions) {
    let r = rookRow + dr;
    let c = rookCol + dc;

    while (r >= 0 && r < 8 && c >= 0 && c < 8) {
      if (board[r][c] === 'B') break;
      if (board[r][c] === 'p') {
        count++;
        break;
      }

      r += dr;
      c += dc;
    }
  }

  return count;
}

/**
 * @param {number[][]} tasks
 * @returns {number}
 */
function minimumEffort(tasks) {
  tasks.sort((a, b) => a[1] - a[0] - (b[1] - b[0]));
  let ans = 0;

  for (const task of tasks) {
    ans = Math.max(ans + task[0], task[1]);
  }

  return ans;
}
console.log({
  minimumEffort: minimumEffort([
    [1, 2],
    [2, 4],
    [4, 8],
  ]),
});

class TrieNode {
  constructor(char) {
    this.children = Array(26).fill(null);
    this.data = char;
    this.isTerminal = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode('\0');
  }

  // Supports ONLY a-z
  getIndex(ch) {
    const index = ch.charCodeAt(0) - 97;

    if (index < 0 || index >= 26) {
      throw new Error('Only a-z supported');
    }

    return index;
  }

  insertUtil(node, word) {
    if (word.length === 0) {
      node.isTerminal = true;
      return;
    }

    const index = this.getIndex(word[0]);
    let child = node.children[index];

    if (child === null) {
      child = new TrieNode(word[0]);
      node.children[index] = child;
    }

    this.insertUtil(child, word.slice(1));
  }

  insert(word) {
    this.insertUtil(this.root, word);
  }

  searchUtil(node, word) {
    if (word.length === 0) return node.isTerminal;

    const index = this.getIndex(word[0]);
    const child = node.children[index];

    if (child === null) return false;

    return this.searchUtil(child, word.slice(1));
  }

  search(word) {
    return this.searchUtil(this.root, word);
  }

  prefixUtil(node, prefix) {
    if (prefix.length === 0) return true;

    const index = this.getIndex(prefix[0]);
    const child = node.children[index];

    if (child === null) return false;

    return this.prefixUtil(child, prefix.slice(1));
  }

  startsWith(prefix) {
    return this.prefixUtil(this.root, prefix);
  }
}

/**
 * @param {number[]} nums
 * @param {number} limit
 * @returns {number}
 */
function minMoves(nums, limit) {
  const n = nums.length;
  const delta = new Array(2 * limit + 2).fill(0);

  for (let i = 0; i < n / 2; i++) {
    const a = nums[i];
    const b = nums[n - 1 - i];

    const low = Math.min(a, b) + 1;
    const high = Math.max(a, b) + limit;
    const total = a + b;

    delta[2] += 2;
    delta[low] -= 1;
    delta[total] -= 1;
    delta[total + 1] += 1;
    delta[high + 1] += 1;
  }

  let minMoves = Infinity;
  let current = 0;

  for (let i = 2; i <= 2 * limit; i++) {
    current += delta[i];
    minMoves = Math.min(minMoves, current);
  }

  return minMoves;
}
console.log({ minMoves: minMoves([1, 2, 4, 3], 4) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function isGood(nums) {
  const count = new Array(101).fill(0);
  let maxNum = 0;

  for (const num of nums) {
    count[num]++;
    maxNum = Math.max(maxNum, num);
  }

  for (let i = 1; i < maxNum; i++) {
    if (count[i] !== 1) return false;
  }

  return count[maxNum] === 2;
}
console.log({ isGood: isGood([2, 1, 3]) });

/**
 * @param {number[]} sides
 * @returns {number[]}
 */
function internalAngles(sides) {
  const [a, b, c] = [...sides].sort((x, y) => x - y);
  if (a + b <= c) return [];

  const toDeg = 180 / Math.PI;
  const A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) * toDeg;
  const B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * toDeg;
  const C = 180 - A - B;

  return [A, B, C];
}
console.log({ internalAngles: internalAngles([3, 4, 5]) });

/**
 * @param {number[]} arr
 * @param {number} start
 * @returns {boolean}
 */
function canReach(arr, start) {
  const visited = new Array(arr.length).fill(false);

  /**
   * @param {number} i
   * @returns {boolean}
   */
  function dfs(i) {
    // out of bounds
    if (i < 0 || i >= arr.length) return false;

    // already visited
    if (visited[i]) return false;

    // found 0
    if (arr[i] === 0) return true;

    visited[i] = true;

    return dfs(i + arr[i]) || dfs(i - arr[i]);
  }

  return dfs(start);
}
console.log({ canReach: canReach([4, 2, 3, 0, 3, 1, 2], 5) });

/**
 * @param {number} n
 * @returns {string[][]}
 */
function solveNQueens(n) {
  const chessBoard = Array.from({ length: n }, () => Array(n).fill('.'));
  const validBoards = [];

  // Tracks occupied rows
  const usedRows = new Set();
  // Tracks occupied top-left -> bottom-right diagonals
  const usedDiagonals = new Set();
  // Tracks occupied top-right -> bottom-left diagonals
  const usedAntiDiagonals = new Set();

  /**
   * @returns {void}
   */
  function saveBoard() {
    validBoards.push(chessBoard.map((row) => row.join('')));
  }

  /**
   * @param {number} row
   * @param {number} col
   * @returns {boolean}
   */
  function canPlaceQueen(row, col) {
    return (
      !usedRows.has(row) &&
      !usedDiagonals.has(row - col) &&
      !usedAntiDiagonals.has(row + col)
    );
  }

  /**
   * @param {number} row
   * @param {number} col
   * @returns {void}
   */
  function placeQueen(row, col) {
    chessBoard[row][col] = 'Q';
    usedRows.add(row);
    usedDiagonals.add(row - col);
    usedAntiDiagonals.add(row + col);
  }

  /**
   * @param {number} row
   * @param {number} col
   * @returns {void}
   */
  function removeQueen(row, col) {
    chessBoard[row][col] = '.';
    usedRows.delete(row);
    usedDiagonals.delete(row - col);
    usedAntiDiagonals.delete(row + col);
  }

  /**
   * @param {number} col
   * @returns {void}
   */
  function backtrack(col) {
    if (col === n) {
      saveBoard();
      return;
    }

    for (let row = 0; row < n; row++) {
      if (!canPlaceQueen(row, col)) continue;

      placeQueen(row, col);
      backtrack(col + 1);
      removeQueen(row, col);
    }
  }

  backtrack(0);

  return validBoards;
}
console.log({ solveNQueens: solveNQueens(4) });

/**
 * @param {string[][]} board
 */
function solveSudoku(board) {
  const gridSize = board.length;
  const subGridSize = 3;

  /**
   * @param {number} row
   * @param {number} col
   * @param {string} digit
   * @returns {boolean}
   */
  function canPlaceDigit(row, col, digit) {
    for (let index = 0; index < gridSize; index++) {
      // Check current row
      if (board[row][index] === digit) return false;

      // Check current column
      if (board[index][col] === digit) return false;

      // Check 3x3 subgrid
      const subGridRow =
        subGridSize * Math.floor(row / subGridSize) +
        Math.floor(index / subGridSize);

      const subGridCol =
        subGridSize * Math.floor(col / subGridSize) + (index % subGridSize);

      if (board[subGridRow][subGridCol] === digit) return false;
    }

    return true;
  }

  /**
   * @returns {boolean}
   */
  function fillBoard() {
    for (let rowIndex = 0; rowIndex < gridSize; rowIndex++) {
      for (let colIndex = 0; colIndex < gridSize; colIndex++) {
        // Skip already filled cells
        if (board[rowIndex][colIndex] !== '.') continue;

        for (let candidate = 1; candidate <= gridSize; candidate++) {
          const digit = candidate.toString();

          if (!canPlaceDigit(rowIndex, colIndex, digit)) continue;

          board[rowIndex][colIndex] = digit;

          // Continue solving recursively
          if (fillBoard()) return true;

          // Backtrack
          board[rowIndex][colIndex] = '.';
        }

        // No valid digit found for this cell
        return false;
      }
    }

    // Entire board filled successfully
    return true;
  }

  fillBoard();
}

/**
 * @param {number} timer
 * @returns {string}
 */
function trafficSignal(timer) {
  if (timer === 0) return 'Green';
  else if (timer === 30) return 'Orange';
  else if (timer > 30 && timer <= 90) return 'Red';
  return 'Invalid';
}
console.log({ trafficSignal: trafficSignal(5) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function concatWithReverse(nums) {
  const n = nums.length;

  for (let idx = n - 1; idx >= 0; idx--) {
    nums.push(nums[idx]);
  }

  return nums;
}
console.log({ concatWithReverse: concatWithReverse([1]) });

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @returns {number}
 */
function longestCommonPrefix(arr1, arr2) {
  const trie = new Trie();

  // Insert all numbers from arr1 into the Trie
  for (const num of arr1) {
    trie.insert(num);
  }

  let longestPrefix = 0;

  // Find the longest prefix match for each number in arr2
  for (const num of arr2) {
    const len = trie.findLongestPrefix(num);
    longestPrefix = Math.max(longestPrefix, len);
  }

  return longestPrefix;
}

/**
 * @param {string} s
 * @returns {boolean}
 */
function isAdjacentDiffAtMostTwo(s) {
  for (let i = 0; i < s.length - 1; i++) {
    const diff = Math.abs(+s[i] - +s[i + 1]);
    if (diff > 2) return false;
  }

  return true;
}
console.log({ isAdjacentDiffAtMostTwo: isAdjacentDiffAtMostTwo('129') });

/**
 * @param {number[][]} matrix
 * @returns {number[]}
 */
function findDegrees(matrix) {
  const result = [];

  for (const row of matrix) {
    let sum = 0;

    for (const col of row) {
      sum += col;
    }

    result.push(sum);
  }

  return result;
}
console.log({ findDegrees: findDegrees([[0]]) });

/**
 * @param {string[]} events
 * @returns {number[]}
 */
function scoreValidator(events) {
  let score = 0,
    counter = 0;

  for (const event of events) {
    if (counter === 10) break;

    if (event === 'W') counter++;
    else if (event === 'WD' || event === 'NB') score++;
    else score += Number(event);
  }

  return [score, counter];
}
console.log({ scoreValidator: scoreValidator(['WD', 'NB', '0', '4', '4']) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function checkPrimeFrequency(nums) {
  const numCount = new Array(101).fill(0);

  for (const num of nums) {
    numCount[num]++;
  }

  /**
   * @param {number} n
   * @returns {boolean}
   */
  function isPrime(n) {
    if (n < 2) return false;

    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }

    return true;
  }

  for (const count of numCount) {
    if (isPrime(count)) return true;
  }

  return false;
}
console.log({ checkPrimeFrequency: checkPrimeFrequency([1, 2, 3, 4, 5, 4]) });

/**
 * @param {number} n
 * @param {number[][]} pick
 * @returns {number}
 */
function winningPlayerCount(n, pick) {
  const counts = Array.from({ length: n }, () => new Map());
  const winners = new Set();

  for (const [player, color] of pick) {
    if (winners.has(player)) continue;

    const newCount = (counts[player].get(color) || 0) + 1;
    counts[player].set(color, newCount);

    if (newCount > player) winners.add(player);
  }

  return winners.size;
}
console.log({ winningPlayerCount: winningPlayerCount(1, [[0, 1]]) });

/**
 * @param {number[]} nums
 * @param {number} digit
 * @returns {number}
 */
function countDigitOccurrences(nums, digit) {
  let count = 0;

  for (let num of nums) {
    while (num) {
      count += num % 10 === digit ? 1 : 0;
      num = Math.floor(num / 10);
    }
  }

  return count;
}
console.log({
  countDigitOccurrences: countDigitOccurrences([12, 54, 32, 22], 2),
});

/**
 * @param {string[][]} board
 * @returns {number}
 */
function countBattleships(board) {
  let count = 0;

  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      const isShip = board[i][j] === 'X';
      const noTopNeighbour = i === 0 || board[i - 1][j] !== 'X';
      const noLeftNeighbour = j === 0 || board[i][j - 1] !== 'X';

      if (isShip && noTopNeighbour && noLeftNeighbour) count++;
    }
  }

  return count;
}
console.log({ countBattleships: countBattleships([['.']]) });

/**
 * @param {number[][]} grid
 * @returns {number}
 */
function minimumArea(grid) {
  let minRow = Infinity,
    maxRow = -Infinity;
  let minCol = Infinity,
    maxCol = -Infinity;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      if (grid[i][j] === 1) {
        minRow = Math.min(minRow, i);
        maxRow = Math.max(maxRow, i);
        minCol = Math.min(minCol, j);
        maxCol = Math.max(maxCol, j);
      }
    }
  }

  if (minRow === Infinity) return 0;

  return (maxRow - minRow + 1) * (maxCol - minCol + 1);
}
console.log({
  minimumArea: minimumArea([
    [0, 1, 0],
    [1, 0, 1],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function countOppositeParity(nums) {
  const result = new Array(nums.length);
  let evenRight = 0,
    oddRight = 0;

  for (let i = nums.length - 1; i >= 0; i--) {
    const isOdd = nums[i] & 1;
    result[i] = isOdd ? evenRight : oddRight;

    if (isOdd) oddRight++;
    else evenRight++;
  }

  return result;
}
console.log({ countOppositeParity: countOppositeParity([1, 2, 3, 4]) });

/**
 * @param {number} x
 * @param {number} y
 * @param {number[][]} points
 * @returns {number}
 */
function nearestValidPoint(x, y, points) {
  let nearestIndex = -1,
    manhattanDistance = Infinity;

  for (let index = 0; index < points.length; index++) {
    const [pointX, pointY] = points[index];

    if (pointX === x || pointY === y) {
      const distance = Math.abs(pointX - x) + Math.abs(pointY - y);

      if (manhattanDistance > distance) {
        manhattanDistance = distance;
        nearestIndex = index;
      }
    }
  }

  return nearestIndex;
}
console.log({ nearestValidPoint: nearestValidPoint(3, 4, [[2, 3]]) });

/**
 * @param {string} char
 * @returns {boolean}
 */
function isLowercaseLetter(char) {
  return char >= 'a' && char <= 'z';
}

/**
 * @param {string} word
 * @returns {number}
 */
function numberOfSpecialChars(word) {
  const ALPHABET_SIZE = 26;
  const LOWERCASE_A = 'a'.charCodeAt(0);
  const UPPERCASE_A = 'A'.charCodeAt(0);

  // Stores the last occurrence of each lowercase letter
  const lastLowercaseIndex = Array.from({ length: ALPHABET_SIZE }, () => -1);

  // Stores the first occurrence of each uppercase letter
  const firstUppercaseIndex = Array.from({ length: ALPHABET_SIZE }, () => -1);

  for (let index = 0; index < word.length; index++) {
    const char = word[index];

    if (isLowercaseLetter(char)) {
      const alphabetIndex = char.charCodeAt(0) - LOWERCASE_A;
      lastLowercaseIndex[alphabetIndex] = index;
    } else {
      const alphabetIndex = char.charCodeAt(0) - UPPERCASE_A;

      if (firstUppercaseIndex[alphabetIndex] === -1) {
        firstUppercaseIndex[alphabetIndex] = index;
      }
    }
  }

  let specialCharCount = 0;

  for (let alphabetIndex = 0; alphabetIndex < ALPHABET_SIZE; alphabetIndex++) {
    const lowercasePosition = lastLowercaseIndex[alphabetIndex];
    const uppercasePosition = firstUppercaseIndex[alphabetIndex];

    if (
      lowercasePosition !== -1 &&
      uppercasePosition !== -1 &&
      lowercasePosition < uppercasePosition
    ) {
      specialCharCount++;
    }
  }

  return specialCharCount;
}
console.log({ numberOfSpecialChars: numberOfSpecialChars('aaAbcBC') });

/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @returns {number[][]}
 */
function floodFill(image, sr, sc, color) {
  if (image[sr][sc] === color) return image;

  const rows = image.length;
  const cols = image[0].length;
  const originalColor = image[sr][sc];

  /**
   * @param {number} row
   * @param {number} col
   */
  function dfs(row, col) {
    if (row < 0 || col < 0 || row >= rows || col >= cols) return;
    if (image[row][col] !== originalColor) return;

    image[row][col] = color;

    dfs(row - 1, col);
    dfs(row + 1, col);
    dfs(row, col - 1);
    dfs(row, col + 1);
  }
  dfs(sr, sc);

  return image;
}
console.log({
  floodFill: floodFill(
    [
      [0, 0, 0],
      [0, 0, 0],
    ],
    0,
    0,
    0,
  ),
});

/**
 * @param {number[][]} matrix
 * @returns {boolean}
 */
function isToeplitzMatrix(matrix) {
  for (let r = 1; r < matrix.length; r++) {
    for (let c = 1; c < matrix[0].length; c++) {
      if (matrix[r][c] !== matrix[r - 1][c - 1]) return false;
    }
  }

  return true;
}
console.log({
  isToeplitzMatrix: isToeplitzMatrix([
    [1, 2],
    [2, 2],
  ]),
});

/**
 * @param {number} mass
 * @param {number[]} asteroids
 * @returns {boolean}
 */
function asteroidsDestroyed(mass, asteroids) {
  const asteroidCount = new Array(100001).fill(0);

  for (const asteroid of asteroids) {
    asteroidCount[asteroid]++;
  }

  for (let i = 1; i < asteroidCount.length; i++) {
    const count = asteroidCount[i];

    if (count === 0) continue;

    if (mass < i) return false;

    mass += count * i;
  }

  return true;
}
console.log({ asteroidsDestroyed: asteroidsDestroyed(5, [4, 9, 23, 4]) });

/**
 * @param {number[]} cost
 * @returns {number}
 */
function minimumCost(cost) {
  cost.sort((a, b) => b - a);
  let totalCost = 0;

  for (let i = 0; i < cost.length; i++) {
    if (i % 3 !== 2) totalCost += cost[i];
  }

  return totalCost;
}
console.log({ minimumCost: minimumCost([5, 5]) });

/**
 * @param {number[]} start1
 * @param {number[]} duration1
 * @param {number[]} start2
 * @param {number[]} duration2
 * @returns {number}
 */
function solve(start1, duration1, start2, duration2) {
  let finish1 = Infinity;

  for (let i = 0; i < start1.length; i++) {
    finish1 = Math.min(finish1, start1[i] + duration1[i]);
  }

  let finish2 = Infinity;

  for (let i = 0; i < start2.length; i++) {
    finish2 = Math.min(finish2, Math.max(start2[i], finish1) + duration2[i]);
  }

  return finish2;
}

/**
 * @param {number[]} landStartTime
 * @param {number[]} landDuration
 * @param {number[]} waterStartTime
 * @param {number[]} waterDuration
 * @returns {number}
 */
function earliestFinishTime(
  landStartTime,
  landDuration,
  waterStartTime,
  waterDuration,
) {
  const landWater = solve(
    landStartTime,
    landDuration,
    waterStartTime,
    waterDuration,
  );
  const waterLand = solve(
    waterStartTime,
    waterDuration,
    landStartTime,
    landDuration,
  );
  return Math.min(landWater, waterLand);
}
console.log({
  earliestFinishTime: earliestFinishTime([2, 8], [4, 1], [6], [3]),
});

/**
 * @param {number} num1
 * @param {number} num2
 * @returns {number}
 */
function totalWaviness(num1, num2) {
  let count = 0;

  for (let i = num1; i <= num2; i++) {
    const num = i.toString();

    for (let j = 1; j < num.length - 1; j++) {
      const isPeak = num[j] > num[j - 1] && num[j] > num[j + 1];
      const isValley = num[j] < num[j - 1] && num[j] < num[j + 1];
      if (isPeak || isValley) count++;
    }
  }

  return count;
}
console.log({ totalWaviness: totalWaviness(120, 130) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minAbsoluteDifference(nums) {
  let lastOne = -1,
    lastTwo = -1,
    minDiff = Infinity;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      lastOne = i;
      if (lastTwo !== -1) minDiff = Math.min(minDiff, i - lastTwo);
    }

    if (nums[i] === 2) {
      lastTwo = i;
      if (lastOne !== -1) minDiff = Math.min(minDiff, i - lastOne);
    }
  }

  return minDiff !== Infinity ? minDiff : -1;
}
console.log({ minAbsoluteDifference: minAbsoluteDifference([1, 0, 1, 0]) });

/**
 * @param {ListNode | null} head
 * @param {number} k
 * @returns {ListNode | null}
 */
function swapNodes(head, k) {
  let first = head,
    second = head,
    kthFromStart = head;

  for (let i = 1; i < k; i++) {
    first = first.next;
  }

  kthFromStart = first;

  while (first.next) {
    first = first.next;
    second = second.next;
  }

  const temp = kthFromStart.val;
  kthFromStart.val = second.val;
  second.val = temp;

  return head;
}

/**
 * @param {number} n
 * @returns {number}
 */
function bulbSwitch(n) {
  return Math.floor(Math.sqrt(n));
}
console.log({ bulbSwitch: bulbSwitch(10) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function maxTotalValue(nums, k) {
  let max = 0,
    min = Infinity;

  for (const num of nums) {
    max = Math.max(max, num);
    min = Math.min(min, num);
  }

  return (max - min) * k;
}
console.log({ maxTotalValue: maxTotalValue([1, 9, 6], 4) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number[]}
 */
function limitOccurrences(nums, k) {
  const result = [];

  for (const num of nums) {
    const len = result.length;

    if (len < k || result[len - k] !== num) result.push(num);
  }

  return result;
}
console.log({ limitOccurrences: limitOccurrences([1, 2, 3], 2) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findLengthOfLCIS(nums) {
  let maxLen = 1,
    len = 1;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i - 1] < nums[i]) len++;
    else len = 1;
    maxLen = Math.max(maxLen, len);
  }

  return maxLen;
}
console.log({ findLengthOfLCIS: findLengthOfLCIS([0, -1, 2]) });

/**
 * @param {number} n
 * @returns {string[]}
 */
function generateParenthesis(n) {
  const result = [];

  /**
   * @param {string} current
   * @param {number} open
   * @param {number} close
   */
  function build(current, open, close) {
    if (open === n && close === n) {
      result.push(current);
      return;
    }

    if (open < n) build(current + '(', open + 1, close);
    if (close < open) build(current + ')', open, close + 1);
  }

  build('', 0, 0);

  return result;
}
console.log({ generateParenthesis: generateParenthesis(8) });

/**
 * @param {ListNode | null} head
 * @returns {ListNode | null}
 */
function deleteMiddle(head) {
  if (!head.next) return null;

  let slow = head,
    fast = head,
    prev = null;

  while (fast && fast.next) {
    fast = fast.next.next;
    prev = slow;
    slow = slow.next;
  }

  prev.next = slow.next;

  return head;
}

/**
 * @param {string} s
 * @returns {string}
 */
function processStr(s) {
  const result = [];

  for (const char of s) {
    if (char === '*') {
      if (result.length) result.pop();
    } else if (char === '#') result.push(...result.slice());
    else if (char === '%') result.reverse();
    else result.push(char);
  }

  return result.join('');
}
console.log({ processStr: processStr('jw%m*h*njc') });

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function processStr(s, k) {
  let len = 0;

  for (const c of s) {
    if (c === '*') {
      if (len > 0) {
        len--;
      }
    } else if (c === '#') {
      len *= 2;
    } else if (c === '%') {
      // no change
    } else {
      len++;
    }
  }

  if (k + 1 > len) return '.';

  for (let i = s.length - 1; i >= 0; i--) {
    const c = s[i];

    if (c === '*') {
      len++;
    } else if (c === '#') {
      if (k + 1 > (len + 1) / 2) {
        k -= Math.floor(len / 2);
      }
      len = Math.floor((len + 1) / 2);
    } else if (c === '%') {
      k = len - k - 1;
    } else {
      if (k + 1 === len) {
        return c;
      }
      len--;
    }
  }

  return '.';
}
console.log({ processStr: processStr('jw%m*h*njc') });

/**
 * @param {number} n
 * @returns {number}
 */
function digitFrequencyScore(n) {
  let sum = 0;

  while (n) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }

  return sum;
}
console.log({ digitFrequencyScore: digitFrequencyScore(15644) });

/**
 * @param {number} hour
 * @param {number} minutes
 * @returns {number}
 */
function angleClock(hour, minutes) {
  const hourPos = hour + minutes / 60;
  const hourDiff = (11 * hourPos) % 12;
  return Math.min(hourDiff, 12 - hourDiff) * 30;
}
console.log({ angleClock: angleClock(3, 15) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumSum(nums) {
  let ans = Infinity;
  const n = nums.length;

  const leftMin = [];
  const rightMin = [];

  let lMin = Infinity;
  let rMin = Infinity;

  // Minimum value on the left of each index
  for (let i = 1; i < n; i++) {
    lMin = Math.min(lMin, nums[i - 1]);
    leftMin[i] = lMin;
  }

  // Minimum value on the right of each index
  for (let i = n - 2; i >= 0; i--) {
    rMin = Math.min(rMin, nums[i + 1]);
    rightMin[i] = rMin;
  }

  // Check each index as the middle element
  for (let i = 1; i < n - 1; i++) {
    const left = leftMin[i];
    const mid = nums[i];
    const right = rightMin[i];

    if (left >= mid || right >= mid) continue;

    ans = Math.min(ans, left + mid + right);
  }

  return ans === Infinity ? -1 : ans;
}
console.log({ minimumSum: minimumSum([8, 6, 1, 5, 3]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumSum(nums) {
  let sum = Infinity;
  const n = nums.length;

  for (let i = 0; i < n; i++) {
    const first = nums[i];

    for (let j = i + 1; j < n; j++) {
      const second = nums[j];

      if (first >= second) continue;

      for (let k = j + 1; k < n; k++) {
        const third = nums[k];

        if (third >= second) continue;

        sum = Math.min(sum, first + second + third);
      }
    }
  }

  return sum !== Infinity ? sum : -1;
}
console.log({ minimumSum: minimumSum([8, 6, 1, 5, 3]) });

/**
 * @param {string} moves
 * @returns {number}
 */
function maxDistance(moves) {
  let x = 0;
  let y = 0;
  let empty = 0;

  for (const move of moves) {
    if (move === 'L') x--;
    else if (move === 'R') x++;
    else if (move === 'U') y++;
    else if (move === 'D') y--;
    else empty++;
  }

  return Math.abs(x) + Math.abs(y) + empty;
}
console.log({ maxDistance: maxDistance('L_D_') });

/**
 * @param {number[]} nums
 * @param {number} x
 * @returns {number}
 */
function countValidSubarrays(nums, x) {
  const n = nums.length;
  const pref = new Array(n + 1).fill(0);

  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + nums[i];
  }

  let ans = 0;

  /**
   * @param {number} num
   * @returns {number}
   */
  function getFirstDigit(num) {
    while (num >= 10) {
      num = Math.floor(num / 10);
    }

    return num;
  }

  for (let l = 0; l < n; l++) {
    for (let r = l; r < n; r++) {
      const sum = pref[r + 1] - pref[l];

      if (sum % 10 !== x) continue;

      if (getFirstDigit(sum) === x) ans++;
    }
  }

  return ans;
}
console.log({ countValidSubarrays: countValidSubarrays([1], 2) });

/**
 * @param {string} s
 * @param {string} target
 * @returns {number}
 */
function rearrangeCharacters(s, target) {
  const targetCharCount = new Map();

  for (const char of target) {
    targetCharCount.set(char, (targetCharCount.get(char) || 0) + 1);
  }

  const charCount = new Map();

  for (const char of s) {
    charCount.set(char, (charCount.get(char) || 0) + 1);
  }

  let count = 101;

  for (const [char, value] of targetCharCount) {
    if (!charCount.has(char)) return 0;
    count = Math.min(count, Math.floor(charCount.get(char) / value));
  }

  return count;
}
console.log({ rearrangeCharacters: rearrangeCharacters('abcd', 'abcde') });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function missingMultiple(nums, k) {
  const multiples = new Set(nums);

  for (let i = 1; i <= nums.length + 1; i++) {
    if (!multiples.has(i * k)) return i * k;
  }

  return (nums.length + 1) * k;
}
console.log({ missingMultiple: missingMultiple([8, 2, 3, 4, 6], 2) });

/**
 * @param {string[]} words
 * @returns {string}
 */
function oddString(words) {
  const diffCount = new Map();
  const countWord = new Map();

  for (const word of words) {
    let str = '';

    for (let i = 0; i < word.length - 1; i++) {
      str += word[i + 1].charCodeAt(0) - word[i].charCodeAt(0) + ',';
    }

    diffCount.set(str, (diffCount.get(str) || 0) + 1);
    countWord.set(str, word);
  }

  for (const [str, cnt] of diffCount) {
    if (cnt === 1) return countWord.get(str);
  }

  return '';
}
console.log({ oddString: oddString(['adc', 'wzy', 'abc']) });

/**
 * @param {number[]} nums
 * @param {number} target
 * @returns {number}
 */
function countMajoritySubarrays(nums, target) {
  const n = nums.length;
  let ans = 0;

  for (let i = 0; i < n; ++i) {
    let cnt = 0;

    for (let j = i; j < n; ++j) {
      cnt += nums[j] === target ? 1 : -1;

      if (cnt > 0) ++ans;
    }
  }

  return ans;
}
console.log({
  countMajoritySubarrays: countMajoritySubarrays([1, 2, 2, 3], 2),
});

/**
 * @param {number[][]} edges
 * @returns {number}
 */
function findCenter(edges) {
  const firstEdge = edges[0];
  const secondEdge = edges[1];

  return firstEdge[0] === secondEdge[0] || firstEdge[0] === secondEdge[1]
    ? firstEdge[0]
    : firstEdge[1];
}
console.log({
  findCenter: findCenter([
    [1, 2],
    [2, 3],
    [4, 2],
  ]),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumLength(nums) {
  const cnt = new Map();

  for (const num of nums) {
    cnt.set(num, (cnt.get(num) ?? 0) + 1);
  }

  const oneCnt = cnt.get(1) ?? 0;
  let ans = oneCnt % 2 ? oneCnt : oneCnt - 1;

  cnt.delete(1);

  for (const num of cnt.keys()) {
    let res = 0;
    let x = num;

    while (cnt.has(x) && cnt.get(x) > 1) {
      res += 2;
      x *= x;
    }

    ans = Math.max(ans, res + (cnt.has(x) ? 1 : -1));
  }

  return ans;
}
console.log({ maximumLength: maximumLength([5, 4, 1, 2, 2]) });

/**
 * @param {number} candies
 * @param {number} num_people
 * @returns {number[]}
 */
function distributeCandies(candies, num_people) {
  const distribution = new Array(num_people).fill(0);
  let gift = 0;

  while (candies > 0) {
    const amount = Math.min(gift + 1, candies);
    distribution[gift % num_people] += amount;
    candies -= amount;
    gift++;
  }

  return distribution;
}
console.log({ distributeCandies: distributeCandies(7, 4) });

/**
 * @param {number} n
 * @param {number} w
 * @param {number} maxWeight
 * @returns {number}
 */
function maxContainers(n, w, maxWeight) {
  return Math.floor(Math.min(n * n, maxWeight / w));
}
console.log({ maxContainers: maxContainers(2, 3, 15) });

/**
 * @param {number} n
 * @param {number} x
 * @returns {boolean}
 */
function validDigit(n, x) {
  if (n === x) return false;

  let hasDigit = false,
    firstDigit = true;

  while (n) {
    const digit = n % 10;

    if (digit === x) hasDigit = true;

    if (n < 10) {
      if (n === x) firstDigit = false;
    }

    n = Math.floor(n / 10);
  }

  return hasDigit && firstDigit;
}
console.log({ validDigit: validDigit(9999, 9) });

/**
 * @param {number} n
 * @returns {boolean}
 */
function divisorGame(n) {
  return n % 2 === 0;
}
console.log({ divisorGame: divisorGame(2) });

/**
 * @param {number} n
 * @returns {number}
 */
function countCommas(n) {
  return n >= 1000 ? n - 1000 + 1 : 0;
}
console.log({ countCommas: countCommas(1002) });

/**
 * @param {number} n
 * @returns {boolean}
 */
function checkDivisibility(n) {
  const originalNum = n;
  let sum = 0,
    product = 1;

  while (n) {
    const digit = n % 10;
    sum += digit;
    product *= digit;
    n = Math.floor(n / 10);
  }

  return originalNum % (sum + product) === 0;
}
console.log({ checkDivisibility: checkDivisibility(989972) });

/**
 * @param {number} n
 * @param {number} t
 * @returns {number}
 */
function smallestNumber(n, t) {
  for (let number = n; number < n + 10; number++) {
    let digitProduct = 1,
      current = number;

    while (current > 0) {
      const digit = current % 10;

      if (digit === 0) return number;

      digitProduct *= digit;
      current = Math.floor(current / 10);
    }

    if (digitProduct % t === 0) return number;
  }

  return n;
}
console.log({ smallestNumber: smallestNumber(99, 8) });

/**
 * @param {number} n
 * @returns {boolean}
 */
function isThree(n) {
  const root = Math.floor(Math.sqrt(n));

  if (root * root !== n) return false;

  for (let i = 2; i * i <= root; i++) {
    if (root % i === 0) return false;
  }

  return root > 1;
}
console.log({ isThree: isThree(49) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countDistinctIntegers(nums) {
  const uniqueNums = new Set(nums);

  for (let num of nums) {
    let reverse = 0;

    while (num > 0) {
      const digit = num % 10;
      num = Math.floor(num / 10);
      reverse = reverse * 10 + digit;
    }

    uniqueNums.add(reverse);
  }

  return uniqueNums.size;
}
console.log({
  countDistinctIntegers: countDistinctIntegers([1, 13, 10, 12, 31]),
});

/**
 * @param {number} n
 * @returns {number}
 */
function punishmentNumber(n) {
  let res = 0;

  for (let i = 1; i <= n; i++) {
    const s = (i * i).toString();
    const target = i;

    /**
     * @param {number} idx
     * @param {number} sum
     * @returns {boolean}
     */
    function backtrack(idx, sum) {
      if (idx === s.length) return sum === target;

      for (let end = idx + 1; end <= s.length; end++) {
        const val = Number(s.slice(idx, end));

        if (backtrack(end, sum + val)) return true;
      }

      return false;
    }

    if (backtrack(0, 0)) res += i * i;
  }

  return res;
}
console.log({ punishmentNumber: punishmentNumber(37) });

/**
 * @param {number[][]} intervals
 * @returns {number}
 */
function removeCoveredIntervals(intervals) {
  intervals.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : b[1] - a[1]));
  let count = 0,
    maxLength = intervals[0][1];

  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][1] <= maxLength) count++;
    else maxLength = intervals[i][1];
  }

  return intervals.length - count;
}
console.log({
  removeCoveredIntervals: removeCoveredIntervals([
    [1, 4],
    [2, 3],
  ]),
});

/**
 * @param {number} n
 * @returns {number}
 */
function sumOfPrimesInRange(n) {
  let reversed = 0,
    temp = n;

  while (temp > 0) {
    reversed = reversed * 10 + (temp % 10);
    temp = Math.floor(temp / 10);
  }

  /**
   * @param {number} n
   * @returns {boolean}
   */
  function isPrime(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    if (n % 3 === 0) return n === 3;

    for (let i = 5; i * i <= n; i += 6) {
      if (n % i === 0 || n % (i + 2) === 0) {
        return false;
      }
    }

    return true;
  }

  const start = Math.min(n, reversed);
  const end = Math.max(n, reversed);
  let sum = 0;

  if (start <= 2 && end >= 2) sum += 2;

  let firstOdd = Math.max(3, start);

  if (firstOdd % 2 === 0) firstOdd++;

  for (let i = firstOdd; i <= end; i += 2) {
    if (isPrime(i)) sum += i;
  }

  return sum;
}
console.log({
  sumOfPrimesInRange: sumOfPrimesInRange(13),
});

/**
 * @param {number} n
 * @returns {number}
 */
function sumAndMultiply(n) {
  let number = 0,
    digitSum = 0,
    placeValue = 1;

  while (n > 0) {
    const digit = n % 10;
    digitSum += digit;

    if (digit > 0) {
      number += digit * placeValue;
      placeValue *= 10;
    }

    n = Math.floor(n / 10);
  }

  return number * digitSum;
}
console.log({ sumAndMultiply: sumAndMultiply(10203004) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumSwaps(nums) {
  // Count total number of zeros
  let totalZeros = 0;

  for (const num of nums) {
    if (num === 0) totalZeros++;
  }

  // Count zeros already in their final region (last totalZeros positions)
  const arrayLength = nums.length;
  let zerosAlreadyInPlace = 0;

  for (let i = arrayLength - 1; i >= arrayLength - totalZeros; i--) {
    if (nums[i] === 0) zerosAlreadyInPlace++;
  }

  return totalZeros - zerosAlreadyInPlace;
}
console.log({ minimumSwaps: minimumSwaps([0, 1, 0, 3, 12]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function averageValue(nums) {
  let count = 0,
    sum = 0;

  for (const num of nums) {
    if (num % 2 === 0 && num % 3 === 0) {
      sum += num;
      count++;
    }
  }

  return count ? Math.floor(sum / count) : 0;
}
console.log({ averageValue: averageValue([1, 2, 4, 7, 10]) });

/**
 * @param {number} n
 * @returns {number[]}
 */
function decimalRepresentation(n) {
  let digitCount = 0,
    remaining = n;

  while (remaining > 0) {
    remaining = Math.floor(remaining / 10);
    digitCount++;
  }

  const components = [];
  let placeValue = 10 ** (digitCount - 1);

  while (placeValue > 0) {
    const digit = Math.floor(n / placeValue);

    if (digit !== 0) components.push(digit * placeValue);

    n = n % placeValue;
    placeValue = Math.floor(placeValue / 10);
  }

  return components;
}
console.log({ decimalRepresentation: decimalRepresentation(102) });

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} destination
 * @returns {boolean}
 */
function validPath(n, edges, source, destination) {
  if (source === destination) return true;

  const graph = Array.from({ length: n }, () => []);

  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const visited = new Set([source]);
  const queue = [source];
  let idx = 0;

  while (idx < queue.length) {
    const currentNode = queue[idx++];

    for (const neighbor of graph[currentNode]) {
      if (visited.has(neighbor)) continue;

      visited.add(neighbor);

      if (neighbor === destination) return true;

      queue.push(neighbor);
    }
  }

  return false;
}
console.log({
  validPath: validPath(
    3,
    [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
    0,
    2,
  ),
});

/**
 * @param {number} n
 * @returns {number}
 */
function distinctIntegers(n) {
  return n > 1 ? n - 1 : n;
}
console.log({ distinctIntegers: distinctIntegers(1) });

/**
 * @param {string} s
 * @returns {string}
 */
function smallestPalindrome(s) {
  const frequency = new Array(26).fill(0);

  for (const char of s) {
    const charIndex = char.charCodeAt(0) - 'a'.charCodeAt(0);
    frequency[charIndex]++;
  }

  const result = [];
  let centerChar = '';

  for (let i = 0; i < frequency.length; i++) {
    const count = frequency[i];
    const currentChar = String.fromCharCode(i + 'a'.charCodeAt(0));

    if (count === 0) continue;

    if (count % 2 !== 0) centerChar = currentChar;

    const halfCount = Math.floor(count / 2);

    for (let copy = 0; copy < halfCount; copy++) {
      result.push(currentChar);
    }
  }

  if (centerChar) result.push(centerChar);

  // Don't mirror the middle character
  const start = result.length - (centerChar ? 2 : 1);

  for (let i = start; i >= 0; i--) {
    result.push(result[i]);
  }

  return result.join('');
}
console.log({ smallestPalindrome: smallestPalindrome('acbbbca') });

/**
 * @param {number[]} citations
 * @returns {number}
 */
function hIndex(citations) {
  const n = citations.length;
  const count = new Array(n + 1).fill(0);

  for (const citation of citations) {
    if (citation >= n) count[n]++;
    else count[citation]++;
  }

  let papers = 0;

  for (let h = n; h >= 0; h--) {
    papers += count[h];
    if (papers >= h) return h;
  }

  return 0;
}
console.log({ hIndex: hIndex([1, 3, 1]) });

/**
 * @param {number[]} citations
 * @returns {number}
 */
function hIndex(citations) {
  let low = 0,
    high = citations.length - 1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    const papersCount = citations.length - mid;

    if (citations[mid] >= papersCount) high = mid - 1;
    else low = mid + 1;
  }

  return citations.length - low;
}
console.log({ hIndex: hIndex([1, 3, 1]) });

/**
 * @param {number} n
 * @returns {number[]}
 */
function lexicalOrder(n) {
  const result = [];
  let currentNum = 1;

  for (let num = 0; num < n; num++) {
    result.push(currentNum);

    if (currentNum * 10 <= n) {
      currentNum *= 10;
    } else {
      while (currentNum % 10 === 9 || currentNum >= n) {
        currentNum = Math.floor(currentNum / 10);
      }

      currentNum += 1;
    }
  }

  return result;
}
console.log({ lexicalOrder: lexicalOrder(13) });

/**
 * @param {number} area
 * @returns {number[]}
 */
function constructRectangle(area) {
  for (let width = Math.floor(Math.sqrt(area)); width >= 1; width--) {
    if (area % width === 0) return [area / width, width];
  }

  return [];
}
console.log({ constructRectangle: constructRectangle(10) });

/**
 * @param {number} n
 * @param {number} k
 * @returns {number}
 */
function numberOfChild(n, k) {
  const trips = Math.floor(k / (n - 1));
  const steps = k % (n - 1);
  return trips % 2 === 1 ? n - steps - 1 : steps;
}
console.log({ numberOfChild: numberOfChild(3, 5) });

/**
 * @param {string} startTime
 * @param {string} endTime
 * @returns {number}
 */
function secondsBetweenTimes(startTime, endTime) {
  /**
   * @param {string} time
   * @returns {number}
   */
  function getSeconds(time) {
    const [hours, minutes, seconds] = time.split(':').map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  }

  return getSeconds(endTime) - getSeconds(startTime);
}
console.log({
  secondsBetweenTimes: secondsBetweenTimes('12:34:56', '13:00:00'),
});

/**
 * @param {number} mainTank
 * @param {number} additionalTank
 * @returns {number}
 */
function distanceTraveled(mainTank, additionalTank) {
  return (
    (mainTank + Math.min(Math.floor((mainTank - 1) / 4), additionalTank)) * 10
  );
}
console.log({ distanceTraveled: distanceTraveled(8, 10) });

/**
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @returns {string}
 */
function dayOfTheWeek(day, month, year) {
  const week = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  /**
   * @param {number} y
   * @returns {boolean}
   */
  function isLeap(y) {
    return y % 400 === 0 || (y % 4 === 0 && y % 100 !== 0);
  }

  /**
   * @param {number} y
   * @returns {number}
   */
  function leapYearsUntil(y) {
    return Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400);
  }

  let days = 0;

  // Days from complete years since 1971
  days += (year - 1971) * 365;

  // Extra days from leap years
  days += leapYearsUntil(year - 1) - leapYearsUntil(1970);

  // Days from complete months in the current year
  for (let i = 0; i < month - 1; i++) {
    days += monthDays[i];
  }

  // Leap day if past February
  if (isLeap(year) && month > 2) days++;

  // Days in the current month
  days += day - 1;

  // Jan 1, 1971 was Friday (index 5)
  return week[(5 + days) % 7];
}
console.log({ dayOfTheWeek: dayOfTheWeek(31, 8, 2019) });

/**
 * @param {number} numOnes
 * @param {number} numZeros
 * @param {number} numNegOnes
 * @param {number} k
 * @returns {number}
 */
function kItemsWithMaximumSum(numOnes, numZeros, numNegOnes, k) {
  const onesTaken = Math.min(numOnes, k);
  k -= onesTaken;

  const zerosTaken = Math.min(numZeros, k);
  k -= zerosTaken;

  const negOnesTaken = Math.min(numNegOnes, k);

  return onesTaken - negOnesTaken;
}
console.log({ kItemsWithMaximumSum: kItemsWithMaximumSum(1, 1, 48, 45) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function lastVisitedIntegers(nums) {
  const ans = [],
    seen = [];
  let count = 0;

  for (const num of nums) {
    if (num !== -1) {
      seen.push(num);
      count = 0;
    } else {
      count++;

      const idx = seen.length - count;

      if (idx < 0) ans.push(-1);
      else ans.push(seen[idx]);
    }
  }

  return ans;
}
console.log({ lastVisitedIntegers: lastVisitedIntegers([1, 2, 1, -1, -1]) });

/**
 * @param {string} s
 * @returns {number}
 */
function secondHighest(s) {
  let first = -1,
    second = -1;

  for (const ch of s) {
    const digit = Number(ch);

    if (digit > first) {
      second = first;
      first = digit;
    } else if (digit > second && digit < first) second = digit;
  }

  return second;
}
console.log({ secondHighest: secondHighest('abc1111') });

/**
 * @param {string[]} first
 * @param {string[]} second
 * @returns {string}
 */
function generateStr(first, second) {
  if (first.length < second.length) return generateStr(second, first);

  const result = [];
  let index = 0;

  while (index < first.length) {
    result.push(first[index]);
    if (second[index]) result.push(second[index]);
    index++;
  }

  return result.join('');
}

/**
 * @param {string} s
 * @returns {string}
 */
function reformat(s) {
  const chars = [],
    digits = [];

  for (const ch of s) {
    if (ch >= '0' && ch <= '9') digits.push(ch);
    else chars.push(ch);
  }

  const diff = chars.length - digits.length;
  if (!(diff >= -1 && diff <= 1)) return '';

  return generateStr(chars, digits);
}
console.log({ reformat: reformat('ab12c') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function dominantIndex(nums) {
  let max = 0,
    secondMax = 0,
    maxIdx = 0;

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];

    if (num > max) {
      secondMax = max;
      max = num;
      maxIdx = i;
    } else if (num > secondMax) secondMax = num;
  }

  return max >= secondMax * 2 ? maxIdx : -1;
}
console.log({ dominantIndex: dominantIndex([1, 2, 3, 1, 6]) });

/**
 * @param {number[][]} grid
 * @param {number} k
 * @returns {number[][]}
 */
function shiftGrid(grid, k) {
  const m = grid.length,
    n = grid[0].length;
  const total = m * n;

  k %= total;

  const result = Array.from({ length: m }, () => Array(n));

  for (let i = 0; i < total; i++) {
    const sourceRow = Math.floor(i / n);
    const sourceCol = i % n;

    const newIndex = (i + k) % total;

    const newRow = Math.floor(newIndex / n);
    const newCol = newIndex % n;

    result[newRow][newCol] = grid[sourceRow][sourceCol];
  }

  return result;
}
console.log({
  shiftGrid: shiftGrid(
    [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ],
    1,
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function dominantIndices(nums) {
  let dominantCount = 0,
    suffixSum = 0,
    suffixCount = 0;

  for (let i = nums.length - 1; i >= 0; i--) {
    if (suffixCount > 0) {
      const suffixAverage = suffixSum / suffixCount;

      if (nums[i] > suffixAverage) dominantCount++;
    }

    suffixSum += nums[i];
    suffixCount++;
  }

  return dominantCount;
}
console.log({ dominantIndices: dominantIndices([5, 4, 3]) });

/**
 * @param {string} s
 * @returns {number}
 */
function maxActiveSectionsAfterTrade(s) {
  const n = s.length;
  let cnt1 = 0;

  for (const c of s) {
    if (c === '1') cnt1++;
  }

  const zeroBlocks = [];
  let i = 0;

  while (i < n) {
    const start = i;
    while (i < n && s[i] === s[start]) {
      i++;
    }
    if (s[start] === '0') {
      zeroBlocks.push(i - start);
    }
  }

  const m = zeroBlocks.length;
  if (m < 2) return cnt1;

  let bestGain = 0; // Optimal Increment

  for (let j = 0; j < m - 1; j++) {
    bestGain = Math.max(bestGain, zeroBlocks[j] + zeroBlocks[j + 1]);
  }

  return cnt1 + bestGain;
}
console.log({ maxActiveSectionsAfterTrade: maxActiveSectionsAfterTrade('01') });

/**
 * @param {number[][]} logs
 * @param {number} k
 * @returns {number[]}
 */
function findingUsersActiveMinutes(logs, k) {
  const uam = new Map();

  for (const [id, time] of logs) {
    if (!uam.has(id)) uam.set(id, new Set());
    uam.get(id).add(time);
  }

  const result = new Array(k).fill(0);

  for (const value of uam.values()) {
    result[value.size - 1]++;
  }

  return result;
}
console.log({
  findingUsersActiveMinutes: findingUsersActiveMinutes(
    [
      [1, 1],
      [2, 2],
      [2, 3],
    ],
    4,
  ),
});

/**
 * @param {string[]} cpdomains
 * @returns {string[]}
 */
function subdomainVisits(cpdomains) {
  const counts = new Map();

  for (const cpdomain of cpdomains) {
    const [countStr, domain] = cpdomain.split(' ');
    const count = Number(countStr);

    const parts = domain.split('.');
    let cur = '';

    for (let i = parts.length - 1; i >= 0; i--) {
      cur = parts[i] + (i < parts.length - 1 ? '.' : '') + cur;
      counts.set(cur, (counts.get(cur) || 0) + count);
    }
  }

  const result = [];

  for (const [domain, count] of counts) {
    result.push(`${count} ${domain}`);
  }

  return result;
}
console.log({
  subdomainVisits: subdomainVisits(['9001 discuss.leetcode.com']),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function uniqueXorTriplets(nums) {
  const n = nums.length;
  if (n <= 2) return n;

  let ans = 1;

  while (ans <= n) {
    ans <<= 1;
  }

  return ans;
}
console.log({ uniqueXorTriplets: uniqueXorTriplets([3, 1, 2, 4, 5]) });

/**
 * @param {number} x
 * @param {number} y
 * @returns {string}
 */
function winningPlayer(x, y) {
  const maxMoves = Math.min(x, Math.floor(y / 4));
  return maxMoves % 2 === 0 ? 'Bob' : 'Alice';
}
console.log({ winningPlayer: winningPlayer(4, 11) });

/**
 * @param {string} num1
 * @param {string} num2
 * @returns {string}
 */
function complexNumberMultiply(num1, num2) {
  /**
   * @param {string} complex
   * @returns {number[]}
   */
  function parseComplexNumber(complex) {
    const [realPart, imaginaryPart] = complex.split('+');
    return [Number(realPart), Number(imaginaryPart.split('i')[0])];
  }

  const [real1, imaginary1] = parseComplexNumber(num1);
  const [real2, imaginary2] = parseComplexNumber(num2);

  const resultReal = real1 * real2 - imaginary1 * imaginary2;
  const resultImaginary = real1 * imaginary2 + imaginary1 * real2;

  return `${resultReal}+${resultImaginary}i`;
}
console.log({ complexNumberMultiply: complexNumberMultiply('1+-1i', '1+-1i') });

/**
 * @param {number} n
 * @returns {number}
 */
function countVowelStrings(n) {
  /**
   * @param {number} index
   * @param {number} len
   * @returns {number}
   */
  function backtrack(index, len) {
    if (len === n) return 1;

    let count = 0;

    for (let i = index; i < 5; i++) {
      count += backtrack(i, len + 1);
    }

    return count;
  }

  return backtrack(0, 0);
}
console.log({ countVowelStrings: countVowelStrings(33) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function predictTheWinner(nums) {
  /**
   * @param {number} left
   * @param {number} right
   * @returns {number}
   */
  function backtrack(left, right) {
    if (left === right) return nums[left];

    const takeLeft = nums[left] - backtrack(left + 1, right);
    const takeRight = nums[right] - backtrack(left, right - 1);

    return Math.max(takeLeft, takeRight);
  }

  return backtrack(0, nums.length - 1) >= 0;
}
console.log({ predictTheWinner: predictTheWinner([1, 5, 233, 7]) });

/**
 * @param {number[]} piles
 * @returns {boolean}
 */
function stoneGame(piles) {
  const cache = {};

  /**
   * @param {number} left
   * @param {number} right
   * @returns {number}
   */
  function backtrack(left, right) {
    if (left === right) return piles[left];

    const key = `${left}-${right}`;

    if (key in cache) return cache[key];

    const first = piles[left] - backtrack(left + 1, right);
    const second = piles[right] - backtrack(left, right - 1);
    cache[key] = first > second ? first : second;

    return cache[key];
  }

  return backtrack(0, piles.length - 1) >= 0;
}
console.log({ stoneGame: stoneGame([5, 3, 4, 5]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function missingInteger(nums) {
  const unique = new Set(nums);
  let prefix = nums[0],
    i = 1;

  while (i < nums.length && nums[i] === nums[i - 1] + 1) {
    prefix += nums[i++];
  }

  while (unique.has(prefix)) {
    prefix++;
  }

  return prefix;
}
console.log({ missingInteger: missingInteger([1, 2, 5, 6, 12, 13, 14]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function largestSumAfterKNegations(nums, k) {
  nums.sort((a, b) => Math.abs(b) - Math.abs(a));

  for (let i = 0; i < nums.length && k > 0; i++) {
    if (nums[i] < 0) {
      nums[i] *= -1;
      k--;
    }
  }

  if (k % 2 === 1) nums[nums.length - 1] *= -1;

  return nums.reduce((sum, num) => sum + num, 0);
}
console.log({
  largestSumAfterKNegations: largestSumAfterKNegations([3, -1, 0, 2], 3),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maximumXOR(nums) {
  let result = 0;

  for (const num of nums) {
    result |= num;
  }

  return result;
}
console.log({ maximumXOR: maximumXOR([2, 6]) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function findSubarrays(nums) {
  const seenSums = new Set();

  for (let i = 0; i < nums.length - 1; i++) {
    const currentSum = nums[i] + nums[i + 1];

    if (seenSums.has(currentSum)) return true;

    seenSums.add(currentSum);
  }

  return false;
}
console.log({ findSubarrays: findSubarrays([1, 2, 3, 4, 5]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxSum(nums) {
  const maxNums = Array.from({ length: 10 }, () => Array(2).fill(0));
  let maxSum = -1;

  /**
   * @param {number} digit
   * @param {number} num
   */
  function add(digit, num) {
    const vals = maxNums[digit];

    if (vals[0] < num) {
      vals[1] = vals[0];
      vals[0] = num;
    } else if (vals[1] < num) vals[1] = num;

    const [first, second] = vals;

    if (second > 0) maxSum = Math.max(maxSum, first + second);
  }

  for (const num of nums) {
    let val = num,
      digit = 0;

    while (val) {
      digit = Math.max(val % 10, digit);
      val = Math.floor(val / 10);
    }

    add(digit, num);
  }

  return maxSum;
}
console.log({ maxSum: maxSum([51, 71, 17, 24, 42]) });

/**
 * @param {string} licensePlate
 * @param {string[]} words
 * @returns {string}
 */
function shortestCompletingWord(licensePlate, words) {
  /**
   * @param {string} text
   * @returns {number[]}
   */
  function getCounts(text) {
    const counts = new Array(26).fill(0);

    for (const char of text.toLowerCase()) {
      const index = char.charCodeAt(0) - 97;

      if (index >= 0 && index < 26) {
        counts[index]++;
      }
    }

    return counts;
  }

  const target = getCounts(licensePlate);
  let result = '';

  for (const word of words) {
    const counts = getCounts(word);
    let valid = true;

    for (let i = 0; i < target.length; i++) {
      if (counts[i] < target[i]) {
        valid = false;
        break;
      }
    }

    if (valid && (!result || word.length < result.length)) {
      result = word;
    }
  }

  return result;
}
console.log({
  shortestCompletingWord: shortestCompletingWord('1s3 PSt', [
    'step',
    'steps',
    'stripe',
    'stepple',
  ]),
});

/**
 * @param {string} s
 * @returns {string}
 */
function getSmallestString(s) {
  const digits = s.split('');

  for (let i = 0; i < digits.length - 1; i++) {
    if (+digits[i] % 2 === +digits[i + 1] % 2) {
      if (digits[i] > digits[i + 1]) {
        [digits[i], digits[i + 1]] = [digits[i + 1], digits[i]];
        break;
      }
    }
  }

  return digits.join('');
}
console.log({ getSmallestString: getSmallestString('40') });

/**
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function stringHash(s, k) {
  const hashedChars = [];
  let charSum = 0;

  for (let i = 0; i < s.length; i++) {
    charSum += s[i].charCodeAt(0) - 97;

    if (i % k === k - 1) {
      hashedChars.push(String.fromCharCode((charSum % 26) + 97));
      charSum = 0;
    }
  }

  return hashedChars.join('');
}
console.log({ stringHash: stringHash('abcdefgh', 4) });

/**
 * @param {string} tiles
 * @returns {number}
 */
function numTilePossibilities(tiles) {
  const counts = new Array(26).fill(0);

  for (const char of tiles) {
    counts[char.charCodeAt(0) - 65]++;
  }

  let total = 0;

  function dfs() {
    for (let i = 0; i < counts.length; i++) {
      counts[i]--;

      if (counts[i] >= 0) {
        total++;
        dfs();
      }

      counts[i]++;
    }
  }

  dfs();

  return total;
}
console.log({ numTilePossibilities: numTilePossibilities('AABBC') });

/**
 * @param {string} s
 * @returns {number}
 */
function maximumLengthSubstring(s) {
  const freq = new Array(26).fill(0);
  let left = 0,
    maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    freq[s[right].charCodeAt(0) - 97]++;

    while (freq[s[right].charCodeAt(0) - 97] > 2) {
      freq[s[left].charCodeAt(0) - 97]--;
      left++;
    }

    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}
console.log({ maximumLengthSubstring: maximumLengthSubstring('bcbbbcba') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function longestSubsequence(nums) {
  let xor = 0,
    hasNonZero = false;

  for (const num of nums) {
    xor ^= num;
    if (num > 0) hasNonZero = true;
  }

  if (xor > 0) return nums.length;
  if (hasNonZero) return nums.length - 1;
  return 0;
}
console.log({ longestSubsequence: longestSubsequence([0, 0, 0, 0, 5]) });

/**
 * @param {string} name
 * @param {string} typed
 * @returns {boolean}
 */
function isLongPressedName(name, typed) {
  let first = 0,
    second = 0;

  while (second < typed.length) {
    if (first < name.length && name[first] === typed[second]) {
      first++;
      second++;
    } else if (first > 0 && typed[second] === name[first - 1]) second++;
    else return false;
  }

  return first === name.length;
}
console.log({ isLongPressedName: isLongPressedName('abcda', 'aabcd') });

/**
 * @param {number[]} players
 * @param {number[]} trainers
 * @returns {number}
 */
function matchPlayersAndTrainers(players, trainers) {
  let matchedPlayers = 0,
    trainerIndex = 0;

  players.sort((a, b) => a - b);
  trainers.sort((a, b) => a - b);

  while (trainerIndex < trainers.length && matchedPlayers < players.length) {
    if (trainers[trainerIndex] >= players[matchedPlayers]) {
      matchedPlayers++;
    }
    trainerIndex++;
  }

  return matchedPlayers;
}
console.log({
  matchPlayersAndTrainers: matchPlayersAndTrainers([1, 1, 1], [10]),
});

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function largestInteger(nums, k) {
  const n = nums.length;

  if (k === n) return Math.max(...nums);

  const freq = new Array(51).fill(0);

  for (const num of nums) {
    freq[num]++;
  }

  if (k === 1) {
    for (let i = 50; i >= 0; i--) {
      if (freq[i] === 1) return i;
    }

    return -1;
  }

  const first = nums[0],
    last = nums[n - 1];
  let ans = -1;

  if (freq[first] === 1) ans = Math.max(ans, first);

  if (freq[last] === 1) ans = Math.max(ans, last);

  return ans;
}
console.log({ largestInteger: largestInteger([10, 12, 9, 7, 10], 3) });

/**
 * @param {string} s
 * @param {string[]} words
 * @returns {boolean}
 */
function isPrefixString(s, words) {
  let pos = 0;

  for (const word of words) {
    for (const char of word) {
      if (pos === s.length || s[pos] !== char) return false;

      pos++;
    }

    if (pos === s.length) return true;
  }

  return false;
}
console.log({ isPrefixString: isPrefixString('a', ['aa', 'aaaa', 'banana']) });

/**
 * @param {number} n
 * @param {number[][]} reservedSeats
 * @returns {number}
 */
function maxNumberOfFamilies(n, reservedSeats) {
  const rows = {};

  for (const [row, seat] of reservedSeats) {
    if (!rows[row]) rows[row] = new Set();
    rows[row].add(seat);
  }

  let count = n * 2;

  /**
   * @param {Set<number>} seats
   * @returns {boolean}
   */
  const left = (seats) =>
    !seats.has(2) && !seats.has(3) && !seats.has(4) && !seats.has(5);

  /**
   * @param {Set<number>} seats
   * @returns {boolean}
   */
  const right = (seats) =>
    !seats.has(6) && !seats.has(7) && !seats.has(8) && !seats.has(9);

  /**
   * @param {Set<number>} seats
   * @returns {boolean}
   */
  const middle = (seats) =>
    !seats.has(4) && !seats.has(5) && !seats.has(6) && !seats.has(7);

  for (const row of Object.keys(rows)) {
    const seats = rows[row];
    const canLeft = left(seats);
    const canRight = right(seats);

    if (canLeft && canRight) continue;
    else if (canLeft || canRight || middle(seats)) count--;
    else count -= 2;
  }

  return count;
}
console.log({
  maxNumberOfFamilies: maxNumberOfFamilies(4, [
    [4, 3],
    [1, 4],
    [4, 6],
    [1, 7],
  ]),
});

/**
 * @param {string} s
 * @param {string} x
 * @param {string} y
 * @returns {string}
 */
function rearrangeString(s, x, y) {
  let prefix = '';
  let middle = '';
  let suffix = '';

  for (const c of s) {
    if (c === y) prefix += c;
    else if (c === x) suffix += c;
    else middle += c;
  }

  return prefix + middle + suffix;
}
console.log({ rearrangeString: rearrangeString('aabc', 'a', 'c') });

/**
 * @param {string} num
 * @returns {boolean}
 */
function sumGame(num) {
  const n = num.length;
  let alice = 0,
    bob = 0;
  let left = 0,
    right = 0;

  for (let i = 0; i < n / 2; i++) {
    const digit = num[i];
    if (digit === '?') left++;
    else alice += Number(digit);
  }

  for (let i = n / 2; i < n; i++) {
    const digit = num[i];
    if (digit === '?') right++;
    else bob += Number(digit);
  }

  return alice - bob + ((left - right) / 2) * 9 !== 0;
}
console.log({ sumGame: sumGame('25??') });

/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @returns {number}
 */
function minimumSumSubarray(nums, l, r) {
  const n = nums.length;
  const prefix = [0];

  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + nums[i];
  }

  const tree = new AVLTree();
  let answer = Infinity;

  for (let j = 0; j < n; j++) {
    // Insert newly eligible starting prefix
    const addIndex = j - l + 1;

    if (addIndex >= 0) {
      tree.add(prefix[addIndex]);
    }

    // Remove starting prefixes outside the window
    const removeIndex = j - r;

    if (removeIndex >= 0) {
      tree.remove(prefix[removeIndex]);
    }

    // Find largest prefix strictly smaller than current prefix
    const predecessor = tree.findPredecessor(prefix[j + 1]);

    if (predecessor !== null) {
      answer = Math.min(answer, prefix[j + 1] - predecessor);
    }
  }

  return answer === Infinity ? -1 : answer;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function distinctAverages(nums) {
  nums.sort((a, b) => a - b);

  const avg = new Set();
  let left = 0,
    right = nums.length - 1;

  while (left < right) {
    avg.add((nums[left++] + nums[right--]) / 2);
  }

  return avg.size;
}
console.log({ distinctAverages: distinctAverages([1, 100]) });

/**
 * @param {string} s
 * @returns {number}
 */
function countValidPrefixes(s) {
  let count = 0,
    diff = 0;

  for (const char of s) {
    diff += char === '0' ? 1 : -1;
    if (Math.abs(diff) <= 1) count++;
  }

  return count;
}
console.log({ countValidPrefixes: countValidPrefixes('01') });

/**
 * @param {number[]} forts
 * @returns {number}
 */
function captureForts(forts) {
  let prevIndex = -1,
    prevValue = 0,
    res = 0;

  for (let i = 0; i < forts.length; i++) {
    if (forts[i] === 0) continue;

    if (prevIndex !== -1 && prevValue !== forts[i]) {
      res = Math.max(res, i - prevIndex - 1);
    }

    prevIndex = i;
    prevValue = forts[i];
  }

  return res;
}
console.log({ captureForts: captureForts([1, 0, 0, -1, 0, 0, 0, 0, 1]) });

/**
 * @param {number} n
 * @param {number[]} requests
 * @returns {number}
 */
function elevatorRequests(n, requests) {
  let time = requests[0];

  for (let i = 1; i < requests.length; i++) {
    time += Math.abs(requests[i] - requests[i - 1]);
  }

  return time;
}
console.log({ elevatorRequests: elevatorRequests(5, [2, 1, 4, 3]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxDigitRange(nums) {
  let maxDiff = 0,
    result = 0;

  for (const num of nums) {
    let temp = num;
    let min = 9,
      max = 0;

    while (temp) {
      const digit = temp % 10;
      min = Math.min(min, digit);
      max = Math.max(max, digit);
      temp = Math.floor(temp / 10);
    }

    const diff = max - min;

    if (diff > maxDiff) {
      maxDiff = diff;
      result = num;
    } else if (diff === maxDiff) result += num;
  }

  return result;
}
console.log({ maxDigitRange: maxDigitRange([5724, 111, 350]) });

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
function isMiddleElementUnique(nums) {
  const n = nums.length;
  const middleIndex = Math.floor(n / 2);
  const middle = nums[middleIndex];

  for (let i = 0; i < n; i++) {
    if (i === middleIndex) continue;
    if (nums[i] === middle) return false;
  }

  return true;
}
console.log({ isMiddleElementUnique: isMiddleElementUnique([1, 2, 2]) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumDeletions(nums) {
  const n = nums.length;
  let max = -Infinity,
    min = Infinity,
    maxI = 0,
    minI = n;

  for (let i = 0; i < n; i++) {
    const num = nums[i];

    if (num > max) {
      max = num;
      maxI = i;
    }

    if (num < min) {
      min = num;
      minI = i;
    }
  }

  const left = Math.min(minI, maxI);
  const right = Math.max(minI, maxI);

  return Math.min(right + 1, n - left, left + 1 + n - right);
}
console.log({ minimumDeletions: minimumDeletions([2, 10, 7, 5, 4, 1, 8, 6]) });

/**
 * @param {string} s
 * @returns {boolean}
 */
function checkZeroOnes(s) {
  let currentOnes = 0,
    currentZeros = 0;
  let longestOnes = 0,
    longestZeros = 0;

  for (const char of s) {
    if (char === '1') {
      currentOnes++;
      currentZeros = 0;
    } else {
      currentZeros++;
      currentOnes = 0;
    }

    longestOnes = Math.max(longestOnes, currentOnes);
    longestZeros = Math.max(longestZeros, currentZeros);
  }

  return longestOnes > longestZeros;
}
console.log({ checkZeroOnes: checkZeroOnes('1001') });

/**
 * @param {number[]} nums1
 * @returns {boolean}
 */
function uniformArray(nums1) {
  let mv = nums1[0],
    hasOdd = false;

  for (const v of nums1) {
    if (v < mv) mv = v;
    if (v & 1) hasOdd = true;
  }

  if (mv & 1) return true;

  return !hasOdd;
}
console.log({ uniformArray: uniformArray([2, 3]) });

/**
 * @param {string} s
 * @returns {number}
 */
function partitionString(s) {
  let partitions = 1;
  const seenCharacters = new Set();

  for (const char of s) {
    if (seenCharacters.has(char)) {
      partitions++;
      seenCharacters.clear();
    }

    seenCharacters.add(char);
  }

  return partitions;
}
console.log({ partitionString: partitionString('abcdef') });

/**
 * @param {number[][]} drones
 * @param {number[]} target
 * @returns {number}
 */
function nearestDrone(drones, target) {
  let minIndex = -1,
    minDistance = Infinity;
  const [tx, ty] = target;

  for (let i = 0; i < drones.length; i++) {
    const [x, y, r] = drones[i];
    const distance = Math.abs(x - tx) + Math.abs(y - ty);

    if (minDistance > distance && distance <= r) {
      minDistance = distance;
      minIndex = i;
    }
  }

  return minIndex;
}
console.log({ nearestDrone: nearestDrone([[4, 4, 5]], [8, 6]) });

/**
 * @param {number} n
 * @returns {number}
 */
function countCommas(n) {
  let p = 1000,
    res = 0;

  while (p <= n) {
    res += n - p + 1;
    p *= 1000;
  }

  return res;
}
console.log({ countCommas: countCommas(1004590) });

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function averageOfSubtree(root) {
  let result = 0;

  /**
   * @param {TreeNode | null} node
   * @returns {number[]}
   */
  function dfs(node) {
    if (!node) return [0, 0];

    const [leftSum, leftCount] = dfs(node.left);
    const [rightSum, rightCount] = dfs(node.right);

    const subtreeSum = leftSum + rightSum + node.val;
    const subtreeCount = leftCount + rightCount + 1;
    const subtreeAverage = Math.floor(subtreeSum / subtreeCount);

    if (subtreeAverage === node.val) result++;

    return [subtreeSum, subtreeCount];
  }

  dfs(root);

  return result;
}

/**
 * @param {TreeNode | null} root
 * @returns {boolean}
 */
function checkTree(root) {
  return root.val === root.left.val + root.right.val;
}

/**
 * @param {number[]} rec1
 * @param {number[]} rec2
 * @returns {boolean}
 */
function isRectangleOverlap(rec1, rec2) {
  const [left1, bottom1, right1, top1] = rec1;
  const [left2, bottom2, right2, top2] = rec2;

  const xOverlap = Math.min(right1, right2) - Math.max(left1, left2);
  const yOverlap = Math.min(top1, top2) - Math.max(bottom1, bottom2);

  return xOverlap > 0 && yOverlap > 0;
}
console.log({
  isRectangleOverlap: isRectangleOverlap([0, 0, 2, 2], [1, 1, 3, 3]),
});

/**
 * @param {TreeNode | null} root1
 * @param {TreeNode | null} root2
 * @returns {TreeNode | null}
 */
function mergeTrees(root1, root2) {
  if (!root1) return root2;
  if (!root2) return root1;

  root1.val += root2.val;

  // Assign the results back to root1's children!
  root1.left = mergeTrees(root1.left, root2.left);
  root1.right = mergeTrees(root1.right, root2.right);

  return root1;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function findShortestSubArray(nums) {
  const count = {};
  const first = {};

  let maxFreq = 0;
  let minLength = nums.length;

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];

    // Store first occurrence
    if (first[num] === undefined) first[num] = i;

    // Update frequency
    count[num] = (count[num] || 0) + 1;

    // Current frequency
    const freq = count[num];

    if (freq > maxFreq) {
      maxFreq = freq;
      minLength = i - first[num] + 1;
    } else if (freq === maxFreq) {
      minLength = Math.min(minLength, i - first[num] + 1);
    }
  }

  return minLength;
}
console.log({ findShortestSubArray: findShortestSubArray([6540]) });

/**
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function minOperations(nums, k) {
  const requiredNumbers = new Set();

  for (let num = 1; num <= k; num++) {
    requiredNumbers.add(num);
  }

  let operations = 0;

  for (let i = nums.length - 1; i >= 0; i--) {
    const currentNumber = nums[i];

    if (requiredNumbers.size === 0) break;

    if (requiredNumbers.has(currentNumber))
      requiredNumbers.delete(currentNumber);

    operations++;
  }

  return operations;
}
console.log({ minOperations: minOperations([3, 1, 5, 4, 2], 2) });

/**
 * @param {string} s
 * @returns {string}
 */
function findValidPair(s) {
  const frequency = {};

  for (const digit of s) {
    frequency[digit] = (frequency[digit] || 0) + 1;
  }

  for (let i = 0; i < s.length - 1; i++) {
    const first = s[i],
      second = s[i + 1];

    if (first === second) continue;

    if (frequency[first] === +first && frequency[second] === +second)
      return `${first}${second}`;
  }

  return '';
}
console.log({ findValidPair: findValidPair('25251555') });

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function findTilt(root) {
  let totalTilt = 0;

  /**
   * @param {TreeNode | null} currentNode
   * @returns {number}
   */
  function getSubtreeSum(currentNode) {
    if (!currentNode) return 0;

    const leftSum = getSubtreeSum(currentNode.left);
    const rightSum = getSubtreeSum(currentNode.right);
    totalTilt += Math.abs(leftSum - rightSum);

    return currentNode.val + leftSum + rightSum;
  }

  getSubtreeSum(root);

  return totalTilt;
}

/**
 * @param {TreeNode | null} root
 * @param {TreeNode | null} subRoot
 * @returns {boolean}
 */
function isSubtree(root, subRoot) {
  /**
   * @param {TreeNode | null} node
   * @returns {boolean}
   */
  function dfs(node) {
    if (!node) return false;

    const left = dfs(node.left);
    const right = dfs(node.right);
    let match = false;

    if (node.val === subRoot.val) match = isSameTree(node, subRoot);

    return left || right || match;
  }

  /**
   * @param {TreeNode | null} node
   * @param {TreeNode | null} subRoot
   * @returns {boolean}
   */
  function isSameTree(node, subRoot) {
    if (!node && !subRoot) return true;
    if (!node || !subRoot) return false;

    if (node.val !== subRoot.val) return false;

    const left = isSameTree(node.left, subRoot.left);
    const right = isSameTree(node.right, subRoot.right);

    return left && right;
  }

  return dfs(root);
}

/**
 * @param {TreeNode | null} root
 * @returns {TreeNode | null}
 */
function increasingBST(root) {
  const dummy = new TreeNode();
  let current = dummy;

  function dfs(node) {
    if (!node) return;

    dfs(node.left);

    const newNode = new TreeNode(node.val);
    current = current.right = newNode;

    dfs(node.right);
  }

  dfs(root);

  return dummy.right;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function deepestLeavesSum(root) {
  let levelSum = 0,
    queueIndex = 0;
  const queue = [root];

  while (queueIndex < queue.length) {
    const levelSize = queue.length - queueIndex;
    levelSum = 0;

    for (let i = 0; i < levelSize; i++) {
      const node = queue[queueIndex++];

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);

      levelSum += node.val;
    }
  }

  return levelSum;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countElements(nums) {
  let min = Infinity,
    max = -Infinity;
  let minCount = 0,
    maxCount = 0;

  for (const num of nums) {
    if (num < min) {
      min = num;
      minCount = 1;
    } else if (num === min) {
      minCount++;
    }

    if (num > max) {
      max = num;
      maxCount = 1;
    } else if (num === max) {
      maxCount++;
    }
  }

  if (min === max) return 0;

  return nums.length - minCount - maxCount;
}
console.log({ countElements: countElements([-94718, 813]) });

/**
 * @param {Node} root
 * @returns {number}
 */
function sumEvenGrandparent(root) {
  let sum = 0;

  /**
   * @param {Node} node
   * @param {Node} parent
   * @param {Node} grandparent
   * @returns {void}
   */
  function dfs(node, parent, grandparent) {
    if (!node) return;

    if (grandparent && grandparent.val % 2 === 0) sum += node.val;

    dfs(node.left, node, parent);
    dfs(node.right, node, parent);
  }

  dfs(root, null, null);

  return sum;
}

/**
 * @param {number[]} nums
 * @returns {number}
 */
function countSpecialIntegers(nums) {
  const occurrences = {};

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];

    if (!occurrences[num]) occurrences[num] = [];
    occurrences[num].push(i);
  }

  let specialCount = 0;

  for (const num in occurrences) {
    const indices = occurrences[num];

    if (indices.length !== 3) continue;

    const [first, second, third] = indices;

    if (second - first === third - second) specialCount++;
  }

  return specialCount;
}
console.log({ countSpecialIntegers: countSpecialIntegers([8, 8, 8, 8]) });

/**
 * @param {TreeNode | null} root1
 * @param {TreeNode | null} root2
 * @returns {number[]}
 */
function getAllElements(root1, root2) {
  /**
   * @param {TreeNode | null} node
   * @returns {number[]}
   */
  function extractInorder(node) {
    const elements = [];

    /**
     * @param {TreeNode | null} currentNode
     */
    function dfs(currentNode) {
      if (!currentNode) return;
      dfs(currentNode.left);
      elements.push(currentNode.val);
      dfs(currentNode.right);
    }

    dfs(node);
    return elements;
  }

  const list1 = extractInorder(root1);
  const list2 = extractInorder(root2);
  const merged = [];

  let p1 = 0,
    p2 = 0;

  while (p1 < list1.length && p2 < list2.length) {
    if (list1[p1] <= list2[p2]) merged.push(list1[p1++]);
    else merged.push(list2[p2++]);
  }

  while (p1 < list1.length) {
    merged.push(list1[p1++]);
  }

  while (p2 < list2.length) {
    merged.push(list2[p2++]);
  }

  return merged;
}

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function goodNodes(root) {
  let count = 0;

  /**
   * @param {TreeNode | null} node
   * @param {number} maxValue
   */
  function dfs(node, maxValue) {
    if (!node) return;

    if (node.val >= maxValue) {
      count++;
      maxValue = node.val;
    }

    dfs(node.left, maxValue);
    dfs(node.right, maxValue);
  }

  dfs(root, -Infinity);

  return count;
}

class BSTIterator {
  constructor(root) {
    this.current = root;
    this.goLeft();
  }

  next() {
    const current = this.stack.pop();
    this.current = current.right;
    this.goLeft();

    return current.val;
  }

  hasNext() {
    return this.stack.length > 0;
  }

  goLeft() {
    while (this.current) {
      this.stack.push(this.current);
      this.current = this.current.left;
    }
  }
}

/**
 * @param {number[]} nums
 * @returns {TreeNode | null}
 */
function constructMaximumBinaryTree(nums) {
  /**
   * @param {number} left
   * @param {number} right
   * @returns {number}
   */
  function findMaxIndex(left, right) {
    let maxIndex = left;

    for (let i = left; i <= right; i++) {
      if (nums[maxIndex] < nums[i]) maxIndex = i;
    }

    return maxIndex;
  }

  /**
   * @param {number} left
   * @param {number} right
   * @returns {TreeNode | null}
   */
  function buildTree(left, right) {
    if (left > right) return null;

    const maxIndex = findMaxIndex(left, right);
    const node = new TreeNode(nums[maxIndex]);

    node.left = buildTree(left, maxIndex - 1);
    node.right = buildTree(maxIndex + 1, right);

    return node;
  }

  return buildTree(0, nums.length - 1);
}

/**
 * @param {number[]} nums
 * @param {number} x
 * @returns {number}
 */
function minOperations(nums, x) {
  const sum = nums.reduce((sum, num) => sum + num, 0);
  const goal = sum - x;

  if (goal < 0) return -1;

  let l = 0;
  let curr = 0;
  let maxLen = -1;

  for (let r = 0; r < nums.length; r++) {
    curr += nums[r];

    while (curr > goal && l <= r) {
      curr -= nums[l++];
    }

    if (curr === goal) maxLen = Math.max(maxLen, r - l + 1);
  }

  return maxLen === -1 ? -1 : nums.length - maxLen;
}
console.log({ minOperations: minOperations([1, 1, 4, 2, 3], 5) });

/**
 * @param {TreeNode | null} root
 * @param {number} val
 * @returns {TreeNode | null}
 */
function insertIntoBST(root, val) {
  /**
   * @param {TreeNode | null} currentNode
   * @returns {TreeNode}
   */
  function insertNode(currentNode) {
    if (!currentNode) return new TreeNode(val);

    if (currentNode.val < val)
      currentNode.right = insertNode(currentNode.right);
    else currentNode.left = insertNode(currentNode.left);

    return currentNode;
  }

  return insertNode(root);
}

/**
 * @param {number} label
 * @returns {number[]}
 */
function pathInZigZagTree(label) {
  const result = [];
  let nodeCount = 1,
    level = 1;

  while (label >= nodeCount * 2) {
    nodeCount *= 2;
    level++;
  }

  while (level > 0) {
    result.push(label);

    const max = Math.pow(2, level) - 1;
    const min = Math.pow(2, level - 1);

    label = Math.floor((max + min - label) / 2);
    level--;
  }

  return result.reverse();
}
console.log({ pathInZigZagTree: pathInZigZagTree(14) });

/**
 * @param {TreeNode | null} root
 * @param {number} val
 * @returns {TreeNode | null}
 */
function insertIntoMaxTree(root, val) {
  /**
   * @param {TreeNode} node
   * @returns {TreeNode}
   */
  function createNewRoot(node) {
    const newNode = new TreeNode(val);
    newNode.left = node;

    return newNode;
  }

  if (val > root.val) return createNewRoot(root);

  /**
   * @param {TreeNode | null} node
   * @returns {TreeNode | null}
   */
  function traverse(node) {
    if (!node) return new TreeNode(val);

    if (val > node.val) return createNewRoot(node);

    node.right = traverse(node.right);

    return node;
  }

  return traverse(root);
}

/**
 * @param {string} s
 * @param {string[][]} knowledge
 * @returns {string}
 */
function evaluate(s, knowledge) {
  const knowledgeMapping = {};
  let isBracketOpen = false,
    currentKey = '';

  for (const [key, value] of knowledge) {
    knowledgeMapping[key] = value;
  }

  let result = '';

  for (let idx = 0; idx < s.length; idx++) {
    const char = s[idx];

    if (char === '(' && !isBracketOpen) {
      isBracketOpen = true;
      continue;
    }

    if (isBracketOpen && char !== ')') currentKey += char;

    if (isBracketOpen && char === ')') {
      isBracketOpen = false;

      result += knowledgeMapping[currentKey] ?? '?';

      currentKey = '';
      continue;
    }

    if (!isBracketOpen) result += char;
  }

  return result;
}
console.log({ evaluate: evaluate('hi(name)', [['a', 'b']]) });

/**
 * @param {TreeNode | null} root
 * @returns {void}
 */
function recoverTree(root) {
  let prev = null;
  let first = null;
  let second = null;

  /**
   * @param {TreeNode | null} node
   * @returns {void}
   */
  function traverse(node) {
    if (!node) return;

    traverse(node.left);

    if (prev && prev.val > node.val) {
      if (!first) first = prev;
      second = node;
    }

    prev = node;

    traverse(node.right);
  }

  traverse(root);

  [first.val, second.val] = [second.val, first.val];
}

/**
 * @param {number} n
 * @returns {boolean}
 */
function checkGoodInteger(n) {
  let squareSum = 0,
    digitSum = 0;

  while (n) {
    const digit = n % 10;
    squareSum += digit ** 2;
    digitSum += digit;
    n = Math.floor(n / 10);
  }

  return squareSum - digitSum >= 50;
}
console.log({ checkGoodInteger: checkGoodInteger(19) });

/**
 * @param {number} n
 * @param {number} s
 * @returns {number}
 */
function largestInteger(n, s) {
  if (s > 9 * n) return -1;

  if (s === 0) return 0;

  let largestNumber = 0;

  while (n) {
    const currentDigit = Math.min(s, 9);
    largestNumber = largestNumber * 10 + currentDigit;
    s -= currentDigit;
    n--;
  }

  return largestNumber;
}
console.log({ largestInteger: largestInteger(2, 19) });

/**
 * @param {number[]} nums
 * @returns {number[]}
 */
function rearrangeArray(nums) {
  const frequency = new Array(101).fill(0);
  let maxFrequency = 0;

  for (const num of nums) {
    frequency[num]++;
    maxFrequency = Math.max(maxFrequency, frequency[num]);
  }

  const result = [];

  while (maxFrequency > 0) {
    for (let num = 0; num < frequency.length; num++) {
      if (frequency[num] > 0) {
        result.push(num);
        frequency[num]--;
      }
    }

    maxFrequency--;
  }

  return result;
}
console.log({ rearrangeArray: rearrangeArray([3, 1, 3, 2, 1, 3]) });

/**
 * @param {number[][]} intervals
 * @returns {number}
 */
function countIntersectingIntervals(intervals) {
  let count = 0;

  for (let i = 0; i < intervals.length; i++) {
    for (let j = i + 1; j < intervals.length; j++) {
      const [start1, end1] = intervals[i];
      const [start2, end2] = intervals[j];

      if (start1 <= end2 && start2 <= end1) {
        count++;
      }
    }
  }

  return count;
}
console.log({
  countIntersectingIntervals: countIntersectingIntervals([
    [1, 2],
    [2, 3],
    [3, 4],
  ]),
});

/**
 * @param {string} s
 * @returns {boolean}
 */
function checkValidString(s) {
  const len = s.length - 1;
  let openCount = 0,
    closeCount = 0;

  for (let i = 0; i <= len; i++) {
    if (s[i] === '(' || s[i] === '*') openCount++;
    else openCount--;

    if (s[len - i] === ')' || s[len - i] === '*') closeCount++;
    else closeCount--;

    if (openCount < 0 || closeCount < 0) return false;
  }

  return true;
}
console.log({ checkValidString: checkValidString('()') });

/**
 * @param {TreeNode | null} root
 * @returns {string}
 */
function tree2str(root) {
  let treeString = '';

  /**
   * @param {TreeNode | null} node
   * @returns {void}
   */
  function traverse(node) {
    if (!node) return;

    treeString += node.val;

    if (node.left) {
      treeString += '(';
      traverse(node.left);
      treeString += ')';
    }

    if (!node.left && node.right) treeString += '()';

    if (node.right) {
      treeString += '(';
      traverse(node.right);
      treeString += ')';
    }
  }

  traverse(root);

  return treeString;
}

/**
 * @param {string} s
 * @returns {number}
 */
function scoreOfParentheses(s) {
  const stack = [0];

  for (const char of s) {
    if (char === '(') {
      stack.push(0);
    } else {
      const inner = stack.pop();

      if (inner === 0) {
        stack[stack.length - 1] += 1;
      } else {
        stack[stack.length - 1] += 2 * inner;
      }
    }
  }

  return stack[0];
}
console.log({ scoreOfParentheses: scoreOfParentheses('()()') });

/**
 * @param {TreeNode | null} root
 * @returns {number}
 */
function countDominantNodes(root) {
  let dominantCount = 0;

  /**
   * @param {TreeNode | null} node
   * @returns {number}
   */
  function traverse(node) {
    if (!node) return 0;

    const leftMax = traverse(node.left);
    const rightMax = traverse(node.right);
    const nodeValue = node.val;

    if (leftMax <= nodeValue && rightMax <= nodeValue) dominantCount++;

    return Math.max(nodeValue, leftMax, rightMax);
  }

  traverse(root);

  return dominantCount;
}

/**
 * @param {TreeNode | null} root
 * @param {number} targetSum
 * @returns {number[][]}
 */
function pathSum(root, targetSum) {
  const paths = [];
  let currentSum = 0;

  /**
   * @param {TreeNode | null} node
   * @param {number[]} currentPath
   * @returns {void}
   */
  function traverse(node, currentPath) {
    if (!node) return;

    const value = node.val;
    currentSum += value;
    currentPath.push(value);

    if (!node.left && !node.right && currentSum === targetSum)
      paths.push([...currentPath]);

    traverse(node.left, currentPath);
    traverse(node.right, currentPath);

    currentPath.pop();
    currentSum -= value;
  }

  traverse(root, []);

  return paths;
}

/**
 * @param {number[][]} graph
 * @returns {number[][]}
 */
function allPathsSourceTarget(graph) {
  const allPaths = [];
  const destination = graph.length - 1;

  /**
   * @param {number} node
   * @param {number[]} currentPath
   * @returns {void}
   */
  function traverse(node, currentPath) {
    if (node === destination) {
      allPaths.push([...currentPath, node]);
      return;
    }

    currentPath.push(node);

    for (const neighbor of graph[node]) {
      traverse(neighbor, currentPath);
    }

    currentPath.pop();
  }

  traverse(0, []);

  return allPaths;
}
console.log({
  allPathsSourceTarget: allPathsSourceTarget([[1, 2], [3], [3], []]),
});

/**
 * @param {string[][]} board
 * @param {string} word
 * @returns {boolean}
 */
function exist(board, word) {
  const row = board.length,
    col = board[0].length;
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];

  /**
   * @param {number} i
   * @param {number} j
   * @param {number} index
   * @returns {boolean}
   */
  function traverse(i, j, index) {
    if (index === word.length) return true;

    if (i < 0 || j < 0 || i >= row || j >= col || board[i][j] !== word[index])
      return false;

    const originalChar = board[i][j];
    board[i][j] = '#';

    let found = false;

    for (let k = 0; k < 4; k++) {
      if (traverse(i + dr[k], j + dc[k], index + 1)) {
        found = true;
        break;
      }
    }

    board[i][j] = originalChar;

    return found;
  }

  for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
      if (traverse(i, j, 0)) return true;
    }
  }

  return false;
}
console.log({
  exist: exist(
    [
      ['A', 'B', 'C', 'E'],
      ['S', 'F', 'C', 'S'],
      ['A', 'D', 'E', 'E'],
    ],
    'ABCCED',
  ),
});

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minimumPrefixLength(nums) {
  for (let i = nums.length - 2; i >= 0; i--) {
    if (nums[i] >= nums[i + 1]) return i + 1;
  }

  return 0;
}
console.log({ minimumPrefixLength: minimumPrefixLength([1, 2, 3, 4]) });

/**
 * @param {string[][]} responses
 * @returns {string}
 */
function findCommonResponse(responses) {
  let result = '',
    maxCount = -1;
  const counts = {};

  for (const resp of responses) {
    const unique = [...new Set(resp)];

    for (const word of unique) {
      counts[word] = (counts[word] || 0) + 1;

      if (counts[word] > maxCount) {
        maxCount = counts[word];
        result = word;
      } else if (counts[word] === maxCount) {
        if (result > word) result = word;
      }
    }
  }

  return result;
}
console.log({
  findCommonResponse: findCommonResponse([
    ['good', 'ok', 'good'],
    ['ok', 'bad'],
    ['bad', 'notsure'],
    ['great', 'good'],
  ]),
});

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @param {number} x
 * @returns {number[]}
 */
function occurrencesOfElement(nums, queries, x) {
  const indices = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === x) indices.push(i);
  }

  const result = [];

  for (const query of queries) {
    const index = indices[query - 1];
    result.push(index !== undefined ? index : -1);
  }

  return result;
}
console.log({ occurrencesOfElement: occurrencesOfElement([1, 2, 3], [10], 5) });

/**
 * @param {number} num
 * @param {number} sum
 * @returns {string}
 */
function maxSumOfSquares(num, sum) {
  if (sum > num * 9) return '';

  let count = 0;
  const result = [];

  while (count < num) {
    const digit = Math.min(sum, 9);
    result.push(digit);
    sum -= digit;
    count++;
  }

  return result.join('');
}
console.log({ maxSumOfSquares: maxSumOfSquares(2, 3) });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function maxAlternatingSum(nums) {
  const n = nums.length;

  for (let i = 0; i < n; i++) {
    nums[i] *= nums[i];
  }

  nums.sort((a, b) => a - b);

  let ans = 0;

  for (let i = 0; i < Math.floor(n / 2); i++) {
    ans -= nums[i];
  }

  for (let i = Math.floor(n / 2); i < n; i++) {
    ans += nums[i];
  }

  return ans;
}
console.log({ maxAlternatingSum: maxAlternatingSum([1, 2, 3]) });

/**
 * @param {number} n
 * @param {number} k
 * @returns {string[]}
 */
function generateValidStrings(n, k) {
  const result = [];

  /**
   * @param {string} str
   * @param {number} score
   * @returns {void}
   */
  function backtrack(str, score) {
    if (str.length === n) {
      if (score <= k) result.push(str);
      return;
    }

    backtrack(str + '0', score);

    if (str[str.length - 1] !== '1') backtrack(str + '1', score + str.length);
  }

  backtrack('', 0);
  return result;
}
console.log({ generateValidStrings: generateValidStrings(12, 66) });

/**
 * @param {string} target
 * @returns {string[]}
 */
function stringSequence(target) {
  const result = ['a'];
  const current = ['a'];

  while (current.join('') !== target) {
    const i = current.length - 1;

    if (current[i] === target[i]) current.push('a');
    else current[i] = String.fromCharCode(current[i].charCodeAt(0) + 1);

    result.push(current.join(''));
  }

  return result;
}
console.log({ stringSequence: stringSequence('abc') });

/**
 * @param {number[]} nums
 * @returns {number}
 */
function minSwaps(nums) {
  const digitSum = [];

  for (let i = 0; i < nums.length; i++) {
    let num = nums[i],
      sum = 0;

    while (num) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }

    digitSum.push([nums[i], sum, i]);
  }

  digitSum.sort((a, b) => a[1] - b[1] || a[0] - b[0]);

  let swapCount = 0;
  const visited = new Set();

  for (let i = 0; i < digitSum.length; i++) {
    if (visited.has(i)) continue;

    let current = i,
      cycleLength = 0;

    while (!visited.has(current)) {
      visited.add(current);
      cycleLength++;
      current = digitSum[current][2];
    }

    swapCount += cycleLength - 1;
  }

  return swapCount;
}
console.log({ minSwaps: minSwaps([37, 100]) });
