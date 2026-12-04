<p align="center">
  <img src="logo.png" alt="Logo École Directe Plus Customizer" width="128" />
</p>

<h1 align="center">🎓 École Directe Plus — Customizer</h1>

<p align="center">Personnalisez votre profil simplement.</p>

<p align="center">
  <img src="https://img.shields.io/badge/manifest-v1.1.3-8972b9?style=for-the-badge&labelColor=130f21" alt="Manifest Version" />
  <img src="https://img.shields.io/badge/licence-non%20affili%C3%A9-23183a?style=for-the-badge&labelColor=130f21" alt="Licence" />
  <img src="https://img.shields.io/badge/statut-actif-8972b9?style=for-the-badge&labelColor=130e22" alt="Statut" />
</p>

---

> Une extension complémentaire pour personnaliser l'affichage de votre profil sur **École Directe Plus**.

## 🖼️ Avant / Après

| Avant | Après |
|:---:|:---:|
| ![Avant](./img/last.png) | ![Après](./img/after.png) |

> ⚠️ **Important** : les modifications sont appliquées **uniquement localement**, dans votre navigateur. Elles ne modifient **jamais** les informations enregistrées sur votre compte ÉcoleDirecte.

---

## 📑 Sommaire

- [✨ À propos](#-à-propos)
- [🔒 Fonctionnement local](#-fonctionnement-local)
- [🎨 Fonctionnalités](#-fonctionnalités)
- [🚀 Installation](#-installation)
---

## ✨ À propos

**École Directe Plus — Customizer** est une extension de navigateur conçue pour fonctionner avec [École Directe Plus](https://ecole-directe.plus).

Elle ajoute automatiquement un bouton **« Customizer »** directement dans le menu d'École Directe Plus, permettant de personnaliser certaines informations affichées sur votre profil (prénom, nom, photo).

L'objectif est simple : **personnaliser l'apparence de son compte sans jamais modifier ses données sur ÉcoleDirecte.**

---

## 🔒 Fonctionnement local

Toutes les modifications sont effectuées **côté navigateur uniquement**.

Elles n'ont **aucun impact** sur :

- votre compte ÉcoleDirecte ;
- les données enregistrées sur les serveurs ;
- les informations officielles de votre profil.

---

## 🎨 Fonctionnalités

### 👤 Personnalisation du profil
- Modification du prénom.
- Modification du nom.
- Possibilité de masquer le nom.

### 🏫 Informations scolaires
- Modification du nom de l'établissement.
- Personnalisation de la classe.

### 🖼️ Photo de profil
- Importation d'une image depuis son appareil.
- Utilisation d'une image via une URL.
- Aperçu instantané.
- Retour automatique à la photo originale.

### 👀 Aperçu en direct
Toutes les modifications sont visibles immédiatement dans la fenêtre du Customizer avant leur sauvegarde.

### 💾 Sauvegarde locale
Les paramètres sont enregistrés dans le `localStorage` :

| Paramètre | Description |
|---|---|
| `firstName` | Prénom personnalisé |
| `lastName` | Nom personnalisé |
| `hideLastName` | Masquage du nom |
| `school` | Établissement personnalisé |
| `className` | Classe personnalisée |
| `imageURL` | URL ou image personnalisée |

### 🔄 Réinitialisation
Le bouton Réinitialiser supprime les personnalisations et recharge les informations originales du profil.

### ⭐ Logo
L'extension possède également son propre logo 128 × 128 pixels (`logo.png`).

---

## 🚀 Installation

### 📦 Depuis les sources

```bash
git clone [https://github.com/romhackman/Ecole-Direct-Plus-Customer.git](https://github.com/romhackman/Ecole-Direct-Plus-Customer.git)