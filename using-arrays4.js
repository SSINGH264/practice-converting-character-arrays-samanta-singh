// Task 1: Decode the Following Reversed Messages
let messageOne = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let messageTwo = "!ecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let messageThree = "!elpoep rehto morf tnereﬃd on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let messageFour = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

function decodeMessage(codedMessage) {
  return codedMessage.split('').reverse().join('');
};

// Decoding and logging each message
console.log("Message 1:", decodeMessage(messageOne));
console.log("Message 2:", decodeMessage(messageTwo));
console.log("Message 3:", decodeMessage(messageThree));
console.log("Message 4:", decodeMessage(messageFour)); //thank you for the positive messages!

//Task 2: Write your own reverse messages

let motivatingQuoteOne = "All our dreams can come true, if we have the courage to pursue them.";
let motivatingQuoteTwo = "Believe you can and you're halfway there.";

// Function to reverse a message using positiveQuote as the parameter name
function reverseMessage(positiveQuote) {
  return positiveQuote.split('').reverse().join('');
}

// Reverse the quotes
let reversedQuoteOne = reverseMessage(motivatingQuoteOne);
let reversedQuoteTwo = reverseMessage(motivatingQuoteTwo);

// Log the reversed quotes
console.log("Reversed Motivating Quote 1:", reversedQuoteOne);
console.log("Reversed Motivating Quote 2:", reversedQuoteTwo);