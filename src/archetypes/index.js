/**
 * Capacités communes : les objets peuvent surcharger une animation
 * dans leur propriété "animations". Ces métadonnées ne dessinent rien.
 */
const definitions = [
  ["machine", ["démarrer", "fonctionner", "surchauffer-ou-alerter", "tomber-en-panne-ou-arrêter"]],
  ["écran", ["s-allumer-et-charger", "construire-un-contenu", "alerter-ou-signaler-une-erreur", "s-éteindre"]],
  ["saisie", ["mettre-en-évidence", "presser-ou-cliquer", "enchaîner-une-séquence", "signaler-une-erreur-de-manipulation"]],
  ["périphérique", ["se-brancher", "échanger-des-données", "s-éjecter", "signaler-un-défaut-de-connexion"]],
  ["conteneur", ["se-remplir", "se-vider", "déborder-ou-fuir", "indiquer-un-niveau"]],
  ["flux", ["circuler", "se-couper", "s-inverser-ou-dériver", "envoyer-une-impulsion"]],
  ["vivant", ["rester-au-repos", "bouger-ou-agir", "réagir", "évoluer"]],
  ["plante", ["germer", "croître", "fleurir-ou-fructifier", "se-flétrir"]],
  ["document", ["s-écrire", "se-remplir-ou-se-cocher", "être-tamponné-ou-validé", "être-transmis"]],
  ["outil", ["s-approcher", "agir-sur-une-pièce", "s-user-ou-casser", "être-rangé"]],
  ["véhicule", ["avancer", "freiner-et-s-arrêter", "charger-ou-décharger", "tomber-en-panne"]],
  ["structure", ["se-construire", "subir-une-charge", "montrer-un-défaut", "être-terminée"]],
  ["signal", ["émettre", "se-propager", "s-atténuer-ou-être-brouillé", "être-reçu"]],
  ["instrument", ["monter", "descendre", "entrer-en-zone-dangereuse", "s-étalonner"]],
  ["symbole", ["apparaître", "pulser", "basculer-d-état", "être-barré-ou-validé"]],
  ["cellule", ["rester-au-repos", "être-active", "se-multiplier", "subir-une-agression"]],
  ["astre-météo", ["se-lever-ou-apparaître", "se-déplacer", "se-coucher-ou-être-couvert", "varier-en-intensité"]],
  ["personne", ["respirer", "changer-de-pose", "agir-sur-un-objet", "parler"]]
];

export const ARCHETYPES = Object.freeze(Object.fromEntries(
  definitions.map(([id, names]) => [id, Object.freeze({
    id,
    animations: Object.freeze(Object.fromEntries(names.map((name, index) => [
      `animate-${index + 1}`,
      Object.freeze({
        id: `animate-${index + 1}`,
        name,
        duration: 2.4,
        loop: index === 1
      })
    ])))
  })])
));

export function getArchetype(id) {
  return ARCHETYPES[id] ?? null;
}

export function listArchetypes() {
  return Object.values(ARCHETYPES);
}
