let total = 0;
let completed = 0;

function ajout() {
  // 1. On récupère l'élément HTML (SANS .value ici)
  let input = document.getElementById("task");
  let liste = document.getElementById("liste");
  let compteurs = document.querySelectorAll(".stat-number");

  // 2. On vérifie input.value et on ajoute "return;" pour arrêter si c'est vide
  if (input.value == "") {
    alert("donner votre task");
    return;
  }

  // 3. Ici input.value contient bien le texte !
  let li = document.createElement("li");
  li.textContent = input.value;

  li.onclick = function () {
    li.classList.toggle("fini");
    if (li.classList.contains("fini")) {
      completed++;
    } else {
      completed--;
    }
    compteurs[1].textContent = completed;
  };

  li.ondblclick = function () {
    if (li.classList.contains("fini")) {
      completed--;
      compteurs[1].textContent = completed;
    }
    li.remove();
    total--;
    compteurs[0].textContent = total;
  };

  liste.appendChild(li);
  total++;
  compteurs[0].textContent = total;
  input.value = "";
}
function sauvegarderFinies() {
  let finies = [];
  document.querySelectorAll("#liste li.fini").forEach(function (li) {
    finies.push(li.textContent);
  });
  localStorage.setItem("tachesFinies", JSON.stringify(finies));
}