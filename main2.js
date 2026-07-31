import { Motions } from './motion1.js';
import { Initialv } from './motion2.js';
import { Displacement } from './motion3.js';
import { VelocitySquire } from './motion4.js';

const veh11 = document.getElementById(`veh11`);
const veh22 = document.getElementById(`veh22`);



document.getElementById(`btn1`).onclick = function() {


    const ve11 = Number(document.getElementById(`ve11`).value);
    const ve22 = Number(document.getElementById(`ve22`).value);
    const ve33 = Number(document.getElementById(`ve33`).value);

    const di = new Displacement(ve11, ve22, ve33);

    veh22.innerText = di.accelerationCalc;
    veh22.innerText = di.accelerationCalc;
    veh22.classList.add("success");


    document.getElementById(`ve11`).value = " ";
    document.getElementById(`ve22`).value = " ";
    document.getElementById(`ve33`).value = " ";

    return;

}

document.getElementById(`veb22`).onclick = function() {

    document.getElementById(`ve11`).value = " ";
    document.getElementById(`ve22`).value = " ";
    document.getElementById(`ve33`).value = " ";


}