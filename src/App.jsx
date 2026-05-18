import UserList_02 from './UserList_02';
import users from './users';
import './App.css';

function App() {
  return (
    <main className="app">
      <section className="search-card">
        <h1>Smart User Search</h1>

        <p className="app-description">
          Search users by name and ID from a local users list. Spaces are ignored,
          so you can type “Sofia4888” or “Sofia 4888”.
        </p>

        <UserList_02 users={users} />
      </section>
    </main>
  );
}

export default App;
