// اظهار نوع المتغير

/*document.writeln(typeof 3)
document.writeln(typeof name)*/





//العمليات الحسابية و عوامل التخصيص

/* let x=3;
let y=4;
let z= y ** x;
z /= 6;
document.writeln(z); 
diffrence between let and var is that let is block scope and var is function scope;
const is a constant variable and a block scope too;
*/





// طريقة الاستبدال 

/* let name= "med$yacine$glm";
document.body.innerHTML(name.replace(/\$/g,'_')); */





// طرق العرض  

/* document.writeln(3)
alert("hello world") showed up as an alert at the top of the page;
console.log(1) only showed to the programmer;
document.body.innerHTML += 'hello world'
*/






// بعض اشهر الدوال في js

/* let name = 'Med';
let fname = 'Glm';
let f_name = '  yacine  ';

document.writeln(name.toUpperCase());
document.writeln(fname.toLowerCase());
document.writeln(name.concat(fname)); //= document.writeln(name + fname)
document.writeln(f_name.trim()); // removes the spaces before and after the string

*/



// طرق كشف الاخطاء

/* let num = 3 ;
try {
    document.writeln(num1);
}catch(error){
    document.writeln('error');
} */




// arrays 

/* let cars = ['BMW' , 'Mercedes' , 'Suzuki' , 'Rolse Royce'];
document.body.innerHTML += cars;
document.body.innerHTML += cars[2].toLowerCase();

for (let i=0 ; i < cars.length ; i++) {
    document.body.innerHTML += "<br>" + cars[i].toUpperCase() ;
} 
for (let car of cars) {
    document.body.innerHTML += car + "<br>";
} */





// Condition

/* let x = document.querySelector('#cond');
if (x < 7) {                    // > < == !=
    document.body.innerHTML +="<br>" + 'true';
}else {
    document.body.innerHTML += "<br>" + 'false';
} 

if (x > 8 && x != 7) {          // && - ||
    document.body.innerHTML += "<br>" + 'true';
}else {
    document.body.innerHTML += "<br>" + 'flase';
} */





// Objects
/*
 let student = {
    name : 'med',
    age : 19,
    adress: 'Algeria',
}

for (let me in student) {
document.body.innerHTML += me + ' : ' + student[me] + "<br>";
} 

access to an object field : 
normal access : student.name , student['name']
dynamic way : student[me.value]  // me is a variable that contains the name of the field ,
//  we use it when the name of the field is unknown or dynamic ,
//  or when we want to access the fields of the object one after the other using a loop with one variable.


let family = {
    father : {
        name : 'bounekhla',
        age : 61 ,
    },
    mother : {
        name : 'lhorma',
        age : 57,
    },
    son : {
        name : 'med',
        age : 19,
    },
}
 
for (let child in family) {
    document.body.innerHTML += child + "<br>";

    let key = family[child];
    for (let prop in key) {
        document.body.innerHTML += prop + ' : ' + key[prop] + "<br>";
    }
}*/





// Functions 

/* 
//old way to declare a function
function cnt_slr(abs) {
    let all = 30000;
    for (let i = 1 ; i <= abs ; i++) {
        all -= 1000;
    }
    document.body.innerHTML += 'final salary is : ' + all;
};
cnt_slr(5); 

//new way to declare a function
const cnt_dbl = (number) => {
    return number * 2;
}

const cnt_dbl2 = number => number * 2; 
// if the function has only one line we can omit the return statement and the curly braces

//filter function 
const ages = [12 , 13 , 15 , 20 , 60 , 34]
const filterage = ages.filter(age => age >= 18);
console.log(filterage); // [20 , 60 , 34]

function filterages2(ages) {
    return ages.filter(function(age){return age >= 18;});
} 
filterages2(ages); // [20 , 60 , 34]

*/





// loops 

/* for (let i=0 ; i <= 10 ; i++) {
       document.body.innerHTML += i;
    }

   let i = 0;
   while (i <=10) {
       document.body.innerHTML += i;
       i += 1;
    }
*/




// switch case 

/* let name = 'med';
switch(name) {
    case 'rev':
        document.body.innerHTML += 'its rev';
        break;
    case 'wiw':
        document.body.innerHTML += 'its wiw';
        break;
    case 'med':
        document.body.innerHTML += 'its med';
        break;    
}*/





// this and how to bind it to an object

/*const person = {
    name : 'med',
    walk() {
    console.log(this);
    }
};

person.walk(); // this refers to the person object

const walk = person.walk;
walk(); // this refers to the global object (window in browsers) because walk is called as a standalone function
// so the general rule is that "this" refers to the object that is calling the function, if there is no object then it refers to the global object

//if we want to bind the function to the person object we can use the bind method
const walk2 = person.walk.bind(person);
walk2(); // this refers to the person object because we bound the function to the person object
*/

const ages = [12 , 13 , 15 , 20 , 60 , 34]
const isAdult =  (ages) => {
    for(let age of ages) {
        if (age >= 18) {
            return true;
        }else {
            return false;
        }
    }
}
console.log(isAdult(ages)); // true





