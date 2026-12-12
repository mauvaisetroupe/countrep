// Textes de l'interface en français (ADR 0009)
const messages = {
  "nav": {
    "log": "Saisie",
    "journal": "Journal",
    "stats": "Stats",
    "settings": "Réglages"
  },
  "update": {
    "title": "Nouvelle version disponible",
    "body": "Une nouvelle version de CountRep est disponible.",
    "apply": "Mettre à jour",
    "later": "Plus tard"
  },
  "settings": {
    "groups": {
      "training": "Entraînement",
      "general": "Général",
      "about": "À propos"
    },
    "about": {
      "site": "Site de CountRep",
      "siteDescription": "Présentation, aide et contact",
      "privacy": "Confidentialité",
      "privacyDescription": "Les données collectées et comment les supprimer"
    },
    "build": "Build : {hash}",
    "exercises": {
      "title": "Exercices au quotidien",
      "description": "Les exercices du mode Exercice, au fil de la journée"
    },
    "workouts": {
      "title": "Mes séances",
      "description": "Enchaînements d’exercices sur plusieurs séries"
    },
    "appearance": {
      "title": "Apparence",
      "description": "Clair, sombre ou comme le téléphone",
      "system": "Système",
      "systemHint": "Suit le réglage du téléphone",
      "light": "Clair",
      "dark": "Sombre"
    },
    "language": {
      "title": "Langue",
      "description": "Français, anglais ou langue du téléphone",
      "system": "Système",
      "systemHint": "Langue du téléphone (actuellement : {language})",
      "fr": "Français",
      "en": "English"
    },
    "account": {
      "title": "Compte et sécurité",
      "description": "Session, appareils, déconnexion"
    }
  },
  "workouts": {
    "loadError": "Erreur lors du chargement des séances",
    "intro": "Une séance enchaîne plusieurs exercices, chacun avec son nombre de répétitions (ou sa durée), répétés sur plusieurs séries.",
    "loading": "Chargement des séances...",
    "empty": "Aucune séance pour l'instant.",
    "new": "Nouvelle séance"
  },
  "account": {
    "logout": "Se déconnecter",
    "localTitle": "Non connecté",
    "expiredTitle": "Session expirée",
    "localHint": "Tes données restent sur ce téléphone. Connecte-toi pour les sauvegarder et les retrouver sur tes autres appareils.",
    "logoutHint": "Tes données restent sur ce téléphone, et se resynchronisent à ta prochaine connexion.",
    "logoutWipe": "Se déconnecter et effacer les données de ce téléphone",
    "googleTitle": "Compte Google",
    "delete": "Supprimer mon compte",
    "deleteHint": "Supprime ton compte et toutes tes données, sur le serveur et sur ce téléphone.",
    "deleteConfirm": "Supprimer définitivement ton compte et toutes tes saisies, séances et réglages, sur le serveur et sur ce téléphone ? Cette action est irréversible.",
    "deleteFailed": "La suppression du compte a échoué. Vérifie ta connexion et réessaie."
  },
  "common": {
    "wait": "Patientez...",
    "loading": "Chargement...",
    "saving": "Enregistrement...",
    "save": "Enregistrer",
    "close": "Fermer",
    "cancel": "Annuler",
    "confirm": "Valider"
  },
  "session": {
    "editing": "Modification de la séance · {date}",
    "abandonEditConfirm": "Annuler les modifications de cette séance ? La séance enregistrée reste inchangée.",
    "otherAccountPending": "{n} saisie d'un autre compte n'a pas été synchronisée et sera supprimée de cet appareil. Continuer ? | {n} saisies d'un autre compte n'ont pas été synchronisées et seront supprimées de cet appareil. Continuer ?",
    "logoutPending": "{n} saisie n'a pas pu être synchronisée et sera perdue si tu te déconnectes. Se déconnecter quand même ? | {n} saisies n'ont pas pu être synchronisées et seront perdues si tu te déconnectes. Se déconnecter quand même ?",
    "logoutPreview": "Une séance en cours n'a pas été enregistrée et sera perdue si tu te déconnectes. Se déconnecter quand même ?",
    "abandonConfirm": "Abandonner cette séance ? Les séries saisies seront perdues.",
    "none": "Aucune séance définie.",
    "create": "Créer une séance ›",
    "inProgress": "Séance en cours · {date}",
    "resume": "Reprendre ›",
    "start": "Démarrer la séance",
    "minimize": "‹ Réduire",
    "lessRounds": "Une série de moins",
    "moreRounds": "Une série de plus",
    "addRounds": "Ajouter la série | Ajouter la série | Ajouter {n} séries",
    "abandon": "Abandonner",
    "finish": "Terminer la séance"
  },
  "auth": {
    "googleNotConfigured": "La connexion Google n'est pas configurée.",
    "googleFailed": "La connexion Google a échoué."
  },
  "login": {
    "cancelled": "Connexion annulée.",
    "loginError": "Une erreur est survenue lors de la connexion.",
    "title": "Connexion",
    "expired": "Ta session a expiré, reconnecte-toi.",
    "pendingKept": "{n} saisie en attente est conservée sur cet appareil et sera synchronisée après la connexion. | {n} saisies en attente sont conservées sur cet appareil et seront synchronisées après la connexion.",
    "signIn": "Se connecter",
    "continueWithout": "Continuer sans compte",
    "googleIntro": "Connecte-toi pour sauvegarder tes données et les retrouver sur tous tes appareils.",
    "google": "Se connecter avec Google"
  },
  "exercises": {
    "loadError": "Erreur lors du chargement des exercices",
    "saved": "Exercices enregistrés.",
    "saveError": "Erreur lors de la sauvegarde des exercices",
    "intro": "Choisissez jusqu'à {max} exercices à pratiquer régulièrement. Faites-les glisser pour définir votre ordre de priorité.",
    "setCount": "{n} saisie | {n} saisies",
    "remove": "Retirer cet exercice",
    "move": "Déplacer cet exercice",
    "dragHint": "↕ Faites glisser les exercices pour modifier leur ordre.",
    "noneSelected": "Aucun exercice sélectionné.",
    "addBelow": "Ajoutez vos exercices ci-dessous.",
    "add": "Ajouter un exercice",
    "search": "Rechercher un exercice...",
    "loading": "Chargement des exercices...",
    "notFound": "Aucun exercice trouvé.",
    "guideTitle": "Voir l'exercice sur Lift Manual",
    "maxReached": "Maximum de {max} exercices sélectionnés."
  },
  "selector": {
    "all": "Tous les exercices",
    "title": "Exercices",
    "other": "Autre exercice…",
    "search": "Rechercher un exercice",
    "noResult": "Aucun exercice trouvé",
    "addToMine": "Ajouter à mes exercices"
  },
  "addReps": {
    "title": "Ajouter {name}",
    "illustration": "Illustration de {name}",
    "date": "Jour",
    "time": "Heure",
    "questionSeconds": "Combien de secondes de {name} avez-vous tenu ?",
    "questionReps": "Combien de {name} avez-vous fait ?",
    "seconds": "Secondes",
    "count": "Nombre",
    "placeholder": "Entrez un nombre",
    "quick": "Ajout rapide :"
  },
  "picker": {
    "lessSeconds": "Moins de secondes",
    "lessReps": "Une répétition de moins",
    "moreSeconds": "Plus de secondes",
    "moreReps": "Une répétition de plus"
  },
  "calendar": {
    "previous": "Mois précédent",
    "next": "Mois suivant",
    "today": "Aujourd'hui"
  },
  "localBanner": {
    "text": "Tes saisies sont enregistrées sur ce téléphone seulement, sans sauvegarde. Connecte-toi pour les sauvegarder et les retrouver sur tes autres appareils.",
    "dismiss": "Masquer"
  },
  "today": {
    "modeExercise": "Exercice",
    "modeWorkout": "Séance",
    "backToToday": "Revenir à aujourd'hui"
  },
  "workoutCard": {
    "rounds": "{n} série | {n} séries",
    "exercises": "{n} exercice | {n} exercices",
    "perRound": "{total} par série"
  },
  "preview": {
    "editTitle": "Modifier la séance",
    "saveEdit": "Enregistrer les modifications",
    "abandonEdit": "Annuler les modifications",
    "removeEntry": "Retirer",
    "removeRoundConfirm": "Supprimer la série {round} ?",
    "continue": "Continuer la séance",
    "title": "Aperçu de la séance",
    "none": "Aucune séance en cours.",
    "backHome": "Retour à l'accueil ›",
    "round": "Série {round}",
    "removeRound": "Supprimer la série",
    "reps": "Répétitions",
    "notDone": "non fait",
    "empty": "Aucune série saisie.",
    "total": "Total",
    "invalid": "Corrige les valeurs invalides avant d'enregistrer.",
    "save": "Enregistrer la séance",
    "abandon": "Abandonner la séance"
  },
  "editWorkout": {
    "saveError": "Erreur lors de l'enregistrement de la séance",
    "deleteError": "Erreur lors de la suppression de la séance",
    "notFound": "Séance introuvable.",
    "title": "Modifier la séance",
    "name": "Nom de la séance",
    "namePlaceholder": "Calisthénie maison",
    "exercisesHint": "Dans l'ordre où ils s'enchaînent, avec le nombre de répétitions (ou la durée) de chacun.",
    "repsOf": "Répétitions de {name}",
    "noExercise": "Aucun exercice.",
    "rounds": "Nombre de séries",
    "roundsHint": "Combien de fois enchaîner l'ensemble des exercices.",
    "inTotal": "{total} au total",
    "deleteConfirm": "Supprimer la séance « {name} » ?",
    "delete": "Supprimer la séance"
  },
  "journal": {
    "session": "Séance",
    "sessionInProgress": "Une séance est déjà en cours : termine-la ou abandonne-la avant d'en modifier une autre.",
    "yesterday": "Hier",
    "strength": "Musculation",
    "deleteConfirm": "Supprimer {exercise} — {amount} ?",
    "empty": "Aucun entraînement.",
    "copied": "Copié",
    "copyGarmin": "Copier pour Garmin",
    "options": "Options",
    "edit": "Modifier",
    "delete": "Supprimer",
    "emptyMonth": "Aucune saisie ce mois-ci."
  },
  "stats": {
    "activeDays": "Jours actifs",
    "average": "Moyenne par jour actif",
    "days": "{n} jour | {n} jours",
    "period": {
      "1d": "1j",
      "7d": "7j",
      "30d": "30j",
      "1y": "1a"
    },
    "currentStreak": "Série en cours",
    "record": "record : {days}",
    "metric": {
      "reps": "Répétitions",
      "minutes": "Minutes"
    },
    "chartRepsOnly": "Exercices en répétitions seulement : les exercices tenus comptent dans Minutes.",
    "chartEquivalent": "Tous les exercices, en durée d'entraînement comme le résumé Garmin du journal : 15 répétitions ou 30 s tenues valent une minute, arrondie chaque jour, plus 2 min de repos toutes les 10 min.",
    "byExercise": "Par exercice",
    "empty": "Aucune saisie sur cette période.",
    "regularity": "Régularité (16 semaines)",
    "less": "Moins",
    "more": "Plus",
    "entries": "Saisies",
    "previousDay": "Jour précédent",
    "nextDay": "Jour suivant"
  },
  "log": {
    "savedToday": "{amount} {name} · {total} aujourd'hui",
    "savedDay": "{amount} {name} · {total} ce jour-là"
  },
  "dayNavigator": {
    "pick": "Choisir une date"
  }
}

export default messages
