import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createFundamentalRegistry } from "../src/objects/index.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const registry = createFundamentalRegistry();
const manifest = registry.manifeste();
const categories = registry.liste();
const cell = value => String(value ?? "").replaceAll("|", "\\|").replace(/\s+/g, " ").trim();
const states = item => item.etats.map(state => state === item.defaut ? `**${cell(state)}**` : cell(state)).join(", ");

const catalogue = [
  "# Catalogue ORIENT Draw",
  "",
  `> ${manifest.length} objets enregistrés · ${Object.keys(categories).length} catégories · généré automatiquement par \`npm run catalogue\`.`,
  "",
  "Les identifiants sont canoniques. Les alias servent uniquement à la recherche. Les états en gras sont les états par défaut.",
  "",
  ...Object.entries(categories).flatMap(([category, ids]) => [
    `## ${cell(category)}`,
    "",
    "| Identifiant | Objet | États | Archétype |",
    "|---|---|---|---|",
    ...ids.map(id => {
      const item = registry.get(id);
      return `| \`${cell(item.id)}\` | ${cell(item.titre)} | ${states(item)} | ${cell(item.archetype)} |`;
    }),
    ""
  ])
].join("\n");

const pick = [
  "# Fiche de pioche ORIENT Draw",
  "",
  `> ${manifest.length} dessins · index inversé généré automatiquement.\`,
  "",
  "Choisir l'objet à partir de la narration, puis vérifier son état et sa justification. Ne pas ajouter un dessin décoratif.",
  "",
  ...manifest.flatMap(item => {
    const triggers = [...new Set([
      ...item.id.split("-"),
      ...item.aliases,
      ...item.mots
    ].map(cell).filter(Boolean))].join(", ");
    return [
      `## ${cell(item.titre)} — \`${cell(item.id)}\``,
      `- Déclencheurs : ${triggers}`,
      `- Quand : ${cell(item.quand)}`,
      `- État par défaut : ${cell(item.defaut)} · états disponibles : ${item.etats.map(cell).join(", ")}`,
      `- Ne jamais utiliser quand : ${cell(item["jamais-quand"])}`,
      ""
    ];
  })
].join("\n");

mkdirSync(resolve(root, "docs"), { recursive: true });
mkdirSync(resolve(root, "src/objects"), { recursive: true });
writeFileSync(resolve(root, "src/objects/manifeste.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");
writeFileSync(resolve(root, "docs/CATALOGUE.md"), catalogue, "utf8");
writeFileSync(resolve(root, "docs/FICHE-PIOCHE.md"), pick, "utf8");
console.log(`Catalogue généré : ${manifest.length} objets, ${Object.keys(categories).length} catégories.`);
