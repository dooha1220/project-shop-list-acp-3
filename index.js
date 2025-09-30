var myform = document.getElementById("mylist");
var myinput = document.getElementById("inputitem");
var myitem = document.getElementById("myitem");

myform.addEventListener("submit", function(evt) {
  evt.preventDefault();
  if (myinput.value.trim() !== "") {
    createitem(myinput.value);
  }
});

function createitem(inputitem) {
  var items = `<li>${inputitem}
    <button onclick="deleteelement(this)">Delete</button></li>`;
  myitem.insertAdjacentHTML("beforeend", items);
  myinput.value = "";
  myinput.focus();
}

function deleteelement(button) {
  button.parentElement.remove();
}
