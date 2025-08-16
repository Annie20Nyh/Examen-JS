// --- Données simulées (comme une API) ---
let messages =[
  {
    "id": 6,
    "content": "Comment allez-vous?",
    "userId": 2,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 7,
    "content": "À bientôt!",
    "userId": 2,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 8,
    "content": "Merci beaucoup",
    "userId": 2,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 9,
    "content": "Excellente idée",
    "userId": 2,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 10,
    "content": "Bonne soirée",
    "userId": 2,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 11,
    "content": "Quelqu'un pour un café?",
    "userId": 3,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 12,
    "content": "Félicitations!",
    "userId": 3,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 13,
    "content": "Super travail",
    "userId": 3,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 14,
    "content": "On se voit demain",
    "userId": 3,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 15,
    "content": "Parfait!",
    "userId": 3,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 16,
    "content": "Merci pour votre aide",
    "userId": 4,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 17,
    "content": "Très intéressant",
    "userId": 4,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 18,
    "content": "Je suis d'accord",
    "userId": 4,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 19,
    "content": "Bonne chance",
    "userId": 4,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 20,
    "content": "À demain",
    "userId": 4,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 21,
    "content": "Excellente présentation",
    "userId": 5,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 22,
    "content": "Bravo pour le projet",
    "userId": 5,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 23,
    "content": "Très bien expliqué",
    "userId": 5,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 24,
    "content": "Merci du partage",
    "userId": 5,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 25,
    "content": "Impressionnant",
    "userId": 5,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 26,
    "content": "Nouveau projet en cours",
    "userId": 6,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 27,
    "content": "Ça avance bien",
    "userId": 6,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 28,
    "content": "Besoin d'aide?",
    "userId": 6,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 29,
    "content": "Presque fini",
    "userId": 6,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 30,
    "content": "Mission accomplie",
    "userId": 6,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 31,
    "content": "Salut les amis",
    "userId": 7,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 32,
    "content": "Quoi de neuf?",
    "userId": 7,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 33,
    "content": "Super journée",
    "userId": 7,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 34,
    "content": "À la prochaine",
    "userId": 7,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 35,
    "content": "Bonne nuit",
    "userId": 7,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 36,
    "content": "Hello everyone",
    "userId": 8,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 37,
    "content": "Great job team",
    "userId": 8,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 38,
    "content": "See you later",
    "userId": 8,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 39,
    "content": "Thanks a lot",
    "userId": 8,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 40,
    "content": "Have a nice day",
    "userId": 8,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 41,
    "content": "Réunion à 14h",
    "userId": 9,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 42,
    "content": "N'oubliez pas",
    "userId": 9,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 43,
    "content": "Rappel important",
    "userId": 9,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 44,
    "content": "Merci de confirmer",
    "userId": 9,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 45,
    "content": "À tout à l'heure",
    "userId": 9,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 46,
    "content": "Pause déjeuner",
    "userId": 10,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 47,
    "content": "Qui vient manger?",
    "userId": 10,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 48,
    "content": "Restaurant sympa",
    "userId": 10,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 49,
    "content": "On y va?",
    "userId": 10,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 50,
    "content": "C'était délicieux",
    "userId": 10,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 51,
    "content": "Formation demain",
    "userId": 11,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 52,
    "content": "Très utile",
    "userId": 11,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 53,
    "content": "J'ai appris beaucoup",
    "userId": 11,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 54,
    "content": "Merci au formateur",
    "userId": 11,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 55,
    "content": "À recommander",
    "userId": 11,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 56,
    "content": "Nouveau client",
    "userId": 12,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 57,
    "content": "Très prometteur",
    "userId": 12,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 58,
    "content": "Rendez-vous fixé",
    "userId": 12,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 59,
    "content": "Ça s'annonce bien",
    "userId": 12,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 60,
    "content": "Contrat signé!",
    "userId": 12,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 61,
    "content": "Bug corrigé",
    "userId": 13,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 62,
    "content": "Tests passés",
    "userId": 13,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 63,
    "content": "Déploiement OK",
    "userId": 13,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 64,
    "content": "Tout fonctionne",
    "userId": 13,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 65,
    "content": "Bien joué équipe",
    "userId": 13,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 66,
    "content": "Vacances bientôt",
    "userId": 14,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 67,
    "content": "Hâte de partir",
    "userId": 14,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 68,
    "content": "Destination choisie",
    "userId": 14,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 69,
    "content": "Valises prêtes",
    "userId": 14,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 70,
    "content": "De retour lundi",
    "userId": 14,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 71,
    "content": "Nouveau bureau",
    "userId": 15,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 72,
    "content": "Plus spacieux",
    "userId": 15,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 73,
    "content": "Belle vue",
    "userId": 15,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 74,
    "content": "Bien installé",
    "userId": 15,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 75,
    "content": "Venez voir!",
    "userId": 15,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 76,
    "content": "Conférence intéressante",
    "userId": 16,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 77,
    "content": "Beaucoup d'idées",
    "userId": 16,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 78,
    "content": "Networking réussi",
    "userId": 16,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 79,
    "content": "Contacts utiles",
    "userId": 16,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 80,
    "content": "À refaire",
    "userId": 16,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 81,
    "content": "Nouvelle version",
    "userId": 17,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 82,
    "content": "Fonctionnalités cool",
    "userId": 17,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 83,
    "content": "Interface améliorée",
    "userId": 17,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 84,
    "content": "Plus rapide",
    "userId": 17,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 85,
    "content": "Mise à jour faite",
    "userId": 17,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 86,
    "content": "Réunion productive",
    "userId": 18,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 87,
    "content": "Décisions prises",
    "userId": 18,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 88,
    "content": "Plan d'action clair",
    "userId": 18,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 89,
    "content": "Objectifs définis",
    "userId": 18,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 90,
    "content": "On avance bien",
    "userId": 18,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 91,
    "content": "Problème résolu",
    "userId": 19,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 92,
    "content": "Solution trouvée",
    "userId": 19,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 93,
    "content": "Merci à tous",
    "userId": 19,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 94,
    "content": "Travail d'équipe",
    "userId": 19,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 95,
    "content": "Objectif atteint",
    "userId": 19,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 96,
    "content": "Weekend productif",
    "userId": 20,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 97,
    "content": "Projets personnels",
    "userId": 20,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 98,
    "content": "Temps bien utilisé",
    "userId": 20,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 99,
    "content": "Satisfait du résultat",
    "userId": 20,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 100,
    "content": "Prêt pour lundi",
    "userId": 20,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 101,
    "content": "Nouvelle recrue",
    "userId": 21,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 102,
    "content": "Bienvenue dans l'équipe",
    "userId": 21,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 103,
    "content": "Formation prévue",
    "userId": 21,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 104,
    "content": "Intégration réussie",
    "userId": 21,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 105,
    "content": "Bon élément",
    "userId": 21,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 106,
    "content": "Deadline respectée",
    "userId": 22,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 107,
    "content": "Livraison à temps",
    "userId": 22,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 108,
    "content": "Client satisfait",
    "userId": 22,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 109,
    "content": "Qualité au rendez-vous",
    "userId": 22,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 110,
    "content": "Mission réussie",
    "userId": 22,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 111,
    "content": "Idée innovante",
    "userId": 23,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 112,
    "content": "Concept original",
    "userId": 23,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 113,
    "content": "Potentiel énorme",
    "userId": 23,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 114,
    "content": "À développer",
    "userId": 23,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 115,
    "content": "Projet lancé",
    "userId": 23,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 116,
    "content": "Performance excellente",
    "userId": 24,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 117,
    "content": "Résultats dépassés",
    "userId": 24,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 118,
    "content": "Objectifs atteints",
    "userId": 24,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 119,
    "content": "Félicitations méritées",
    "userId": 24,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 120,
    "content": "Continue comme ça",
    "userId": 24,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 121,
    "content": "Collaboration parfaite",
    "userId": 25,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 122,
    "content": "Synergie d'équipe",
    "userId": 25,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 123,
    "content": "Résultat optimal",
    "userId": 25,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 124,
    "content": "Efficacité maximale",
    "userId": 25,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 125,
    "content": "Bravo à tous",
    "userId": 25,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 126,
    "content": "Innovation constante",
    "userId": 26,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 127,
    "content": "Amélioration continue",
    "userId": 26,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 128,
    "content": "Évolution positive",
    "userId": 26,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 129,
    "content": "Progrès notable",
    "userId": 26,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 130,
    "content": "Développement réussi",
    "userId": 26,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 131,
    "content": "Communication fluide",
    "userId": 27,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 132,
    "content": "Information partagée",
    "userId": 27,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 133,
    "content": "Transparence totale",
    "userId": 27,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 134,
    "content": "Dialogue constructif",
    "userId": 27,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 135,
    "content": "Échange enrichissant",
    "userId": 27,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 136,
    "content": "Motivation au top",
    "userId": 28,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 137,
    "content": "Énergie positive",
    "userId": 28,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 138,
    "content": "Enthousiasme contagieux",
    "userId": 28,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 139,
    "content": "Dynamisme exemplaire",
    "userId": 28,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 140,
    "content": "Esprit d'équipe",
    "userId": 28,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 141,
    "content": "Créativité débordante",
    "userId": 29,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 142,
    "content": "Imagination fertile",
    "userId": 29,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 143,
    "content": "Originalité remarquable",
    "userId": 29,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 144,
    "content": "Innovation permanente",
    "userId": 29,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 145,
    "content": "Génie créatif",
    "userId": 29,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 146,
    "content": "Expertise reconnue",
    "userId": 30,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 147,
    "content": "Compétence avérée",
    "userId": 30,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 148,
    "content": "Savoir-faire unique",
    "userId": 30,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 149,
    "content": "Maîtrise parfaite",
    "userId": 30,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 150,
    "content": "Référence absolue",
    "userId": 30,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 151,
    "content": "Leadership naturel",
    "userId": 31,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 152,
    "content": "Vision claire",
    "userId": 31,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 153,
    "content": "Direction efficace",
    "userId": 31,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 154,
    "content": "Guidance précieuse",
    "userId": 31,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 155,
    "content": "Exemple à suivre",
    "userId": 31,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 156,
    "content": "Adaptabilité remarquable",
    "userId": 32,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 157,
    "content": "Flexibilité totale",
    "userId": 32,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 158,
    "content": "Polyvalence appréciée",
    "userId": 32,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 159,
    "content": "Versatilité utile",
    "userId": 32,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 160,
    "content": "Capacité d'adaptation",
    "userId": 32,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 161,
    "content": "Persévérance payante",
    "userId": 33,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 162,
    "content": "Ténacité exemplaire",
    "userId": 33,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 163,
    "content": "Détermination forte",
    "userId": 33,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 164,
    "content": "Obstination positive",
    "userId": 33,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 165,
    "content": "Résistance admirable",
    "userId": 33,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 166,
    "content": "Précision chirurgicale",
    "userId": 34,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 167,
    "content": "Exactitude parfaite",
    "userId": 34,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 168,
    "content": "Rigueur absolue",
    "userId": 34,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 169,
    "content": "Minutie exemplaire",
    "userId": 34,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 170,
    "content": "Perfection atteinte",
    "userId": 34,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 171,
    "content": "Efficience maximale",
    "userId": 35,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 172,
    "content": "Productivité optimale",
    "userId": 35,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 173,
    "content": "Rendement excellent",
    "userId": 35,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 174,
    "content": "Performance de pointe",
    "userId": 35,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 175,
    "content": "Résultat exceptionnel",
    "userId": 35,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 176,
    "content": "Vision d'avenir",
    "userId": 36,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 177,
    "content": "Perspective prometteuse",
    "userId": 36,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 178,
    "content": "Horizon dégagé",
    "userId": 36,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 179,
    "content": "Futur radieux",
    "userId": 36,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 180,
    "content": "Succès assuré",
    "userId": 36,
    "createdAt": "2025-08-11T20:48:56.000Z",
    "updatedAt": "2025-08-11T20:48:56.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 186,
    "content": "Comment allez-vous?",
    "userId": 2,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 187,
    "content": "À bientôt!",
    "userId": 2,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 188,
    "content": "Merci beaucoup",
    "userId": 2,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 189,
    "content": "Excellente idée",
    "userId": 2,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 190,
    "content": "Bonne soirée",
    "userId": 2,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 191,
    "content": "Quelqu'un pour un café?",
    "userId": 3,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 192,
    "content": "Félicitations!",
    "userId": 3,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 193,
    "content": "Super travail",
    "userId": 3,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 194,
    "content": "On se voit demain",
    "userId": 3,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 195,
    "content": "Parfait!",
    "userId": 3,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 196,
    "content": "Merci pour votre aide",
    "userId": 4,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 197,
    "content": "Très intéressant",
    "userId": 4,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 198,
    "content": "Je suis d'accord",
    "userId": 4,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 199,
    "content": "Bonne chance",
    "userId": 4,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 200,
    "content": "À demain",
    "userId": 4,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 201,
    "content": "Excellente présentation",
    "userId": 5,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 202,
    "content": "Bravo pour le projet",
    "userId": 5,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 203,
    "content": "Très bien expliqué",
    "userId": 5,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 204,
    "content": "Merci du partage",
    "userId": 5,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 205,
    "content": "Impressionnant",
    "userId": 5,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 206,
    "content": "Nouveau projet en cours",
    "userId": 6,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 207,
    "content": "Ça avance bien",
    "userId": 6,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 208,
    "content": "Besoin d'aide?",
    "userId": 6,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 209,
    "content": "Presque fini",
    "userId": 6,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 210,
    "content": "Mission accomplie",
    "userId": 6,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 6,
      "name": "Felix Roux",
      "username": "felix_r"
    }
  },
  {
    "id": 211,
    "content": "Salut les amis",
    "userId": 7,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 212,
    "content": "Quoi de neuf?",
    "userId": 7,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 213,
    "content": "Super journée",
    "userId": 7,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 214,
    "content": "À la prochaine",
    "userId": 7,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 215,
    "content": "Bonne nuit",
    "userId": 7,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 216,
    "content": "Hello everyone",
    "userId": 8,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 217,
    "content": "Great job team",
    "userId": 8,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 218,
    "content": "See you later",
    "userId": 8,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 219,
    "content": "Thanks a lot",
    "userId": 8,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 220,
    "content": "Have a nice day",
    "userId": 8,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 8,
      "name": "Hugo Michel",
      "username": "hugo_m"
    }
  },
  {
    "id": 221,
    "content": "Réunion à 14h",
    "userId": 9,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 222,
    "content": "N'oubliez pas",
    "userId": 9,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 223,
    "content": "Rappel important",
    "userId": 9,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 224,
    "content": "Merci de confirmer",
    "userId": 9,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 225,
    "content": "À tout à l'heure",
    "userId": 9,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 9,
      "name": "Iris Leroy",
      "username": "iris_l"
    }
  },
  {
    "id": 226,
    "content": "Pause déjeuner",
    "userId": 10,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 227,
    "content": "Qui vient manger?",
    "userId": 10,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 228,
    "content": "Restaurant sympa",
    "userId": 10,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 229,
    "content": "On y va?",
    "userId": 10,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 230,
    "content": "C'était délicieux",
    "userId": 10,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 10,
      "name": "Jules Moreau",
      "username": "jules_m"
    }
  },
  {
    "id": 231,
    "content": "Formation demain",
    "userId": 11,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 232,
    "content": "Très utile",
    "userId": 11,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 233,
    "content": "J'ai appris beaucoup",
    "userId": 11,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 234,
    "content": "Merci au formateur",
    "userId": 11,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 235,
    "content": "À recommander",
    "userId": 11,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 236,
    "content": "Nouveau client",
    "userId": 12,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 237,
    "content": "Très prometteur",
    "userId": 12,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 238,
    "content": "Rendez-vous fixé",
    "userId": 12,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 239,
    "content": "Ça s'annonce bien",
    "userId": 12,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 240,
    "content": "Contrat signé!",
    "userId": 12,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 241,
    "content": "Bug corrigé",
    "userId": 13,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 242,
    "content": "Tests passés",
    "userId": 13,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 243,
    "content": "Déploiement OK",
    "userId": 13,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 244,
    "content": "Tout fonctionne",
    "userId": 13,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 245,
    "content": "Bien joué équipe",
    "userId": 13,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 13,
      "name": "Marie Dubois",
      "username": "marie_d"
    }
  },
  {
    "id": 246,
    "content": "Vacances bientôt",
    "userId": 14,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 247,
    "content": "Hâte de partir",
    "userId": 14,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 248,
    "content": "Destination choisie",
    "userId": 14,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 249,
    "content": "Valises prêtes",
    "userId": 14,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 250,
    "content": "De retour lundi",
    "userId": 14,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 14,
      "name": "Nicolas Faure",
      "username": "nicolas_f"
    }
  },
  {
    "id": 251,
    "content": "Nouveau bureau",
    "userId": 15,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 252,
    "content": "Plus spacieux",
    "userId": 15,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 253,
    "content": "Belle vue",
    "userId": 15,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 254,
    "content": "Bien installé",
    "userId": 15,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 255,
    "content": "Venez voir!",
    "userId": 15,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 15,
      "name": "Olivia Girard",
      "username": "olivia_g"
    }
  },
  {
    "id": 256,
    "content": "Conférence intéressante",
    "userId": 16,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 257,
    "content": "Beaucoup d'idées",
    "userId": 16,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 258,
    "content": "Networking réussi",
    "userId": 16,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 259,
    "content": "Contacts utiles",
    "userId": 16,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 260,
    "content": "À refaire",
    "userId": 16,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 16,
      "name": "Pierre Morel",
      "username": "pierre_m"
    }
  },
  {
    "id": 261,
    "content": "Nouvelle version",
    "userId": 17,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 262,
    "content": "Fonctionnalités cool",
    "userId": 17,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 263,
    "content": "Interface améliorée",
    "userId": 17,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 264,
    "content": "Plus rapide",
    "userId": 17,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 265,
    "content": "Mise à jour faite",
    "userId": 17,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 17,
      "name": "Quentin Andre",
      "username": "quentin_a"
    }
  },
  {
    "id": 266,
    "content": "Réunion productive",
    "userId": 18,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 267,
    "content": "Décisions prises",
    "userId": 18,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 268,
    "content": "Plan d'action clair",
    "userId": 18,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 269,
    "content": "Objectifs définis",
    "userId": 18,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 270,
    "content": "On avance bien",
    "userId": 18,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 18,
      "name": "Rose Mercier",
      "username": "rose_m"
    }
  },
  {
    "id": 271,
    "content": "Problème résolu",
    "userId": 19,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 272,
    "content": "Solution trouvée",
    "userId": 19,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 273,
    "content": "Merci à tous",
    "userId": 19,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 274,
    "content": "Travail d'équipe",
    "userId": 19,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 275,
    "content": "Objectif atteint",
    "userId": 19,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 19,
      "name": "Samuel Lefebvre",
      "username": "samuel_l"
    }
  },
  {
    "id": 276,
    "content": "Weekend productif",
    "userId": 20,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 277,
    "content": "Projets personnels",
    "userId": 20,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 278,
    "content": "Temps bien utilisé",
    "userId": 20,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 279,
    "content": "Satisfait du résultat",
    "userId": 20,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 280,
    "content": "Prêt pour lundi",
    "userId": 20,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 20,
      "name": "Tina Rousseau",
      "username": "tina_r"
    }
  },
  {
    "id": 281,
    "content": "Nouvelle recrue",
    "userId": 21,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 282,
    "content": "Bienvenue dans l'équipe",
    "userId": 21,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 283,
    "content": "Formation prévue",
    "userId": 21,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 284,
    "content": "Intégration réussie",
    "userId": 21,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 285,
    "content": "Bon élément",
    "userId": 21,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 21,
      "name": "Ugo Clement",
      "username": "ugo_c"
    }
  },
  {
    "id": 286,
    "content": "Deadline respectée",
    "userId": 22,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 287,
    "content": "Livraison à temps",
    "userId": 22,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 288,
    "content": "Client satisfait",
    "userId": 22,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 289,
    "content": "Qualité au rendez-vous",
    "userId": 22,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 290,
    "content": "Mission réussie",
    "userId": 22,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 22,
      "name": "Valerie Joly",
      "username": "valerie_j"
    }
  },
  {
    "id": 291,
    "content": "Idée innovante",
    "userId": 23,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 292,
    "content": "Concept original",
    "userId": 23,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 293,
    "content": "Potentiel énorme",
    "userId": 23,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 294,
    "content": "À développer",
    "userId": 23,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 295,
    "content": "Projet lancé",
    "userId": 23,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 296,
    "content": "Performance excellente",
    "userId": 24,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 297,
    "content": "Résultats dépassés",
    "userId": 24,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 298,
    "content": "Objectifs atteints",
    "userId": 24,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 299,
    "content": "Félicitations méritées",
    "userId": 24,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 300,
    "content": "Continue comme ça",
    "userId": 24,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 24,
      "name": "Xavier Caron",
      "username": "xavier_c"
    }
  },
  {
    "id": 301,
    "content": "Collaboration parfaite",
    "userId": 25,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 302,
    "content": "Synergie d'équipe",
    "userId": 25,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 303,
    "content": "Résultat optimal",
    "userId": 25,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 304,
    "content": "Efficacité maximale",
    "userId": 25,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 305,
    "content": "Bravo à tous",
    "userId": 25,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 25,
      "name": "Yasmine Guerin",
      "username": "yasmine_g"
    }
  },
  {
    "id": 306,
    "content": "Innovation constante",
    "userId": 26,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 307,
    "content": "Amélioration continue",
    "userId": 26,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 308,
    "content": "Évolution positive",
    "userId": 26,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 309,
    "content": "Progrès notable",
    "userId": 26,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 310,
    "content": "Développement réussi",
    "userId": 26,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 26,
      "name": "Zacharie Muller",
      "username": "zacharie_m"
    }
  },
  {
    "id": 311,
    "content": "Communication fluide",
    "userId": 27,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 312,
    "content": "Information partagée",
    "userId": 27,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 313,
    "content": "Transparence totale",
    "userId": 27,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 314,
    "content": "Dialogue constructif",
    "userId": 27,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 315,
    "content": "Échange enrichissant",
    "userId": 27,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 27,
      "name": "Amélie Bonnet",
      "username": "amelie_b"
    }
  },
  {
    "id": 316,
    "content": "Motivation au top",
    "userId": 28,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 317,
    "content": "Énergie positive",
    "userId": 28,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 318,
    "content": "Enthousiasme contagieux",
    "userId": 28,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 319,
    "content": "Dynamisme exemplaire",
    "userId": 28,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 320,
    "content": "Esprit d'équipe",
    "userId": 28,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 28,
      "name": "Bastien Dupuis",
      "username": "bastien_d"
    }
  },
  {
    "id": 321,
    "content": "Créativité débordante",
    "userId": 29,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 322,
    "content": "Imagination fertile",
    "userId": 29,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 323,
    "content": "Originalité remarquable",
    "userId": 29,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 324,
    "content": "Innovation permanente",
    "userId": 29,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 325,
    "content": "Génie créatif",
    "userId": 29,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 29,
      "name": "Camille Fontaine",
      "username": "camille_f"
    }
  },
  {
    "id": 326,
    "content": "Expertise reconnue",
    "userId": 30,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 327,
    "content": "Compétence avérée",
    "userId": 30,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 328,
    "content": "Savoir-faire unique",
    "userId": 30,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 329,
    "content": "Maîtrise parfaite",
    "userId": 30,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 330,
    "content": "Référence absolue",
    "userId": 30,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 30,
      "name": "Damien Chevalier",
      "username": "damien_c"
    }
  },
  {
    "id": 331,
    "content": "Leadership naturel",
    "userId": 31,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 332,
    "content": "Vision claire",
    "userId": 31,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 333,
    "content": "Direction efficace",
    "userId": 31,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 334,
    "content": "Guidance précieuse",
    "userId": 31,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 335,
    "content": "Exemple à suivre",
    "userId": 31,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 31,
      "name": "Elise Gauthier",
      "username": "elise_g"
    }
  },
  {
    "id": 336,
    "content": "Adaptabilité remarquable",
    "userId": 32,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 337,
    "content": "Flexibilité totale",
    "userId": 32,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 338,
    "content": "Polyvalence appréciée",
    "userId": 32,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 339,
    "content": "Versatilité utile",
    "userId": 32,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 340,
    "content": "Capacité d'adaptation",
    "userId": 32,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 32,
      "name": "Fabien Perrin",
      "username": "fabien_p"
    }
  },
  {
    "id": 341,
    "content": "Persévérance payante",
    "userId": 33,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 342,
    "content": "Ténacité exemplaire",
    "userId": 33,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 343,
    "content": "Détermination forte",
    "userId": 33,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 344,
    "content": "Obstination positive",
    "userId": 33,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 345,
    "content": "Résistance admirable",
    "userId": 33,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 33,
      "name": "Gabrielle Morin",
      "username": "gabrielle_m"
    }
  },
  {
    "id": 346,
    "content": "Précision chirurgicale",
    "userId": 34,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 347,
    "content": "Exactitude parfaite",
    "userId": 34,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 348,
    "content": "Rigueur absolue",
    "userId": 34,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 349,
    "content": "Minutie exemplaire",
    "userId": 34,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 350,
    "content": "Perfection atteinte",
    "userId": 34,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 34,
      "name": "Henri Barbier",
      "username": "henri_b"
    }
  },
  {
    "id": 351,
    "content": "Efficience maximale",
    "userId": 35,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 352,
    "content": "Productivité optimale",
    "userId": 35,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 353,
    "content": "Rendement excellent",
    "userId": 35,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 354,
    "content": "Performance de pointe",
    "userId": 35,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 355,
    "content": "Résultat exceptionnel",
    "userId": 35,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 35,
      "name": "Inès Brun",
      "username": "ines_b"
    }
  },
  {
    "id": 356,
    "content": "Vision d'avenir",
    "userId": 36,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 357,
    "content": "Perspective prometteuse",
    "userId": 36,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 358,
    "content": "Horizon dégagé",
    "userId": 36,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 359,
    "content": "Futur radieux",
    "userId": 36,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 360,
    "content": "Succès assuré",
    "userId": 36,
    "createdAt": "2025-08-11T20:54:48.000Z",
    "updatedAt": "2025-08-11T20:54:48.000Z",
    "user": {
      "id": 36,
      "name": "Julien Dufour",
      "username": "julien_d"
    }
  },
  {
    "id": 361,
    "content": "Updated message with more detailed content to satisfy the schema requirements.",
    "userId": 2,
    "createdAt": "2025-08-12T06:02:10.000Z",
    "updatedAt": "2025-08-12T06:03:50.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 362,
    "content": "helo",
    "userId": 4,
    "createdAt": "2025-08-13T08:28:56.000Z",
    "updatedAt": "2025-08-13T08:28:56.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 363,
    "content": "helllo",
    "userId": 3,
    "createdAt": "2025-08-13T08:29:36.000Z",
    "updatedAt": "2025-08-13T08:29:36.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 364,
    "content": "helllo",
    "userId": 3,
    "createdAt": "2025-08-13T08:29:38.000Z",
    "updatedAt": "2025-08-13T08:29:38.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 365,
    "content": "hello",
    "userId": 2,
    "createdAt": "2025-08-13T08:30:04.000Z",
    "updatedAt": "2025-08-13T08:30:04.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 366,
    "content": "hello",
    "userId": 5,
    "createdAt": "2025-08-13T08:30:43.000Z",
    "updatedAt": "2025-08-13T08:30:43.000Z",
    "user": {
      "id": 5,
      "name": "Emma Petit",
      "username": "emma_p"
    }
  },
  {
    "id": 367,
    "content": "akory",
    "userId": 4,
    "createdAt": "2025-08-13T08:31:05.000Z",
    "updatedAt": "2025-08-13T08:31:05.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 368,
    "content": "tolotra",
    "userId": 4,
    "createdAt": "2025-08-13T08:31:38.000Z",
    "updatedAt": "2025-08-13T08:31:38.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 369,
    "content": "roger nilaina",
    "userId": 7,
    "createdAt": "2025-08-13T08:32:58.000Z",
    "updatedAt": "2025-08-13T08:32:58.000Z",
    "user": {
      "id": 7,
      "name": "Grace Simon",
      "username": "grace_s"
    }
  },
  {
    "id": 370,
    "content": "bonjour",
    "userId": 4,
    "createdAt": "2025-08-13T08:35:52.000Z",
    "updatedAt": "2025-08-13T08:35:52.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 371,
    "content": "helo",
    "userId": 4,
    "createdAt": "2025-08-13T09:51:18.000Z",
    "updatedAt": "2025-08-13T09:51:18.000Z",
    "user": {
      "id": 4,
      "name": "David Bernard",
      "username": "david_b"
    }
  },
  {
    "id": 372,
    "content": "hellooo",
    "userId": 11,
    "createdAt": "2025-08-13T09:51:40.000Z",
    "updatedAt": "2025-08-13T09:51:40.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 373,
    "content": "hrgrgrgfgfg",
    "userId": 11,
    "createdAt": "2025-08-13T09:52:22.000Z",
    "updatedAt": "2025-08-13T09:52:22.000Z",
    "user": {
      "id": 11,
      "name": "Karine Blanc",
      "username": "karine_b"
    }
  },
  {
    "id": 374,
    "content": "helloooo",
    "userId": 12,
    "createdAt": "2025-08-13T09:53:03.000Z",
    "updatedAt": "2025-08-13T09:53:03.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  },
  {
    "id": 375,
    "content": "hello",
    "userId": 2,
    "createdAt": "2025-08-13T10:10:20.000Z",
    "updatedAt": "2025-08-13T10:10:20.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 376,
    "content": "helo",
    "userId": 23,
    "createdAt": "2025-08-13T12:41:51.000Z",
    "updatedAt": "2025-08-13T12:41:51.000Z",
    "user": {
      "id": 23,
      "name": "William Roy",
      "username": "william_r"
    }
  },
  {
    "id": 377,
    "content": "dfdfdfdf",
    "userId": 2,
    "createdAt": "2025-08-13T12:42:56.000Z",
    "updatedAt": "2025-08-13T12:42:56.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 378,
    "content": "aia va lahy eeh",
    "userId": 3,
    "createdAt": "2025-08-13T12:44:11.000Z",
    "updatedAt": "2025-08-13T12:44:11.000Z",
    "user": {
      "id": 3,
      "name": "Claire Moreau",
      "username": "claire_m"
    }
  },
  {
    "id": 379,
    "content": "aia",
    "userId": 2,
    "createdAt": "2025-08-13T12:44:29.000Z",
    "updatedAt": "2025-08-13T12:44:29.000Z",
    "user": {
      "id": 2,
      "name": "Bob Dupont",
      "username": "bob_d"
    }
  },
  {
    "id": 380,
    "content": "douze",
    "userId": 12,
    "createdAt": "2025-08-13T12:45:01.000Z",
    "updatedAt": "2025-08-13T12:45:01.000Z",
    "user": {
      "id": 12,
      "name": "Louis Garcia",
      "username": "louis_g"
    }
  }
];

let users =[
  {
    "id": 2,
    "name": "Bob Dupont",
    "username": "bob_d",
    "email": "bob@example.com",
    "age": 32,
    "city": "Lyon",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 3,
    "name": "Claire Moreau",
    "username": "claire_m",
    "email": "claire@example.com",
    "age": 25,
    "city": "Marseille",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 4,
    "name": "David Bernard",
    "username": "david_b",
    "email": "david@example.com",
    "age": 29,
    "city": "Toulouse",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 5,
    "name": "Emma Petit",
    "username": "emma_p",
    "email": "emma@example.com",
    "age": 31,
    "city": "Nice",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 6,
    "name": "Felix Roux",
    "username": "felix_r",
    "email": "felix@example.com",
    "age": 27,
    "city": "Nantes",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 7,
    "name": "Grace Simon",
    "username": "grace_s",
    "email": "grace@example.com",
    "age": 24,
    "city": "Strasbourg",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 8,
    "name": "Hugo Michel",
    "username": "hugo_m",
    "email": "hugo@example.com",
    "age": 33,
    "city": "Montpellier",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 9,
    "name": "Iris Leroy",
    "username": "iris_l",
    "email": "iris@example.com",
    "age": 26,
    "city": "Bordeaux",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 10,
    "name": "Jules Moreau",
    "username": "jules_m",
    "email": "jules@example.com",
    "age": 30,
    "city": "Lille",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 11,
    "name": "Karine Blanc",
    "username": "karine_b",
    "email": "karine@example.com",
    "age": 28,
    "city": "Rennes",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 12,
    "name": "Louis Garcia",
    "username": "louis_g",
    "email": "louis@example.com",
    "age": 35,
    "city": "Reims",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 13,
    "name": "Marie Dubois",
    "username": "marie_d",
    "email": "marie@example.com",
    "age": 22,
    "city": "Le Havre",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 14,
    "name": "Nicolas Faure",
    "username": "nicolas_f",
    "email": "nicolas@example.com",
    "age": 29,
    "city": "Saint-Étienne",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 15,
    "name": "Olivia Girard",
    "username": "olivia_g",
    "email": "olivia@example.com",
    "age": 27,
    "city": "Toulon",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 16,
    "name": "Pierre Morel",
    "username": "pierre_m",
    "email": "pierre@example.com",
    "age": 31,
    "city": "Grenoble",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 17,
    "name": "Quentin Andre",
    "username": "quentin_a",
    "email": "quentin@example.com",
    "age": 26,
    "city": "Dijon",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 18,
    "name": "Rose Mercier",
    "username": "rose_m",
    "email": "rose@example.com",
    "age": 24,
    "city": "Angers",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 19,
    "name": "Samuel Lefebvre",
    "username": "samuel_l",
    "email": "samuel@example.com",
    "age": 32,
    "city": "Villeurbanne",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 20,
    "name": "Tina Rousseau",
    "username": "tina_r",
    "email": "tina@example.com",
    "age": 28,
    "city": "Aix-en-Provence",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 21,
    "name": "Ugo Clement",
    "username": "ugo_c",
    "email": "ugo@example.com",
    "age": 25,
    "city": "Brest",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 22,
    "name": "Valerie Joly",
    "username": "valerie_j",
    "email": "valerie@example.com",
    "age": 30,
    "city": "Limoges",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 23,
    "name": "William Roy",
    "username": "william_r",
    "email": "william@example.com",
    "age": 29,
    "city": "Tours",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 24,
    "name": "Xavier Caron",
    "username": "xavier_c",
    "email": "xavier@example.com",
    "age": 27,
    "city": "Amiens",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 25,
    "name": "Yasmine Guerin",
    "username": "yasmine_g",
    "email": "yasmine@example.com",
    "age": 23,
    "city": "Metz",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 26,
    "name": "Zacharie Muller",
    "username": "zacharie_m",
    "email": "zacharie@example.com",
    "age": 34,
    "city": "Besançon",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 27,
    "name": "Amélie Bonnet",
    "username": "amelie_b",
    "email": "amelie@example.com",
    "age": 26,
    "city": "Orléans",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 28,
    "name": "Bastien Dupuis",
    "username": "bastien_d",
    "email": "bastien@example.com",
    "age": 28,
    "city": "Mulhouse",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 29,
    "name": "Camille Fontaine",
    "username": "camille_f",
    "email": "camille@example.com",
    "age": 25,
    "city": "Rouen",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 30,
    "name": "Damien Chevalier",
    "username": "damien_c",
    "email": "damien@example.com",
    "age": 31,
    "city": "Nancy",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 31,
    "name": "Elise Gauthier",
    "username": "elise_g",
    "email": "elise@example.com",
    "age": 27,
    "city": "Argenteuil",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 32,
    "name": "Fabien Perrin",
    "username": "fabien_p",
    "email": "fabien@example.com",
    "age": 29,
    "city": "Montreuil",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 33,
    "name": "Gabrielle Morin",
    "username": "gabrielle_m",
    "email": "gabrielle@example.com",
    "age": 24,
    "city": "Caen",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 34,
    "name": "Henri Barbier",
    "username": "henri_b",
    "email": "henri@example.com",
    "age": 33,
    "city": "Saint-Denis",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 35,
    "name": "Inès Brun",
    "username": "ines_b",
    "email": "ines@example.com",
    "age": 22,
    "city": "Nîmes",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 36,
    "name": "Julien Dufour",
    "username": "julien_d",
    "email": "julien@example.com",
    "age": 30,
    "city": "Clermont-Ferrand",
    "createdAt": "2025-08-11T20:48:55.000Z",
    "updatedAt": "2025-08-11T20:48:55.000Z"
  },
  {
    "id": 37,
    "name": "John Smith",
    "username": "johnsmith",
    "email": "john.smith@example.com",
    "age": 32,
    "city": "Boston",
    "createdAt": "2025-08-12T05:57:11.000Z",
    "updatedAt": "2025-08-12T05:58:36.000Z"
  }
];

// --- Gestion des onglets ---
function showSection(id) {
    document.querySelectorAll(".tabSection").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    if (id === "messages") displayMessages();
    if (id === "usersList") displayUsers();
    if (id === "dashboard") showDashboard();
    if (id === "activityFeed") showActivityFeed();
    if (id === "userMap") showUserMap();
    if (id === "relations") showRelations();
}

// --- US1 : Afficher les Messages ---
function displayMessages() {
  let container = document.getElementById("messageList");
  container.innerHTML = "";
  messages.forEach(msg => {
    let div = document.createElement("div");
    div.textContent = `${msg.user.name}: ${msg.content}`;
    container.appendChild(div);
  });
}


// --- US2 : Créer un Message ---
function addMessage() {
    let author = document.getElementById("newMessageAuthor").value;
    let content = document.getElementById("newMessageContent").value;
    if (!author || !content) return alert("Champs vides");
    let newMsg = { id: messages.length + 1, author, content, date: new Date().toISOString().split("T")[0] };
    messages.push(newMsg);
    alert("Message ajouté !");
    displayMessages();
}

// --- US3 : Modifier un Message ---
function updateMessage() {
    let id = parseInt(document.getElementById("editMessageId").value);
    let content = document.getElementById("editMessageContent").value;
    let msg = messages.find(m => m.id === id);
    if (!msg) return alert("Message non trouvé");
    msg.content = content;
    alert("Message modifié !");
    displayMessages();
}

// --- US4 : Supprimer un Message ---
function deleteMessage() {
    let id = parseInt(document.getElementById("deleteMessageId").value);
    if (!confirm("Supprimer ce message ?")) return;
    messages = messages.filter(m => m.id !== id);
    alert("Message supprimé !");
    displayMessages();
}

// --- US5 : Voir les Messages d'un Utilisateur ---
function findMessagesByAuthor() {
    let author = document.getElementById("searchAuthor").value;
    let list = messages.filter(m => m.author.toLowerCase() === author.toLowerCase());
    let container = document.getElementById("authorMessages");
    container.innerHTML = list.map(m => `<p>${m.id} - ${m.content}</p>`).join("");
}

// --- BONUS 1 : Filtrage par date ---
function filterMessages() {
    let order = document.getElementById("sortOrder").value;
    let sorted = [...messages].sort((a, b) => order === "recent"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );
    document.getElementById("filteredMessages").innerHTML =
        sorted.map(m => `<p>${m.date} - ${m.author}: ${m.content}</p>`).join("");
}

// --- BONUS 2 : Afficher les Utilisateurs ---
function displayUsers() {
    let container = document.getElementById("userList");
    container.innerHTML = users.map(u =>
        `<p>${u.id} - ${u.name} (${u.username}) - ${u.email}</p>`
    ).join("");
}

// --- BONUS 3 : Créer un Utilisateur ---
function addUser() {
    let name = document.getElementById("newUserName").value;
    let username = document.getElementById("newUserUsername").value;
    let email = document.getElementById("newUserEmail").value;
    if (!name || !username || !email) return alert("Champs vides");
    if (users.some(u => u.username === username)) return alert("Username déjà pris");
    users.push({ id: users.length + 1, name, username, email, createdAt: new Date().toISOString().split("T")[0] });
    alert("Utilisateur créé !");
    displayUsers();
}

// --- BONUS 4 : Modifier un Utilisateur ---
function updateUser() {
    let id = parseInt(document.getElementById("editUserId").value);
    let user = users.find(u => u.id === id);
    if (!user) return alert("Utilisateur non trouvé");
    user.name = document.getElementById("editUserName").value || user.name;
    user.username = document.getElementById("editUserUsername").value || user.username;
    user.email = document.getElementById("editUserEmail").value || user.email;
    alert("Utilisateur modifié !");
    displayUsers();
}

// --- BONUS 5 : Supprimer un Utilisateur ---
function deleteUser() {
    let id = parseInt(document.getElementById("deleteUserId").value);
    if (!confirm("Supprimer cet utilisateur et ses messages ?")) return;
    users = users.filter(u => u.id !== id);
    messages = messages.filter(m => m.authorId !== id);
    alert("Utilisateur supprimé !");
    displayUsers();
}

// --- BONUS 6 : Profil Utilisateur avec Messages ---
function showUserProfile() {
    let id = parseInt(document.getElementById("profileUserId").value);
    let user = users.find(u => u.id === id);
    if (!user) return alert("Utilisateur non trouvé");
    let lastMessages = messages.filter(m => m.author === user.name.split(" ")[0]).slice(-5);
    document.getElementById("profileContent").innerHTML =
        `<h3>${user.name}</h3><p>${user.username} - ${user.city}</p>
         <h4>Derniers messages :</h4>
         ${lastMessages.map(m => `<p>${m.content}</p>`).join("")}`;
}

// --- BONUS 7 : Tableau de Bord ---
function showDashboard() {
    let msgCount = messages.length;
    let userCount = users.length;
    document.getElementById("dashboardContent").innerHTML =
        `<p>Messages : ${msgCount}</p>
         <p>Utilisateurs : ${userCount}</p>`;
}

// --- BONUS 8 : Flux d'Activité ---
function showActivityFeed() {
    let feed = [
        ...messages.map(m => ({ type: "message", text: `${m.author} a posté : ${m.content}`, date: m.date })),
        ...users.map(u => ({ type: "user", text: `Nouvel utilisateur : ${u.name}`, date: u.createdAt }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));
    document.getElementById("activityContent").innerHTML =
        feed.map(f => `<p>[${f.type}] ${f.text}</p>`).join("");
}

// --- BONUS 9 : Recherche Unifiée ---
function searchAll() {
    let q = document.getElementById("searchQuery").value.toLowerCase();
    let foundUsers = users.filter(u => u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q));
    let foundMessages = messages.filter(m => m.content.toLowerCase().includes(q));
    document.getElementById("searchResults").innerHTML =
        `<h4>Utilisateurs trouvés :</h4>
         ${foundUsers.map(u => `<p>${u.name}</p>`).join("")}
         <h4>Messages trouvés :</h4>
         ${foundMessages.map(m => `<p>${m.author}: ${m.content}</p>`).join("")}`;
}

// --- BONUS 10 : Carte des Utilisateurs (simple) ---
function showUserMap() {
    let cities = {};
    users.forEach(u => {
        if (!cities[u.city]) cities[u.city] = 0;
        cities[u.city]++;
    });
    document.getElementById("mapContent").innerHTML =
        Object.entries(cities).map(([city, count]) => `<p>${city}: ${count} utilisateurs</p>`).join("");
}

// --- BONUS 11 : Relations Utilisateurs-Messages ---
function showRelations() {
    let relations = users.map(u => {
        let count = messages.filter(m => m.author === u.name.split(" ")[0]).length;
        return `${u.name} → ${count} messages`;
    });
    document.getElementById("relationsContent").innerHTML =
        relations.map(r => `<p>${r}</p>`).join("");
}

// --- Lancer par défaut ---
showSection("messages");
