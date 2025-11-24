# Security Data Dashboard

## 📋 Description

Security Data Dashboard est le frontend d'une application de détection et de classification d'incidents de sécurité utilisant le Machine Learning. Cette interface moderne et intuitive permet aux analystes de sécurité de télécharger des fichiers de logs, de visualiser les résultats d'analyse et de consulter l'historique des incidents classifiés par sévérité.

Ce projet a été développé avec **React**, **TypeScript**, **Vite** et **Tailwind CSS**.

## 🚀 Fonctionnalités

- **Analyse de Fichiers** : Téléchargement de fichiers de logs pour analyse immédiate via l'API backend.
- **Tableau de Bord Interactif** : Visualisation claire des incidents avec des graphiques et des statistiques.
- **Classification des Incidents** : Catégorisation automatique des menaces (Critique, Élevé, Moyen, Faible).
- **Historique des Analyses** : Accès rapide aux rapports précédents via une barre latérale de navigation.
- **Interface Responsive** : Design adaptatif pour une utilisation sur différents écrans.
- **Mode Sombre/Clair** : Support natif des thèmes (via shadcn/ui).

## 🛠️ Stack Technique

- **Framework** : [React](https://react.dev/)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Build Tool** : [Vite](https://vitejs.dev/)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **Composants UI** : [shadcn/ui](https://ui.shadcn.com/)
- **Graphiques** : [Recharts](https://recharts.org/)
- **Gestion d'état/Requêtes** : [TanStack Query](https://tanstack.com/query/latest)
- **Routing** : [React Router](https://reactrouter.com/)

## ⚙️ Prérequis

Avant de commencer, assurez-vous d'avoir installé :
- [Node.js](https://nodejs.org/) (version 18 ou supérieure recommandée)
- npm, yarn ou pnpm

## 📦 Installation

1. Clonez le dépôt :
   ```bash
   git clone https://github.com/Tmaxpro/security-data-dashboard.git
   cd security-data-dashboard
   ```

2. Installez les dépendances :
   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

## ▶️ Démarrage

Pour lancer l'application en mode développement :

```bash
npm run dev
```

L'application sera accessible à l'adresse `http://localhost:8080` (ou le port indiqué dans votre terminal).

## 🔗 Backend

Ce frontend nécessite le backend pour fonctionner correctement (analyse des fichiers et stockage de l'historique).
Vous pouvez trouver le code source et les instructions d'installation du backend ici :

👉 **[AISorter-Backend](https://github.com/Tmaxpro/AISorter-Backend)**

Assurez-vous que le backend est lancé et accessible (par défaut sur `http://localhost:8000`) pour que l'application fonctionne pleinement.

## 📂 Structure du Projet

```
src/
├── components/      # Composants React réutilisables
│   ├── ui/          # Composants de base (shadcn/ui)
│   └── ...          # Composants spécifiques (AnalysisResults, IncidentTable, etc.)
├── hooks/           # Hooks personnalisés (use-toast, etc.)
├── lib/             # Utilitaires et configurations
├── pages/           # Pages de l'application (Index, ReportPage, etc.)
├── App.tsx          # Composant racine
└── main.tsx         # Point d'entrée
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request pour suggérer des améliorations.

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.
