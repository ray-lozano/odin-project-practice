const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

// Add to the container

// a <p> with red text that says "Hey I'm red!"
const para = document.createElement("p");
para.textContent = "Hey I'm red!";
para.setAttribute("style", "color: red;");
container.appendChild(para);

// an <h3> with blue text that says "I'm a blue h3!"
const headerThree = document.createElement("h3");
headerThree.textContent = "I'm a blue h3!";
headerThree.setAttribute("style", "color: blue");
container.appendChild(headerThree);

// a <div> with a black border and pink background color with the following elements inside of it:
//      another <h1> that says I'm in a div"
//      a <p> that says "ME TOO!"
