from ai_recommend import get_trip_recommendation
from flask import Flask, render_template, request, redirect
import sqlite3

app = Flask(__name__)

# Login Page
@app.route("/")
def login():
    return render_template("login.html")


# Home Page
@app.route("/home")
def home():
    return render_template("index.html")


# Register
@app.route("/register", methods=["POST"])
def register():
    email = request.form["email"]
    password = request.form["password"]

    conn = sqlite3.connect("users.db")
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO users(email,password) VALUES(?,?)",
        (email, password)
    )

    conn.commit()
    conn.close()

    return redirect("/")


# Login
@app.route("/login", methods=["POST"])
def loginUser():

    email = request.form["email"]
    password = request.form["password"]

    conn = sqlite3.connect("users.db")
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM users WHERE email=? AND password=?",
        (email, password)
    )

    user = cursor.fetchone()

    conn.close()

    if user:
        return redirect("/home")
    else:
        return "Invalid Login"


# 👇 PUT THE TRIP CODE HERE
@app.route("/trip", methods=["POST"])
def trip():

    source = request.form["source"]
    destination = request.form["destination"]
    budget = int(request.form["budget"])
    days = request.form["days"]


    # Normal recommendation logic
    if budget < 3000:

        hotel = "Budget Stay"
        bike = "Scooty"

    elif budget < 8000:

        hotel = "Hotel Paradise"
        bike = "Yamaha MT15"

    else:

        hotel = "Luxury Inn"
        bike = "Royal Enfield"



        # AI Recommendation
        ai_result = get_trip_recommendation(
        source,
        destination,
        budget,
        days
    )


    return render_template(
    "index.html",
    ai_result=ai_result
)


if __name__ == "__main__":
    app.run(debug=True)