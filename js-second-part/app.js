// for ( let i = 1; i <= 10; i += 1 ) {
//     console.log('Objek berada di loop');
//     console.log(i);
// }

// for ( let i = 1; i <= 20; i += 2 ) {
//     console.log('Objek berada di loop');
//     console.log(i);
// }

// for ( let i = 20; i >= 0; i-= 2 ) {
//     console.log(i);
// }

// for ( let i = 2; i <= 20; i*=2 ) {
//     console.log(i);
// }

// const animals = ['cat', 'sheep', 'monkey', 'dog', 'koala'];

// for ( let i = 0; i < animals.length; i++ ) {
//     console.log(i + 1, animals[i]);
// }

// const pilihan = 'abcd';

// for ( let i = 1; i <= 5; i++ ) {
//     console.log(`${i}. Soal nomor ${i}`);
//     for ( let j = 0; j < pilihan.length; j++ ) {
//         console.log(`   ${pilihan[j]}. Pilihan Jawaban`);
//     }
// }

// const password = 'Hello123';

// let guess = prompt('enter the password');
// while ( guess !== password ) {
//     guess = prompt('enter the password');
// }

// alert('Congrats! the password is correct');

// let input = prompt('Hey, say something');
// while (true) {
//     input = prompt(input);
//     if ( input.toLowerCase() === 'stop' ) break;
// }

// alert('ok');

// game tebak tebakan angka dengan while

// let maximum = parseInt(prompt('Masukkan nilai maksimal'));
// while (!maximum) {
//     maximum = parseInt(prompt('Masukkan nilai maksimal'));
// }

// const targetNum = Math.floor(Math.random() * maximum) + 1;
// console.log(targetNum);

// let guess = parseInt(prompt('Isi tebakan pertama kamu'));
// let attemps = 1;

// while ( parseInt(guess) !== targetNum ) {
//     attemps++;
//     if ( guess > targetNum ) {
//         guess = prompt('Terlalu tinggi! tebak lagi:');
//     } else {
//         guess = prompt('Terlalu rendah! tebak lagi:');
//     }
// }

// alert(`Selamat Tebakan mu benar! Dengan percobaan ${attemps} kali`);

// const studentScores = {
//     Andy: 75, 
//     Brian: 60,
//     Evan: 80, 
//     Jason: 55, 
// }

// for ( let student in studentScores ) {
//     console.log(`${student} memiliki skor ${studentScores[student]}`); 
// }

// let total = 0;
// let scores = Object.values(studentScores);
// for ( let score of scores ) {
//     total += score;
// }

// console.log(total / scores.length);

// const fruits = ['Banana', 'Orange', 'Apple', 'Mango'];

// for ( let fruit of fruits ) {
//     console.log(`Buah ${fruit}`);
// }

const studentRow = [
    ['Andy', 'Jason', 'Evan', 'Brian'],
    ['Sandy', 'Madison', 'Vinnie', 'Ryan'],
    ['Mandy', 'Melody', 'Anneth', 'Lucas'],
];

for ( let row of studentRow ) {
    for ( let student of row ) {
        console.log(student)
    }
}