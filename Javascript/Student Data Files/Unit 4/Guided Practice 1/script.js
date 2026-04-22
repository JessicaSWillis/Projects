/***
*SDC355 unit 4, gp1
*Jessica amaya
*1.23.2025
***/
"use strict"
function populateInfo() {
	if(location.search) {
		var greeting = location.search;
		greeting = greeting.replace("+", " ");
		greeting = greeting.substring(greeting.lastIndexOf("=") + 1)
		document.getElementById("greetingtext").innerHTML = decodeURIComponent(greeting);
	}
}

if(window.addEventListener) {
	window.addEventListener("load", populateInfo, false);
}
else if(window.attachEvent) {
	window.attachEvent("onload", populateInfo);
}