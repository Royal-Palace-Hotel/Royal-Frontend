import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const policy = {
  fr: {
    title: 'Politique de confidentialité',
    intro: 'Cette politique explique comment le Royal Palace Antsirabe traite les informations personnelles lorsque vous consultez ce site ou nous contactez. Elle est à lire avec les informations affichées à proximité de chaque formulaire.',
    updated: 'Dernière mise à jour : 15 décembre 2026',
    sections: [
      {
        title: '1. Responsable du traitement',
        content: <>Le site est exploité sous le nom <strong>Royal Palace Antsirabe</strong>, situé RN7, Lot 512 C 61 Tsarasaotra, Route d’Ambositra, Antsirabe, Madagascar. Pour toute question relative à vos informations personnelles, écrivez à <a className="text-gold-700 underline underline-offset-4" href="mailto:royalpalace.resa@moov.mg">royalpalace.resa@moov.mg</a> ou contactez-nous via la <Link className="text-gold-700 underline underline-offset-4" to="/contact">page Contact</Link>.</>,
      },
      {
        title: '2. Informations recueillies et finalités',
        content: <>Selon votre démarche, nous pouvons recevoir :
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>vos nom, adresse e-mail, téléphone, sujet et message pour répondre aux demandes de contact ;</li>
            <li>vos coordonnées, dates de séjour, nombre de chambres et de voyageurs pour traiter une demande de réservation ;</li>
            <li>vos coordonnées, date, nombre de participants et détails de l’événement pour répondre à une demande de devis ;</li>
            <li>l’adresse e-mail saisie dans le formulaire de newsletter, afin de gérer une inscription aux actualités et offres si ce service est actif.</li>
          </ul>
          Ces informations servent à répondre à vos demandes, préparer ou gérer un séjour, assurer le suivi de nos échanges et, lorsque vous vous inscrivez, vous adresser les communications demandées. Merci de ne transmettre que les informations nécessaires et de ne pas inclure de données sensibles dans les champs libres.
        </>,
      },
      {
        title: '3. Base et caractère des informations',
        content: 'Les informations demandées dans les formulaires sont utilisées pour donner suite à votre demande ou prendre des mesures précontractuelles à votre demande. Les communications promotionnelles ne doivent être envoyées que lorsque vous vous y êtes inscrit et pouvez vous désinscrire. Les champs marqués comme obligatoires sont nécessaires au traitement du formulaire ; sans eux, nous pourrions ne pas pouvoir vous répondre ou traiter votre demande.',
      },
      {
        title: '4. Destinataires et prestataires',
        content: 'Les informations sont accessibles aux membres habilités de l’équipe du Royal Palace qui en ont besoin pour traiter votre demande. Les demandes de contact, réservation et événement envoyées par le site sont transmises à notre service de messagerie. Le service technique actuellement configuré envoie ces demandes par e-mail via Resend ; le code du site ne les enregistre pas dans une base de données. Le prestataire de messagerie et les fournisseurs d’hébergement ou d’infrastructure peuvent traiter certaines données pour fournir leurs services. Les données ne sont pas vendues.',
      },
      {
        title: '5. Durée de conservation',
        content: 'Les demandes transmises par e-mail sont conservées dans les boîtes de réception utilisées par l’hôtel pendant le temps nécessaire à leur traitement et au suivi de la relation, puis supprimées ou archivées selon les obligations applicables. Les durées précises dépendent de la nature de la demande et des obligations légales et comptables liées à une réservation. Les données de newsletter, si le service est actif, doivent être conservées jusqu’au retrait de l’inscription, puis supprimées ou mises en opposition. Les durées appliquées par les outils d’administration et de réservation dépendent également des systèmes effectivement utilisés par l’établissement.',
      },
      {
        title: '6. Transferts et services tiers',
        content: 'Le site intègre une carte Google Maps sur la page Contact. Le chargement de cette carte peut transmettre à Google des informations techniques telles que votre adresse IP et des données de navigation, conformément aux conditions et règles de confidentialité de Google. Les demandes sont envoyées via Resend. Ces prestataires peuvent traiter des données depuis des pays autres que Madagascar ; leurs propres garanties et politiques s’appliquent. Vous pouvez éviter le chargement de la carte en ne consultant pas la page Contact ou en bloquant les contenus tiers dans votre navigateur.',
      },
      {
        title: '7. Cookies et stockage local',
        content: 'Le site utilise le stockage local du navigateur pour mémoriser la langue choisie. Cette préférence est enregistrée sous la clé « royalpalace_lang ». L’espace d’administration utilise également le stockage local pour conserver une session d’administrateur sur l’appareil concerné. Le site public ne dépose pas, à notre connaissance, de cookie publicitaire ou de mesure d’audience. Vous pouvez effacer le stockage local depuis les paramètres de votre navigateur ; cela peut réinitialiser votre langue ou vous déconnecter de l’administration. Les services tiers intégrés, comme Google Maps, peuvent appliquer leurs propres technologies de stockage.',
      },
      {
        title: '8. Vos droits et vos choix',
        content: 'Selon les règles de protection des données applicables à votre situation, vous pouvez demander l’accès à vos informations, leur rectification ou leur suppression, vous opposer à certains traitements, demander leur limitation ou retirer votre inscription à la newsletter. Pour exercer une demande, contactez-nous à royalpalace.resa@moov.mg en précisant votre demande et les échanges concernés. Nous pourrons vous demander des éléments raisonnables pour vérifier votre identité. Vous pouvez également saisir l’autorité de contrôle compétente dans votre pays. Pour les messages promotionnels, vous pouvez demander à tout moment l’arrêt des envois.',
      },
      {
        title: '9. Sécurité et modifications',
        content: 'Nous prenons des mesures raisonnables pour protéger les informations transmises. Aucun échange sur Internet ni système de stockage ne peut toutefois être garanti totalement sécurisé. Cette politique peut évoluer ; la version publiée sur cette page, accompagnée de sa date de mise à jour, est la version applicable.',
      },
    ],
    contact: 'Une question sur cette politique ?',
    contactLink: 'Nous contacter',
  },
  en: {
    title: 'Privacy Policy',
    intro: 'This policy explains how Royal Palace Antsirabe handles personal information when you browse this website or contact us. Please read it together with the notices shown beside each form.',
    updated: 'Last updated: December 15, 2026',
    sections: [
      {
        title: '1. Data controller',
        content: <>The website is operated under the name <strong>Royal Palace Antsirabe</strong>, located at RN7, Lot 512 C 61 Tsarasaotra, Route d’Ambositra, Antsirabe, Madagascar. For questions about your personal information, email <a className="text-gold-700 underline underline-offset-4" href="mailto:royalpalace.resa@moov.mg">royalpalace.resa@moov.mg</a> or use the <Link className="text-gold-700 underline underline-offset-4" to="/contact">Contact page</Link>.</>,
      },
      {
        title: '2. Information collected and purposes',
        content: <>Depending on your request, we may receive:
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>your name, email address, phone number, subject and message to respond to contact requests;</li>
            <li>your contact details, stay dates, room and guest counts to handle a booking request;</li>
            <li>your contact details, event date, guest count and event details to respond to a quote request;</li>
            <li>the email address entered in the newsletter form, to manage updates and offers if that service is active.</li>
          </ul>
          This information is used to respond to your requests, prepare or manage a stay, follow up on our communications and, if you subscribe, send the communications you requested. Please provide only information that is necessary and do not include sensitive information in free-text fields.
        </>,
      },
      {
        title: '3. Legal basis and required information',
        content: 'Information requested in forms is used to respond to you or take pre-contractual steps at your request. Promotional communications should only be sent where you have subscribed, and you may unsubscribe. Fields marked as required are needed to process the form; without them, we may not be able to respond or handle your request.',
      },
      {
        title: '4. Recipients and service providers',
        content: 'Information is accessible to authorised Royal Palace team members who need it to handle your request. Contact, booking and event requests submitted through the website are sent to our email service. The currently configured technical service sends these requests by email through Resend; the website code does not store them in a database. Email, hosting and infrastructure providers may process some data to provide their services. Information is not sold.',
      },
      {
        title: '5. Retention',
        content: 'Requests sent by email are kept in the hotel’s mailboxes for as long as needed to handle them and follow up on the relationship, then deleted or archived in line with applicable obligations. Exact periods depend on the type of request and legal or accounting obligations related to a booking. Newsletter data, if that service is active, should be kept until you unsubscribe and then deleted or suppressed. Retention in booking and administration tools also depends on the systems actually used by the hotel.',
      },
      {
        title: '6. Transfers and third-party services',
        content: 'The Contact page embeds a Google Maps map. Loading it may send technical information such as your IP address and browsing data to Google, under Google’s own terms and privacy policies. Requests are sent through Resend. These providers may process data in countries other than Madagascar; their safeguards and policies apply. You can avoid loading the map by not visiting the Contact page or by blocking third-party content in your browser.',
      },
      {
        title: '7. Cookies and local storage',
        content: 'The website uses browser local storage to remember your selected language. This preference is stored under the key “royalpalace_lang”. The administration area also uses local storage to keep an administrator session on the relevant device. To our knowledge, the public website does not set advertising or analytics cookies. You can clear local storage in your browser settings; this may reset your language or sign you out of the administration area. Embedded third-party services such as Google Maps may use their own storage technologies.',
      },
      {
        title: '8. Your rights and choices',
        content: 'Depending on the data protection rules that apply to you, you may request access to your information, its correction or deletion, object to certain processing, request restriction or withdraw a newsletter subscription. To make a request, contact royalpalace.resa@moov.mg and describe your request and the relevant correspondence. We may ask for reasonable information to verify your identity. You may also contact the relevant supervisory authority in your country. You can ask us to stop promotional emails at any time.',
      },
      {
        title: '9. Security and changes',
        content: 'We take reasonable steps to protect information you send us. However, no internet transmission or storage system can be guaranteed completely secure. This policy may change; the version published on this page, with its update date, is the applicable version.',
      },
    ],
    contact: 'Questions about this policy?',
    contactLink: 'Contact us',
  },
}

export default function PrivacyPolicy() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'
  const content = policy[language]

  return (
    <>
      <section className="bg-charcoal px-6 pb-14 pt-36 text-white md:pb-20 md:pt-44">
        <div className="container-luxe">
          <h1 className="font-serif text-3xl leading-tight md:text-5xl">{content.title}</h1>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/75 md:text-base">{content.intro}</p>
          <p className="mt-5 text-xs text-white/50">{content.updated}</p>
        </div>
      </section>

      <section className="container-luxe py-12 md:py-16">
        <div className="mx-auto max-w-4xl divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white px-6 shadow-card md:px-10">
          {content.sections.map((section) => (
            <article key={section.title} className="py-7 first:pt-8 last:pb-8">
              <h2 className="mb-3 font-serif text-xl text-charcoal md:text-2xl">{section.title}</h2>
              <div className="text-sm leading-7 text-gray-600 md:text-base">{section.content}</div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-4xl rounded-xl bg-cream/70 p-6 text-sm text-gray-700">
          <p className="font-medium text-charcoal">{content.contact}</p>
          <Link to="/contact" className="mt-2 inline-flex text-gold-700 underline underline-offset-4">{content.contactLink}</Link>
        </div>
      </section>
    </>
  )
}
