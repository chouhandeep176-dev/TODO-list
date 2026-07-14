

const listItems = document.querySelector(".tasks-list");

listItems.addEventListener("click", (event) => {
    event.target.classList.toggle("checked")
});

listItems.addEventListener("click", (event) => {
 
    if(event.target.tagName === "SPAN"){
        let parentItem = event.target.parentElement;
        parentItem.remove();
    }

});


let btn = document.querySelector(".add-btn");
let input = document.querySelector("input")
let ul = document.querySelector("ul")

btn.addEventListener("click", () => {

    if (input.value.length === 0) {
      alert("Enter valid Task");
    } else {
        
      let li = document.createElement("li");
      li.innerHTML =  `<p> ${input.value} </p>`;

      console.log(li)

      let cross = document.createElement("span")
      cross.className = "cancel"
      cross.textContent = "×";

      li.insertAdjacentElement("beforeend", cross)

      ul.appendChild(li);

      // refresh the input field --> 
      input.value = "";

    }

})



