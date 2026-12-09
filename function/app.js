// function lemparDadu() {
//     console.log(Math.floor(Math.random() * 6) + 1);
// }

// function checkSound() {
//     console.log('Tes...Tes...');
//     console.log('Satu...Dua...Tiga...');
// }

// checkSound();

// function fruits(name) {
//     console.log(`ini adalah buah ${name}`)
// }

// fruits('Apel');


// multiple argument and parameter in function
// function hitungan(a, b, c) {
//     const total = a + b / c;
//     console.log(total);
// }

// hitungan(10, 20, 5);

// return in function
// function hitungan(a, b, c) {
//     if ( typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number' ) {
//         return false;
//     }

//     return a / c + b;
// }

let programming = 'javascript';

function typeSafe() {
    programming = 'typescript';
    console.log(programming);
}

typeSafe();
