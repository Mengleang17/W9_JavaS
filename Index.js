function challenge1(width, height) {
    let rectangleString = '';

    if (width <= 0 || height <= 0) {
        return rectangleString;
    }

    for (let i = 0; i < height; i++) {
        for (let j = 0; j < width; j++) {
            rectangleString += '*';
        }
        if (i < height - 1) {
            rectangleString += '\n';
        }
    }

    return rectangleString;
}

// OUTPUT
console.log("Challenge 1");

console.log("Number 1");
console.log(challenge1(3, 4));
console.log("Number 2");
console.log(challenge1(5, 2));
console.log("Number 3");
console.log(challenge1(5, -2));

function challenge2(arr) {
    return arr.slice().reverse(); // slice() to avoid modifying original array
}

console.log("Challenge 2");

console.log("1. ", challenge2([14,15,16,20])); // [20,16,15,14]
console.log("2. ",challenge2([5,4,3,2,1]));   // [1,2,3,4,5]
console.log("3. ",challenge2([]));            // []

function challenge3(grades) {
    if (grades.length === 0) return 0; // handle empty array
    let sum = 0;
    for (let i = 0; i < grades.length; i++) {
        sum += grades[i];
    }
    return sum / grades.length;
}

console.log("Challenge 3");

console.log("1. ",challenge3([85, 90, 78, 92])); // 86.25
console.log("2. ",challenge3([10, 20, 30]));     // 20
console.log("3. ",challenge3([]));               // 0

function countChar(text, char) {
    let count = 0;
    for (let i = 0; i < text.length; i++) {
        if (text[i] === char) {
            count++;
        }
    }
    return count;
}

console.log("Challenge 4")

console.log("1. hello world:",countChar("hello world", 'o')); // 2
console.log("2. aaa bbb a:",countChar("aaa bbb a", 'a'));   // 4
console.log("3. abc:",countChar("abc", 'd'));         // 0

function countWords(text) {
    // Trim to remove leading/trailing spaces and split by one or more spaces
    if (text.trim() === "") return 0;
    return text.trim().split(/\s+/).length;
}

console.log("Challenge 5")

console.log("1. hello world:",countWords("hello world"));            // 2
console.log("2. this is the best day:",countWords("this is the best day"));   // 5
console.log("3. a bb ccc ddddddd e:",countWords("a bb ccc ddddddd e"));     // 5

function votingSystem(votes) {
    if (votes.length === 0) return "There is no vote yet";

    // Count votes
    const counts = { A: 0, B: 0, C: 0 };
    for (let vote of votes) {
        if (counts.hasOwnProperty(vote)) {
            counts[vote]++;
        }
    }

    // Find maximum votes
    const maxVotes = Math.max(...Object.values(counts));

    // Find all winners with max votes
    const winners = Object.keys(counts).filter(candidate => counts[candidate] === maxVotes);

    if (winners.length === 1) {
        return `${winners[0]} is the winner`;
    } else {
        return `${winners.join(' and ')} are both winners`;
    }
}

console.log("Challenge 6")
console.log(votingSystem(['A', 'B', 'A', 'C', 'A'])); // A is the winner
console.log(votingSystem(['A', 'B', 'B', 'C', 'A'])); // A and B are both winners
console.log(votingSystem([]));                         // There is no vote yet