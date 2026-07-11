const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event){

    event.preventDefault();


    const gender = document.querySelector(
        'input[name="gender"]:checked'
    ).value;


    const formData = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        college: document.getElementById("college").value,

        department: document.getElementById("department").value,

        year: document.getElementById("year").value,

        event_name: document.getElementById("event_name").value,

        gender: gender

    };


    console.log(formData);


    document.getElementById("message").innerHTML =
        "Registration submitted successfully!";


    form.reset();

});