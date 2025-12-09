// Enforce strict JavaScript rules
"use strict";
/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 9
   Review Assignment

   Event Timer
   Author: Katrice Thomas
   Date:   November 30,2025
*/
//Run showClock immediately when page is loaded
showClock();

// Update clack every second
setInterval (showClock, 1000);

/* ==================================
FUNCTION: showClock()
Displays the fixed "current" date and time, determines
the next July 4 at 9 PM, and calculates the time left.
====================================================== */

function showClock() {
   
// Step 1: Create Date object for May 19, 2021 at 9:31:27 AM
   var currentDate = new Date("May 19, 2021 9:31:27 a.m.");

// Step 2: Convert date and time into local display format
   var localDate = currentDate.toLocaleString();
   var localTime = currentDate.toLocaleTimeString();

// Step 3: Insert date and time into the page
   document.getElementById(currentTime) .innerHTML= "May 19, 2021";
   `<span>${localDate}</span><span>${localTime}</span>`

// Step 4: Find next July 4 using provided function
   var j4Date = nextJuly4(currentDate);

// Step 5: Set time to 9 PM (21:00 hours in 24-hour time)
   j4Date.setHours(21);

// Step 6: Calculate time difference
   var timeDiff= j4Date - currentDate;

// Convert milliseconds to days/hours/min/sec
   var days = timeDiff / (1000 * 60 * 60 * 24);
   var hrs = (days - Math.floor(days)) * 24;
   var mins = (hrs - Math.floor(hrs)) * 60;
   var secs = (mins - Math.floor(mins)) * 60;

// Step 7: Insert rounded-down values into page
   document.getElementById("dLeft").textContent = Math.floor(days);
   document.getElementById("hLeft").textContent = Math.floor(hrs);
   document.getElementById("mLeft").textContent = Math.floor(mins);
   document.getElementById("sLeft").textContent = Math.floor(secs);
}
function nextJuly4(currentDate) {
   var cYear = currentDate.getFullYear();
   var jDate = new Date("July 4, 2021");
   jDate.setFullYear(cYear);
   if ((jDate - currentDate) < 0) jDate.setFullYear(cYear + 1);
   return jDate;
}