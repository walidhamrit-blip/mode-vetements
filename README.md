# Olfa Création — Maroquinerie artisanale

Boutique vitrine luxe créée avec **Next.js**, **React**, **Framer Motion** et **TypeScript**. La version active présente des **bracelets, sacs et accessoires en cuir façonnés à la main en Suisse**, avec une interface responsive **française / anglaise**, un thème **clair / sombre** et des prix en **euros (EUR)**.

## Sauvegarde des deux versions

Les deux versions sont conservées séparément dans `archives/` :

```text
archives/olfa-boutique-cuir-2026-12-20.zip       # version cuir actuelle
archives/olfa-boutique-vetements-2026-12-20.zip  # première version vêtements
```

Chaque archive est autonome et contient son code, sa configuration et ses visuels. Elles ne sont pas importées par l’application active. Voir `archives/LISEZ-MOI.md` pour restaurer l’une ou l’autre dans un dossier séparé, sans écraser l’autre version.

## Lancer le projet

```bash
npm install
npm run dev
```

Le site est disponible sur `http://localhost:3000` en local. Dans l’aperçu Arena, le serveur écoute sur `0.0.0.0`.

```bash
npm run typecheck   # Vérification TypeScript
npm run build       # Build de production
npm run start       # Serveur de production
```

## Langue et thème

- Le sélecteur **FR / EN** traduit la navigation, les sections, les produits, les options, le panier, la recherche, les formulaires et les messages WhatsApp/e-mail.
- Le sélecteur **clair / sombre** est disponible dans la navigation et dans le menu mobile.
- Le français et le thème clair sont utilisés par défaut.
- Les choix sont conservés dans `localStorage` avec les clés `olfa-language` et `olfa-theme`.
- Les traductions se trouvent dans `lib/i18n.ts`, les contenus produit bilingues dans `lib/products.ts` et les préférences dans `components/site-preferences.tsx`.

## Photos réelles

Les 20 photos WebP fournies dans le dépôt GitHub sont intégrées dans :

```text
public/images/boutique/
```

Elles proviennent de `public/images/boutique/` sur la branche `main` du dépôt GitHub. Les fiches produit utilisent `article01`, `article03`, `article05` à `article08`, `article10` et `article11`. L’accueil utilise `article09`, la bannière `article16`, et la galerie ainsi que la section artisanat utilisent `article02`, `atelier02` et `atelier04`.

Les autres photos réelles restent disponibles dans le même dossier pour de futures fiches ou galeries. La correspondance complète se trouve dans [`public/images/boutique/LISEZ-MOI.md`](public/images/boutique/LISEZ-MOI.md).

## Personnaliser le contenu

- Produits, options, descriptions bilingues et prix EUR : `lib/products.ts`
- Galerie, Suisse, e-mail et WhatsApp : `lib/site.ts`
- Traductions de l’interface : `lib/i18n.ts`
- Textes des sections : `components/experience-sections.tsx` et `components/hero.tsx`
- Couleurs, thèmes, responsive et bouton flottant : `app/globals.css`

**Les noms commerciaux, descriptions et prix sont des contenus de démonstration à valider par Olfa avant publication.** Les tarifs affichés sont indiqués comme indicatifs dans l’interface. Les options de longueur, de taille et de coloris doivent également être confirmées pour chaque pièce réelle.

## Panier, WhatsApp et rendez-vous

Le panier et les favoris sont conservés dans le navigateur. Le bouton WhatsApp flottant affiche le nombre d’articles et ouvre `wa.me` avec le récapitulatif : produits, options, quantités et total EUR dans la langue active. Si le panier est vide, il prépare une demande générale à l’atelier. Le panier propose également un envoi WhatsApp et un envoi par e-mail.

Le numéro fourni est configuré dans `lib/site.ts`. Il peut être remplacé dans `.env.local`, avec l’e-mail de réception :

```bash
NEXT_PUBLIC_CONTACT_EMAIL=votre-adresse@example.com
NEXT_PUBLIC_WHATSAPP_NUMBER=+41000000000
```

Redémarrez le serveur après modification. Voir `.env.example`.

Il n’y a pas encore de paiement en ligne ni de backend de commande : WhatsApp et la messagerie e-mail servent à confirmer la sélection avec l’atelier.

## Animations

Framer Motion gère les entrées de sections, la parallaxe, les filtres, les fiches produit, le panier, la recherche, la galerie et le menu mobile. Le composant `MotionConfig`, le hook compatible avec l’hydratation et les styles `prefers-reduced-motion` réduisent les mouvements selon les préférences du système.
