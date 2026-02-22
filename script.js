let habits=[
    {name:"Drink Water",done:false},
    {name:"Exercise",done:false},
    {name:"Read Book",done:false},
    {name:"Meditation",done:false},
    {name:"Coding Practice",done:false},
    {name:"Sleep Early",done:false}
];

function showPage(page){
    document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
    document.getElementById(page).classList.remove("hidden");

    if(page==="habits") loadHabits();
    if(page==="dashboard") updateDashboard();
}

function loadHabits(){
    const list=document.getElementById("habitList");
    list.innerHTML="";
    habits.forEach((habit,index)=>{
        const li=document.createElement("li");
        li.innerText=habit.name;
        li.className=habit.done?"completed":"pending";

        li.onclick=function(){
            habits[index].done=!habits[index].done;
            loadHabits();
        }

        list.appendChild(li);
    });
}

function updateDashboard(){
    const total=habits.length;
    const completed=habits.filter(h=>h.done).length;
    const pending=total-completed;
    const percent=Math.round((completed/total)*100);

    document.getElementById("total").innerText=total;
    document.getElementById("completed").innerText=completed;
    document.getElementById("pending").innerText=pending;
    document.getElementById("percent").innerText=percent;

    document.getElementById("progressBar").style.width=percent+"%";
}

document.addEventListener("DOMContentLoaded",()=>{
    showPage("home");
});
