let emergencyQueue =
JSON.parse(localStorage.getItem("emergencyQueue")) || [];

function addEmergency(){

 let patient = {
   name: document.getElementById("name").value,
   blood: document.getElementById("blood").value,
   priority: parseInt(
     document.getElementById("severity").value
   )
 };

 emergencyQueue.push(patient);

 // PRIORITY SORT (Highest first)
 emergencyQueue.sort(
   (a,b)=> b.priority - a.priority
 );

 localStorage.setItem(
   "emergencyQueue",
   JSON.stringify(emergencyQueue)
 );

 alert("Emergency Patient Added");
}