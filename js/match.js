function processRequest(){

 let inventory =
 JSON.parse(localStorage.getItem("inventory")) || [];

 let emergencyQueue =
 JSON.parse(localStorage.getItem("emergencyQueue")) || [];

 let normalQueue =
 JSON.parse(localStorage.getItem("normalQueue")) || [];

 let patient;

 // PRIORITY CHECK
 if(emergencyQueue.length > 0){
     patient = emergencyQueue.shift();
 }
 else if(normalQueue.length > 0){
     patient = normalQueue.shift();
 }
 else{
     document.getElementById("output")
     .innerHTML="No Requests Available";
     return;
 }

 let allocated = false;

 // LINEAR SEARCH
 for(let blood of inventory){

   if(blood.group === patient.blood &&
      blood.units > 0){

       blood.units--;
       allocated = true;
       break;
   }
 }

 if(allocated){
   document.getElementById("output")
   .innerHTML =
   patient.name +
   " successfully received blood";
 }
 else{
   document.getElementById("output")
   .innerHTML =
   "Blood not available";
 }

 // SAVE UPDATED DATA
 localStorage.setItem(
   "inventory",
   JSON.stringify(inventory)
 );

 localStorage.setItem(
   "emergencyQueue",
   JSON.stringify(emergencyQueue)
 );

 localStorage.setItem(
   "normalQueue",
   JSON.stringify(normalQueue)
 );
}