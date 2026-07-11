# Smart User Search
## Live Demo
[View Live Site](https://smart-user-search-react-use-memo.vercel.app/)

A simple React application for searching users from a local data list. The app filters users by name and ID, ignores spaces during search, highlights matching characters, and displays a message when no users are found.

![Smart User Search Demo](demo/demo.gif)

## Features

- Search users by name and ID
- Search works with or without spaces
- Matching characters are highlighted
- Empty search shows the full user list
- Error message appears when no users are found
- Local user data stored in a separate `users.jsx` file
- Clean responsive card-style layout

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- React Hooks: `useState`, `useMemo`

## What I Learned

While building this project, I practiced working with React Hooks and filtering data in a React application.

I used `useState` to manage the search input and `useMemo` to memoize the filtered user list. This helps avoid unnecessary recalculations when the component re-renders.

The current version uses a local users list stored in `users.jsx`. In a real-world application, the same search logic could also be used with data fetched from a server or an external API.

## How the Search Works

The search input is normalized before filtering:

- uppercase and lowercase letters are treated the same
- spaces are ignored
- users can be found by typing a name, ID, or both

Example:

```text
Sofia 4888
Sofia4888
sofia 4888
```

All of these inputs can match the same user.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/antonina-kachusova/Smart-User-Search-REACT-UseMemo.git
cd Smart-User-Search-REACT-UseMemo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

## Available Scripts

```bash
npm run dev       # Start the development server
npm run build     # Build the project for production
npm run lint      # Run ESLint
npm run preview   # Preview the production build locally
```

## Project Structure

```text
Smart_User_Search_app_useMemo()/
├── demo/
│   └── demo.gif
├── public/
│   ├── normalize.css
│   └── skeleton.css
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── UserList_02.jsx
│   ├── index.css
│   ├── index.jsx
│   └── users.jsx
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Notes

`useMemo` is used for frontend optimization. It does not fetch data from a server. It only helps memoize the filtered result and recalculates it when the search value or user list changes.

This project currently uses local data, but the same filtering approach can be applied to data received from an API.
