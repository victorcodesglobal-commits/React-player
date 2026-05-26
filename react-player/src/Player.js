import React from 'react';
import Card from 'react-bootstrap/Card';

// Destructuring the attributes directly in the function parameters
function Player({ name, team, nationality, jerseyNumber, age, imageUrl }) {
  // Inline CSS created as an object
  const cardStyle = {
    width: '18rem',
    margin: '15px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    display: 'inline-block'
  };

  const textStyle = {
    color: '#555',
    fontSize: '0.95rem'
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={imageUrl} alt={name} style={{ height: '250px', objectFit: 'cover', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }} />
      <Card.Body>
        <Card.Title style={{ fontWeight: 'bold', color: '#111' }}>{name}</Card.Title>
        <Card.Text style={textStyle}>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age} years old
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

// Setting up default props in case data is missing
Player.defaultProps = {
  name: "Unknown Player",
  team: "Free Agent",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/400x250?text=No+Image+Available"
};

export default Player;