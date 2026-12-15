# Projet inter-filières – Supervision du chargeur par induction

Bienvenue dans le projet de supervision du chargeur par induction !

Ce dépôt contient le code source de l'application de supervision développée dans le cadre du projet inter-filières IATIC.

Ce guide explique comment installer les outils nécessaires, récupérer le projet, sélectionner sa branche de travail et lancer l'application. Il est destiné à tous les membres de l'équipe, y compris ceux qui débutent avec Git, Angular ou Python.

---

## 1. Présentation du projet

L'objectif est de développer une interface homme-machine (IHM) permettant de superviser le fonctionnement d'un chargeur par induction.

L'application permet notamment de :

- Visualiser les mesures du chargeur en temps réel.
- Suivre l'état du chargeur : en attente, en charge ou en défaut.
- Surveiller les températures et les grandeurs électriques.
- Détecter les pertes de communication.
- Consulter les alarmes et leur historique.
- Consulter les sessions de charge.
- Visualiser les mesures sous forme de graphiques.
- Exporter les données d'une session au format CSV.

### Technologies utilisées

| Partie | Technologie |
|---|---|
| Interface utilisateur | Angular |
| Backend / API | Python – FastAPI |
| Communication avec le chargeur | MQTT |
| Communication temps réel avec Angular | WebSocket |
| Base de données | SQLite |
| Accès à la base de données | SQLAlchemy |
| Visualisation des graphiques | Chart.js |

---

## 2. Organisation du dépôt

Le projet est organisé en plusieurs parties :

```text
projet_interfiliere_ecran-distant/
│
├── frontend/                 # Application Angular
│
├── backend/                  # API Python / FastAPI
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── mqtt/
│   │   ├── database/
│   │   └── utils/
│   │
│   ├── simulator/             # Simulateur de données
│   ├── tests/                 # Tests
│   ├── requirements.txt
│   └── .env.example
│
├── docs/                      # Documentation du projet
│
├── docker/
│   └── mosquitto/             # Configuration MQTT
│
├── .gitignore
└── README.md
```

Les dossiers peuvent évoluer au fur et à mesure du développement.

---

## 3. Préparer son ordinateur

Avant de récupérer et d'exécuter le projet, chaque membre doit installer les outils suivants.

### 3.1 Installer Visual Studio Code

Télécharger Visual Studio Code :

https://code.visualstudio.com/

Il servira à ouvrir et modifier le code source.

Extensions recommandées :

- Angular Language Service
- Python
- Pylance
- GitLens
- Prettier

### 3.2 Installer Git

Télécharger Git :

https://git-scm.com/downloads

Après installation, ouvrir un terminal PowerShell et vérifier :

```powershell
git --version
```

Git doit afficher sa version.

Configurer son identité (à faire une seule fois sur son ordinateur) :

```powershell
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@example.com"
```

Remplacer les valeurs par son propre nom et l'adresse associée à son compte GitHub.

### 3.3 Installer Node.js et npm

Angular nécessite Node.js et npm.

Télécharger Node.js :

https://nodejs.org/

Installer une version compatible avec celle utilisée par le projet.

Vérifier l'installation :

```powershell
node -v
npm -v
```

### 3.4 Installer Angular CLI

Angular CLI permet de créer, compiler et lancer l'application Angular.

Installer :

```powershell
npm install -g @angular/cli
```

Vérifier :

```powershell
ng version
```

**Important :** nous utilisons Angular 22 pour le projet. Il est préférable de conserver une version compatible avec celle définie dans le `package.json` du dépôt. Ne mettez pas Angular à jour individuellement sans en discuter avec l'équipe.

### 3.5 Installer Python

Télécharger Python :

https://www.python.org/downloads/

Une version Python 3.12 compatible avec les dépendances du backend est recommandée.

Vérifier :

```powershell
python --version
```

Si cette commande ne fonctionne pas sous Windows :

```powershell
py --version
```

---

## 4. Récupérer le projet sur son ordinateur

### 4.1 Ouvrir PowerShell

Se placer dans le dossier où vous souhaitez enregistrer le projet.

Exemple :

```powershell
cd Documents
```

### 4.2 Cloner le dépôt GitHub

Exécuter :

```powershell
git clone https://github.com/NOM_UTILISATEUR/NOM_DU_DEPOT.git
```

Remplacer l'adresse par celle du dépôt GitHub communiqué par l'équipe.

Cette commande télécharge le projet sur votre ordinateur.

Entrer dans le dossier :

```powershell
cd NOM_DU_DEPOT
```

Ouvrir le projet dans Visual Studio Code :

```powershell
code .
```

**Attention :** ne téléchargez pas le projet sous forme de fichier ZIP pour travailler dessus. Utilisez `git clone` afin de pouvoir récupérer les modifications et envoyer votre travail.

---

## 5. Comprendre les branches Git

Nous utilisons plusieurs branches pour permettre à chacun de travailler sans modifier directement le travail des autres.

Une branche est une version indépendante du code sur laquelle un développeur peut travailler.

### Branches de l'équipe

| Branche | Responsable |
|---|---|
| `main` | Version principale du projet |
| `victoire` | Travail de Victoire |
| `maelle` | Travail de Maëlle |
| `bercine` | Travail de Bercine |
| `marc` | Travail de Marc |

**Règle importante : chaque membre travaille uniquement sur sa propre branche.**

Ne développez pas directement sur `main`.

### 5.1 Vérifier sa branche actuelle

Dans le terminal, exécuter :

```powershell
git branch
```

La branche active est précédée d'une étoile `*`.

Exemple :

```text
  main
* victoire
  maelle
  bercine
  marc
```

Ici, la branche active est `victoire`.

### 5.2 Changer de branche avec git checkout

Pour passer sur une branche qui existe déjà en local :

```powershell
git checkout victoire
```

Pour les autres membres :

```powershell
git checkout maelle
```

```powershell
git checkout bercine
```

```powershell
git checkout marc
```

### 5.3 Première récupération de sa branche

Les branches de l'équipe doivent être créées et publiées sur GitHub avant que les collaborateurs puissent les récupérer.

**Étape 1 – Création des branches par la responsable du dépôt**

Depuis la branche `main`, créer les quatre branches :

```bash
git checkout main
git branch victoire
git branch maelle
git branch marc
git branch bercine
```

**Étape 2 – Publication des branches sur GitHub**

Envoyer chaque branche sur le dépôt distant :

```bash
git push -u origin victoire
git push -u origin maelle
git push -u origin marc
git push -u origin bercine
```

**Étape 3 – Vérification des branches distantes**

```bash
git fetch --all --prune
git branch -r
```

Les branches suivantes doivent apparaître :

```text
origin/main
origin/victoire
origin/maelle
origin/marc
origin/bercine
```

**Étape 4 – Récupération par chaque collaborateur**

Après avoir cloné le dépôt, chaque collaborateur doit récupérer les informations des branches distantes :

```bash
git fetch --all
```

Puis il doit créer sa branche locale en la reliant à sa branche distante.

Pour Victoire :

```bash
git checkout -b victoire origin/victoire
```

Pour Maëlle :

```bash
git checkout -b maelle origin/maelle
```

Pour Marc :

```bash
git checkout -b marc origin/marc
```

Pour Bercine :

```bash
git checkout -b bercine origin/bercine
```

Cette commande crée une branche locale et la relie automatiquement à la branche distante correspondante.

**Important :** chaque collaborateur doit uniquement récupérer et utiliser sa propre branche.

**Étape 5 – Vérifier sa branche active**

```bash
git branch
```

La branche active est indiquée par une étoile `*`.

Exemple pour Maëlle :

```text
* maelle
  main
```

Une fois cette première configuration effectuée, il suffira d'utiliser :

```bash
git checkout nom-de-votre-branche
```

Pour récupérer les dernières modifications de sa branche :

```bash
git pull
```
```

### 5.4 Créer une nouvelle branche

Si une nouvelle branche est nécessaire, la commande est :

```powershell
git checkout -b nom-de-la-branche
```

Cette commande crée la branche et vous place automatiquement dessus.

Ne créez pas de nouvelles branches sans vous mettre d'accord avec l'équipe.

---

## 6. Workflow Git : travailler au quotidien

Voici les étapes à respecter chaque fois que vous commencez à travailler.

### Étape 1 – Se placer sur sa branche

Exemple pour Victoire :

```powershell
git checkout victoire
```

### Étape 2 – Récupérer les dernières modifications de sa branche

```powershell
git pull
```

Cette commande récupère les modifications présentes sur la branche distante correspondante.

### Étape 3 – Vérifier les modifications

```powershell
git status
```

Pour afficher les différences dans les fichiers :

```powershell
git diff
```

### Étape 4 – Ajouter les fichiers modifiés

```powershell
git add .
```

Cette commande prépare les modifications pour le prochain commit.

### Étape 5 – Enregistrer les modifications

```powershell
git commit -m "Description des modifications"
```

Exemples :

```powershell
git commit -m "Ajout de la page dashboard"
```

```powershell
git commit -m "Correction de la connexion MQTT"
```

```powershell
git commit -m "Ajout de la gestion des alarmes"
```

### Étape 6 – Envoyer son travail sur GitHub

```powershell
git push
```

Lors du tout premier envoi d'une nouvelle branche, utilisez :

```powershell
git push -u origin nom-de-votre-branche
```

Par exemple :

```powershell
git push -u origin victoire
```

Après cette première configuration, un simple `git push` suffit.

### Résumé du workflow

À chaque session de travail :

```powershell
git checkout nom-de-votre-branche
git pull
```

Après avoir développé :

```powershell
git status
git add .
git commit -m "Description des modifications"
git push
```

---

## 7. Récupérer les modifications de main

La branche `main` contient la version principale du projet.

Lorsque des modifications importantes sont intégrées dans `main`, vous pouvez les récupérer dans votre branche de travail.

Commencez par vérifier que votre travail est enregistré et envoyé sur GitHub.

Puis :

```powershell
git checkout main
git pull origin main
```

Revenez ensuite sur votre branche :

```powershell
git checkout nom-de-votre-branche
```

Récupérez les modifications de `main` :

```powershell
git merge main
```

Si des conflits apparaissent, Git vous demandera de les résoudre.

Après résolution :

```powershell
git add .
git commit -m "Résolution des conflits avec main"
git push
```

Ne fusionnez pas votre branche dans `main` directement sans coordination.

---

## 8. Travailler avec Angular (Frontend)

### 8.1 Ouvrir le dossier frontend

Depuis la racine du projet :

```powershell
cd frontend
```

### 8.2 Installer les dépendances

À faire après le clonage ou lorsqu'un membre a modifié les dépendances du projet :

```powershell
npm install
```

Cette commande installe les bibliothèques nécessaires définies dans `package.json`.

Le fichier `package-lock.json` permet de conserver des versions cohérentes entre les ordinateurs.

**Important :** ne supprimez pas et ne modifiez pas le fichier `package-lock.json` sans raison.

### 8.3 Lancer Angular

```powershell
ng serve
```

Si la commande `ng` n'est pas reconnue :

```powershell
npx ng serve
```

L'application sera normalement accessible à l'adresse :

http://localhost:4200

Pour arrêter le serveur :

```text
Ctrl + C
```

### 8.4 Organisation du frontend

Les éléments de l'interface sont organisés par pages et composants réutilisables.

Exemples de pages :

- Dashboard
- Alarmes
- Sessions de charge
- Analyses et graphiques
- Paramètres d'essai
- Commandes

Les composants partagés, comme l'en-tête et la barre latérale, doivent être réutilisés plutôt que dupliqués.

**Attention :** ne créez pas plusieurs composants ayant le même rôle sans vérifier s'ils existent déjà.

---

## 9. Travailler avec Python (Backend)

### 9.1 Ouvrir le dossier backend

Depuis la racine du projet :

```powershell
cd backend
```

### 9.2 Créer un environnement virtuel

Chaque développeur doit disposer de son propre environnement Python.

Exécuter :

```powershell
py -3.12 -m venv .venv
```

Si la commande `py -3.12` ne fonctionne pas, vérifiez l'installation de Python 3.12.

### 9.3 Activer l'environnement virtuel

Sous PowerShell :

```powershell
.\.venv\Scripts\Activate.ps1
```

Si Windows bloque l'exécution du script, exécutez :

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Puis réessayez :

```powershell
.\.venv\Scripts\Activate.ps1
```

Lorsque l'environnement est activé, le terminal affiche généralement :

```text
(.venv)
```

### 9.4 Installer les dépendances

```powershell
pip install -r requirements.txt
```

Cette commande installe les bibliothèques Python nécessaires au backend.

Si vous ajoutez une nouvelle dépendance au projet, prévenez l'équipe et mettez à jour le fichier :

```powershell
pip freeze > requirements.txt
```

### 9.5 Configurer les variables d'environnement

Si le projet contient `.env.example`, créez votre fichier `.env` personnel :

```powershell
Copy-Item .env.example .env
```

Adaptez les valeurs à votre environnement.

**Ne partagez jamais votre fichier `.env` sur GitHub.** Il contient des paramètres locaux ou potentiellement sensibles.

### 9.6 Lancer le backend

Depuis le dossier `backend`, avec l'environnement virtuel activé :

```powershell
uvicorn app.main:app --reload
```

L'API sera accessible à l'adresse :

http://127.0.0.1:8000

La documentation interactive de l'API est disponible ici :

http://127.0.0.1:8000/docs

Pour arrêter le serveur :

```text
Ctrl + C
```

Pour quitter l'environnement virtuel :

```powershell
deactivate
```

---

## 10. Communication MQTT

Le backend communique avec le chargeur via MQTT.

Le principe est le suivant :

1. L'ESP32 transmet les mesures au broker MQTT.
2. Le backend Python s'abonne au topic de mesures.
3. Le backend traite et enregistre les données dans SQLite.
4. Le backend transmet les nouvelles mesures à Angular via WebSocket.
5. Angular actualise l'interface en temps réel.

Topic de réception des mesures :

```text
chargeur/mesures
```

Topic de commande, si la fonctionnalité est activée :

```text
chargeur/commande
```

Le broker MQTT utilisé dans le projet est Mosquitto.

Il doit être installé et démarré pour tester la communication réelle. Les paramètres de connexion doivent être configurés dans le backend.

Ne supposez pas que le chargeur réel est disponible pendant le développement : utilisez le simulateur lorsque celui-ci sera opérationnel.

---

## 11. Bonnes pratiques de développement

Pour faciliter le travail en équipe :

1. Travaillez exclusivement sur votre branche personnelle.
2. Faites un `git pull` avant de commencer.
3. Faites des commits réguliers.
4. Donnez des noms explicites aux commits.
5. Ne modifiez pas le travail d'un autre membre sans concertation.
6. Ne supprimez pas les fichiers dont vous ne connaissez pas le rôle.
7. Testez votre code avant de faire un `git push`.
8. Prévenez l'équipe avant une modification importante de l'architecture.
9. Ne poussez jamais les dossiers `node_modules` ou `.venv`.
10. Ne poussez jamais votre fichier `.env`.

### Convention de nommage des commits

Utilisez des messages simples et explicites :

```text
feat: ajout d'une fonctionnalité
fix: correction d'un bug
style: amélioration de l'interface
refactor: réorganisation du code
docs: mise à jour de la documentation
test: ajout ou modification des tests
```

Exemples :

```powershell
git commit -m "feat: ajout du tableau de bord"
git commit -m "fix: correction du calcul du rendement"
git commit -m "docs: mise à jour du README"
```

---

## 12. .gitignore

Le fichier `.gitignore` indique à Git quels fichiers et dossiers ne doivent pas être envoyés sur GitHub.

Il permet notamment d'exclure :

- `node_modules/`
- `.angular/`
- `dist/`
- `.venv/`
- `__pycache__/`
- `.env`
- les fichiers de base de données locaux
- les fichiers temporaires

Ne supprimez pas ce fichier et ne forcez pas l'ajout de fichiers ignorés sans en discuter avec l'équipe.

Attention : `.gitignore` ne retire pas automatiquement du dépôt un fichier qui a déjà été envoyé sur GitHub.

---

## 13. Problèmes fréquents et solutions

### Problème 1 – Git n'est pas reconnu

Message :

```text
git is not recognized
```

Solution :
- Vérifiez que Git est installé.
- Fermez puis rouvrez PowerShell.
- Vérifiez la variable d'environnement PATH.

### Problème 2 – La branche n'existe pas localement

Solution :

```powershell
git fetch origin
git branch -a
```

Puis, pour récupérer votre branche distante :

```powershell
git checkout -b nom-de-votre-branche origin/nom-de-votre-branche
```

### Problème 3 – Vous avez modifié la mauvaise branche

Avant de changer de branche, vérifiez :

```powershell
git branch
```

Si vous n'avez pas encore effectué de commit, ne supprimez pas vos modifications. Demandez de l'aide avant de tenter de les déplacer.

### Problème 4 – Angular ne démarre pas

Essayez :

```powershell
npm install
npx ng serve
```

Vérifiez également la version de Node.js :

```powershell
node -v
```

### Problème 5 – Python ne trouve pas un module

Vérifiez que l'environnement virtuel est activé :

```powershell
.\.venv\Scripts\Activate.ps1
```

Puis :

```powershell
pip install -r requirements.txt
```

### Problème 6 – Conflits Git

Un conflit signifie que plusieurs modifications incompatibles concernent une même partie d'un fichier.

Git peut afficher :

```text
<<<<<<< HEAD
Votre version
=======
Autre version
>>>>>>> main
```

Il faut examiner les deux versions, choisir ou combiner les modifications, puis supprimer les marqueurs de conflit.

Ensuite :

```powershell
git add .
git commit -m "fix: résolution des conflits"
git push
```

En cas de doute, ne choisissez pas une version au hasard : demandez à la personne concernée.

---

## 14. Checklist avant de commencer

Avant de développer, vérifiez les points suivants :

- [ ] Git est installé.
- [ ] Node.js et npm sont installés.
- [ ] Angular CLI est disponible.
- [ ] Python 3.12 est installé.
- [ ] Le dépôt a été cloné avec `git clone`.
- [ ] Je suis sur ma branche personnelle.
- [ ] J'ai récupéré les dernières modifications avec `git pull`.
- [ ] Les dépendances Angular sont installées.
- [ ] L'environnement virtuel Python est créé et activé.
- [ ] Les dépendances Python sont installées.

---

## 15. Rappel important pour l'équipe

**Chacun travaille sur sa branche personnelle :**

- Victoire → `victoire`
- Maëlle → `maelle`
- Bercine → `bercine`
- Marc → `marc`

La branche `main` représente la version principale du projet.

Les modifications doivent être envoyées sur la branche personnelle du développeur. Leur intégration dans `main` se fait après vérification et coordination avec l'équipe.

En cas de difficulté avec Git, Angular ou Python, n'hésitez pas à demander de l'aide avant d'exécuter une commande dont vous ne connaissez pas les conséquences.

Bon développement à toute l'équipe !