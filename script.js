class Clock {
    constructor(timeElement, dateElement) {
        this.timeElement = timeElement;
        this.dateElement = dateElement;
    }

    _updateTime() {
        const now = new Date();

        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        
        const meridiem = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12;
        
        const formattedHours = hours.toString().padStart(2, '0');

        this.timeElement.innerHTML = `${formattedHours}:${minutes}:${seconds} ${meridiem}`;
    }

    _updateDate(){
        const now = new Date();

        const day = now.getDate().toString().padStart(2, '0');

        const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const dayIndex = now.getDay(); 
        let week =  weekDays[dayIndex];

        const months = ["January", "Febuary", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const monthIndex = now.getMonth(); 
        let month = months[monthIndex];

        let year = now.getFullYear();

        this.dateElement.innerHTML =  `${week}, ${month} ${day} ${year}`;
    }

    run() {
        this._updateTime();
        this._updateTime();
        setInterval(() => this._updateTime(), 1000);
        setInterval(() => this._updateDate(), 1000);
    }
}


const timeElement = document.getElementById("time");
const dateElement = document.getElementById("date");

const myTime= new Clock(timeElement, dateElement);

myTime.run();