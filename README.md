# 📰 Post Dash

A modern, responsive dashboard designed to fetch and display community posts. This project focuses on efficient data handling, reactive searching, and elegant UI transitions.

## ✨ Features

- **Real-time API Integration**: Fetches 100 posts from the JSONPlaceholder API using the `useEffect` hook with robust error handling.
- **Controlled Component Search**: I opted for a **Controlled Component** approach for the search functionality. This ensures the UI stays perfectly in sync with the state, providing a "smooth as butter" live search experience as you type.
- **Immutable Sorting**: Features a toggle to sort posts by ID (Newest vs. Oldest). This implementation utilizes the `.slice().sort()` pattern to ensure the original state remains immutable.
- **Interactive UI**: Built with Tailwind CSS, featuring staggered hover animations and a responsive grid layout.
- **Loading & Error States**: Comprehensive UI feedback during the data-fetching lifecycle.

## 🛠️ Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **JSONPlaceholder API**

## 💡 Key Learnings

- **State vs. Refs**: Practiced both `useRef` (uncontrolled) and `useState` (controlled) for searching, ultimately choosing state for better UX.
- **Immutability**: Mastering the "Shallow Copy" rule in JavaScript to prevent direct mutation of React state.
- **Component Composition**: Abstracting logic into a reusable `PostCard` component.
