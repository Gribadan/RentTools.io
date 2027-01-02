import type { LegalCopy } from "@/components/legal/types";

export const es: LegalCopy = {
  headline: "Sus *datos*",
  metaTitle: "Política de privacidad",
  intro: "La política de privacidad en palabras sencillas: qué guarda RentTools, para qué y cómo borrarlo.",
  short: [
    "Solo se guarda lo necesario para el servicio: la cuenta, los alojamientos, las reservas y los datos de huéspedes que usted añadió.",
    "Sin publicidad ni rastreo. Sus datos no se venden a nadie.",
    "Puede descargar sus datos y eliminar la cuenta usted mismo, en el perfil.",
  ],
  sections: [
    {
      title: "Qué se guarda",
      blocks: [
        { heading: "Sobre usted", text: "El correo o el nombre de usuario, la fecha de registro y la del último acceso. La contraseña se guarda de forma que nadie puede leerla. Si entra con Google, también el número de su cuenta de Google." },
        { heading: "Sobre sus alojamientos", text: "Alojamientos, enlaces de calendario, reservas, limpiezas, plantillas de mensajes y notas. Nombres y teléfonos del personal de limpieza, si los añadió." },
        { heading: "Sobre sus huéspedes", text: "Nombre, teléfono, respuestas del formulario y datos del pasaporte, si los introdujo." },
        { heading: "Para que el sitio funcione", text: "Un registro de peticiones con la dirección IP, los avisos de error y el historial de cambios de su cuenta." },
      ],
    },
    {
      title: "Los datos de sus huéspedes",
      blocks: [
        "Usted decide qué preguntar al huésped. Según la ley, también responde de esos datos: debe tener derecho a recogerlos e informar al huésped. RentTools solo los guarda por encargo suyo.",
        "Los ven usted y los gestores a los que ha invitado. No se borran solos: se guardan hasta que usted los elimine.",
        "Si sube la foto de un pasaporte, Google Gemini la lee una sola vez para rellenar los campos. La foto no se guarda.",
        "¿Es huésped y quiere que se borren sus datos? Escriba a su anfitrión. Si no responde, escríbame a mí.",
      ],
    },
    {
      title: "Quién recibe los datos",
      blocks: [
        {
          table: [
            ["Quién", "Para qué", "Qué recibe"],
            ["Hetzner", "El servidor donde funciona el sitio", "Todo lo que guarda RentTools"],
            ["Cloudflare", "Protección del sitio y carga rápida", "La dirección IP y las peticiones al sitio"],
            ["Google", "Acceso con Google y lectura del pasaporte", "Su correo al entrar y la foto del pasaporte, si la subió"],
            ["Resend", "Correos con un código", "Su correo y el código del mensaje"],
            ["Sentry", "Avisos de error", "La descripción del error, sin sus datos"],
            ["Airbnb, Booking.com, Vrbo", "El calendario común", "Las fechas ocupadas, sin nombres de huéspedes"],
          ],
        },
        "Nadie más. Las autoridades reciben datos solo si la ley lo exige.",
        "Parte de estas empresas está en Estados Unidos. Los datos se transfieren allí según las normas que la Unión Europea ha fijado para ello.",
      ],
    },
    {
      title: "Cuánto tiempo se guarda",
      blocks: [
        {
          table: [
            ["Qué", "Plazo"],
            ["Cuenta, alojamientos, reservas y huéspedes", "Hasta que usted los elimine"],
            ["Lo mismo en las copias de seguridad", "Hasta 6 meses"],
            ["Registro de peticiones", "Hasta 30 días"],
            ["Avisos de error", "Hasta 90 días"],
          ],
        },
      ],
    },
    {
      title: "Cookies",
      blocks: [
        "Solo las imprescindibles para que el sitio funcione. No hay cookies publicitarias ni de rastreo, por eso tampoco hay ventana de consentimiento.",
        {
          table: [
            ["Qué recuerda", "Plazo"],
            ["Que ha iniciado sesión", "7 días"],
            ["El idioma y el tema", "1 año"],
            ["Los calendarios que añadió antes de registrarse", "14 días"],
            ["El acceso con Google mientras está en curso", "10 minutos"],
          ],
        },
      ],
    },
    {
      title: "Sus derechos",
      blocks: [
        "**Descargar.** En el perfil está el botón «Descargar mis datos».",
        "**Corregir.** Los datos se cambian directamente en el panel. Si algo no se puede cambiar, escríbame.",
        "**Eliminar.** En el perfil está el botón «Eliminar la cuenta». Los datos desaparecen al momento, y de las copias de seguridad en un plazo de 6 meses.",
        "**Oponerse o limitar.** Escriba a [support@renttools.io](mailto:support@renttools.io) y responderé en un plazo de 30 días.",
        "**Reclamar.** Puede acudir a la autoridad de protección de datos de su país. [Lista de la Unión Europea](https://edpb.europa.eu/about-edpb/about-edpb/members_en).",
        "profile-link",
      ],
    },
    {
      title: "Por qué es legal",
      blocks: [
        "La ley europea de protección de datos (RGPD) exige indicar la base jurídica.",
        {
          list: [
            "**Contrato.** Sin cuenta, reservas ni calendarios el servicio no funciona.",
            "**Interés legítimo.** Los registros, los avisos de error y las copias de seguridad hacen falta para que el sitio sea seguro.",
            "**Obligación legal.** Si llega una petición obligatoria de las autoridades.",
          ],
        },
        "Nadie toma decisiones automáticas sobre usted.",
      ],
    },
    {
      title: "Cómo se protegen los datos",
      blocks: [
        "La conexión con el sitio está cifrada. Adivinar una contraseña a base de intentos no funciona: tras varios errores el acceso se bloquea durante un tiempo. Hay copias de seguridad.",
        "Ninguna protección es total. Si se filtran datos, escribiré de inmediato a todas las personas afectadas.",
      ],
    },
    {
      title: "Quién es el responsable",
      blocks: [
        "RentTools lo hago yo, Ilya Asminkin, solo y sin empresa. Según la ley, también respondo de los datos en renttools.io. Correo para cualquier pregunta: [support@renttools.io](mailto:support@renttools.io).",
        "Si usa RentTools en su propio servidor, allí responde usted de los datos.",
        "El servicio es para personas de 16 años o más. Si aquí han acabado los datos de un menor, escríbame y los borraré.",
        "Cuando cambien las normas, cambiará la fecha de arriba, y de lo importante avisaré en el panel. Las versiones anteriores están [en GitHub](https://github.com/Gribadan/RentTools.io).",
      ],
    },
  ],
};
