console.log("Hello");

let x: number = 1;

console.log(x);

type Browser = "Chrome" | "Firefox" | "Safari" | "Edge";

//type check
//Kieu object literal
let person: { name: string, age: number} = {
    name: "John",
    age: 34
}

interface Point {
    x: number;
    y: number;
}
function printCoord(point: Point) {
    console.log("x = " + point.x);
    console.log("y = " + point.y);
}
printCoord({x: 10, y: 45});

//Kieu Type (alias)
type PlaywrightLocator = String;
function enter(locator: PlaywrightLocator, value: String) {
    console.log(`Enter ${value} on locator ${locator}`);
}
enter("//input[@name='ABC']", "example@test.com");

type Person = {
    name: string,
    age: number
} | string
let tom: Person = {
    name: "Tom",
    age: 23
}

tom = "Tom";

let arrayNumber: number[] = [1, 4, 6, 3, 6, 8]
let newArray: number[] = arrayNumber.splice(1, 1)
console.log(newArray);
console.log(arrayNumber);

let arrayNumber2: number[] = [1, 4, 6, 3, 6, 8]
let newArray2: number[] = arrayNumber2.slice(1, 4);
console.log(arrayNumber2);
console.log(newArray2);

//Tuple: mix kieu khac nhau
let myTuple: [string, number, boolean, string] = ["Hello", 1, true, "Tom"];

//Union type: kieu nay hoac kieu kia
let k: string | number = "Hello";

//Intersection type: ket hop 2 kieu voi nhau
type A = { name: string };
type B = { age: number };
type C = A & B;
let student: C = {
    name: "Thomas",
    age: 35
}

//Literal type

let runBrowser = "chrome"

//Function type
type addFunc = (x: number, y: number) => number;
let add : addFunc = (a, b) => {
    return a + b;
}
let result = add(1, 2); 
console.log(result);

//Enum
enum Direction {
    Up,
    Down,
    Left,
    Right
}
let dir: Direction = Direction.Down

