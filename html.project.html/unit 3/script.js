function checkNumber() {

    let number = document.getElementById("num").value;

    if (number === "") {
        document.getElementById("result").innerHTML =
        "Please enter a number";
    }
    else if (number % 2 === 0) {
        document.getElementById("result").innerHTML =
        "Number is Even";
    }
    else {
        document.getElementById("result").innerHTML =
        "Number is Odd";
    }
}