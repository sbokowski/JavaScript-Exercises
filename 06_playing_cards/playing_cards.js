// Javascipt : lesson 
//
// build a random playing card gengerator 
// using Javascript arrays, Math.random() 
// and functions.
//
// Oval idea . Lets go threw the code 
//Every time we run getCard(), JavaScript randomly
// selects a card value and a suit.

function getCard() {

    const values = [
        'A', '1', '2', '3', '4', '5', '6',
        '7', '8', '9', '10', 'J', 'Q', 'K'
    ];

    const suits = [
        'clubs',
        'spades',
        'hearts',
        'diamonds'
    ];

    const valueIdx = Math.floor(Math.random() * values.length);
    const value = values[valueIdx];

    const suitIdx = Math.floor(Math.random() * suits.length);
    const suit = suits[suitIdx];

    console.log(value, suit);

    return { value: value, suit: suit };
}

getCard();
