// ==============================
// ELEMENTOS
// ==============================

const welcome = document.getElementById("welcome");
const letter = document.getElementById("letter");
const openButton = document.getElementById("openLetter");
const loveButton = document.getElementById("loveButton");
const heartsContainer = document.getElementById("hearts");

// ==============================
// ABRIR CARTA
// ==============================

openButton.addEventListener("click", () => {

    welcome.classList.add("hidden");

    letter.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==============================
// CONTADOR
// ==============================

const fechaInicio = new Date("2025-10-06T00:00:00");

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

function actualizarContador(){

    const ahora = new Date();

    const diferencia = ahora - fechaInicio;

    const totalSegundos = Math.floor(diferencia / 1000);

    const totalMinutos = Math.floor(totalSegundos / 60);

    const totalHoras = Math.floor(totalMinutos / 60);

    const totalDias = Math.floor(totalHoras / 24);

    dias.textContent = totalDias;

    horas.textContent = totalHoras % 24;

    minutos.textContent = totalMinutos % 60;

    segundos.textContent = totalSegundos % 60;

}

actualizarContador();

setInterval(actualizarContador,1000);

// ==============================
// CORAZONES DE FONDO
// ==============================

function crearCorazon(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (15 + Math.random()*30) + "px";

    heart.style.animationDuration = (8 + Math.random()*5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },13000);

}

setInterval(crearCorazon,450);

// ==============================
// LLUVIA DE CORAZONES
// ==============================

loveButton.addEventListener("click",()=>{

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            crearExplosion();

        },i*35);

    }

});

// ==============================
// EXPLOSIÓN
// ==============================

function crearExplosion(){

    const heart = document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="-30px";

    heart.style.fontSize=(20+Math.random()*30)+"px";

    heart.style.pointerEvents="none";

    heart.style.zIndex="999";

    heart.style.transition="all 5s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform="translateY(110vh) rotate(720deg)";

        heart.style.opacity="0";

    },10);

    setTimeout(()=>{

        heart.remove();

    },5200);

}

// ==============================
// MENSAJE FINAL
// ==============================

loveButton.addEventListener("click",()=>{

    setTimeout(()=>{

        alert("❤️ Gracias por ser el amor más bonito que ha llegado a mi vida. Te amo muchísimo, Daniel. ❤️");

    },4200);

});