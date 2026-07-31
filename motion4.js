import { Motions } from './motion1.js';

const veh1 = document.getElementById(`veh1`);
const veh11 = document.getElementById(`veh11`);

const veh111 = document.getElementById(`veh111`);

export class VelocitySquire extends Motions {

    _displacement
    constructor(acceleration, initalvelocity, displacement) {
        super(acceleration, initalvelocity, );
        this.displacement = displacement;

    }




    ////
    get velocitySquirecalc() {
        const result = this._initalvelocity * this._initalvelocity +
            (2 * this._acceleration * this._displacement);
        return `Result: ${result.toFixed(2)}m/s^2`;


    }




    get displacement() {

        return this._displacement;
    }

    set displacement(newdisplacement) {
        newdisplacement = Number(newdisplacement);


        if (isNaN(newdisplacement) && newdisplacement == "") {


            veh1.innerText = `Enter a valid value!!`;
            veh1.classList.add("error");

            veh11.innerText = `Enter a valid value!!`;
            veh11.classList.add("error");



            veh111.innerText = `Enter a valid value!!`;
            veh111.classList.add("error");

            window.alert(`Enter a valid number!!`);

        } else {

            this._displacement = newdisplacement;

        }

    }


}