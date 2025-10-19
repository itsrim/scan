# 🌤️ Weather App - Application Météo Angular

Une application météo moderne et responsive construite avec Angular et Vite, offrant une expérience utilisateur fluide avec des fonctionnalités de scroll interactives.

## ✨ Fonctionnalités

- **Scroll horizontal** : Navigation fluide à travers les prévisions horaires
- **Scroll vertical** : Exploration des prévisions sur 5 jours
- **Design responsive** : Optimisé pour mobile, tablette et desktop
- **Interface moderne** : Design glassmorphism avec effets de transparence
- **Données mockées** : Fonctionne sans clé API pour la démonstration
- **Animations fluides** : Transitions et effets visuels élégants

## 🚀 Technologies utilisées

- **Angular 18** : Framework frontend moderne
- **Vite** : Build tool ultra-rapide
- **TypeScript** : Typage statique
- **SCSS** : Préprocesseur CSS avancé
- **Standalone Components** : Architecture Angular moderne

## 📱 Fonctionnalités de scroll

### Scroll horizontal (Heures)
- Navigation fluide entre les prévisions horaires
- Boutons de contrôle pour naviguer rapidement
- Design optimisé pour le touch sur mobile
- Scrollbar masquée pour une interface épurée

### Scroll vertical (Jours)
- Liste des prévisions sur 5 jours
- Expansion des détails par jour
- Contrôles de scroll pour navigation rapide
- Grille horaire détaillée dans chaque jour

## 🎨 Design

- **Glassmorphism** : Effets de transparence et flou
- **Gradient de fond** : Dégradé violet-bleu moderne
- **Typographie** : Police Inter pour une lisibilité optimale
- **Responsive** : Adaptation automatique à tous les écrans
- **Animations** : Transitions fluides et effets hover

## 🛠️ Installation et utilisation

```bash
# Installer les dépendances
npm install

# Lancer l'application en mode développement
npm run dev

# Construire pour la production
npm run build

# Prévisualiser la version de production
npm run preview
```

## 📁 Structure du projet

```
src/
├── app/
│   ├── components/
│   │   ├── hourly-weather/     # Composant scroll horizontal
│   │   └── daily-weather/      # Composant scroll vertical
│   ├── models/
│   │   └── weather.model.ts    # Interfaces TypeScript
│   ├── services/
│   │   └── weather.service.ts  # Service météo avec données mockées
│   ├── app.component.*         # Composant principal
│   └── main.ts                 # Point d'entrée
├── index.html                  # Template HTML principal
└── vite.config.ts              # Configuration Vite
```

## 🔧 Configuration

L'application utilise actuellement des données mockées. Pour intégrer une vraie API météo :

1. Obtenez une clé API sur [OpenWeatherMap](https://openweathermap.org/api)
2. Modifiez `weather.service.ts` pour utiliser `getWeatherData()` au lieu de `getMockWeatherData()`
3. Ajoutez votre clé API dans la propriété `apiKey`

## 📱 Responsive Design

- **Mobile** (< 480px) : Interface compacte optimisée
- **Tablette** (768px) : Adaptation des tailles et espacements
- **Desktop** (> 768px) : Interface complète avec tous les détails

## 🎯 Fonctionnalités futures

- [ ] Intégration API météo réelle
- [ ] Géolocalisation automatique
- [ ] Notifications météo
- [ ] Mode sombre/clair
- [ ] Widgets météo personnalisables
- [ ] Prévisions étendues (10 jours)

## 📄 Licence

Ce projet est sous licence MIT. Libre d'utilisation et de modification.

---

**Développé avec ❤️ en Angular et Vite**
