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

// let programming = 'javascript';

// function typeSafe() {
//     programming = 'typescript';
//     console.log(programming);
// }

// typeSafe();

// block scope, the bad habit of using var
// if you use 'var' within a block scope,
// nothing will happen therefore,
// block scope does not apply when you use 'var'
// example code 
// let tinggi = 8;
// if (tinggi > 6) {
//     var lebar = 10;
// }

// console.log("lebar in scope if : ", lebar);

// for (let index = 0; index < 10; index++) {
//     var lebar = index;
// }

// console.log("lebar in scope for : ", lebar);

// if you use 'const' and 'let' within a scope,
// the code will not execute and an error message
// will be displayed
// example code 
// let tinggi = 8;
// if (tinggi > 6) {
//     const lebar = 10;
// }

// console.log("tinggi in scope if : ", tinggi);
// console.log("lebar in scope if : ", lebar);


// for (let index = 0; index < 10; index++) {
//     let lebar = index;
// }

// console.log("lebar in scope for : ", lebar);

// lexical scope
// likely, nested scope in nested function

// function hiringEmployee() {
//     const employeePositions = 'Programmer';

//     function employeeReferences() {
//         let kenalan = `Kenalan dari divisi ${employeePositions} boleh dijadikan masukan refernsi karyawan`;
//         console.log(kenalan);
//     }

//     employeeReferences(); 
// }

// console.log(hiringEmployee());


// const hasilPerpangkatan = function (nilai) {
//     return nilai * nilai;
// }

// console.log(hasilPerpangkatan(5));

// function duaKali(func) {
//     func()
//     func()
// }

// function lemparDadu() {
//     const hasil = Math.floor(Math.random() * 6 ) + 1;
//     console.log(hasil)
// }

// duaKali(lemparDadu); 

// function hasilnyaAdalahFunction() {
//     const rand = Math.random();
//     if(rand > 0.10) {
//         return function() {
//             console.log('Selamat, angkanya lebih besar');
//         }
//     } else {
//         return function() {
//             console.log('Maaf, mungkin bisa coba lagi');
//         }
//     }
// }

// const result = hasilnyaAdalahFunction();

// const aboutMe = {
//     name : 'Iqbal',
//     region : 'Indonesia',
//     state : 'Jakarta',
//     enthusiast : 'Web Developer',
//     introduction : function() { // this method, method is function in object
//         return `Hi, i,m ${this.name}, a ${this.enthusiast} programmer, from ${this.state}, ${this.region}`;
//     }
// }

// function teriak(msg) {
//     try {
//         console.log(msg);
//     } catch (error) {
//         console.log(error);
//         console.log('Silahkan masukkan tipe data string pada argumen teriak()');
//     }
// }

// const angka = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// angka.forEach(function (el) {
//     if (el % 2 === 0) {
//         console.log(el);
//     }
// });

// const examGrades = [
//     {
//         name : 'Andy',
//         grade : 75,
//     }, 
//     {
//         name : 'Brian',
//         grade : 85,
//     },
//     {
//         name : 'Cindy',
//         grade : 80,
//     },
//     {
//         name : 'Dion',
//         grade : 78,
//     },
//     {
//         name : 'Emmanuel',
//         grade : 80,
//     },
//     {
//         name : 'Franky',
//         grade : 82,
//     },
// ];

// examGrades.forEach(function(examGrade) {
//     console.log(`${examGrade.name} have grades ${examGrade.grade}`);
// });

// const number = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const doubleNumber = number.map(function (num) {
//     return num * 2;
// });

// const examGrades = [
//     {
//         name : 'Andy',
//         grade : 75,
//     }, 
//     {
//         name : 'Brian',
//         grade : 85,
//     },
//     {
//         name : 'Cindy',
//         grade : 80,
//     },
// ];

// const studentList = examGrades.map(function (examGrade) {
//     return examGrade.name.toUpperCase();
// });

// Arrow Function
// const perpangkatan = (x) => {
//     return x * x;
// };

// const perkalian = (x, y) => {
//     return x * y;
// };

// const mathRand = () => {
//     return Math.floor(Math.random() * 1000);
// };

// const mathRand = () => (
//     Math.floor(Math.random() * 1000)
// );

// const sum = (a, b) => a + b;

// setTimeout(() => {
//     console.log('Hello...');
// }, 5000);

// setTimeout(() => {
//     console.log('Are you there...??');
// }, 10000);

// setInterval(() => {
//     console.log('I went go away right now...!');
// }, 10000);

// const number = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const oddNumber = number.filter(n => {
//     return n % 2 === 1;
// });

// const belowNumber = number.filter(n => {
//     return n < 5;
// });

// const studentScores = [
//     {
//         name : 'Andy',
//         score : 75,
//     }, 
//     {
//         name : 'Brian',
//         score : 85,
//     },
//     {
//         name : 'Chad',
//         score : 60,
//     },
//     {
//         name : 'Dave',
//         score : 55,
//     },
// ];

// const goodScore = studentScores.filter((student) => student.score >= 85);

// const studentGood = goodScore.map((student) => student.name);

// const allPretty = studentScores.filter((student) => student.score < 85 && student.score >= 75)
//                     .map((student) => student.name);

// const prettyGoodScore = studentScores.filter((student) => student.score >= 75);

// const nameFilter = studentScores.filter((student) => student.name.includes("a"));

// const examScore = [80, 90, 75, 79, 83, 87];
// const isGraduate = examScore.every((score) => score >= 75);

// const words = ['we', 'are', 'here'];
// const anyFourChar = words.some((word) => word.length === 4);

// function greeting(name, msg = 'Selamat Bekerja') {
//     console.log(`${name}, ${msg}`);
// }

// const number = [1,2,3,4,5];
// const name = ['Andy', 'Brian', 'Chad', 'Dave'];

// const merge = [...number, ...name];

// const visitor = {
//     seqNum : 21,
//     name : 'Andy',
// }

// const detail = {
//     purpose : 'Renewing a passport',
//     counter : '31 - Immigration',
// }

// const visitorDetails = {...visitor, ...detail}

// const players = ['Andy', 'Brian', 'Chad', 'Dave', 'Evan', 'Frank', 'Giorgio'];

// const winners = (gold, silver, bronze, ...otherPlayers) => {
//     console.log(`Medali emas diraih : ${gold}`);
//     console.log(`Medali silver diraih : ${silver}`);
//     console.log(`Medali bronze diraih : ${bronze}`);
//     console.log(`dan pemain lainnya : ${otherPlayers}`);
// }

// const [gold, silver, bronze, ...otherPlayers] = players;

const user = {
    name: 'Alex',
    email: 'alex771@email.com',
    role: 'user',
}

// const {name : nama, email} = user;

const userRole = ({name, role}) => {
    return `Role dari ${name} adalah ${role}`;
}

const studentScores = [
    {
        name : 'Andy',
        score : 75,
    }, 
    {
        name : 'Brian',
        score : 85,
    },
    {
        name : 'Chad',
        score : 60,
    },
    {
        name : 'Dave',
        score : 55,
    },
];

const student = studentScores.map(({name, score}) => {
    return `${name} score is ${score}`;
});
