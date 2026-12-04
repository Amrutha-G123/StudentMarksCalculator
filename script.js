
function calculate() {
    let a = Number(document.getElementById("m1").value);
    let b = Number(document.getElementById("m2").value);
    let c = Number(document.getElementById("m3").value);

    if ([a, b, c].some(mark => mark < 0 || mark > 100) ||
        ["m1", "m2", "m3"].some(id => document.getElementById(id).value === "")) {
        document.getElementById("result").innerHTML =
            "Enter valid marks between 0 and 100";
        return;
    }

    let total = a + b + c;
    let average = total / 3;

    document.getElementById("result").innerHTML =
        "Total: " + total +
        "<br>Average: " + average.toFixed(2) + "%";
}
