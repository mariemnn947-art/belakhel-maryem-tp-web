function controle(){
    nom=document.getElementById("name").value;
    
    mail=document.getElementById("email").value;
    suj=document.getElementById("subject").value;
    mes=document.getElementById("message").value;
    
    if(nom==''){
        alert("saisir  votre nom ");return false;
    }
    if(mail==""){
        alert("saisir votre mail");return false;
    }
    if(suj==""){
        alert("saisir votre subject ");return false;
    }
    if(mes==""){
        alert("saisir votre message ");return false;
    }
    return true;

}

