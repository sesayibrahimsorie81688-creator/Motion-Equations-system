import { Motions } from './motion1.js';
const veh1 = document.getElementById(`veh1`);
const veh11 = document.getElementById(`veh11`);

const veh111 = document.getElementById(`veh111`);


export class Initialv extends Motions {
    _time
    constructor(acceleration, initalvelocity, time) {
        super(acceleration, initalvelocity, time);
        this.time = time;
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
    get inivrescalc() {
        const result = (this._acceleration * this._time) + this._initalvelocity;
        return `Result: ${result.toFixed(2)}m/s`;
        //document.getElementById(`veh1`).textContent = `Initialvelocity: ${result.toFixed(2)}`;
    }


}