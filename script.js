function convert() {
    let value = document.getElementById("value").value;
    let conversion = document.getElementById("conversion").value;
    let result = document.getElementById("result");

    if (value === "") {
        result.innerText = "Please enter a value";
        return;
    }

    value = Number(value);

    if (conversion === "m_to_km") {
        result.innerText = value + " meters = " + (value / 1000) + " kilometers";
    } else {
        result.innerText = value + " kilometers = " + (value * 1000) + " meters";
    }
}
