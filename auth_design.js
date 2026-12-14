let username;
let usernameInput = document.getElementById("username");
let a;
usernameInput.addEventListener("input", (event) => {
    username = event.target.value;
    let errorUsernameMessage = document.getElementById("username_error_mes");
    let usernameColourAccept = document.getElementById("username_colour_accept")
    if (username.length > 4) {
        console.log("username ready");
        errorUsernameMessage.style.display = "none";
        usernameColourAccept.style.backgroundColor = "green";
        usernameInput.style.border = "2px solid green";
        a = true;
    } else {
        console.log("username length too small");
        errorUsernameMessage.style.display = "inline";
        usernameColourAccept.style.backgroundColor = "red";
        usernameInput.style.border = "2px solid red";
        a = false;
    }
    checkConditions();
})

let passwordInput = document.getElementById("password");
let b;
passwordInput.addEventListener("input", (event) => {
    let password = event.target.value;
    let passwordColourAccept = document.getElementById("password_colour_accept");
    let errorPasswordMessage = document.getElementById("password_error_mes");
    if (password.length > 8) {
        console.log("password long enough");
        errorPasswordMessage.style.display = "none";
        passwordColourAccept.style.backgroundColor = "green";
        passwordInput.style.border = "2px solid green";
        b = true;
    } else {
        console.log("password is not long");
        errorPasswordMessage.style.display = "inline";
        passwordColourAccept.style.backgroundColor = "red";
        passwordInput.style.border = "2px solid red";
        b = false;
    }
    checkConditions();
})

let email;
let emailInput = document.getElementById("email");
let c;
emailInput.addEventListener("input", (event) => {
    email = event.target.value;
    let errorEmailMessage = document.getElementById("email_error_mes");
    let emailColourAccept = document.getElementById("e-mail_colour_accept")
     if(email.includes("@") && email.indexOf("@") >= 1) {
        
        let emailsplit = email.split("@") //principal string split. Createad a variable that splits the string with "@", creating 2 elements
//        console.log(emailsplit); //In the console, the "@" splits the string. It adds elements in the 'array'
//        console.log(emailsplit.length); //It reads how many "@" are in the string

        //The second element in the array (after "@" split) reads if it has 3 elements (including "." and any character), and must include "." in the second element of the array 
        if (emailsplit[1].length >= 3 && emailsplit[1].includes(".")) {
            let domainsplit = emailsplit[1].split("."); //secondary string split. Created a variable that splits the string with "." in the second element of the "emailsplit" array.
           // console.log(domainsplit); //shows the array with elements. In the console, the "." splits the string
            
            //The domainsplit[1].lenght displays the number of characters in the second element of the array, the domainsplit[0].lenght displays the number of characters in the first element of the array, ... , and domainsplit.length does not allow more than a "."
            if (domainsplit[1].length >= 1 && domainsplit[0].length >= 1 && emailsplit.length <= 2 &&  domainsplit.length <= 2) {
                console.log("email ready");
                
                c = true;

                errorEmailMessage.textContent =  "";
                emailInput.style.border = "2px solid green";
                emailColourAccept.style.backgroundColor = "green";
            } else {
                emailInput.style.border = "2px solid red";

                errorEmailMessage.textContent = "Domain doesn't have a name, you added many points or doesn't have a name before the domain!";
                emailColourAccept.style.backgroundColor = "red";

                c = false;
            }
        } else {
            errorEmailMessage.textContent = "E-mail does not have a domain (ex: .com), or it has many '@'!"; 

            emailInput.style.border = "2px solid red";
            emailColourAccept.style.backgroundColor = "red";

            c = false;
        }
    } else {
        errorEmailMessage.textContent =  "E-mail must contain '@'!";

        emailInput.style.border = "2px solid red";
        emailColourAccept.style.backgroundColor = "red";
        
        c = false;
    }
    checkConditions();
})

let nextButton = document.getElementById("next_button");
function checkConditions() {
    if (a == true && b == true && c == true) {
        nextButton.disabled = false;
        nextButton.style.backgroundColor = "blue";
        console.log("Ready to create an account");
    } else {
        nextButton.disabled = true;
        nextButton.style.backgroundColor = "#3b3b3b";
        console.log("whatever"); 
    }
}