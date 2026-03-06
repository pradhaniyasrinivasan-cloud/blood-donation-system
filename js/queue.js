let normalQueue =
JSON.parse(localStorage.getItem("normalQueue")) || [];

function addNormal(){

 let patient={
  name:document.getElementById("name").value,
  blood:document.getElementById("blood").value
 };

 normalQueue.push(patient);

 localStorage.setItem(
  "normalQueue",
  JSON.stringify(normalQueue)
 );

 alert("Added to Normal Queue");
}