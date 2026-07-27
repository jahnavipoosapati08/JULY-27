console.log("Page loaded successfully");

function runJS(){
    document.getElementById("output").innerHTML =
    "<h3>Hello from innerHTML!</h3>";

    console.log(
        "Button was clicked at: " +
        new Date().toLocateTimeString()
    );

    document.getElementById("output").innerHTML +=
    "<p>This line came from JavaScript.</p>"

}