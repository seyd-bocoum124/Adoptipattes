# 🐾 Adoptipattes

**Adoptipattes** est une plateforme web conviviale permettant la mise en relation entre propriétaires d'animaux et adoptants potentiels. Développée dans le cadre du cours **INF3190 - Introduction à la programmation web** (UQAM, Automne 2024).

## ✨ Fonctionnalités

### 🔍 Consultation
- **Page d'accueil** avec 5 animaux disponibles aléatoires
- **Moteur de recherche** simple et efficace
- **Fiches détaillées** pour chaque animal avec toutes les informations
- **Contact direct** par courriel avec le propriétaire

### 📝 Mise en adoption
- **Formulaire intuitif** avec validation complète
- **Processus simplifié** pour offrir un animal en adoption
- **Validation robuste** côté client et serveur

## 🛠️ Stack Technique

### Backend
- **Python 3.12+** avec **Flask 3+**
- **SQLite** - Base de données
- **Jinja2** - Moteur de templates

### Frontend
- **HTML5** - Structure sémantique
- **CSS3** - Design responsive
- **JavaScript** - Interactivité et validation
- **Manipulation DOM** - Gestion des messages

## 📋 Validation des Données

### Côté client
- ✅ Tous les champs obligatoires
- ✅ Format email valide
- ✅ Code postal canadien (A1A 1A1)
- ✅ Âge numérique entre 0 et 30 ans
- ✅ Nom entre 3 et 20 caractères
- ✅ Aucune virgule dans les champs

### Côté serveur
- ✅ Double validation des données
- ✅ Protection contre les injections
- ✅ Pattern **POST-REDIRECT-GET**

## 🗃️ Structure de la Base de Données

```sql
CREATE TABLE animaux (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    espece TEXT NOT NULL,
    race TEXT NOT NULL,
    age INTEGER NOT NULL,
    description TEXT NOT NULL,
    courriel TEXT NOT NULL,
    adresse TEXT NOT NULL,
    ville TEXT NOT NULL,
    cp TEXT NOT NULL
);
```


🚀 Installation

bash
# Cloner le repository
git clone https://github.com/votre-username/adoptipattes.git

# Se déplacer dans le dossier
cd adoptipattes

# Installer les dépendances
pip install flask

# Lancer l'application
python app.py
Ouvrez ensuite votre navigateur à l'adresse : http://localhost:5000

📁 Structure des Fichiers
```
text
adoptipattes/
├── app.py                 # Application Flask principale
├── animaux.db            # Base de données SQLite
├── templates/
│   ├── base.html         # Template de base
│   ├── index.html        # Page d'accueil
│   ├── search.html       # Page de recherche
│   ├── animal.html       # Fiche animal
│   └── formulaire.html   # Formulaire d'adoption
├── static/
│   ├── css/
│   │   └── style.css     # Styles CSS
│   └── js/
│       └── script.js     # JavaScript client
└── README.md
```
