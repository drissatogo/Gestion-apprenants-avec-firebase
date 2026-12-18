import db from "./firebase.js";
import { collection, addDoc, getDocs,  query, where, doc, updateDoc, deleteDoc } from "firebase/firestore";

//Création de la fonction pour ajouter un apprenant
/*async function ajouterApprenant(
  nom,
  prenom,
  age,
  email,
  telephone,
  formation
) {
  try {

    // Vérifier si l'email existe déjà
    const q = query(
      collection(db, "apprenant"),
      where("email", "==", email)
    );

    const resultat = await getDocs(q);

    if (!resultat.empty) {
      console.log("Cet apprenant existe déjà !");
      return;
    }

    // Ajouter le nouvel apprenant
    await addDoc(collection(db, "apprenant"), {
      nom,
      prenom,
      age,
      email,
      telephone,
      formation
    });

    console.log("Apprenant ajouté avec succès.");

  } catch (error) {
    console.log(error);
  }
}

await ajouterApprenant(
  "Traoré",
  "Moussa",
  22,
  "moussa@gmail.com",
  "70000001",
  "Développement Web"
);

await ajouterApprenant(
  "Diallo",
  "Fatou",
  24,
  "fatou@gmail.com",
  "70000002",
  "Marketing Digital"
);

await ajouterApprenant(
  "Coulibaly",
  "Awa",
  21,
  "awa@gmail.com",
  "70000003",
  "Design Graphique"
);


//Création de la fonction pour afficher les apprenants
async function afficherApprenants() {
  try {
    const querySnapshot = await getDocs(collection(db, "apprenant"));

    console.log("===== Liste des apprenants =====");

    querySnapshot.forEach((doc) => {
      console.log("ID :", doc.id);
      console.log("Nom :", doc.data().nom);
      console.log("Prénom :", doc.data().prenom);
      console.log("Âge :", doc.data().age);
      console.log("Email :", doc.data().email);
      console.log("Téléphone :", doc.data().telephone);
      console.log("Formation :", doc.data().formation);
      console.log("-----------------------------");
    });

  } catch (error) {
    console.log(error);
  }
}

// Afficher tous les apprenants
await afficherApprenants();*/

//La fonction de recherche d'un apprenant par son email
/*async function rechercherApprenant(email) {
  try {
    // Requête sur l'email
    const q = query(
      collection(db, "apprenant"),
      where("email", "==", email)
    );

    const resultat = await getDocs(q);

    if (resultat.empty) {
      console.log("Aucun apprenant trouvé.");
      return;
    }

    resultat.forEach((doc) => {
      console.log("ID :", doc.id);
      console.log("Nom :", doc.data().nom);
      console.log("Prénom :", doc.data().prenom);
      console.log("Âge :", doc.data().age);
      console.log("Email :", doc.data().email);
      console.log("Téléphone :", doc.data().telephone);
      console.log("Formation :", doc.data().formation);
      console.log("---------------------------");
    });

  } catch (error) {
    console.log(error);
  }
}

//Appel de la fonction de recherche d'un apprenant par son email
await rechercherApprenant("moussa@gmail.com"); */


//Création de la fonction pour afficher les apprenants par formation
/*async function afficherApprenantsParFormation(formation) {
  try {
    const q = query(
      collection(db, "apprenant"),
      where("formation", "==", formation)
    );

    const resultat = await getDocs(q);

    if (resultat.empty) {
      console.log("Aucun apprenant trouvé pour cette formation.");
      return;
    }

    resultat.forEach((doc) => {
      console.log("ID :", doc.id);
      console.log("Nom :", doc.data().nom);
      console.log("Prénom :", doc.data().prenom);
      console.log("Âge :", doc.data().age);
      console.log("Email :", doc.data().email);
      console.log("Téléphone :", doc.data().telephone);
      console.log("Formation :", doc.data().formation);
      console.log("---------------------------");
    });
  } catch (error) {
    console.log(error);
  }
}

// Exemple d'appel
await afficherApprenantsParFormation("Développement Web");*/

//Création de la fonction pour afficher les apprenants de plus de 23 ans
/*async function afficherApprenantsPlusDe23Ans() {
  try {
    const q = query(
      collection(db, "apprenant"),
      where("age", ">", 23)
    );

    const resultat = await getDocs(q);

    if (resultat.empty) {
      console.log("Aucun apprenant trouvé.");
      return;
    }

    resultat.forEach((doc) => {
      console.log("ID :", doc.id);
      console.log("Nom :", doc.data().nom);
      console.log("Prénom :", doc.data().prenom);
      console.log("Âge :", doc.data().age);
      console.log("Email :", doc.data().email);
      console.log("Téléphone :", doc.data().telephone);
      console.log("Formation :", doc.data().formation);
      console.log("---------------------------");
    });
  } catch (error) {
    console.log(error);
  }
}

// Exemple d'appel
await afficherApprenantsPlusDe23Ans();*/

//Création de la fonction pour modifier les informations d'un apprenant
/*async function modifierApprenant(
  email,
  nouveauNom,
  nouveauPrenom,
  nouvelAge,
  nouveauTelephone,
  nouvelleFormation
) {
  try {

    // Rechercher l'apprenant
    const q = query(
      collection(db, "apprenant"),
      where("email", "==", email)
    );

    const resultat = await getDocs(q);

    if (resultat.empty) {
      console.log("Aucun apprenant trouvé.");
      return;
    }

    for (const document of resultat.docs) {

      // Anciennes informations
      const ancien = document.data();

      console.log("===== Anciennes informations =====");
      console.log("Nom :", ancien.nom);
      console.log("Prénom :", ancien.prenom);
      console.log("Âge :", ancien.age);
      console.log("Email :", ancien.email);
      console.log("Téléphone :", ancien.telephone);
      console.log("Formation :", ancien.formation);

      // Mise à jour
      await updateDoc(doc(db, "apprenant", document.id), {
        nom: nouveauNom,
        prenom: nouveauPrenom,
        age: nouvelAge,
        telephone: nouveauTelephone,
        formation: nouvelleFormation,
      });

      console.log("\n===== Nouvelles informations =====");
      console.log("Nom :", nouveauNom);
      console.log("Prénom :", nouveauPrenom);
      console.log("Âge :", nouvelAge);
      console.log("Email :", email);
      console.log("Téléphone :", nouveauTelephone);
      console.log("Formation :", nouvelleFormation);

      console.log("\nModification effectuée avec succès.");
    }

  } catch (error) {
    console.log(error);
  }
}

await modifierApprenant(
  "fatou@gmail.com",
  "Diallo",
  "Fatoumata",
  25,
  "76000002",
  "CyberSécurité"
);*/

//Création de la fonction pour modifier le numéro de téléphone d'un apprenant
async function modifierTelephone(email, nouveauTelephone) {
  try {
    // Rechercher l'apprenant par son email
    const q = query(
      collection(db, "apprenant"),
      where("email", "==", email)
    );

    const resultat = await getDocs(q);

    if (resultat.empty) {
      console.log("Aucun apprenant trouvé avec cet e-mail.");
      return;
    }

    for (const document of resultat.docs) {
      const apprenant = document.data();

      console.log("===== Anciennes informations =====");
      console.log("Nom :", apprenant.nom);
      console.log("Prénom :", apprenant.prenom);
      console.log("Téléphone :", apprenant.telephone);

      // Mise à jour du téléphone
      await updateDoc(doc(db, "apprenant", document.id), {
        telephone: nouveauTelephone
      });

      console.log("\n===== Nouvelles informations =====");
      console.log("Nom :", apprenant.nom);
      console.log("Prénom :", apprenant.prenom);
      console.log("Ancien téléphone :", apprenant.telephone);
      console.log("Nouveau téléphone :", nouveauTelephone);

      console.log("\nNuméro de téléphone mis à jour avec succès.");
    }

  } catch (error) {
    console.error("Erreur :", error);
  }
}

//Création de la fonction pour supprimer un apprenant
async function supprimerApprenant(email) {
  try {
    // Rechercher l'apprenant par son email
    const q = query(
      collection(db, "apprenant"),
      where("email", "==", email)
    );

    const resultat = await getDocs(q);

    if (resultat.empty) {
      console.log("Aucun apprenant trouvé.");
      return;
    }

    // Supprimer le(s) document(s) trouvé(s)
    for (const document of resultat.docs) {
      await deleteDoc(doc(db, "apprenant", document.id));
    }

    console.log("Apprenant supprimé avec succès.");

  } catch (error) {
    console.log(error);
  }
}

//Exemple d'appel
await supprimerApprenant("fatou@gmail.com");
