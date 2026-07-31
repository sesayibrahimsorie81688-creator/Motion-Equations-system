import { Motions } from './motion1.js';
import { Initialv } from './motion2.js';
import { Displacement } from './motion3.js';
import { VelocitySquire } from './motion4.js';

const veh111 = document.getElementById(`veh111`);
const veh222 = document.getElementById(`veh222`);



document.getElementById(`btn11`).onclick = function() {


    const ve111 = Number(document.getElementById(`ve111`).value);
    const ve222 = Number(document.getElementById(`ve222`).value);
    const ve333 = Number(document.getElementById(`ve333`).value);

    const vs = new VelocitySquire(ve111, ve222, ve333);

    veh222.innerText = vs.velocitySquirecalc;
    veh222.classList.add("success");


    document.getElementById(`ve111`).value = " ";
    document.getElementById(`ve222`).value = " ";
    document.getElementById(`ve333`).value = " ";

    return;

}

document.getElementById(`veb222`).onclick = function() {

    document.getElementById(`ve111`).value = " ";
    document.getElementById(`ve222`).value = " ";
    document.getElementById(`ve333`).value = " ";


}