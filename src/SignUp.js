import React, { useState } from 'react';

function SignUp() {
  // Sample contacts for the left panel
  const contacts = [
    { id: 1, name: 'Ali Khan', email: 'ali@example.com', role: 'Frontend Dev' },
    { id: 2, name: 'Sara Ahmed', email: 'sara@example.com', role: 'UI/UX Designer' },
    { id: 3, name: 'Usman Tariq', email: 'usman@example.com', role: 'Backend Dev' },
    { id: 4, name: 'Ayesha Malik', email: 'ayesha@example.com', role: 'Project Manager' },
  ];

  // State for interactive contact selection, form inputs, and message display
  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleShowMessage = (e) => {
    e.preventDefault();
    if (!name || !email) {
      setMessage('Please enter your Name and Email first!');
    } else {
      setMessage(`Welcome, ${name}! Sign-up successful for ${email}.`);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '30px', padding: '20px', fontFamily: 'Arial' }}>
      {/* Left Side: Contact Names List */}
      <div style={{ width: '35%', border: '1px solid #ccc', borderRadius: '8px', padding: '15px' }}>
        <h3>Contacts</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {contacts.map((contact) => (
            <li
              key={contact.id}
              onClick={() => setSelectedContact(contact)}
              style={{
                padding: '10px',
                marginBottom: '8px',
                cursor: 'pointer',
                borderRadius: '5px',
                backgroundColor: selectedContact.id === contact.id ? '#007bff' : '#f4f4f4',
                color: selectedContact.id === contact.id ? '#fff' : '#000',
              }}
            >
              {contact.name}
            </li>
          ))}
        </ul>

        {/* Interactive Contact Details Box */}
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#eef', borderRadius: '5px' }}>
          <strong>Selected Contact Info:</strong>
          <p style={{ margin: '5px 0' }}>Name: {selectedContact.name}</p>
          <p style={{ margin: '5px 0' }}>Email: {selectedContact.email}</p>
          <p style={{ margin: '0' }}>Role: {selectedContact.role}</p>
        </div>
      </div>

      {/* Right Side: Sign-Up Form */}
      <div style={{ width: '65%', border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h2>Sign Up</h2>
        <form onSubmit={handleShowMessage}>
          <div style={{ marginBottom: '12px' }}>
            <label>Full Name:</label><br />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              style={{ width: '95%', padding: '8px', marginTop: '5px' }}
            />
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label>Email:</label><br />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{ width: '95%', padding: '8px', marginTop: '5px' }}
            />
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label>Password:</label><br />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              style={{ width: '95%', padding: '8px', marginTop: '5px' }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            Sign Up & Display Message
          </button>
        </form>

        {/* Displayed Message */}
        {message && (
          <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '5px' }}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default SignUp;
