import { useMemo, useState } from 'react';

function UserList_02({ users }) {
  const [search, setSearch] = useState('');

  const normalizedSearch = search.trim().toLowerCase().replace(/\s/g, '');

  const filteredUsers = useMemo(() => {
    if (!normalizedSearch) {
      return users;
    }

    return users.filter(user => {
      const normalizedUserName = user.name.toLowerCase().replace(/\s/g, '');

      return normalizedUserName.includes(normalizedSearch);
    });
  }, [users, normalizedSearch]);

 const highlightMatch = userName => {
  const normalizedSearch = search.trim().toLowerCase().replace(/\s/g, '');

  if (!normalizedSearch) {
    return userName;
  }

  let searchIndex = 0;

  return userName.split('').map((char, index) => {
    if (char === ' ') {
      return char;
    }

    const currentSearchChar = normalizedSearch[searchIndex];

    if (
      currentSearchChar &&
      char.toLowerCase() === currentSearchChar
    ) {
      searchIndex++;

      return (
        <span className="matched-text" key={index}>
          {char}
        </span>
      );
    }

    return char;
  });
};

  return (
    <>
      <input
        value={search}
        onChange={event => setSearch(event.target.value)}
        placeholder="Search by name"
      />

      {filteredUsers.length > 0 ? (
        <ul>
          {filteredUsers.map(user => (
            <li key={user.id}>{highlightMatch(user.name)}</li>
          ))}
        </ul>
      ) : (
        <p className="error-message">No users found</p>
      )}
    </>
  );
}

export default UserList_02;