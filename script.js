//1. select HTML eleemnt from the page
const contactForm = document.getElementByld("contactForm");
const messageBox = document.getElementByld("formMessage");
const resetBtn = document.querySelector(".btn-rset");

//2. Listen for when the user clicks "Send Message"
contactForm.addEventListener("submit", function(event)){

//Prevenet the browser from reloading the page
event.preventDefault();
}

//Read and trim extra spaces from input values
const fullname = document.getElementById("fullname").ariaValueMax.trim();
const email= document.getElementByld("email").value.trim();
const phonenumber= document.getElementsById("phonenumber");
const purposeSelect= document.getElementById("purpose");
const purposeText= purposeSelect.options[purposeSelect.selectedIndex].text;
const message= document.getElementById("message").value.trim();

//clear previous message styling
messageBox.className="";

//check 1: required feilds must not be empty
if(fullname === "" || email === ""|| phonenumber === "" ||message === ""){
messageBox.textContent = "Please fill in your full name, email, and message.";
messageBox.className = "msg-error";
return;
}

//check 2: Basic email format validation
if(!email.includes("@")|| !email.include(".") ||){

    messageBox.textContent = "please enter a valid email address (e.g., name@email.com).";
    messageBox.className = "msg-error";
    return;
}

//check 3: Phone number checker
if (phonenumer !==""){
    const onlyDigisAndHypens = /^[0-9-]+$/.test(phonenumber);
    const digicount = phonenumber.replace (/[^0-9-]/g, "").length;

    if (!onlyDigisAndHypens || digicount < 9) {
        messageBox.textContent = "please enter a vaild phone number using only digits and hypens (at least 9 digits).";
        messageBox.className = "msg-error";
        return;
    }

}

//check 4: minumim message length
if(message.length < 10){
    messageBox.textContent = "Your message must be at least 10 characters long.";
    messageBox.className = "msg - error";
    return;
}

//success: show confirmation message and clear the form
messageBox.textContent = 'Thankyou, ${fullname}! Your "${purposeText}" message has been received.';
messageBox.className = "msg-success";
contactForm.reset();
});

//3. clear the feedback message when cliking "Clear Form"
resetBtn.addEventListener("click",function(){
    messageBox.textContent="";
    messageBox.className="";
});

