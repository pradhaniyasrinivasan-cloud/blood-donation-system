let inventory =
JSON.parse(localStorage.getItem("inventory")) || [];

function addBlood(){

 let group =
 document.getElementById("group").value;

 let units =
 parseInt(document.getElementById("units").value);

 inventory.push({group, units});

 localStorage.setItem(
  "inventory",
  JSON.stringify(inventory)
 );

 alert("Blood Added Successfully");
}