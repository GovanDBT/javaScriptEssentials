function calculateArea() {
    let length = parseFloat(document.getElementById("length").value);
    let width = parseFloat(document.getElementById("width").value);

    if (length === "") {
        alert("Length is required!");
    } else if (width === "") {
        alert("Width is required!");
    } else {
        let area = length * width;
        document.getElementById("result").innerText =  `The area of the rectangle is : ${area}`;
    }
    
}