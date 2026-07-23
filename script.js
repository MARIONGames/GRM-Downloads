const button =
document.getElementById("download");


const status =
document.getElementById("status");



button.onclick = async()=>{


status.innerText =
"Creating secure link...";



try {


const response =
await fetch(

"https://grm.api.rubby-studios.com/create-download",

{

method:"POST"

}

);



const data =
await response.json();



if(data.url){


window.location.href =
data.url;


}

else{


status.innerText =
"Failed creating link.";


}



}

catch(error){


console.error(error);


status.innerText =
"Server error.";


}


};
