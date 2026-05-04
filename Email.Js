

emailjs.send("service_3jmygjt", "template_b2rv7aq",{   
    name: name,
    email: email,
    message: message
})

.then(() => {
    contactForm.reset(); 
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class = "fa-solid fa-paper-plane"></i> Enviar mensaje';
    formSuccess.classList.add('show');

    setTimeout(() => formSuccess.classList.remove('show'), 4000);
})
.catch((error) =>{  
    console.error(error);
    alert("Error al enviar el mensaje");
});


