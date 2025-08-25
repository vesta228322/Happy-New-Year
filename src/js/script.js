'use strict';

window.addEventListener('DOMContentLoaded', () => {

    const now = new Date();
    const deadLine = `${now.getFullYear() + 1}-01-01T00:00:00`;

    function getTimeRemaining(endtime) {
        const t = Date.parse(endtime) - Date.parse(new Date());
        const days = Math.floor(t / (1000 * 60 * 60 * 24));
        const hours = Math.floor((t / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((t / 1000 / 60) % 60);
        const seconds = Math.floor((t / 1000) % 60);
        
        return {
            'total': t,
            'days': days,
            'hours': hours,
            'minutes': minutes,
            'seconds': seconds
        };
    }

    function getZero(num) {
        if (num >= 0 && num < 10) {
            return `0${num}`;
        }
        return num;
    }

    function initializeClock(id, endtime) {
        const clock = document.getElementById(id);
        const days = clock.querySelector('#days');
        const hours = clock.querySelector('#hours');
        const minutes = clock.querySelector('#minutes');
        const seconds = clock.querySelector('#seconds');

        let timeInterval;
        updateClock();

        function updateClock() {
            const t = getTimeRemaining(endtime);

            days.innerHTML = getZero(t.days);
            hours.innerHTML = getZero(t.hours);
            minutes.innerHTML = getZero(t.minutes);
            seconds.innerHTML = getZero(t.seconds);
            timeInterval = setInterval(updateClock, 1000);

            if (t.total <= 0) {
                clearInterval(timeInterval);
            }
        }

    }
    initializeClock('clockdiv', deadLine);
});