// variable :- let vs const

let username = "Rahul";
const site = "MyApp" ;

//username can be updated
username = "ayisha" ;

console.log("user: ", username);
console.log("Website: ", site);


//arrow functions (mostly used in reactjs) is a shorter syntax for writing functions
const greet = (name) => {
    return `Hello, ${name}!`;
};
console.log(greet(username));

let age = 25 ;
let message = `User ${username} is ${age} years old ${site}.`;
console.log(message);// to print in screen , console is a debugging tool, console.log is used to print in console, console.error to print error messages

const student = {
    roll: 101,
    course:"MERN",
    city:"Hyderabad"
};

const {roll, course} = student;
console.log("Roll: ", roll);
console.log("Course: ", course);

const colours = ["red", "green", "blue"];
const [firstColour] = colours;

console.log("Primary Colour: ", firstColour);

const backend = ["Nodejs", "MongoDB"];
const frontend = ["Reactjs", "CSS","React"];
const fullstack = [...backend, ...frontend];// spread operator to combine arrays or to add elements to array( 3 dots ... )
console.log("Fullstack Tools: ", fullstack);

const calculateTotal = (...prices) => {
    let total = prices.reduce((sum, value) => sum + value);// rest operator to accept multiple arguments as array or simplty to gather elements into an array
    return total;
};

console.log("Total Amount: ", calculateTotal(100, 200, 150));

function loadpage(callback) {
    console.log("Page is loading...");
    callback();// callback function is a function passed as an argument to another function
}
loadpage(() => {
    console.log("Page loaded successfully!");
});


// promise 
const payment = new Promise((resolve, reject) => {
    let success = true;
    if(success) 
        resolve("Payment processed successfully.");
    else
        reject("Payment failed. Please try again.");
});

payment
    .then(res => console.log(res))
    .catch(err => console.error(err));

async function fetchData() {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/users');
        let users = await response.json();
        console.log("users: ", users);
    } catch (error) {
        console.log("Errors: ", error);
    }
}
fetchData();

//event handling 
document.getElementById("btn").addEventListener("click", () => {
    alert("Button clicked!");
});

const order = {
    id: 1,
    item: "Laptop",
};

const jsonString = JSON.stringify(order);// to convert object to json string
const parsed = JSON.parse(jsonString);// to convert json string to object

console.log("JSON String: ", jsonString);
console.log("Parsed Object: ", parsed);
// it demonstrates various modern JavaScript features such as let/const, arrow functions, template 
//literals, destructuring, spread/rest operators, promises, async/await, event handling, and JSON operations.
// These features enhance code readability, maintainability, and functionality in web development.
// json is a lightweight data-interchange format that is easy for humans to read and write, 
//and easy for machines to parse and generate. It is commonly used for transmitting data in web applications between a server and a client.