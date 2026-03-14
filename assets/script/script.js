/*repo: js-dom-1

Consegna

Inseriamo in pagina l’immagine della lampadina spenta che trovate in allegato e accanto un bottone con la scritta “Accendi”.

Al click del bottone, la lampadina dovrà accendersi (dovremo quindi utilizzare l’immagine della lampadina accesa, sempre in allegato)

BONUS

Facciamo accendi e spegni:

Al primo click la lampadina si accende e nel bottone compare la scritta "Spegni"
Al secondo click la lampadina si spegne e nel bottone compare la scritta "Accendi"*/

const toggleButton = document.getElementById("toggle-button");
toggleButton.addEventListener("click", toggleLamp);

function toggleLamp() {
    const lamp = document.getElementById("lamp");
    const lampStatus = lamp.alt;
    if (lampStatus == "OFF") { 
        lamp.src = "assets/img/yellow_lamp.png" ;
        lamp.alt = "ON";
        toggleButton.innerHTML="Spegni";
        includeToggleButton.innerHTML="Spegni";

    }
    else {
        lamp.src = "assets/img/white_lamp.png" ;
        lamp.alt = "OFF";
        toggleButton.innerHTML="Accendi";
        includeToggleButton.innerHTML="Accendi";

    }   
}

const includeToggleButton = document.getElementById("includes-toggle-button");
includeToggleButton.addEventListener("click", function() {
    const lamp = document.getElementById("lamp");
    if (lamp.src.includes("white")) { 
            lamp.src = "assets/img/yellow_lamp.png" ;
            lamp.alt = "ON";
            toggleButton.innerHTML="Spegni";
            includeToggleButton.innerHTML="Spegni";
    }
        else {
            lamp.src = "assets/img/white_lamp.png" ;
            lamp.alt = "OFF";
            toggleButton.innerHTML="Accendi";
            includeToggleButton.innerHTML="Accendi";
    }   
} );