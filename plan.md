# Plan — KONGO DISTRIBUTION SARL ERP

## Décisions de périmètre

Construire une application web d'administration ERP et une boutique client dans le même projet React/TypeScript/Vite. Aucune API, aucun serveur applicatif, aucune base distante ni paiement bancaire : toutes les opérations résident dans le navigateur et persistent dans LocalStorage. Les taux, taxes, paiements, identités et transactions initiales sont fictifs et explicitement étiquetés comme démonstration. Le système est organisé en services/types remplaçables ultérieurement par une API REST.

## Architecture et dépendances

- Vite + React + TypeScript strict, React Router, Tailwind CSS, Lucide React, Recharts, React Hook Form, Zod et Sonner.
- Dépendances épinglées au moyen de `package-lock.json`, outil npm déclaré dans `package.json`.
- `src/types` pour les modèles; `src/data` pour le jeu initial cohérent; `src/services/storage` pour lecture/écriture/versionnement LocalStorage; `src/services/domain` pour les opérations atomiques et règles d'inventaire, commandes, paiements, achats/réceptions/transferts; `src/context` pour état et session; `src/components` pour shell, formulaires, tables, cartes et graphiques; `src/pages` pour les vues métier; `src/routes` pour les gardes de rôles.
- Chaque mutation importante met à jour l'état local et ajoute une entrée d'audit. Les contrôles d'accès sont côté interface uniquement et ne sont pas une mesure de sécurité.
- Routes par modules : tableau de bord, produits, catégories, clients, fournisseurs, emplacements, stocks, achats/réceptions, transferts, caisse/ventes, boutique, commandes, paiements, livraisons, dépenses, rapports, utilisateurs/journal et paramètres.
- Démonstrations : au moins 30 produits, 8 catégories, 20 clients, 10 fournisseurs, 5 emplacements, 10 comptes, 15 achats, 50 ventes, 20 commandes web et historiques associés. La fixture synthétique assure la cohérence des références et positions de stock.

## Conception — ERP opérationnel « tableau de contrôle de dépôt »

Styles alternatifs considérés : brutaliste éditorial (0,03), néo-brutalisme néon (0,02), tableau de contrôle logistique sobre (0,06). Choix : tableau de contrôle logistique sobre.

- **Mouvement** : design de logiciel professionnel inspiré des consoles d'exploitation logistique et des outils financiers modernes.
- **Principes** : hiérarchie immédiatement lisible; densité maîtrisée; chaque état métier est visible; les opérations irréversibles sont confirmées et journalisées.
- **Couleurs** : vert forêt comme signe de confiance et de circulation des marchandises; vert feuille pour les actions; surfaces ivoire/blanc et gris froid pour réduire le bruit; ambre pour seuils et transit; rouge uniquement pour rupture/erreur.
- **Disposition** : navigation latérale persistante et repliable, barre d'outils compacte, zone de travail en colonnes asymétriques adaptées au contenu, panneaux latéraux de détails et tableaux denses.
- **Signatures** : marque K stylisée en feuille/caisson; pastilles d'état sobres; motif de lignes/cartes évoquant les flux du dépôt.
- **Interactions** : mutations directes et confirmées; recherche/filtres visibles; retours par toast; affichage de la disponibilité en temps réel; aucune action de façade.
- **Animation** : transitions courtes de 150–200 ms pour navigation, tiroirs et états; pas d'animation décorative continue; respecter `prefers-reduced-motion`.
- **Typographie** : Inter (interface) et une échelle compacte cohérente; chiffres financiers tabulaires, titres affirmés et textes d'aide discrets.
- **Essence de marque** : l'atelier de pilotage local qui relie magasins, dépôt et boutique en ligne; fiable, direct, ordonné.
- **Voix** : microcopie française claire, opérationnelle et non ambiguë. Exemples : « Stock disponible au dépôt »; « Réceptionner les quantités réellement reçues ».
- **Logo** : monogramme K dans un carré arrondi vert forêt, accompagné d'un wordmark typographique; pas de photo décorative dans l'outil interne.
- **Couleur de marque** : vert forêt `#14532D`.

## Règles transversales

- Disponible = physique − réservé. Toute vente, réception, expédition/réception de transfert ou correction écrit un mouvement historisé.
- Achat réceptionné seulement dans la limite du reliquat commandé; réception partielle possible.
- Expédition retire du stock source et conserve le reliquat en transit; destination créditée uniquement aux quantités reçues.
- Vente POS vérifie et décrémente le stock du magasin, crée vente, paiement et journal.
- Commande client réserve lors de sa confirmation, et l'annulation libère la réservation; pas de surexposition du stock exact sur la boutique.
- Les montants CDF/USD sont séparés ou convertis au taux simulé configurable; analyses explicitement simplifiées.
- Produit historique non supprimable : désactivation plutôt que suppression.
- Réinitialisation restaurable vers le jeu de données de démonstration.

## Structure cible

```text
src/
  app/ (App, Router, providers, guards)
  components/{layout,ui,charts,forms,tables}/
  context/ (état et session)
  data/ (fixtures démo)
  pages/{auth,dashboard,catalog,partners,inventory,operations,commerce,finance,admin}/
  services/{storage,domain}/
  types/ (entités et contrats)
  utils/ (format, CSV, calculs)
public/manus-routes.json
README.md
```

## Livraison et vérification

Déclarer les routes et un service de développement Webdev sur le port 3000. Vérifier installation, `npm run build`, tests automatisés des règles critiques et réponses HTTP du serveur et du manifeste. Consigner honnêtement dans le README ce qui est réellement couvert et les limites d'une application locale : données propres au navigateur, authentification pédagogique non sécurisée, paiements simulés, taux/taxes non officiels, pas de synchronisation multi-appareils ni de transaction bancaire réelle.