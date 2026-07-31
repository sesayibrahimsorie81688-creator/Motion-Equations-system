const veh1 = document.getElementById(`veh1`);
const veh11 = document.getElementById(`veh11`);

const veh111 = document.getElementById(`veh111`);
export class Motions {
    static value = 0.5;
    _acceleration;
    _initalvelocity;

    constructor(acceleration, initalvelocity) {
        this.acceleration = acceleration;
        this.initalvelocity = initalvelocity;



    }

    get initalvelocity() {

        return this._initalvelocity;
    }

    set initalvelocity(newinitalvelocity) {
        newinitalvelocity = Number(newinitalvelocity);


        if (isNaN(newinitalvelocity) && newinitalvelocity === "") {
            window.alert(`Enter a valid number!!`);

        } else {
            this._initalvelocity = newinitalvelocity;



        }


    }


    //////////////////
    getacceleration() {

        return this._acceleration;
    }
    set acceleration(newacceleration) {

            newacceleration = Number(newacceleration);
            if (isNaN(newacceleration) && newacceleration == "") {
                veh1.innerText = `Enter a valid value!!`;
                veh1.classList.add("error");

                veh11.innerText = `Enter a valid value!!`;
                veh11.classList.add("error");

                veh111.innerText = `Enter a valid value!!`;
                veh111.classList.add("error");



            } else {

                this._acceleration = newacceleration;
            }

        }
        ///////////////



    ////



    ///////////

    ////





}