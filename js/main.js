var myJsObject = {
    name: "Mohamed",
    age: 25
}
console.log(myJsObject)
console.log(JSON.stringify(myJsObject))

var myJsonObject = `{
    "name": "Mohamed",
    "age": 25
    }`

console.log(myJsonObject)
console.log(JSON.parse(myJsonObject))

////////////////////////////////////////////////////////////////////////////////////////////

var myRequest = new XMLHttpRequest()


// XML => Extensible Markup Language
// http => Hypertext Transfer Protocol

var outputDiv = document.getElementById("output")

console.log(outputDiv)
myRequest.onreadystatechange = () => {
    if (myRequest.readyState === 4 && myRequest.status === 200) {
        outputDiv.innerHTML = ""
        var data = JSON.parse(myRequest.responseText).data
        console.log(data.data)
        for (let index = 0; index < data.length; index++) {
            const element = data[index];
            // console.log(element)
            outputDiv.innerHTML += `<div class="col">
                                        <div class="card">
                                            <div class="card-body">
                                                ${element.name}
                                            </div>
                                        </div>
                                    </div>`
        }
    }
}

myRequest.open("GET", "https://fakestoreapi.noksha.dev/api/users")

myRequest.send()
// This


// fetch("https://fakestoreapi.noksha.dev/api/users")
//     .then(res => res.json())
//     .then(res => console.log(res))



const myFn = e => console.log(this)
const myFn2 = e => console.log(this)


myFn()
myFn2()



let myBtn = document.querySelector("#btn")

console.log(myBtn)


myBtn.addEventListener("click", function () { console.log(this) })

myBtn.addEventListener("click", () => console.log(this))


const person = {
    firstName: "John",
    eyeColor: "blue",
    lastName: "Doe",
    age: 50,
};

// var personLast = person.lastName
// var personAge = person.age

var { firstName, lastName, age: personAge } = person

console.log(firstName)
console.log(personAge)



const fruits = ["Banana", "Orange", "Apple", "Mango"];

let [myBanana, , myApple] = fruits

console.log(myBanana)
console.log(myApple)


const numbers = [23, 55, 21, 87, 56];

console.log(Math.max(...numbers))



const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [...arr1, ...arr2];

console.log(arr3)


for (ww of arr3) {
    console.log(ww)
}


function addition(...nums) {
    let x = 0;
    for (let num of nums) x += num;

    return x
}

console.log(addition(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))


const letters = new Set(["a", "b", "c", "a"]);


console.log(letters)



const fruits2 = new Map([
    [99, 500],
    [{ test: 50 }, 300],
    ["oranges", 200]
]);

console.log(fruits2)
