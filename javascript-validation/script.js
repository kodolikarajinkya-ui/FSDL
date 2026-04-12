function validateForm(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let mobile = document.getElementById("mobile").value;
let age = document.getElementById("age").value;
let gender = document.getElementById("gender").value;
let game = document.getElementById("game").value;
let experience = document.getElementById("experience").value;
let terms = document.getElementById("terms").checked;

if(name == ""){
alert("Please enter your name");
return false;
}

let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
if(!email.match(emailPattern)){
alert("Enter a valid email");
return false;
}

if(password.length < 6){
alert("Password must be at least 6 characters");
return false;
}

if(mobile.length != 10 || isNaN(mobile)){
alert("Enter a valid 10 digit mobile number");
return false;
}

if(age < 13){
alert("Minimum age to participate is 13");
return false;
}

if(gender == ""){
alert("Please select gender");
return false;
}

if(game == ""){
alert("Please select a game");
return false;
}

if(experience == ""){
alert("Please select experience level");
return false;
}

if(!terms){
alert("You must agree to the tournament rules");
return false;
}

alert("Registration Successful!");

return true;

}