function calculateResult() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    let sub1 = document.getElementById("sub1").value;
    let sub2 = document.getElementById("sub2").value;
    let sub3 = document.getElementById("sub3").value;
    let sub4 = document.getElementById("sub4").value;
    let sub5 = document.getElementById("sub5").value;

    if (
        name === "" ||
        roll === "" ||
        sub1 === "" ||
        sub2 === "" ||
        sub3 === "" ||
        sub4 === "" ||
        sub5 === ""
    ) {
        alert("Please fill all details!");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("roll", roll);
    localStorage.setItem("sub1", sub1);
    localStorage.setItem("sub2", sub2);
    localStorage.setItem("sub3", sub3);
    localStorage.setItem("sub4", sub4);
    localStorage.setItem("sub5", sub5);

    window.location.href = "result.html";
}