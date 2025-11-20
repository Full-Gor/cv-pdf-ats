# CV ATS PDF Generator

Générateur de CV au format ATS (Applicant Tracking System) optimisé pour Arnaud Barotteaux.

## 📋 Description

Ce projet génère un CV professionnel **d'une seule page** au format PDF optimisé pour les systèmes de suivi des candidatures (ATS). Le CV est créé à partir des données extraites du CV Matrix original, sans les animations et transitions, avec une mise en page moderne et colorée tout en restant compatible ATS.

## ✨ Caractéristiques

- **Format une page** : CV condensé sur une seule page A4 comme requis par les standards ATS
- **Optimisation ATS** : Structure HTML sémantique et lisible par les ATS
- **Design moderne 2 colonnes** :
  - Sidebar gauche (35%) : Profil, contact, compétences, centres d'intérêt
  - Contenu principal (65%) : À propos et expériences professionnelles
- **Informations complètes** :
  - Profil et coordonnées
  - Expériences professionnelles détaillées (7 projets)
  - Compétences techniques organisées par catégorie
  - Centres d'intérêt

## 🚀 Génération du PDF

### Prérequis

- Python 3.x
- WeasyPrint

### Installation

```bash
pip3 install weasyprint
```

### Utilisation

```bash
python3 generate_pdf.py
```

Le PDF sera généré dans le fichier `CV-Arnaud-Barotteaux-ATS.pdf`.

## 📁 Fichiers

- `cv-ats.html` : Template HTML du CV avec styles CSS
- `generate_pdf.py` : Script Python de génération du PDF
- `PROFIL.jpg` : Photo de profil
- `CV-Arnaud-Barotteaux-ATS.pdf` : CV généré

## 🎨 Design

Le CV utilise une mise en page 2 colonnes avec une palette de couleurs professionnelle :
- **Sidebar gauche** : Dégradé bleu (#0a2540 → #1a4d7a) pour profil, contact, compétences et hobbies
- **Contenu principal** : Fond blanc avec accents cyan (#00b4d8) pour les expériences
- **Police** : Inter (moderne et lisible)
- **Format** : Exactement 1 page A4 (210mm × 297mm)

## 📊 Contenu du CV

### Expériences
1. Développeur Mobile Full Stack - CBD Editor
2. Développeur Mobile - MemoryNotes
3. Développeur Mobile - SecuMail
4. Développeur Mobile Full Stack - E-commerce Montres de Luxe
5. Développeur Web Full Stack - Plateforme de Réservation Hôtelière
6. Développeur Web Full Stack - Plateforme de Location de Supercars
7. Développeur Game Front-End - Jeu Shoot'em Up Multijoueur

### Compétences
- **Développement Web** : HTML5, CSS3/SASS, React, TypeScript, PHP, Symfony, WordPress
- **Développement Mobile** : React Native, Expo
- **Bases de Données** : SQL, NoSQL
- **Design & No-Code** : Figma, Softr, Airtable, Zapier

## 📞 Contact

- Email: arnaudbarotteaux@gmail.com
- Téléphone: +33 6 44 76 27 21
- Portfolio: https://portfolio1-plum-theta.vercel.app/index.html

---

**Note** : Ce CV est généré automatiquement à partir du CV Matrix original, sans les effets visuels (animations, transitions), pour garantir une compatibilité maximale avec les systèmes ATS.
