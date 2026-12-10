var my_btn = document.getElementById("myBtn");

var i = 1

// my_btn.onclick = function () {
//     console.log("Clicked : " + i)
//     i++
// }
// my_btn.onclick = function () {
//     console.log("Clicked : " + i)
//     i++
// }

// my_btn.addEventListener("click", function () {
//     console.log("Clicked 1 ")
// })


my_btn.addEventListener("click", () => {
    console.log("Clicked")
    // localStorage.setItem("username", "Mohamed")
    sessionStorage.setItem("username", "Mohamed")
})

function myFunction(e) {
    console.log(e)
    let x = e.clientX;
    let y = e.clientY;
    let coor = "Coordinates: (" + x + "," + y + ")";
    document.getElementById("demo").innerHTML = coor;
}

function clearCoor() {
    document.getElementById("demo").innerHTML = "";
}


console.log(location)
