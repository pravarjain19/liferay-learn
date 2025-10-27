import React from 'react';
import {useQuery} from '@tanstack/react-query';

// Fetch function
const fetchUsers = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

function App() {
    const {data, isPending, isError, error} = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
        staleTime : 30 *1000
    });

    if (isPending) return <p>Loading users...</p>;
    if (isError) return <p>Error: {error.message}</p>;

    return (
        <div>
            <h1>Users List</h1>
            <ul>
                {data.map(user => (
                    <li key={user.id}>
                        <strong>{user.name}</strong> ({user.email})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
