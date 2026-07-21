// ===============================
// Register Function
// ===============================

function register() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email === "" || password === ""){

        alert("Please enter Email and Password");
        return;

    }

    localStorage.setItem("email",email);
    localStorage.setItem("password",password);

    alert("Registration Successful!");

}


// ===============================
// Login Function
// ===============================

function login(){

    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;

    const savedEmail=localStorage.getItem("email");
    const savedPassword=localStorage.getItem("password");

    if(email===savedEmail && password===savedPassword){

        alert("Login Successful");

        window.location.href="index.html";

    }

    else{

        alert("Invalid Email or Password");

    }

}


// ===============================
// Logout
// ===============================

function logout(){

    if(confirm("Are you sure you want to logout?")){

        window.location.href="login.html";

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

    if(destination==""){

        alert("Enter Destination First");

        return;

    }

    const url="https://www.google.com/maps/search/"+destination;

    window.open(url,"_blank");

}



// ===============================
// Trip Planner
// ===============================

function planTrip(){

    const source=document.getElementById("source").value;
    const destination=document.getElementById("destination").value;
    const days=document.getElementById("days").value;
    const budget=document.getElementById("budget").value;

    if(source=="" || destination=="" || days=="" || budget==""){

        alert("Fill all the fields");

        return;

    }

    let hotel="";
    let bike="";
    let weather="";
    let recommendation="";



    if(budget<3000){

        hotel="Budget Stay";
        bike="Scooty";
        recommendation="Visit local attractions and public parks.";

    }

    else if(budget<8000){

        hotel="Hotel Paradise";
        bike="Yamaha MT15";
        recommendation="Enjoy sightseeing, museums and nearby tourist spots.";

    }

    else{

        hotel="Luxury Inn";
        bike="Royal Enfield";
        recommendation="Luxury trip with premium hotels and adventure activities.";

    }



    const weatherList=[
        "Sunny ☀",
        "Cloudy ☁",
        "Rainy 🌧",
        "Windy 🌬"
    ];

    weather=weatherList[Math.floor(Math.random()*weatherList.length)];



    const result=`

    <h2>Your Trip Plan</h2>

    <hr><br>

    <p><b>Source :</b> ${source}</p>

    <p><b>Destination :</b> ${destination}</p>

    <p><b>Days :</b> ${days}</p>

    <p><b>Budget :</b> ₹${budget}</p>

    <br>

    <h3>Recommended Hotel</h3>

    <p>${hotel}</p>

    <br>

    <h3>Recommended Bike</h3>

    <p>${bike}</p>

    <br>

    <h3>Expected Weather</h3>

    <p>${weather}</p>

    <br>

    <h3>AI Recommendation</h3>

    <p>${recommendation}</p>

    <br>

    <button onclick="openMap()">

    View on Google Maps

    </button>

    `;

    document.getElementById("result").innerHTML=result;

}



// ===============================
// Check Login
// ===============================

if(window.location.pathname.includes("index.html")){

    const email=localStorage.getItem("email");

    if(email==null){

        window.location.href="login.html";

    }

}



// ===============================
// Welcome Message
// ===============================

window.onload=function(){

    if(window.location.pathname.includes("index.html")){

        const email=localStorage.getItem("email");

        console.log("Welcome "+email);

    }

};