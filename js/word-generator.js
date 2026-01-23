/*
Setence Generator Script
=====================
01/09 Advice - Always start off simple, don't overcomplicate the beginning. Start with the basics if necessary then work laterally in terms of complexity.

01/09 - v1.0 Setence Generator

I went to the store
I am very cool
They 

*/

const subjects = ['Mrs. Wilson is', 'Carlos is', 'Anthony is', 'The dog is', 'She is', 'He is', 'The cat is'];
const verbs = ['going to', 'shopping at', 'running towards', 'swimming to', 'singing at', 'yelling in', 'studying at'];
const nouns = ['the mall.', 'the hair salon.', 'the grocery store.', 'the library.', 'a lake.', 'a swamp.', 'a mountain.', 'the moon.', 'the ocean.']

const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

const generateSentence = () => {
  let arr = [];
  arr.push(rand(subjects), rand(verbs), rand(nouns))
  return arr.join(" ");
}

console.log(generateSentence());