# Bilanis Propreté - Site Web

Site web vitrine pour Bilanis Propreté, entreprise de nettoyage professionnel à Villeurbanne et Lyon.

## 🚀 Démarrage rapide

### Prérequis
- Go 1.21 ou supérieur

### Installation

1. Cloner le projet
```bash
cd site_web_bilanis_propret-
```

2. Lancer le serveur
```bash
# Option 1: Avec Go directement
go run main.go

# Option 2: Avec make
make run

# Option 3: Compiler puis exécuter
make build
./bilanis-proprete
```

3. Ouvrir votre navigateur
```
http://localhost:8080
```

## 📁 Structure du projet

```
.
├── main.go              # Serveur Go
├── go.mod               # Dépendances Go
├── index.html           # Page d'accueil
├── history.html         # Page "Qui sommes-nous"
├── style.css            # Styles CSS
├── script.js            # JavaScript
├── images/              # Images du site
├── Makefile             # Commandes make
└── README.md            # Ce fichier
```

## 🛠️ Commandes disponibles

```bash
make run          # Lancer le serveur en mode développement
make build        # Compiler le serveur
make start        # Compiler et lancer
make clean        # Nettoyer les fichiers compilés
make dev          # Mode développement avec rechargement auto (nécessite air)
make install-dev  # Installer les outils de développement
```

## 🌍 Variables d'environnement

- `PORT` : Port du serveur (défaut: 8080)

Exemple:
```bash
PORT=3000 go run main.go
```

## 📝 Développement

Le serveur sert tous les fichiers statiques du répertoire courant. Toute modification des fichiers HTML, CSS ou JS sera visible après un simple rafraîchissement du navigateur.

## 🚢 Déploiement

### Build pour production
```bash
make build
```

### Lancer en production
```bash
./bilanis-proprete
```

Ou avec un port spécifique:
```bash
PORT=80 ./bilanis-proprete
```

## 📧 Contact

Pour toute question concernant ce projet, contactez Bilanis Propreté.# readmii
