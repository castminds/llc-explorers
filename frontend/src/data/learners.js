export const learners = [
    {
        name: 'Milo',
        icon: ':rocket:',
        tint: '#ff9a3d',
        games: [
            {
                name: 'Letter Sounds',
                icon: ':letters:',
                rounds: [
                    [
                        'Say “moon” with me. What letter does it start with?',
                        ':moon:|Moon',
                        ['M', 'S', 'T'],
                        0,
                        'Say “moon” slowly. What sound do you hear first?',
                    ],
                    [
                        'Here comes the sun! What letter does “sun” start with?',
                        ':sun:|Sun',
                        ['B', 'S', 'M'],
                        1,
                        'Stretch out the first sound in “sun.”',
                    ],
                    [
                        'That’s a bear! What letter does “bear” start with?',
                        ':bear:|Bear',
                        ['T', 'M', 'B'],
                        2,
                        'Say “bear” slowly. Listen to the first sound.',
                    ],
                ],
            },
            {
                name: 'Count It',
                icon: ':apple:',
                rounds: [
                    [
                        'Let’s count the apples. How many are there?',
                        ':apple: :apple: :apple:',
                        ['2', '3', '4'],
                        1,
                    ],
                    [
                        'Look at all those stars! How many can you count?',
                        ':star: :star: :star: :star: :star:',
                        ['4', '5', '6'],
                        1,
                    ],
                    [
                        'Quack, quack! How many ducks do you see?',
                        ':duck: :duck:',
                        ['2', '3', '4'],
                        0,
                    ],
                ],
            },
            {
                name: 'What Comes Next?',
                icon: ':puzzle:',
                rounds: [
                    [
                        'Star, moon. Star, moon. What comes next?',
                        ':star: :moon: :star: :moon: ?',
                        [':moon:|Moon', ':sun:|Sun', ':star:|Star'],
                        2,
                    ],
                    [
                        'Apple, pear. Apple, pear. Can you finish the pattern?',
                        ':apple: :pear: :apple: :pear: ?',
                        [':apple:|Apple', ':pear:|Pear', ':orange:|Orange'],
                        0,
                    ],
                    [
                        'Car, bus. Car, bus. Who’s next in line?',
                        ':car: :bus: :car: :bus: ?',
                        [':train:|Train', ':car:|Car', ':bus:|Bus'],
                        1,
                    ],
                ],
            },
            {
                name: 'Rhyme Time',
                icon: ':music:',
                rounds: [
                    [
                        'Say “cat” with me. What rhymes with cat? Hat, dog, or sun?',
                        ':cat:|Cat',
                        [':hat:|Hat', ':dog:|Dog', ':sun:|Sun'],
                        0,
                        'Say the words out loud. Which two end with the same sound?',
                    ],
                    [
                        'What rhymes with “bee”? Boat, tree, or duck?',
                        ':bee:|Bee',
                        [':boat:|Boat', ':tree:|Tree', ':duck:|Duck'],
                        1,
                    ],
                    [
                        'What rhymes with “fox”? Fish, cake, or box?',
                        ':fox:|Fox',
                        [':fish:|Fish', ':cake:|Cake', ':box:|Box'],
                        2,
                    ],
                ],
            },
            {
                name: 'Who Has More?',
                icon: ':strawberry:',
                rounds: [
                    [
                        'We’re sharing strawberries. Which plate has more?',
                        '',
                        [
                            ':strawberry: :strawberry:|Two strawberries',
                            ':strawberry: :strawberry: :strawberry: :strawberry:|Four strawberries',
                        ],
                        1,
                        'Try counting the berries on each plate.',
                    ],
                    [
                        'The bunnies found carrots! Which pile has fewer?',
                        '',
                        [
                            ':carrot: :carrot:|Two carrots',
                            ':carrot: :carrot: :carrot:|Three carrots',
                        ],
                        0,
                    ],
                    [
                        'Which two groups have the same number of stars? Tap the matching group.',
                        ':star: :star: :star:|Three stars',
                        [
                            ':star: :star:|Two stars',
                            ':star: :star: :star:|Three stars',
                        ],
                        1,
                    ],
                ],
            },
            {
                name: 'Little Stories',
                icon: ':book:',
                rounds: [
                    [
                        'You want to grow a flower. What do you do first? Plant a seed, pick the flower, or smell it?',
                        ':tulip:|Flower',
                        [
                            ':sprout:|Plant a seed',
                            ':flowers:|Pick the flower',
                            ':nose:|Smell the flower',
                        ],
                        0,
                    ],
                    [
                        'Your shoes are by the door. What goes on first? Shoes, socks, or a hat?',
                        ':shoe:|Shoes',
                        [':shoe:|Shoes', ':sock:|Socks', ':cap:|Hat'],
                        1,
                    ],
                    [
                        'You just built a snowman. What can you give him for a nose? A mitten, a boot, or a carrot?',
                        ':snowman:|Snowman',
                        [':mittens:|Mitten', ':boot:|Boot', ':carrot:|Carrot'],
                        2,
                    ],
                ],
            },
            {
                name: 'What’s Missing?',
                icon: ':magnifier:',
                rounds: [
                    [
                        'One number went missing! Count with me. One, two… what comes next? Then four.',
                        '1 · 2 · ? · 4',
                        ['3', '5', '1'],
                        0,
                    ],
                    [
                        'Count with me. Three, four… which number goes in the middle before six?',
                        '3 · 4 · ? · 6',
                        ['2', '5', '4'],
                        1,
                    ],
                    [
                        'We’re almost at ten! Seven, eight… what comes next? Then ten.',
                        '7 · 8 · ? · 10',
                        ['6', '8', '9'],
                        2,
                    ],
                ],
            },
        ],
    },
    {
        name: 'Theo',
        icon: ':dinosaur:',
        tint: '#4fe07a',
        games: [
            {
                name: 'Find the Color',
                icon: ':paint:',
                rounds: [
                    [
                        'Can you find the red one?',
                        '',
                        [':blue:|Blue', ':red:|Red', ':green:|Green'],
                        1,
                    ],
                    [
                        'Which one is yellow, like the sun?',
                        '',
                        [':yellow:|Yellow', ':purple:|Purple', ':blue:|Blue'],
                        0,
                    ],
                    [
                        'Find the one that’s green, like grass.',
                        '',
                        [':red:|Red', ':green:|Green', ':yellow:|Yellow'],
                        1,
                    ],
                ],
            },
            {
                name: 'Match the Shape',
                icon: ':triangle:',
                rounds: [
                    [
                        'Round and round! Can you find another circle?',
                        'shape:circle',
                        ['shape:square', 'shape:triangle', 'shape:circle'],
                        2,
                    ],
                    [
                        'This triangle has three corners. Which one looks just like it?',
                        'shape:triangle',
                        ['shape:triangle', 'shape:circle', 'shape:square'],
                        0,
                    ],
                    [
                        'Here’s a square. Can you find its match?',
                        'shape:square',
                        ['shape:circle', 'shape:square', 'shape:triangle'],
                        1,
                    ],
                ],
            },
            {
                name: 'Little Numbers',
                icon: ':chick:',
                rounds: [
                    [
                        'Peep, peep! Can you find one little chick?',
                        '',
                        [':chick: :chick:|Two chicks', ':chick:|One chick'],
                        1,
                    ],
                    [
                        'Where are the two chicks?',
                        '',
                        [':chick: :chick:|Two chicks', ':chick:|One chick'],
                        0,
                    ],
                    [
                        'Let’s find three chicks. One, two, three!',
                        '',
                        [
                            ':chick: :chick:|Two chicks',
                            ':chick: :chick: :chick:|Three chicks',
                        ],
                        1,
                    ],
                ],
            },
            {
                name: 'Big and Little',
                icon: ':elephant:',
                rounds: [
                    [
                        'Oh, look! Two elephants. Tap the big one.',
                        '',
                        [
                            'small::elephant:|Little elephant',
                            'large::elephant:|Big elephant',
                        ],
                        1,
                    ],
                    [
                        'Can you find the little ball?',
                        '',
                        ['small::ball:|Little ball', 'large::ball:|Big ball'],
                        0,
                    ],
                    [
                        'Which teddy bear is bigger?',
                        '',
                        [
                            'large::teddy:|Big teddy bear',
                            'small::teddy:|Little teddy bear',
                        ],
                        0,
                    ],
                ],
            },
            {
                name: 'Snack or Toy?',
                icon: ':basket:',
                rounds: [
                    [
                        'I’m hungry! Which one can we eat?',
                        '',
                        [
                            ':teddy:|Teddy bear',
                            ':apple:|Apple',
                            ':car:|Toy car',
                        ],
                        1,
                    ],
                    [
                        'Let’s play! Which one goes in the toy box?',
                        '',
                        [
                            ':ball:|Ball',
                            ':banana:|Banana',
                            ':strawberry:|Strawberry',
                        ],
                        0,
                    ],
                    [
                        'We’re packing a snack. What should we take?',
                        '',
                        [':puzzle:|Puzzle', ':train:|Toy train', ':pear:|Pear'],
                        2,
                    ],
                ],
            },
            {
                name: 'Make That Face',
                icon: ':happy:',
                explore: [
                    [
                        ':happy:',
                        'Happy',
                        'Show me your biggest smile! What makes you happy?',
                    ],
                    [
                        ':sad:',
                        'Sad',
                        'That face looks sad. Can you show me a sad face?',
                    ],
                    [
                        ':surprised:',
                        'Surprised',
                        'Surprise! Can you make your mouth round like this?',
                    ],
                ],
                prompt: 'Pick a face and make it with me.',
            },
            {
                name: 'On, Under, or Next To?',
                icon: ':box:',
                rounds: [
                    [
                        'Can you find Teddy on top of the box?',
                        '',
                        [
                            'place:on|Teddy on the box',
                            'place:under|Teddy under the box',
                        ],
                        0,
                    ],
                    [
                        'Teddy’s hiding under the box! Can you find him?',
                        '',
                        [
                            'place:on|Teddy on the box',
                            'place:under|Teddy under the box',
                        ],
                        1,
                    ],
                    [
                        'Can you find Teddy sitting next to the box?',
                        '',
                        [
                            'place:under|Teddy under the box',
                            'place:beside|Teddy beside the box',
                        ],
                        1,
                    ],
                ],
            },
        ],
    },
    {
        name: 'Finn',
        icon: ':bear:',
        tint: '#c08bff',
        games: [
            {
                name: 'Animal Sounds',
                icon: ':cow:',
                explore: [
                    [':cow:', 'Cow', 'Moo! Can you moo like a cow?'],
                    [':dog:', 'Dog', 'Woof, woof! Hi, puppy!'],
                    [
                        ':cat:',
                        'Cat',
                        'Meow! Can you make a little kitty sound?',
                    ],
                ],
                prompt: 'Who do you want to hear?',
            },
            {
                name: 'Find the Picture',
                icon: ':teddy:',
                rounds: [
                    [
                        'Where’s the ball?',
                        '',
                        [':ball:|Ball', ':teddy:|Teddy bear'],
                        0,
                    ],
                    [
                        'Yum! Can you find the banana?',
                        '',
                        [':car:|Car', ':banana:|Banana'],
                        1,
                    ],
                    [
                        'Can you find Teddy?',
                        '',
                        [':teddy:|Teddy bear', ':ball:|Ball'],
                        0,
                    ],
                ],
            },
            {
                name: 'Move With Me',
                icon: ':clap:',
                explore: [
                    [':clap:', 'Clap', 'Clap with me! Clap, clap, clap!'],
                    [':wave:', 'Wave', 'Give me a little wave. Hi, Finn!'],
                    [
                        ':footprints:',
                        'Stomp',
                        'Let’s stomp like a dinosaur! Stomp, stomp!',
                    ],
                ],
                prompt: 'Let’s move! Pick one.',
            },
            {
                name: 'Touch Your Nose',
                icon: ':nose:',
                explore: [
                    [':nose:', 'Nose', 'Boop! Can you touch your nose?'],
                    [':ear:', 'Ear', 'That’s an ear. Can you find your ear?'],
                    [':hand:', 'Hand', 'Show me your hand. High five!'],
                ],
                prompt: 'Pick a picture, then find it on your body.',
            },
            {
                name: 'Beep Beep!',
                icon: ':car:',
                explore: [
                    [':car:', 'Car', 'Beep, beep! Can you pretend to drive?'],
                    [':train:', 'Train', 'Choo choo! Here comes the train!'],
                    [
                        ':airplane:',
                        'Airplane',
                        'Whoosh! Stretch your arms out and fly!',
                    ],
                ],
                prompt: 'Let’s make silly sounds. Pick a ride!',
            },
            {
                name: 'Find Its Twin',
                icon: ':sock:',
                rounds: [
                    [
                        'Here’s a sock. Where’s the other sock?',
                        ':sock:|Sock',
                        [':shoe:|Shoe', ':sock:|Sock'],
                        1,
                    ],
                    [
                        'Quack! Can you find another duck?',
                        ':duck:|Duck',
                        [':duck:|Duck', ':chick:|Chick'],
                        0,
                    ],
                    [
                        'Where’s the other apple?',
                        ':apple:|Apple',
                        [':banana:|Banana', ':apple:|Apple'],
                        1,
                    ],
                ],
            },
            {
                name: 'One for Teddy',
                icon: ':teddy:',
                rounds: [
                    [
                        'Teddy wants one banana. Can you find one?',
                        '',
                        [
                            ':banana:|One banana',
                            ':banana: :banana:|Two bananas',
                        ],
                        0,
                    ],
                    [
                        'Teddy found a friend! Can you give them two apples?',
                        '',
                        [':apple:|One apple', ':apple: :apple:|Two apples'],
                        1,
                    ],
                    [
                        'One berry for Teddy, please!',
                        '',
                        [
                            ':strawberry: :strawberry:|Two berries',
                            ':strawberry:|One berry',
                        ],
                        1,
                    ],
                ],
            },
        ],
    },
];
