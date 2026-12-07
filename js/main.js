console.log(document)
console.log(typeof document)
console.log(document.head)
console.log(document.body)
console.log(document.images)
console.log(document.forms)


function showWindow() {
    // document.open("https://www.google.com", "", "noopener=true");
    // document.open();
    // document.write("<p>Hello world!</p>");
    // document.write("<p>I am a fish</p>");
    // document.write("<p>The number is 42</p>");
    // document.close();

    // document.querySelector("section > .testClass").innerHTML = "Hello JS document"
    // console.log(document.getElementsByName("username")[0].value)

    // document.querySelector("section > .testClass").textContent = document.getElementsByName("username")[0].value
    // document.querySelector("section > .testClass").innerHTML = `<p> ${document.getElementsByName("username")[0].value}</p>`
    // document.getElementsByName("username")[0].setAttribute("dahy", "testAttr")


    // mySection.classList.add("test")
    // mySection.classList.remove("bg-danger")
    mySection.classList.toggle("bg-danger")

}

// Selectors
console.log(document.getElementById("testId"))

var myIdDivision = document.getElementsByTagName("div").testId
console.log(myIdDivision)

console.log(document.getElementsByClassName("testClass"))
console.log(document.getElementsByTagName("div"))
console.log(document.getElementsByName("username"))
console.log(document.getElementsByName("username")[0].getAttribute("type"))

console.log(document.getElementsByName("username")[0].type)

console.log(document.querySelectorAll("section > .testClass"))
console.log(document.querySelector("section > .testClass").innerHTML)
console.log(document.querySelector("section > .testClass").outerHTML)

console.log(document.querySelector("section > .testClass").textContent)

console.log(document.getElementsByName("username")[0].getAttribute("type"))


var newElement = document.createElement("div"),
    newTextNode = document.createTextNode("Hello"),
    newComment = document.createComment("This is comment")

newElement.append(newTextNode, newComment)

myIdDivision.appendChild(newElement)
console.log(newElement)
var mySection = document.getElementById("mySection")

console.log(mySection.children)
console.log(mySection.childNodes)

// mySection.style.backgroundColor = "#F00"


console.log(mySection.classList)
console.log(mySection.classList.item(1))
// mySection.className = "test"
console.log(mySection.classList.contains("bg-danger"))


console.log(mySection.firstElementChild)
console.log(mySection.lastElementChild)
console.log(mySection.firstChild)
console.log(mySection.lastChild)
// console.log(mySection.removeChild(mySection.children[2]))

console.log(document.querySelector("section > .testClass").parentElement)
console.log(document.querySelector("section").previousElementSibling)
console.log(document.querySelector("section").nextElementSibling)


var myList = document.getElementById("myList")

console.log(myList)


myList.insertBefore(newElement, myList.children[20])
