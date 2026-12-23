# Startite · Claude Starter Kit (français)

> **Vous débutez ? Commencez par le site : [startite.com/fr](https://startite.com/fr)**.
> Vous choisissez ce que Claude doit faire, et vous recevez un seul prompt qui installe Claude Code pour vous, sur Mac, Windows ou Linux.
> Gratuit, sans compte, sans pistage. Le code du site est dans [`site/`](site/).

[![Startite : choisissez ce que Claude doit faire, puis recevez un seul prompt qui installe Claude Code pour vous](docs/demo.gif)](https://startite.com/fr)

**Ce qui se passe après le collage :** une vraie session de Claude Code sous Windows, accélérée. Claude vérifie le dossier, construit l'espace de travail, lit le profil apporté de ChatGPT, pose quelques questions avec une réponse prête pour chacune, écrit la feuille de route, fait le premier save et allume la barre d'état.

![Une vraie session de Claude Code, accélérée : Claude construit l'espace d'un débutant à partir du prompt Startite](docs/setup.gif)

**Ensuite, le livre :** [The Startite Handbook](guide/Startite-Handbook.pdf) (PDF, une seule édition pour Mac, Windows et Linux) commence là où le site s'arrête. Ce que Claude vient de construire, comment demander, votre première semaine jour par jour, et quoi faire quand ça coince.

La suite de cette page est le kit : la même installation **à la main**, morceau par morceau, pour ceux qui aiment tout voir. Si vous êtes passé par le site, vous en avez déjà l'essentiel.

> Le livre et les prompts sont pour l'instant en anglais. La version française est la prochaine traduction prévue ([feuille de route](docs/ROADMAP.md)). Claude, lui, vous répondra en français si vous lui écrivez en français.

## GitHub en trois phrases

GitHub est un site où l'on range des dossiers de fichiers, surtout du code, pour les partager.
Chaque dossier s'appelle un **dépôt** (« repository », ou « repo »). Vous êtes dans l'un d'eux.
Pas besoin de compte pour lire ou copier quoi que ce soit ici. Il n'en faudra un que plus tard, pour mettre un site en ligne.

## Copier un fichier

1. Cliquez sur le nom du fichier ci-dessous.
2. Cliquez sur le bouton **Copy raw file** (deux carrés superposés, en haut à droite du fichier).
3. Collez-le là où le fichier vous le dit.

## Ce qu'il y a dedans

| Dossier | À quoi ça sert | Quand |
|---|---|---|
| `guide/` | The Startite Handbook (PDF, en anglais) | Juste après l'installation |
| `1-setup/` | Les prompts qui construisent votre base et apprennent à Claude qui vous êtes | Installation à la main |
| `2-status-bar/` | La commande d'une ligne pour votre barre d'état | Installation à la main (livre : partie 5) |
| `3-missions/` | Vos trois premières missions | La première semaine (livre : partie 2) |
| `4-stacks/` | Les outils à ajouter selon ce que vous voulez faire | Plus tard (livre : partie 6) |
| `5-skills/` | Quatre petits skills pour débutants : des questions avant de construire, des schémas à la place des longs textes, des leçons courtes pour apprendre un sujet, et `/lvlup`, un petit bilan qui suggère quoi ajouter | Quand vous lancez un projet |
| `6-crystal/` | Un petit cristal à côté de la zone de saisie : tapez `/crystal`, cliquez dessus, il donne un conseil (en anglais) | Quand vous voulez, pour le plaisir |
| `CHEATSHEET.md` | Une page avec tout ce qui compte | À garder ouverte |
| `handbook/` | La source du livre, pour le corriger, le traduire ou le personnaliser | Si vous êtes curieux |

## Dans quel ordre

Le site fait les étapes 1 à 4 avec vous. À la main :

1. Installer Claude Code avec le [guide de démarrage](https://code.claude.com/docs/en/quickstart) d'Anthropic. `claude` introuvable ensuite ? → `1-setup/0-IF-CLAUDE-IS-NOT-FOUND.md`
2. `1-setup/1-IMPORT-FROM-CHATGPT.md` → à coller dans ChatGPT ou Gemini, copiez la réponse
3. `1-setup/2-SETUP-PROMPT.md` → à coller dans Claude Code
4. `2-status-bar/STATUS-BAR.md`
5. Ouvrez [le livre](guide/Startite-Handbook.pdf), puis choisissez une mission dans `3-missions/`

## Bloqué ?

Demandez d'abord à Claude : décrivez ce que vous voyez, collez l'erreur. Il est très bon pour ça.
Toujours bloqué ? Écrivez à **contact@startite.com**.

## Vous aidez quelqu'un à démarrer ?

Vous pouvez lui imprimer un exemplaire du livre **écrit pour lui** : son prénom dans la dédicace, sa ville et ses passions dans les exemples, votre contact sur la page d'aide. Copiez `handbook/editions/example-sam.json`, changez les phrases, puis lancez `python build.py --edition son-prenom.local.json`. Détails dans [CONTRIBUTING.md](CONTRIBUTING.md).

## Contribuer

Vous avez bloqué quelque part ? C'est l'information la plus utile : ouvrez une issue avec le formulaire **I'm stuck**. Corrections, traductions et nouvelles missions sont bienvenues, voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Code (site, moteur, scripts de fabrication) : [MIT](LICENSE). Livre, prompts et textes : [CC BY 4.0](LICENSE-CONTENT) (partagez et adaptez en citant « Startite by Yankel »). Photos : licence Unsplash, créditées à la fin du livre.

*Projet indépendant, ni conçu ni approuvé par Anthropic. Claude et Claude Code sont des marques d'Anthropic.*
