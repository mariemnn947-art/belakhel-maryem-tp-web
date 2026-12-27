function controle(){
    nom=document.getElementById('nom').value;
    date=document.getElementById('date').value;
    num=document.getElementById('num').value;
    if(nom==''){
        alert("donner votre nom");return false;
    }
    if(date==""){
        alert("donner la date ");return false;
    }
    if(num==''){
        alert("donner nombre de personne");return false;
    }
    return true;
}