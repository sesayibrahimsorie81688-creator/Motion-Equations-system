import { Motions } from './motion1.js';
import { Initialv } from './motion2.js';
import { Displacement } from './motion3.js';
import { VelocitySquire } from './motion4.js';




const veh1 = document.getElementById(`veh1`);
const veh2 = document.getElementById(`veh2`);


document.getElementById(`veb1`).onclick = function() {
    const ve1 = Number(document.getElementById(`ve1`).value);
    const ve2 = Number(document.getElementById(`ve2`).value);
    const ve3 = Number(document.getElementById(`ve3`).value);

    const iv = new Initialv(ve1, ve2, ve3);

    veh2.innerText = iv.inivrescalc;
    veh2.innerText = iv.inivrescalc;
    veh2.classList.add("success");


    document.getElementById(`ve1`).value = " ";
    document.getElementById(`ve2`).value = " ";
    document.getElementById(`ve3`).value = " ";

    return;
}


document.getElementById(`veb2`).onclick = function() {

    document.getElementById(`ve1`).value = " ";
    document.getElementById(`ve2`).value = " ";
    document.getElementById(`ve3`).value = " ";


}



////////////////////////////////displac//////////////////////////////////////////////