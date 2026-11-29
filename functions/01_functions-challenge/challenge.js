// Write a getCard() function which returns a random playing card object, like:
// 		{
// 			value: 'K'
// 			suit: 'clubs'
// 		}
// Pick a random value from
//----1,2,3,4,5,6,7,8,9,10,J,Q,K,A
//Pick a random suit from:
//----clubs,spades, hearts, diamonds
//Return both in an object
// define a function called get card
// no parameter , pick some value
// turn into an array
// function getCard() {
// // [1,2, 3, 4, 5, 6,7, 8,9, 10, J, 0, K, A ]
// }
function getCard () {
    const value = [
        'A',
        '1',
        '2', 
        '3',
        '4',
        '5',
        '6',
         '7',
         '8',
         '9',
         '10',
         'J',
        'Q', 
        'K',
        
    ];
   const valueId = Math.floor(Math.random() * value.length) ;
   const value = values[valueIdx];

   const suits = ['clue', 'spade', 'heart'
    'diamonds'  ];

    const suitIdx = Math.floor(Math.random() * 
    value.length);

    const suit = suit[suitIdx];
    console.log( value, suitIdx);

    // return object
    return { value: value, suit: suit};
}

console.log(getCard());

// A basic JavaScript exercise because it combines
//  several things we have been learning:
// - Arrays
// - Functions
// - Math.random()
// - Math.floor()
// - Array indexing
// - Objects
// - return
