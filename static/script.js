// ===============================
// Register Function
// ===============================

async function register() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if(email === "" || password === ""){

        alert("Please enter Email and Password");
        return;
    }

    const response = await fetch("/register",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            email:email,
            password:password
        })

    });

    const data = await response.json();

    alert(data.message);

}



// ===============================
// Login Function
// ===============================

async function login(){

    const email=document.getElementById("email").value.trim();
    const password=document.getElementById("password").value.trim();

    if(email==="" || password===""){

        alert("Please enter Email and Password");
        return;

    }

    const response=await fetch("/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            email:email,
            password:password

        })

    });

    const data=await response.json();

    if(data.success){

        alert("Login Successful");

        window.location.href="/home";

    }

    else{

        alert(data.message);

    }

}



// ===============================
// Logout
// ===============================

function logout(){

    if(confirm("Logout?")){

        window.location.href="/";

    }

}



// ===============================
// Dark Mode
// ===============================

function toggleTheme(){

    document.body.classList.toggle("dark-mode");

}



// ===============================
// Google Maps
// ===============================

function openMap(){

    const destination=document.getElementById("destination").value;

    if(destination===""){

        alert("Enter Destination");

        return;

    }

    window.open(
        "https://www.google.com/maps/search/"+destination,
        "_blank"
    );

}



// ===============================
// Trip Planner
// ===============================

function planTrip(){

    const source=document.getElementById("source").value.trim();

    const destination=document.getElementById("destination").value.trim();

    const days=document.getElementById("days").value;

    const budget=parseInt(document.getElementById("budget").value);

    if(source==="" || destination==="" || days==="" || isNaN(budget)){

        alert("Please fill all fields");

        return;

    }

    let hotel="";
    let bike="";
    let recommendation="";



    if(budget<3000){

        hotel="Budget Stay";

        bike="Scooty";

        recommendation="Visit local attractions.";

    }

    else if(budget<8000){

        hotel="Hotel Paradise";

        bike="Yamaha MT15";

        recommendation="Explore museums and sightseeing.";

    }

    else{

        hotel="Luxury Inn";

        bike="Royal Enfield";

        recommendation="Enjoy premium adventure activities.";

    }



    const weatherArray=[

        "Sunny ☀",
        "Cloudy ☁",
        "Rainy 🌧",
        "Windy 🌬"

    ];



    const weather=

    weatherArray[Math.floor(Math.random()*weatherArray.length)];



    document.getElementById("result").innerHTML=`

        <h2>Your Trip Plan</h2>

        <hr>

        <br>

        <p><b>Source :</b> ${source}</p>

        <p><b>Destination :</b> ${destination}</p>

        <p><b>Days :</b> ${days}</p>

        <p><b>Budget :</b> ₹${budget}</p>

        <br>

        <h3>Recommended Hotel</h3>

        <p>${hotel}</p>

        <br>

        <h3>Bike Rental</h3>

        <p>${bike}</p>

        <br>

        <h3>Weather</h3>

        <p>${weather}</p>

        <br>

        <h3>Recommendation</h3>

        <p>${recommendation}</p>

        <br>

        <button onclick="openMap()">

        View on Google Maps

        </button>

    `;

}



// ===============================
// Welcome
// ===============================

window.onload=function(){

    console.log("Smart Trip Planner Loaded");

};