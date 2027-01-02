import type { LegalCopy } from "@/components/legal/types";

export const fr: LegalCopy = {
  headline: "Des *conditions* simples",
  metaTitle: "Conditions d’utilisation",
  intro: "Les conditions d’utilisation de RentTools : ce qui est permis, ce qui ne l’est pas et qui répond de quoi.",
  short: [
    "RentTools est gratuit et fourni tel quel, sans garantie. Vérifiez aussi les réservations importantes sur la plateforme elle-même.",
    "Vos données restent les vôtres. Vous pouvez les télécharger et partir à tout moment.",
    "Respectez la loi et ne gênez pas les autres utilisateurs.",
  ],
  sections: [
    {
      title: "Le service",
      blocks: [
        "RentTools vous aide à gérer les réservations et les ménages si vous louez un logement en courte durée. Je le développe moi-même, Ilya Asminkin, à titre privé. En créant un compte, vous acceptez ces conditions.",
        "Le code est ouvert, et RentTools peut tourner sur votre propre serveur. Ces conditions ne s’y appliquent pas : elles valent uniquement pour renttools.io.",
      ],
    },
    {
      title: "Votre compte",
      blocks: [
        "Vous devez avoir au moins 16 ans si la loi de votre pays l’exige. Si vous créez un compte pour une société, vous devez avoir le droit de décider en son nom.",
        "Ne communiquez votre mot de passe à personne : vous répondez de tout ce qui est fait dans votre compte. Vous pensez que quelqu’un d’autre s’est connecté ? Écrivez aussitôt à [support@renttools.io](mailto:support@renttools.io).",
      ],
    },
    {
      title: "Ce qui est interdit",
      blocks: [
        {
          list: [
            "Enfreindre la loi, y compris celle sur les données personnelles.",
            "Conserver les données de personnes si vous n’en avez pas le droit.",
            "Publier le contenu d’autrui sans autorisation, des menaces ou des insultes.",
            "Envoyer du spam et des virus, ou aspirer les données du site par programme.",
            "Pirater le site, contourner la connexion et les limites, surcharger le serveur.",
            "Revendre l’accès à renttools.io. Vous pouvez faire tourner votre propre copie du code ouvert.",
          ],
        },
        "Dans ces cas, je peux fermer le compte ou retirer ce qui enfreint les règles, y compris sans avertissement.",
      ],
    },
    {
      title: "Vos données",
      blocks: [
        "Tout ce que vous ajoutez vous appartient. RentTools le conserve, l’affiche et le copie uniquement pour que le service fonctionne.",
        "Vous pouvez télécharger vos données et supprimer votre compte dans le profil, et télécharger un tableau des réservations dans les rapports. Plus de détails dans la [politique de confidentialité](/privacy).",
        "profile-link",
      ],
    },
    {
      title: "Les données des voyageurs",
      blocks: [
        "Vous en êtes responsable. Vous devez avoir le droit de les recueillir, informer le voyageur et lui répondre s’il demande à voir ou à supprimer ses données. Cela vaut pour le formulaire comme pour le passeport.",
        "RentTools les conserve sur vos instructions. Si vous avez besoin d’aide, écrivez-moi.",
      ],
    },
    {
      title: "Combien ça coûte",
      blocks: [
        "Rien. Le bouton « Soutenir » est là pour ceux qui veulent aider le projet. Ce n’est pas le prix du service, et il ne donne aucune fonction supplémentaire.",
      ],
    },
    {
      title: "Sans garantie",
      blocks: [
        "Je fais de mon mieux pour que tout fonctionne, mais je ne peux pas le promettre. Un calendrier peut se mettre à jour en retard, le site peut être indisponible, une sauvegarde peut échouer.",
        "Si votre activité dépend beaucoup de RentTools, faites-le tourner sur votre propre serveur : les sauvegardes et la disponibilité seront alors entre vos mains.",
      ],
    },
    {
      title: "Qui répond des pertes",
      blocks: [
        "Je n’indemnise pas les pertes dues aux doubles réservations, aux ménages manqués, aux données perdues, aux amendes ou aux interruptions. Je peux devoir au maximum 10 euros, ou la somme que vous avez payée au cours de la dernière année si elle est plus élevée.",
        "Si la loi de votre pays ne permet pas de limiter ainsi la responsabilité, la limite la plus basse qu’elle autorise s’applique.",
        "Si quelqu’un engage une réclamation contre moi à cause de vos données ou de vos infractions, les frais sont à votre charge.",
      ],
    },
    {
      title: "Si quelque chose change",
      blocks: [
        "**Les fonctions du service** peuvent changer sans préavis.",
        "**Si le site ferme,** je vous écrirai au moins 30 jours avant, pour que vous ayez le temps de télécharger vos données.",
        "**Votre compte** peut être fermé si vous avez enfreint les conditions, si la loi l’exige ou si vous ne vous êtes pas connecté depuis plus de deux ans. Dans la mesure du possible, je vous préviendrai avant.",
        "**Si les conditions changent,** la date en haut change, et j’annonce l’essentiel dans votre espace. Les versions précédentes se trouvent [sur GitHub](https://github.com/Gribadan/RentTools.io).",
        "**Si le service passe à une autre personne,** les conditions passent avec lui. Je vous préviendrai.",
      ],
    },
    {
      title: "Le code et le nom",
      blocks: [
        "Vous pouvez reprendre et modifier le code sous licence MIT. Le nom et le logo RentTools restent à moi : ne faites pas passer votre copie pour ce site. Airbnb, Booking.com, Google et les autres noms appartiennent à leurs propriétaires.",
      ],
    },
    {
      title: "En cas de désaccord",
      blocks: [
        "Écrivez d’abord à [support@renttools.io](mailto:support@renttools.io), nous essaierons de nous entendre. Sinon, le tribunal du pays où je vis tranche, selon la loi de ce pays. Les droits du consommateur que vous donne la loi de votre pays restent les vôtres.",
        "Si un point de ces conditions n’est pas valable, les autres restent en vigueur.",
      ],
    },
  ],
};
