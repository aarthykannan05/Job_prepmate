
const codingChallenges = [
    {
        id: 1,
        title: "Reverse a String",
        description: "Write a JavaScript function called `reverseString` that takes a string as input and returns the string reversed. Do not use built-in reverse method for arrays.",
        difficulty: "Easy",
        initialCode: "function reverseString(str) {\n  // Your code here\n  \n}",
        tests: [
            { input: "hello", expected: "olleh" },
            { input: "interview", expected: "weivretni" },
            { input: "12345", expected: "54321" },
        ]
    },
    {
        id: 2,
        title: "Find the Largest Number",
        description: "Write a JavaScript function called `findLargest` that takes an array of numbers as input and returns the largest number in the array.",
        difficulty: "Medium",
        initialCode: "function findLargest(arr) {\n  // Your code here\n  \n}",
        tests: [
            { input: [3, 5, 2, 8, 1], expected: 8 },
            { input: [-1, -5, -2, -8], expected: -1 },
        ]
    }
   
];

export default codingChallenges;