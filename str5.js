let sentence = "learning is fun";
let words = sentence.split(' ');
let result = "";

for (let i = 0; i < words.length; i++) {
    let word = words[i];
    result += word.charAt(0).toUpperCase() + word.slice(1) + (i === words.length - 1 ? "" : " ");
}

console.log(result); // Output: Learning Is Fun