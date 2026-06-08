// let card = document.createElement("div");

// card.classList = "card";
// // text pass
// card.innerHTML =`<p>
//       Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur, natus.
//       Dolor consequatur sit cupiditate eius perferendis dolores aspernatur
//       tempore, molestiae explicabo a incidunt fugit cum necessitatibus eum
//       doloremque quisquam libero?
//     </p>`;

//     document.body.append(card);


// let div = document.createElement("div");
// console.log(div);
// div.classname = "main";
// div.id = "main-cart";
// div.setAttribute("title", "Title Text");
// div.style.backgroundColor = "orange";
// div.style.padding = "12px";
// const addText = document.createTextNode("Theis is the Text of dive");
// div.appendChild(addText);

// document.body.appendChild(div);

let div = document.createElement("div");
div.className = "container";
div.id = "container-div";
div.setAttribute("title", "Container Div");
div.style.backgroundColor = "LightCoral";
div.style.padding = "15px";
div.style.margin = "10px";

let heading = document.createElement("h2");
heading.textContent = "Inner Heading";
div.appendChild(heading);

let paragraph = document.createElement("p");
paragraph.textContent = "This paragraph is inside the div.";
div.appendChild(paragraph);

document.body.appendChild(div);