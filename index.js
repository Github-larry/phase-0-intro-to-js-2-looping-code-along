
function writeCards(names, event) {
    const messages = []; // new array to hold our thank-you strings
    for (let i = 0; i < names.length; i++) {
        messages.push(`Thank you, ${names[i]}, for the wonderful ${event} gift!`);
    }
    return messages;
}

// Logs numbers from the given number down to 0 (inclusive)
function countDown(number) {
    while (number >= 0) {
        console.log(number);
        number--; // be sure to decrement so we don’t loop forever
    }
}

// Export for the tests to see
module.exports = { writeCards, countDown };
