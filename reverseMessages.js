// ✅ Task 1: Decode the Following Reversed Messages
function decodeMessage(reversedStr) {
  return reversedStr.split('').reverse().join('');
}

// Message 1
let message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
console.log("Decoded Message 1:", decodeMessage(message1));

// Message 2
let message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
console.log("Decoded Message 2:", decodeMessage(message2));

// Message 3
let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
console.log("Decoded Message 3:", decodeMessage(message3));

// Message 4
let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
console.log("Decoded Message 4:", decodeMessage(message4));


// ✅ Task 2: Write your own reverse messages

// Step 1: Write your own inspirational messages
let myMessage1 = "Success is built on small steps.";
let myMessage2 = "Learning never stops.";
let myMessage3 = "Believe in yourself.";

// Step 2: Convert messages to reversed character arrays dynamically
function encodeMessage(message) {
  return message.split('').reverse().join('');
}

// Step 3: Log original and reversed messages
console.log("\n--- My Custom Messages ---");
console.log("Original Message 1:", myMessage1);
console.log("Reversed Message 1:", encodeMessage(myMessage1));

console.log("Original Message 2:", myMessage2);
console.log("Reversed Message 2:", encodeMessage(myMessage2));

console.log("Original Message 3:", myMessage3);
console.log("Reversed Message 3:", encodeMessage(myMessage3));