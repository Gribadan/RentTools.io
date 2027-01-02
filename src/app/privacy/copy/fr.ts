import type { LegalCopy } from "@/components/legal/types";

export const fr: LegalCopy = {
  headline: "Vos *données*",
  metaTitle: "Politique de confidentialité",
  intro: "La politique de confidentialité en mots simples : ce que RentTools conserve, pourquoi et comment le supprimer.",
  short: [
    "Seul le nécessaire est conservé : votre compte, vos logements, vos réservations et les données de voyageurs que vous avez ajoutées.",
    "Ni publicité, ni suivi. Vos données ne sont jamais vendues.",
    "Vous pouvez télécharger vos données et supprimer votre compte vous-même, dans votre profil.",
  ],
  sections: [
    {
      title: "Ce qui est conservé",
      blocks: [
        { heading: "Sur vous", text: "Votre e-mail ou votre identifiant, la date d’inscription et celle de la dernière connexion. Votre mot de passe est conservé sous une forme que personne ne peut lire. Si vous vous connectez avec Google, le numéro de votre compte Google aussi." },
        { heading: "Sur vos logements", text: "Logements, liens de calendrier, réservations, ménages, modèles de messages et notes. Noms et téléphones des agents de ménage, si vous les avez ajoutés." },
        { heading: "Sur vos voyageurs", text: "Nom, téléphone, réponses au formulaire et données du passeport, si vous les avez saisies." },
        { heading: "Pour que le site fonctionne", text: "Un journal des requêtes avec l’adresse IP, les rapports d’erreur et l’historique des modifications de votre compte." },
      ],
    },
    {
      title: "Les données de vos voyageurs",
      blocks: [
        "C’est vous qui décidez quoi demander à un voyageur. Selon la loi, vous êtes aussi responsable de ces données : vous devez avoir le droit de les recueillir et en informer le voyageur. RentTools ne fait que les conserver sur vos instructions.",
        "Elles sont visibles par vous et par les gestionnaires que vous avez invités. Elles ne s’effacent pas d’elles-mêmes : elles restent jusqu’à ce que vous les supprimiez.",
        "Si vous envoyez la photo d’un passeport, Google Gemini la lit une seule fois pour remplir les champs. La photo elle-même n’est pas conservée.",
        "Vous êtes voyageur et souhaitez faire supprimer vos données ? Écrivez à votre hôte. S’il ne répond pas, écrivez-moi.",
      ],
    },
    {
      title: "Qui reçoit les données",
      blocks: [
        {
          table: [
            ["Qui", "Pourquoi", "Ce qui est transmis"],
            ["Hetzner", "Le serveur où fonctionne le site", "Tout ce que RentTools conserve"],
            ["Cloudflare", "Protection du site et chargement rapide", "Adresse IP et requêtes au site"],
            ["Google", "Connexion avec Google et lecture du passeport", "Votre e-mail à la connexion, la photo du passeport si vous l’avez envoyée"],
            ["Resend", "E-mails avec un code", "Votre e-mail et le code du message"],
            ["Sentry", "Rapports d’erreur", "La description de l’erreur, sans vos données"],
            ["Airbnb, Booking.com, Vrbo", "Le calendrier commun", "Les dates occupées, sans le nom des voyageurs"],
          ],
        },
        "Personne d’autre. Les autorités ne reçoivent des données que si la loi l’exige.",
        "Une partie de ces entreprises se trouve aux États-Unis. Les données y sont transférées selon les règles que l’Union européenne a fixées pour cela.",
      ],
    },
    {
      title: "Durée de conservation",
      blocks: [
        {
          table: [
            ["Quoi", "Durée"],
            ["Compte, logements, réservations et voyageurs", "Jusqu’à ce que vous les supprimiez"],
            ["Les mêmes dans les sauvegardes", "Jusqu’à 6 mois"],
            ["Journal des requêtes", "Jusqu’à 30 jours"],
            ["Rapports d’erreur", "Jusqu’à 90 jours"],
          ],
        },
      ],
    },
    {
      title: "Cookies",
      blocks: [
        "Uniquement ceux sans lesquels le site ne fonctionne pas. Il n’y a pas de cookies publicitaires ou de suivi, donc pas de fenêtre de consentement non plus.",
        {
          table: [
            ["Ce qui est retenu", "Durée"],
            ["Que vous êtes connecté", "7 jours"],
            ["La langue et le thème", "1 an"],
            ["Les calendriers ajoutés avant l’inscription", "14 jours"],
            ["La connexion avec Google pendant qu’elle a lieu", "10 minutes"],
          ],
        },
      ],
    },
    {
      title: "Vos droits",
      blocks: [
        "**Télécharger.** Votre profil contient le bouton « Télécharger mes données ».",
        "**Rectifier.** Vos données se modifient directement dans votre espace. Si quelque chose ne se modifie pas, écrivez-moi.",
        "**Supprimer.** Votre profil contient le bouton « Supprimer le compte ». Les données disparaissent aussitôt, et des sauvegardes dans un délai de 6 mois.",
        "**S’opposer ou limiter.** Écrivez à [support@renttools.io](mailto:support@renttools.io), je réponds sous 30 jours.",
        "**Porter plainte.** Vous pouvez saisir l’autorité de protection des données de votre pays. [Liste pour l’Union européenne](https://edpb.europa.eu/about-edpb/about-edpb/members_en).",
        "profile-link",
      ],
    },
    {
      title: "Pourquoi c’est légal",
      blocks: [
        "La loi européenne sur les données (RGPD) demande d’indiquer la base juridique.",
        {
          list: [
            "**Contrat.** Le service ne fonctionne pas sans compte, réservations ni calendriers.",
            "**Intérêt légitime.** Les journaux, les rapports d’erreur et les sauvegardes sont nécessaires à la sécurité du site.",
            "**Obligation légale.** En cas de demande contraignante des autorités.",
          ],
        },
        "Personne ne prend de décisions automatisées à votre sujet.",
      ],
    },
    {
      title: "Comment les données sont protégées",
      blocks: [
        "La connexion au site est chiffrée. Impossible de deviner un mot de passe par essais successifs : après plusieurs erreurs, la connexion est bloquée pendant un moment. Des sauvegardes existent.",
        "Aucune protection n’est totale. En cas de fuite, j’écrirai aussitôt à toutes les personnes concernées.",
      ],
    },
    {
      title: "Qui est responsable",
      blocks: [
        "Je développe RentTools seul et sans société. Je m’appelle Ilya Asminkin. Selon la loi, je suis aussi responsable des données sur renttools.io. Adresse pour toute question : [support@renttools.io](mailto:support@renttools.io).",
        "Si vous faites tourner RentTools sur votre propre serveur, vous y êtes responsable des données.",
        "Le service s’adresse aux personnes de 16 ans et plus. Si des données d’un enfant se trouvent ici, écrivez-moi et je les supprimerai.",
        "Quand les règles changent, la date en haut change aussi, et j’annonce l’essentiel dans votre espace. Les versions précédentes se trouvent [sur GitHub](https://github.com/Gribadan/RentTools.io).",
      ],
    },
  ],
};
