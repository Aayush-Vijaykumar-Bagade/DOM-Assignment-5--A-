

let containerE1= document.getElementById("container");

let userinput=document.getElementById("userIn");

let alertMsgE1= document.getElementById("alert");


let arr=[

//     {                // object created  inside array 
//     id:1,
//     title:"HTML"
// },

// {                   // object created    inside array
//     id:2,     
//     title:"CSS"
// },

// {                       // object created   inside array
//     id:3,
//     title:"BOOTSTRAP"
// }



];

function response(a){   // another function to generate elements dynamically !


let listItem=document.createElement("li");     // Dynamically <i> created
   listItem.classList.add("list_Cont");
   containerE1.appendChild(listItem);

let labelE1= document.createElement("label");      // Dynamically <label> element  created
labelE1.classList.add("labelCont");
listItem.appendChild(labelE1);



let titleE1= document.createElement("h2");          // Dynamically ( data will display dynamically when user will input value that will display in h2 form ) created
titleE1.textContent=a.title;
labelE1.appendChild(titleE1);

}


for( each of arr){
 response( each);

}



function onClick(){    // Add button function  created to perform add operation .

 let userValue=userinput.value;

let uniqueId= arr.length+1;

if (userValue==="") {

    alertMsgE1.textContent="please enter the Value!";     // Alert display when user does not enter value other wise no!

}
 else {
         
        alertMsgE1.textContent="";

 new_value={
       
    id:uniqueId,
    title:userValue,
 }

response(new_value);     // function parameter pass   where we created a dynamic values !

    
}

userinput.value="";

arr.push(new_value);    // push all dynamic values into the arrays  by push method !

// console.log(arr);       to see that all Dynamic values pushed into the array or not !
}