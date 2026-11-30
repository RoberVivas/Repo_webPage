
document.addEventListener("DOMContentLoaded",()=>{
  const year=document.getElementById("year");
  if(year) year.textContent=new Date().getFullYear();
  const form=document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit",(event)=>{
      event.preventDefault();
      if(!form.reportValidity()) return;
      const message=document.getElementById("formMessage");
      message.style.display="block";
      message.textContent="¡Gracias! El formulario está completo. Para recibir solicitudes reales, conecta este formulario a un correo o servicio de backend.";
      form.reset();
    });
  }
});
