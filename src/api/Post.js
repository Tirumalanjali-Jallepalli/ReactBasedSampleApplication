import React, { useState } from 'react';
import '../ui/home/Home.css';

const Post = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [city, setCity] = useState('');
    const [responseMessage, setResponseMessage] = useState('');
    const [error, setError] = useState('');
    const [users, setUsers] = useState([]); 

    
    const handleSubmit = (e) => {
        e.preventDefault();

       
        if (!name || !email || !city) {
            alert("All fields are required!");
            return;
        }

        const newUser = {
            name: name,
            email: email,
            address: {
                city: city
            }
        };

        fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser), 
        })
            .then((response) => response.json()) 
            .then((data) => {
                setResponseMessage('User added successfully!');
            
                setUsers([...users, data]);
                setName(''); 
                setEmail('');
                setCity('');
            })
            .catch((error) => {
                console.error('Error:', error);
                setError('An error occurred while adding the user.');
            });
    };

    return (
        <div className="container">
            <h1>Add New User</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label className="inputlabels">Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label className="inputlabels">Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label className="inputlabels">City:</label>
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>
                <button type="submit">Submit</button>
            </form>

            {responseMessage && <p style={{ color: 'green' }}>{responseMessage}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

         
            <h2>Added Users</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        Name: {user.name}, Email: {user.email}, City: {user.address.city}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Post;
