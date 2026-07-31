import { Motions } from './motion1.js';
const veh1 = document.getElementById(`veh1`);
const veh11 = document.getElementById(`veh11`);

const veh111 = document.getElementById(`veh111`);


export class Displacement extends Motions {

    _time


    constructor(acceleration, initalvelocity, time) {
        super(acceleration, initalvelocity);

        this.time = time;

    }






    get accelerationCalc() {
        const result = this._initalvelocity * this._time +
            (Displacement.value * this._acceleration) * Math.pow(this._time, 2);
        return `Result: ${result.toFixed(2)}m/s`;


    }


    get displacement() {

        return this._displacement;
    }

    set displacement(newdisplacement) {
        newdisplacement = Number(newdisplacement);


        if (isNaN(newdisplacement) && newdisplacement == "") {
            veh1.innerText = `Enter a valid value!!`;
            veh1.classList.add("error");
            //window.alert(`Enter a valid value!!`);
            veh11.innerText = `Enter a valid value!!`;
            veh11.classList.add("error");

            veh111.innerText = `Enter a valid value!!`;
            veh111.classList.add("error");

            window.alert(`Enter a valid number!!`);

        } else {

            this._displacement = newdisplacement;

        }

    }


    get time() {

        return this._time;
    }

    set time(newtime) {
        newtime = Number(newtime);
        if (isNaN(newtime) && newtime == "") {
            // window.alert(`Enter a valid value!!`);
            veh1.innerText = `Enter a valid value!!`;
            veh1.classList.add("error");

            veh11.innerText = `Enter a valid value!!`;
            veh11.classList.add("error");


            veh111.innerText = `Enter a valid value!!`;
            veh111.classList.add("error");

            window.alert(`Enter a valid number!!`);


        } else {
            this._time = newtime;


        }

    }

    ////

}