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

// regex section 

var btn10 = document.getElementById("btn10")
var name1 = document.getElementById("intname")
var mail = document.getElementById("intmail")
var msg = document.getElementById("intmsg")

// regex 

var nameregex = /^[a-zA-Z0-9]+$/
var mailregex = /^[a-zA-Z0-9]+@gmail\.com$/
var msgregex = /^[a-zA-Z0-9]+$/
var validate = true
btn10.addEventListener("click", function () {
    event.preventDefault()
    if (nameregex.test(name1.value) == false) {
        document.querySelector(".name").style.display = "inline"
        validate = false
    }
    else {
        document.querySelector(".name").style.display = "none"
    }

    if (mailregex.test(mail.value) == false) {
        document.querySelector(".mail").style.display = "inline"
        validate = false
    }
    else {
        document.querySelector(".mail").style.display = "none"
    }
    if (msgregex.test(msg.value) == false) {
        document.querySelector(".msg").style.display = "inline"
        validate = false
    }
    else {
        document.querySelector(".msg").style.display = "none"
    }
    if(validate == true)
    {
        alert("Form Submitted SuccessFully")
    }
})