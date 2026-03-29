

// Assign Task
function assignTaskDone() {
  const taskEl = document.getElementById('completed'); // element
  const convertedTask = parseInt(taskEl.innerText);   // number  
  

  if (convertedTask > 0) {
    taskEl.innerText = convertedTask - 1;
  }
}

// Task Increment

function taskIncrement(){
    const taskEl=document.getElementById("checkIncrement");
    const converteTaskEl=parseInt(taskEl.innerText);
    if(converteTaskEl ){
        
        taskEl.innerText=converteTaskEl + 1;
        
    }
}
//Activity Log 


 const buttonId=[
    "btn-complete-1",
    "btn-complete-2",
    "btn-complete-3",
    "btn-complete-4",
    "btn-complete-5",
    "btn-complete-6"
 ]

//card Button
for(let i=0; i<buttonId.length;i++){
    const btn=document.getElementById(buttonId[i]);
    btn.addEventListener('click',
        function(){
            assignTaskDone();
            taskIncrement();
            btn.disabled=true;
            const activityLog=document.getElementById("activity-log");
            const card=btn.closest('.card-container')
            const title=card.querySelector(".title").innerText;
            const li=document.createElement("li");
            li.classList.add("activity-item","bg-slate-200","m-2","p-2","rounded-sm","list-none")
            li.innerText=title
            
            activityLog.appendChild(li)
            
        }
    )
}
//clear History
document.getElementById("btn-clear-history").addEventListener("click",
    function(){
         const list = document.querySelector(".activity-item");
         list.remove(".activity-item")
         
  
    })
// discover-new
document.getElementById("discover-new").addEventListener('click',
    function(){
        window.location.href="discover.html"
    })

//date 
 const dateEl=document.getElementById("current-date");
 const now=new Date();
 const formattedDate=now.toLocaleDateString("en-GB",{
    day:"2-digit",
    month:"short",
    year:"numeric"

 })
 dateEl.innerText=formattedDate;


// card.addEventListener("click",
//     function (event){
//         event.preventDefault();
//         const task=document.getElementById("comleted").innerText;
//         const convertedTask=parseInt(task)
        
//         // console.log(typeof(task,convertedTask));
//         if(convertedTask){
//             let ruduceTask=convertedTask-1;
//             console.log(ruduceTask)
//             document.getElementById("comleted").innerText=ruduceTask
//         }
       


//     }
// )

// function getcardbyID(id){
//     const card =document.getElementById(id);
//     return card;
// }
// let result=getcardbyID("btn-complete-1");
// console.log(result,"got it")

