function validateForm() {

var name = document.getElementById("name").value;
var email = document.getElementById("email").value;
var password = document.getElementById("password").value;
var mobile = document.getElementById("mobile").value;

var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var passwordPattern = /^(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;
var mobilePattern = /^[0-9]{10}$/;

if (name === "") {
alert("Name must not be empty");
return false;
}

if (!emailPattern.test(email)) {
alert("Enter valid email format (example@gmail.com)");
return false;
}

if (!passwordPattern.test(password)) {
alert("Password must be at least 6 characters and contain at least one special character");
return false;
}

if (!mobilePattern.test(mobile)) {
alert("Mobile number must be exactly 10 digits and numeric only");
return false;
}

alert("Form submitted successfully!");
return true;
}
