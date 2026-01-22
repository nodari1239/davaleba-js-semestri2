console.log(x === undefined);
var x = 3;
(function () {
    console.log(x);
    var x = "local value";
})();
let answer = 42;
answer = "Thanks for all the fish!";
console.log(answer);
let xx = "The answer is " + 42;
let y = 42 + " is the answer";
let z = "37" + 7;
"1.1" + "1.1";
(+"1.1") + (+"1.1");
const coffees = ["French Roast", "Colombian", "Kona"];
const fish = ["Lion", , "Angel"];
console.log(fish);
const myList = ["home", , "school"];
const sales = "Toyota";
function carTypes(name) {
    return name === "Honda" ? name : `Sorry, we don't sell ${name}.`;
}
const car = { myCar: "Saturn", getCar: carTypes("Honda"), special: sales };
console.log(car.myCar);
console.log(car.getCar);
console.log(car.special);
const care = { manyCars: { a: "Saab", b: "Jeep" }, 7: "Mazda" };
console.log(care.manyCars.b);
console.log(care[7]);
const unusualPropertyNames = {
    "": "An empty string",
    "!": "Bang!",
};
console.log(unusualPropertyNames[""]);
console.log(unusualPropertyNames["!"]);
console.log("Joyo's cat".length);
const formatArg = (arg) => {
    if (Array.isArray(arg)) {
        // Print a bulleted list
        return arg.map((part) => `- ${part}`).join("\n");
    }
    if (arg.toString === Object.prototype.toString) {
        // This object will be serialized to "[object Object]".
        // Let's print something nicer.
        return JSON.stringify(arg);
    }
    return arg;
};

const print = (segments, ...args) => {
    // For any well-formed template literal, there will always be N args and
    // (N+1) string segments.
    let message = segments[0];
    segments.slice(1).forEach((segment, index) => {
        message += formatArg(args[index]) + segment;
    });
    console.log(message);
};
const todos = [
    "Learn JavaScript",
    "Learn Web APIs",
    "Set up my website",
    "Profit!",
];
const progress = { javascript: 20, html: 50, css: 10 };
print`I need to do:
${todos}
My current progress is: ${progress}
`;
switch ("Oranges") {
    case "Oranges":
        console.log("Oranges are $0.59 a pound.");
        break;
    case "Apples":
        console.log("Apples are $0.32 a pound.");
        break;
    case "Bananas":
        console.log("Bananas are $0.48 a pound.");
        break;
    case "Cherries":
        console.log("Cherries are $3.00 a pound.");
        break;
    case "Mangoes":
        console.log("Mangoes are $0.56 a pound.");
        break;
    case "Papayas":
        console.log("Papayas are $2.79 a pound.");
        break;
    default:
        console.log(`Sorry, we are out of ${fruitType}.`);
}
console.log("Is there anything else you'd like?");
function getMonthName(mo) {
    mo--;

    const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    if (!months[mo]) {
        throw new Error("Invalid month code");
    }
    return months[mo];
}
try {
    // statements to try
    monthName = getMonthName(myMonth);
} catch (e) {
    monthName = "unknown";
}
getMonthName(3)
for (let step = 0; step < 5; step++) {
    console.log("Walking east one step");
}
let i = 0;
do {
    i += 1;
    console.log(i);
} while (i < 5);
let n = 0;
let xa = 0;
while (n < 3) {
    n++;
    xa += n;
}
let xc = 0;
let zaa = 0;
labelCancelLoops: while (true) {
    console.log("Outer loops:", x);
    xc += 1;
   zaa = 1;
    while (true) {
        console.log("Inner loops:", zaa);
        zaa += 1;
        if (zaa === 10 && xc === 10) {
            break labelCancelLoops;
        } else if (zaa === 10) {
            break;
        }
    }
}
let iq = 0;
let nc = 0;
while (iq < 5) {
    iq++;
    if (iq === 3) {
        continue;
    }
    nc += iq;
    console.log(nc);
}
let iaa = 0;
let j = 10;
checkIandJ: while (iaa < 4) {
    console.log(iaa);
    iaa += 1;
    checkJ: while (j > 4) {
        console.log(j);
        j -= 1;
        if (j % 2 === 0) {
            continue;
        }
        console.log(j, "is odd.");
    }
    console.log("i =", iaa);
    console.log("j =", j);
}
function myFunc(theObject) {
    theObject.make = "Toyota";
}
const myCar = {
    make: "Honda",
    model: "Accord",
    year: 1998,
};
console.log(myCar.make);
myFunc(myCar);
console.log(myCar.make);
function myFuncc(theArr) {
    theArr[0] = 30;
}
const arr = [45];
console.log(arr[0]); // 45
myFuncc(arr);
console.log(arr[0]);
function map(f, a) {
    const result = new Array(a.length);
    for (let i = 0; i < a.length; i++) {
        result[i] = f(a[i]);
    }
    return result;
}
const numbers = [0, 1, 2, 5, 10];
const cubedNumbers = map(function (x) {
    return x * x * x;
}, numbers);
console.log(cubedNumbers);
let myFunca;
if (numbers === 0) {
    myFunca = function (theObject) {
        theObject.make = "Toyota";
    };
}
function foo(i) {
    if (i < 0) {
        return;
    }
    console.log(`begin: ${i}`);
    foo(i - 1);
    console.log(`end: ${i}`);
}
foo(3);
const num1 = 20;
const num2 = 3;
const name = "Chamakh";

// This function is defined in the global scope
function multiply() {
    return num1 * num2;
}
console.log(multiply());
function getScore() {
    const num1 = 2;
    const num2 = 3;
    function add() {
        return `${name} scored ${num1 + num2}`;
    }
    return add();
}
console.log(getScore());
function A(x) {
    function B(y) {
        function C(z) {
            console.log(x + y + z);
        }
        C(3);
    }
    B(2);
}
A(1);
function outside() {
    const x = 5;
    function inside(x) {
        return x * 2;
    }
    return inside;
}
console.log(outside()(10));
function multiplye(multiplier, ...theArgs) {
    return theArgs.map((x) => multiplier * x);
}
const arra = multiplye(2, 1, 2, 3);
console.log(arra);
const a = ["Hydrogen", "Helium", "Lithium", "Beryllium"];
const a2 = a.map(function (s) {
    return s.length;
});
const obj = {};

obj.x = 3;
console.log(obj.x);
console.log(obj);
const key = "y";
obj[key] = 5;
console.log(obj[key]);
console.log(obj);
const val = 0;
val.x = 3;
console.log(val.x);
console.log(val);
const fooa = ["one", "two", "three"];
const one = fooa[0];
const two = fooa[1];
const three = fooa[2];
function f() {
    console.log("F!");
    return 2;
}
function g() {
    console.log("G!");
    return 3;
}
let xas, yas;
const a1 = true && true;
const a20 = true && false;
const a3 = false && true;
const a4 = false && 3 === 4;
const a5 = "Cat" && "Dog";
const a6 = false && "Cat";
const a7 = "Cat" && false;
const o1 = true || true;
const o2 = false || true;
const o3 = true || false;
const o4 = false || 3 === 4;
const o5 = "Cat" || "Dog";
const o6 = false || "Cat";
const o7 = "Cat" || false;
const n1 = null ?? 1;
const n2 = undefined ?? 2;
const n3 = false ?? 3;
const n4 = 0 ?? 4;
const n10 = !true;
const n20 = !false;
const n30 = !"Cat";
const aas = Number(1n) + 2;
const bas = 1n + BigInt(2);
const xasa = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const asd = [xasa, xasa, xasa, xasa, xasa];
for (let i = 0, j = 9; i <= j; i++, j--) {
    //                              ^
    console.log(`a[${i}][${j}]= ${asd[i][j]}`);
}
const myFun = () => 5 + 2;
const shape = "round";
const sizeae = 1;
const fooasa = ["Apple", "Mango", "Orange"];
const today = new Date();
// Arrays
const trees = ["redwood", "bay", "cedar", "oak", "maple"];
0 in trees;
3 in trees;
6 in trees;
"bay" in trees;
"length" in trees;
"PI" in Math;
const myString = new String("coral");
"length" in myString;
const myCara = { make: "Honda", model: "Accord", year: 1998 };
"make" in myCara;
"model" in myCara;
