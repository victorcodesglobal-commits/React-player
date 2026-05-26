import React from 'react';
import Player from './Player';
import players from './players';

function PlayersList() {
  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: '20px'
  };

  return (
    <div style={containerStyle}>
      {players.map((player, index) => (
        // Using the spread operator to pass attributes, along with a unique key
        <Player key={index} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;