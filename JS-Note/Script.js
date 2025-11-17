// document.write("<h1>I am human</h1>");

// function ShowDate(){
//     document.getElementById('datep').innerHTML = Date();
// }
// var a = 20;
// var b = 33;
// var sum = a+b;
// document.write(sum);
// alert User
// alert("I am fine");
// let a = 2;
// let b = 5;
// let mul = a*b;
// let div = a/b;
// let mod = a%b;
// document.write (mod);

/*1) for looping
for(let i = 1; i<=100; i++){
    document.write("Sagar <br>");
}*/

/*2) while looping
let i =0;
while(i <100){
    document.write("<br>"+i);
    i++;
}*/

/*3) Do while looping
let a = 0;
do{
    document.write(a);
    a++
}while(a<=100);*/

// Array statement
/*const days = ['sunday','monday','tuesday','wednesday','thursday'];
// document.write(days[0]);
days.forEach(
    function (san){
        // (for maintaining space on values { + " "})
         document.write(san + " ")})
    days.unshift("sagar" );
    document.write("<br>");

    days.forEach(
    function (san){
        document.write(san + " ")})*/
        // Function
        /*function calculateInterest(){
            // document.getElementById("info").innerHTML = "Sagar"
            let principle = document.getElementById('p').value;
            let time = document.getElementById('t').value;
            let rate = document.getElementById('r').value;

            let si = principle * rate * time / 100;
            document.getElementById('info').innerHTML = si;
        }*/
       //object
      /* let person = {
        fname: "Sagar",
        lname: "Shrestha",
        age: 21,
        location: "Bhaktapur",
        fullname: function(){
            return this.fname + " " + this.lname;
            // document.write(fullname);
        }
       }
       document.write(person.fullname());*/
    //    let a = Math.PI;
    // let value = 2.6;
    // let a = Math.round(value);
     /*let a = Math.pow(8,2);(for power)*/
     /*let a = Math.sqrt(25);(for square number)*/
    //    document.write(a);

    // let a = (Math.random()*5).toFixed(0);
    // document.write(a);
   /* let age = 18;
    if (age >=18) {
        console.log("You are voter!");
    } else {
        console.log("Too Young!");
    }
    for (i = 1; i <= 3; i++) {
        console.log("Numbers:",i);
    }
    function greet(name) {
        console.log("Hello " + name);
    }
    greet("Sagar");
    function sayHi() {
        alert("Hi Sagar!");
    }*/

    // subtraction and assign (-=)
    /*let x = 10;
    // same as x = x - y  x = 10-2
    x -= 2;
    console.log(x);*/

    // add and assign(+=)
    /*let x = 7;
    // same as x = x + y   x = 7+10
    x += 10;
    console.log(x)*/

    // multiplication and assign (*=)
   /* let x = 3;
    // same as x = x * y   x = 3 * 4
    x *= 4
    console.log(x);*/

    // division and assign (/=)
    /*let x = 9;
    // same as x = x / y   x = 9 / 3
    x /= 3;
    console.log(x);*/

    //Equals to (==) to check if both values are equal or not
    /*let x = 2;
    let y = 3;
    // same as x == y    x=y-- false cause they are not equal
    console.log(x==y);*/
    /*let x = 9;
    let y = 9;
    // same as x == y x=y-- true cause they are equal
    console.log(x==y);*/


    // strict equal to (===) to check if type and value are same
   /* let x = "8";
    let y = 8;
    // same as before x === y  x===y (false cause 1 is string and 1 is number)
    console.log(x===y);*/
    /*let x = 8;
    let y = 8;
    // same as before x === y x===y (true cause the are both number)
    console.log(x===y)*/


    // Not Equal (!=) { to check if its true (different from eachother) false (both are same)}
    /*let x = 5;
    let y = 7;
    console.log(x!=y);*/
    // it's true because both values are not equal
    /*let a = 5;
    let b = 5;
    console.log(a != b);*/
    // it's false because both values are equal

    // logical operator AND(&&)
    /*let x = 9;
    let y = 5;
    console.log(x>5 && y<10)
    console.log(x>5 && y>10)
    if both statements are true only then it's true or else it's false*/

    // OR (||)
    /*let x = 4;
    let y = 8;
    console.log(x>5 || y>5)
    console.log(x>5 || y<5)
    if even one statement is true then it's true only if both statements are false then it shows false*/

    //NOT (!) (reverse the result - if true then false , if false- true)
   /* let isonline = true 
    console.log(!(isonline));
    let a = 10;
    console.log(!(a < 5 ));*/

    // For loop
/*for ( let i = 1; i <=6; i++) {
    console.log(i)
}*/
// it runs from 1 to 6

// While loop
/*let x = 15;
while (x >= 13) {
  console.log("x is", x);
  x--;
}*/

// do while loop
/*let x = 5;
do {
    console.log("x:", x);
    x++;
} while (x <= 7)*/

// for  in loop
/*let person = { name: "Alice", age: 25, city: "Paris" };

for (let key in person) {
  console.log(key + ":", person[key]);
}*/

// Slice string
 /*let text ="JavaScript";
 console.log(text.slice(0,4));
 console.log(text.slice(4));*/

// Replace strings
 /*let text = "I like cats. Cats are cute.";
console.log(text.replace("cats", "dogs"));
console.log(text.replaceAll("Cats", "But dogs"));*/


// trim string()
/*let messy = "   Hello World!   ";
console.log(messy.trim());*/


// Escape Sequence Chaaracters
/*let text = "He said, \"Hello\" ";
console.log(text);*/
// any special characters that string doesnot allowed can be shown using backlash (\)

// Changing the values (Array)
/*let x = [7,8,10,"Sagar"]
//  changing the value of array /adding more elements
x[4] = 2 
console.log(x[1])
console.log(x[2])
console.log(x[3])
console.log(x[4])*/

// Adding Elements

// + Add in the End { .push() }
/*let x = ["Sagar",9,"salim",7,]
x.push(2);
console.log(x)
// adds elements at last of the elements inside an array
*/

// + Add in the Begining { .unshift() }
/*let x = ["Sagar",9,"salim",7,]
x.unshift(29);
console.log(x)*/
// adds element at begining of the elements inside an array

// Removing Elements

// Remove From End { .pop() }
/*let a =["Dog","Cat",9,5]
a.pop();
console.log(a);*/
// it removes the element which is at the last place of the elements inside the array 

// Remove From Begining { .shift() }
/*let b =["Dog","Cat",9,5]
b.shift();
console.log(b);*/
// it removes the element which is at the first place of the elements inside the array 
/*let x = [5,6,7];

for (let i = 0; i < x.length; i++) {
  console.log(x[i]);
}*/

/* Useful Array Methods for Beginners
| Method        | Purpose             | Example               | Result            |
| ------------- | ------------------- | --------------------- | ----------------- |
| `.push()`     | Add at end          | `arr.push("x")`       | adds `"x"`        |
| `.pop()`      | Remove last         | `arr.pop()`           | removes last      |
| `.unshift()`  | Add at start        | `arr.unshift("x")`    | adds first        |
| `.shift()`    | Remove first        | `arr.shift()`         | removes first     |
| `.length`     | Count items         | `arr.length`          | number            |
| `.indexOf()`  | Find position       | `arr.indexOf("x")`    | index or -1       |
| `.includes()` | Check existence     | `arr.includes("x")`   | true/false        |
| `.splice()`   | Add/remove/replace  | `arr.splice(1,1,"x")` | modifies array    |
| `.slice()`    | Copy part           | `arr.slice(1,3)`      | returns new array |
| `.join()`     | Combine into string | `arr.join(", ")`      | text              |
| `.concat()`   | Merge arrays        | `a.concat(b)`         | new array         |
| `.reverse()`  | Reverse order       | `arr.reverse()`       | reversed array    |
| `.sort()`     | Sort items          | `arr.sort()`          | sorted array      |
*/

// .indexOf Find position of an element
/*let fruits = ["apple", "banana", "cherry"];
console.log(fruits.indexOf("banana")); 
console.log(fruits.indexOf("grape")); */  

// ,includes()
/*let a = ["apple", 5 , "banana", 7 , "cherry"];
console.log(a.includes("banana"));
console.log(a.includes(7));
console.log(a.includes("grape"));
console.log(a.includes(2));*/

//.splice() 
/*let x = [2,4,6,8];

// remove 1 item at index 1 and add "mango"
x.splice(1, 1, 5);
console.log(x);*/

// .slice()

/*let x = [1,3,5,7,9];
let sliced = x.slice(1, 3);
console.log(sliced);*/
 
// filter array
/*  let num = [-1,2,-5,3]
let negative=num.filter(num=>num<0); {negative value}
console.log(negative)

let number = [-1,2,-5,3]
let positive =num.filter(num=>num>0);{positive value}
console.log(positive) 

let names = ["Sam", "John", "Li", "Maya"];
let shortNames = names.filter(name => name.length <= 3);{ only keeps name with 3 letters}
console.log(shortNames); // ["Sam", "Li"]
*/

alert("Enter the value of a!");
let a = prompt("Enter a here");
document.write(a)