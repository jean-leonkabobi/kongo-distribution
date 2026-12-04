# KONGO DISTRIBUTION SARL — prototype ERP

Prototype interactif de gestion commerciale, de stock et de logistique pour une entreprise fictive basée à Kinshasa. L’application est un frontend React exécuté dans le navigateur : elle n’a ni serveur métier, ni base distante, ni paiement bancaire. Les données de démonstration et les opérations sont stockées sur l’appareil courant.

> **Important — démonstration uniquement.** Les comptes, mots de passe, ventes, paiements, taux de change et paramètres fiscaux sont fictifs. L’authentification est locale et les mots de passe sont conservés dans le stockage du navigateur : ce mécanisme ne protège pas un système de production. Les paiements ne débitent aucun compte bancaire ou Mobile Money. Le taux CDF/USD et les taxes sont des paramètres de simulation, non officiels.

## Démarrer l’application

Prérequis : Node.js 20.19+ ou 22.12+ et npm. Depuis la racine du projet :

```bash
npm install
npm run dev
```

Vite écoute sur `http://localhost:3000`. Dans le projet Manus, ouvrir la prévisualisation Webdev du projet; le serveur y est déclaré sur le port 3000. Aucun fichier `.env`, compte distant ou clé API n’est nécessaire.

Commandes de vérification :

```bash
npm run test
npm run build
npm audit --audit-level=moderate
```

`npm run build` vérifie TypeScript puis crée les fichiers statiques dans `dist/`. Le build réussi affiche actuellement l’avertissement non bloquant que le bundle JavaScript minifié dépasse 500 kB (environ 856 kB avant gzip, 247 kB gzip); le découpage en chunks reste une amélioration possible.

## Comptes de démonstration

Mot de passe commun : **`demo123`**.

| Identifiant | Rôle | Accès principal |
|---|---|---|
| `admin` | Administrateur | Tous les modules, configuration et réinitialisation |
| `dg` | Directeur général | Tableau de bord, indicateurs, rapports et vues stratégiques autorisées |
| `commerce` | Responsable commercial | Catalogue, clients, caisse, commandes, boutique, livraisons et rapports autorisés |
| `achats` | Responsable des achats | Fournisseurs, approvisionnements, produits et consultation de stock |
| `stock` | Gestionnaire de stock | Stocks, emplacements et transferts autorisés |
| `caisse` | Caissier | Caisse, clients et paiements autorisés |
| `compta` | Comptable | Paiements, dépenses et rapports financiers |
| `logistique` | Responsable logistique | Emplacements, stock, transferts, commandes et livraisons autorisés |
| `client` | Client Démo | Boutique et commandes du client de démonstration associé |
| `vendeur` | Caissier point de vente | Parcours caisse de démonstration |

Les menus sont filtrés par rôle et les routes contrôlent également le rôle avant d’afficher un module. Cette séparation n’est qu’une règle d’interface : elle est modifiable dans le navigateur et ne constitue pas une autorisation côté serveur.

## Modules et parcours disponibles

Routes livrées : `/` (tableau de bord), `/login`, `/products`, `/categories`, `/customers`, `/suppliers`, `/locations`, `/inventory`, `/purchases`, `/transfers`, `/sales`, `/shop`, `/orders`, `/payments`, `/deliveries`, `/expenses`, `/reports`, `/users` et `/settings`. Le manifeste machine est `public/manus-routes.json`.

Les flux métier intégrés incluent la création et l’édition des produits; le calcul de la disponibilité comme **physique − réservé**; les ajustements tracés et contrôlés; la validation et les réceptions fournisseur partielles; l’expédition d’un transfert qui débite la source, puis les réceptions partielles qui seules créditent la destination; la vente physique avec contrôle du stock, écriture de vente, paiement de démonstration et mouvement; la réservation lors de la confirmation d’une commande web et sa libération en cas d’annulation autorisée; l’enregistrement d’un paiement simulé; et la progression livraison/commande.

La boutique ne rend pas la quantité exacte disponible : elle présente un libellé de disponibilité (`Disponible`, `Stock limité` ou `Indisponible`). Une commande boutique est ajoutée au même état local que celui consulté par l’administration. Les rapports recalculent des indicateurs à partir des données stockées localement et proposent l’export CSV des ventes.

### Scénarios de présentation

1. Se connecter avec `admin` / `demo123` et parcourir le tableau de bord.
2. Ouvrir **Produits**, créer un produit, puis le retrouver dans **Stocks & mouvements**. Sa quantité initiale est nulle.
3. Dans **Approvisionnements**, sélectionner un fournisseur, un produit et une quantité; créer puis valider la commande; réceptionner une quantité partielle et vérifier le stock au dépôt central.
4. Dans **Transferts**, créer un transfert du dépôt central vers un point de vente; l’expédier et vérifier que la destination n’est pas créditée; confirmer ensuite une réception, éventuellement partielle.
5. Dans **Caisse & ventes**, sélectionner un point de vente, ajouter un produit disponible et valider. La vente décrémente le stock, ajoute un paiement de démonstration et une entrée de mouvement.
6. Se connecter avec `client` / `demo123`, ajouter des articles dans `/shop` et passer une commande de démonstration. Se reconnecter comme administrateur puis consulter **Commandes clients** et **Paiements**.
7. Consulter **Rapports** et exporter les ventes au format CSV.

Les scénarios peuvent être recommencés depuis un état propre à l’aide de la réinitialisation.

## Jeu de données initial

Les enregistrements sont étiquetés ou présentés comme fictifs et dépassent les minima du cahier des charges : 30 produits, 8 catégories, 24 clients, 12 fournisseurs, 5 emplacements, 10 comptes, 15 commandes fournisseurs, plusieurs réceptions et transferts, 50 ventes, 20 commandes en ligne, paiements, livraisons, 16 dépenses et un journal initial de mouvements. Le seed relie les lignes aux référentiels et initialise les stocks en tenant compte des ventes, réceptions, transferts, livraisons et réservations.

## Organisation du code

```text
public/manus-routes.json       manifeste des routes
src/App.tsx                    connexion, routes et gardes de rôles
src/Layout.tsx                 navigation, session et shell responsive
src/Dashboard.tsx              indicateurs et graphiques du tableau de bord
src/ModulePage.tsx             vues et interactions des modules métier
src/ProductForm.tsx            formulaire produit React Hook Form + Zod
src/components.tsx             composants UI partagés
src/context.tsx                session, persistance et opérations intégrées
src/business.ts                fonctions métier pures d’inventaire
src/storage.ts                 lecture, écriture et réinitialisation LocalStorage
src/seed.ts                    données de démonstration
src/types.ts                   types TypeScript des entités
src/utils.ts                   formatage, CSV et helpers
src/business.test.ts           tests Vitest des règles et flux critiques
```

Technologies : React 18, TypeScript strict, Vite 7, Tailwind CSS, React Router, Lucide React, Recharts, React Hook Form, Zod, Sonner, LocalStorage et Vitest. `package-lock.json` permet une installation npm reproductible. Le point d’entrée et la logique sont séparés en modules; aucun service backend n’est requis.

## Persistance et réinitialisation

Les données sont enregistrées dans le navigateur sous la clé LocalStorage `kongo-distribution-erp-v1`; le rôle connecté est conservé séparément le temps de la session locale. Les changements ne sont pas partagés entre navigateurs, profils ou appareils.

Pour restaurer les données initiales : se connecter avec un compte autorisé, ouvrir **Paramètres** et choisir **Réinitialiser les données**, puis confirmer. L’opération efface les changements locaux et déconnecte la session. À défaut, effacer la clé `kongo-distribution-erp-v1` dans le stockage du site et recharger la page réinitialise également les données.

## Règles métier implémentées

- La disponibilité nette est calculée comme stock physique moins réservations.
- Les ajustements exigent un entier positif ou nul, un motif et une quantité physique qui ne passe pas sous les réservations; ils inscrivent un mouvement.
- Une réception fournisseur est possible après validation; elle n’ajoute que le reçu et interdit de dépasser le reliquat.
- Un transfert part d’emplacements distincts; l’expédition débite la source et la réception, même partielle, crédite seule la destination. Le reliquat reste en transit.
- La caisse contrôle la disponibilité nette et interdit une vente supérieure au disponible.
- Une commande est contrôlée contre le stock central; sa confirmation crée la réservation et son annulation avant expédition la libère. Une commande déjà en livraison ne présente pas d’action d’annulation.
- Les changements importants enregistrent une activité; les mouvements de stock sont consultables dans leur module.
- Les paiements restent des statuts de démonstration. Les rapports convertissent les dépenses CDF au taux simulé défini et affichent séparément des calculs USD simplifiés.

## Résultats de validation

Dernière vérification exécutée dans l’environnement du projet :

- `npm run test` : **9 tests réussis**; disponibilité, réception partielle et dépassement, transit/réception partielle, vente et stock réservé, confirmation puis annulation d’une commande, ajustement de stock et transition d’annulation après mise en livraison.
- `npm run build` : **réussi** (TypeScript et bundle Vite de production).
- `npm audit --audit-level=moderate` : **0 vulnérabilité**.
- HTTP : `/` retourne `200 OK`; `/manus-routes.json` retourne `200 OK`, JSON valide et les 19 routes listées.
- Diagnostics TypeScript gérés : inscription active dans l’environnement Webdev.

La vérification ne prétend pas remplacer une validation complète dans tous les navigateurs : aucun test automatisé de bout en bout ne couvre actuellement chaque formulaire, rôle, persistance, filtre ou largeur d’écran.

## Limites connues à ce stade

Ce prototype couvre les parcours principaux, mais certains modules ne sont pas des CRUD complets :

- Clients, fournisseurs, catégories et emplacements : création et activation/désactivation disponibles selon le module, mais édition détaillée, filtres complets et historique partenaire ne sont pas tous fournis. Les produits, eux, peuvent être créés, modifiés et désactivés; les produits avec historique ne sont pas supprimés définitivement.
- Achats et transferts : le formulaire rapide crée une commande avec une seule ligne. Les étapes principales de validation, expédition et réception partielle sont présentes, mais l’édition et l’annulation complète des dossiers ne sont pas disponibles.
- Utilisateurs : création et activation/désactivation sont disponibles; la modification d’un profil ou d’un rôle après création n’est pas implémentée. Le compte `vendeur` n’applique pas une restriction d’emplacement côté serveur.
- Dépenses : ajout et suppression, mais pas de modification ni de pièce justificative; les catégories ne s’accompagnent pas toutes d’un rapport dédié.
- Caisse : le total enregistré inclut le taux de taxe paramétré, mais l’écran de panier ne décompose pas encore distinctement sous-total/taxe/total. L’impression passe par l’impression du navigateur, pas par un reçu PDF autonome.
- Rapports : indicateurs de synthèse, graphiques ciblés et CSV des ventes; filtres avancés, faible rotation complète, achats, évolution du stock, analyse par catégorie et exports Excel/PDF restent à enrichir. Les périodes des jeux initiaux sont fictives.
- Paramètres : identité, devise, taux simulé, taux de taxe et seuil global; logo téléversé, devise secondaire et préférences d’affichage dédiées ne sont pas entièrement configurés dans l’écran.
- La session client de démonstration correspond à un client prédéfini. Les données restent modifiables via les outils du navigateur et n’ont ni chiffrement ni contrôle d’accès backend.

Ces limites ne sont pas présentées comme des fonctions accomplies; l’état précis de chaque critère est tenu dans `TODO.md`.
