// main bar 
var main = document.getElementById("main")
var cancel = document.getElementById("cancel")
cancel.addEventListener("click", function () {
    main.style.display = "none"
})
// nav bar
var nav = document.getElementById("menu--")
var del = document.getElementById("del")
var menu = document.getElementById("inside")
menu.addEventListener("click", function () {
    nav.style.left = "0%"
    nav.style.transition = "1s"
})
del.addEventListener("click", function () {
    nav.style.left = "-250%"
    nav.style.transition = "1s"
})

// style

const contain = document.querySelector(".container")
const btns = document.querySelectorAll(".btn")
const imglist = ["img-1", "img-2", "img-3", "img-4"]
let index = 0

btns.forEach(function (button) {
    button.addEventListener("click", function () {
        if (button.classList.contains("btn-left")) {
            index--;
            if (index < 0) {
                index = imglist.length - 1;
            }
            contain.style.background = `url(img/${imglist[index]}.webp) center/cover fixed`
            contain.style.transition = "1s"

        }
        else {
            index++;
            if (index === imglist.length) {
                index = 0;
            }
            contain.style.background = `url(img/${imglist[index]}.webp center/cover fixed)`
            contain.style.transition = "1s"

        }
    })
})


// collection section 

var search = document.getElementById("int")
var collection = document.getElementById("container")
var divlist = collection.querySelectorAll("div")

search.addEventListener("keyup", (event) => {
    var enteredValue = event.target.value.toUpperCase()

    for (count = 0; count < divlist.length; count++) {
        var h2list = divlist[count].querySelector("h2").textContent

        if (h2list.toUpperCase().indexOf(enteredValue) == -1) {
            divlist[count].style.display = "none"
        }
        else {
            divlist[count].style.display = "block"
        }
    }
})
var chk = document.getElementsByName("check")
const img1 = document.getElementById("img1")
const img2 = document.getElementById("img2")
const img3 = document.getElementById("img3")
const img4 = document.getElementById("img4")
const img5 = document.getElementById("img5")
const img6 = document.getElementById("img6")
const img7 = document.getElementById("img7")
const img8 = document.getElementById("img8")
const img9 = document.getElementById("img9")



chk[0].addEventListener("click", function () {

    if (chk[0].checked) {
        img2.style.display = "none"
        img9.style.display = "none"
        img4.style.display = "none"
        img6.style.display = "none"
        img8.style.display = "none"
        console.log("hi")
    }
    else {
        console.log("bye")
        img2.style.display = "block"
        img9.style.display = "block"
        img4.style.display = "block"
        img6.style.display = "block"
        img8.style.display = "block"
    }
})
chk[1].addEventListener("click", function () {
    if (chk[1].checked) {
        img1.style.display = "none"
        img3.style.display = "none"
        img5.style.display = "none"
        img6.style.display = "none"
        img7.style.display = "none"
        img8.style.display = "none"
        img9.style.display = "none"
    }
    else {
        img1.style.display = "block"
        img3.style.display = "block"
        img5.style.display = "block"
        img6.style.display = "block"
        img7.style.display = "block"
        img8.style.display = "block"
        img9.style.display = "block"
    }
})
chk[2].addEventListener("click", function () {
    if (chk[2].checked) {
        img1.style.display = "none"
        img2.style.display = "none"
        img3.style.display = "none"
        img4.style.display = "none"
        img5.style.display = "none"
        img7.style.display = "none"
    }
    else {
        img1.style.display = "block"
        img2.style.display = "block"
        img3.style.display = "block"
        img4.style.display = "block"
        img5.style.display = "block"
        img7.style.display = "block"
    }

})

chk[7].addEventListener("click", function () {
    if (chk[7].checked) {
        img1.style.display = "none"
        img3.style.display = "none"
        img5.style.display = "none"
        img6.style.display = "none"
        img8.style.display = "none"
    }
    else {
        img1.style.display = "block"
        img3.style.display = "block"
        img5.style.display = "block"
        img6.style.display = "block"
        img8.style.display = "block"
    }
})
chk[8].addEventListener("click", function () {
    if (chk[8].checked) {
        img2.style.display = "none"
        img4.style.display = "none"
        img7.style.display = "none"
        img9.style.display = "none"
    }
    else {
        img2.style.display = "block"
        img4.style.display = "block"
        img7.style.display = "block"
        img9.style.display = "block"
    }
})

