let world = document.getElementById("world");
let myNewElement;

let myMap = ["front", "back", "top", "bottom"];

for (i = 0; i < myMap.length; i++) {
    myNewElement = document.createElement("div");
    myNewElement.id = myMap[i];
    myNewElement.style.position = "absolute";
    world.appendChild(myNewElement);
}

