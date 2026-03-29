
const themes=[  
    "bg-red-100",
    "bg-blue-100",
    "bg-green-100",
    "bg-yellow-100",
    "bg-purple-500",
    "bg-gray-900"
];
let index=0;

document.getElementById("btn-theme").addEventListener('click',
    function (){
        const mainBody=document.getElementById("mainbody");
        for (let theme of themes){
            if(theme){
                mainBody.classList.remove(theme);

            }
        }
          // 2️⃣ Add the current theme
         mainBody.classList.add(themes[index]);

         // 3️⃣ Move to next theme
        index++;
        if(index>=themes.length){
            index=0
        }
      
    }
)