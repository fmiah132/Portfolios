function validerFormulaire() {
  const nom = document.getElementById("nom").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (nom === "" || email === "" || message === "") {
    alert("Merci de remplir tous les champs !");
    return false;
  } else {
    alert("Message envoyé avec succès !");
    return true;
  }
}
