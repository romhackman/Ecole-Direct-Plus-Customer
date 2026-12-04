<div align="center">

<img src="logo.png" alt="Logo École Directe Plus Customizer" width="128" />

<h1>
  <span style="color:#8972b9">
    🎓 École Directe Plus — Customizer
  </span>
</h1>

<p>Personnalisez votre profil simplement.</p>

![Manifest Version](https://img.shields.io/badge/manifest-v1.1.2-8972b9?style=for-the-badge&labelColor=130f21)
![Licence](https://img.shields.io/badge/licence-non%20affili%C3%A9-23183a?style=for-the-badge&labelColor=130f21)
![Statut](https://img.shields.io/badge/statut-actif-8972b9?style=for-the-badge&labelColor=130e22)

</div>

> Une extension complémentaire pour personnaliser l'affichage de votre profil sur **École Directe Plus**.

## <span style="color:#8972b9">🖼️ Avant / Après</span>

| <span style="color:#8972b9">Avant</span> | <span style="color:#8972b9">Après</span> |
|:---:|:---:|
| ![Avant](./img/last.png) | ![Après](./img/after.png) |

> ⚠️ **Important** : les modifications sont appliquées **uniquement localement**, dans votre navigateur. Elles ne modifient **jamais** les informations enregistrées sur votre compte ÉcoleDirecte.

---

## <span style="color:#8972b9">📑 Sommaire</span>

- [✨ À propos](#-à-propos)
- [🔒 Fonctionnement local](#-fonctionnement-local)
- [🎨 Fonctionnalités](#-fonctionnalités)
- [🚀 Installation](#-installation)
- [🛠️ Structure du projet](#️-structure-du-projet)
- [⚙️ Détails techniques](#️-détails-techniques)
- [❓ FAQ](#-faq)
- [🔐 Vie privée](#-vie-privée)
- [🐛 Signaler un problème](#-signaler-un-problème)
- [🤝 Contribution](#-contribution)
- [⚠️ Avertissement](#️-avertissement)
- [❤️ Remerciements](#️-remerciements)

---

## <span style="color:#8972b9">✨ À propos</span>

**École Directe Plus — Customizer** est une extension de navigateur conçue pour fonctionner avec [École Directe Plus](https://ecole-directe.plus).

Elle ajoute automatiquement un bouton **« Customizer »** directement dans le menu d'École Directe Plus, permettant de personnaliser certaines informations affichées sur votre profil (prénom, nom, photo).

L'objectif est simple : **personnaliser l'apparence de son compte sans jamais modifier ses données sur ÉcoleDirecte.**

---

## <span style="color:#8972b9">🔒 Fonctionnement local</span>

Toutes les modifications sont effectuées **côté navigateur uniquement**.

Elles n'ont **aucun impact** sur :

- votre compte ÉcoleDirecte ;
- les données enregistrées sur les serveurs ;
- les informations officielles de votre profil.

---

## <span style="color:#8972b9">🎨 Fonctionnalités</span>

### <span style="color:#a491cc">👤 Personnalisation du profil</span>
- Modification du prénom.
- Modification du nom.
- Possibilité de masquer le nom.

### <span style="color:#a491cc">🏫 Informations scolaires</span>
- Modification du nom de l'établissement.
- Personnalisation de la classe.

### <span style="color:#a491cc">🖼️ Photo de profil</span>
- Importation d'une image depuis son appareil.
- Utilisation d'une image via une URL.
- Aperçu instantané.
- Retour automatique à la photo originale.

### <span style="color:#a491cc">👀 Aperçu en direct</span>
Toutes les modifications sont visibles immédiatement dans la fenêtre du Customizer avant leur sauvegarde.

### <span style="color:#a491cc">💾 Sauvegarde locale</span>
Les paramètres sont enregistrés dans le `localStorage` :

| Paramètre | Description |
|---|---|
| `firstName` | Prénom personnalisé |
| `lastName` | Nom personnalisé |
| `hideLastName` | Masquage du nom |
| `school` | Établissement personnalisé |
| `className` | Classe personnalisée |
| `imageURL` | URL ou image personnalisée |

### <span style="color:#a491cc">🔄 Réinitialisation</span>
Le bouton Réinitialiser supprime les personnalisations et recharge les informations originales du profil.

### <span style="color:#a491cc">⭐ Logo</span>
L'extension possède également son propre logo 128 × 128 pixels (`logo.png`).

---

## <span style="color:#8972b9">🚀 Installation</span>

### <span style="color:#a491cc">📦 Depuis les sources</span>

```bash
git clone [https://github.com/romhackman/Ecole-Direct-Plus-Customer.git](https://github.com/romhackman/Ecole-Direct-Plus-Customer.git)