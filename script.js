const startDate = new Date("2023-08-21");

/* This is the function for the COUNTER */
function updateCounter(){
    const now = new Date();
    let diff = now - startDate;

    const years = Math.floor(diff/(1000*60*60*24*365));
    diff -= years*(1000*60*60*24*365);

    const days = Math.floor(diff/(1000*60*60*24));
    diff -= days*(1000*60*60*24);

    const hours = Math.floor(diff/(1000*60*60));
    diff-= hours*(1000*60*60);

    const minutes = Math.floor(diff/(1000*60));
    const seconds = Math.floor((diff/1000)%60);

    counter.innerText = `${years}A  ${days}J  ${hours}H  ${minutes}m  ${seconds}s`;
    loveText.innerText = `Déjà ${years} ans et ${days} jours que tu me rends heureux ❤️`;
}
setInterval(updateCounter,1000);
updateCounter();



/* This function is for all the floating elements  */
function createFloating(text,x=Math.random()*innerWidth,y=innerHeight){
    const el=document.createElement("div");
    el.className="floating";
    el.innerText=text;
    el.style.left=x+"px";
    el.style.top=y+"px";
    el.style.fontSize=(12+Math.random()*18)+"px";
    el.style.opacity=Math.random();
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),6000);
}

setInterval(()=>createFloating("❤"),400);
setInterval(()=>createFloating("je t’aime"),1400);
setInterval(()=>createFloating("Bibou"),1600);


/* This is to display heart when we are clicking on the scree  */
document.addEventListener("click",e=>{
    for(let i=0;i<10;i++){
        createFloating("❤",e.clientX,e.clientY);
    }
});

/* This function is for the MODALS behavior */
function openModal(id){
    document.getElementById(id).classList.add("active");
    document.body.classList.add("modal-open");
}

function closeModal(id){
    document.getElementById(id).classList.remove("active");
    document.body.classList.remove("modal-open");
}

/* stop propagation */
document.querySelectorAll(".modal-content").forEach(content=>{
    content.addEventListener("click",e=>{
        e.stopPropagation();
    });
});

/* close on outside click  */
document.querySelectorAll(".modal").forEach(m=>{
    m.addEventListener("click",()=>{
        m.classList.remove("active");
        document.body.classList.remove("modal-open");
    });
});

/* escape key */
document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
        document.querySelectorAll(".modal").forEach(m=>m.classList.remove("active"));
        document.body.classList.remove("modal-open");
    }
});

/* PARTICLES */
for(let i=0;i<40;i++){
    const p=document.createElement("div");
    p.className="particle";
    p.style.left=Math.random()*100+"vw";
    p.style.animationDuration=(10+Math.random()*20)+"s";
    document.body.appendChild(p);
}

/* PARALLAX */
document.addEventListener("mousemove",e=>{
    const x=(e.clientX/innerWidth-0.5)*15;
    const y=(e.clientY/innerHeight-0.5)*15;
    document.querySelector(".container").style.transform=`translate(${x}px,${y}px)`;
});