function eventDom() {
    document.body.style.backgroundColor = "red";

    let card = document.getElementById("card");
    card.style.backgroundColor = "gray";
}



document.getElementById("btn").onclick =function () {
    let newElm = document.createElement("div");
    newElm.style.width = "300px";
    newElm.style.padding = "10px";
    newElm.style.backgroundColor = "blue";
    newElm.style.color = "white";

    let textp = document.createElement("p");
    textp.innerText = "this is our p elem body";

    newElm.append(textp);
    document.body.append(newElm);
};

// document.getElementById("btnColor").onclick = () => {
//     document.body.style.backgroundColor = "green";
// };

// document.getElementById("btnR").onclick = () => {
//     document.body.style.backgroundColor = "";
// }

let eventClick = document.getElementById("btnColor");

eventClick.addEventListener("click", function () {
    document.body.style.backgroundColor = "red";
});

eventClick.addEventListener("dbclick", function () {
    document.body.style.backgroundColor = "";
});