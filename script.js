const removeColourButton = document.getElementById("buttonOne");
const greenButton = document.getElementById("buttonTwo");
const blueButton = document.getElementById("buttonThree");

removeColourButton.addEventListener("click", function () {
    if (document.body.style.backgroundColor === "red") {
        document.body.style.backgroundColor = "";
    } else {
        document.body.style.backgroundColor = "";
    }
});

greenButton.addEventListener("click", function () {
    if (document.body.style.backgroundColor === "green") {
        document.body.style.backgroundColor = "";
    } else {
        document.body.style.backgroundColor = "green";
    }
});

blueButton.addEventListener("click", function () {
    if (document.body.style.backgroundColor === "blue") {
        document.body.style.backgroundColor = "";
    } else {
        document.body.style.backgroundColor = "blue";
    }
});

function runForm() {
    let firstName = document.getElementById("first_name").value;
    let lastName = document.getElementById("last_name").value;
    let emailAddress = document.getElementById("email_address").value;

    let ageRanges = document.getElementsByName("age");
    let selectedAge = "";

    for (let i = 0; i < ageRanges.length; i++) {
        if (ageRanges[i].checked) {
            selectedAge = ageRanges[i].value;
        }
    }

    let minimumWage = "";

    switch(selectedAge){
        case "16-17":
            minimumWage = "£4.81";
            break;
        case "18-20":
            minimumWage = "£6.83";
            break;
        case "21-22":
            minimumWage = "£9.18";
            break;
        case "23+":
            minimumWage = "£9.50";
            break;
    }

    alert(`Hello, ${firstName} ${lastName}. Your email ${emailAddress} has been added to the mailing list. Your minimum wage is ${minimumWage}.`);

    return false;
}

function hideUnhide(){
    let elem = document.getElementById("languageList");
    let checkbox = document.getElementById("display");

    elem.hidden = checkbox.checked;  
}