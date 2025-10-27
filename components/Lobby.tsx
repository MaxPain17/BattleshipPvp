import React, { useState } from 'react';
import { GameMode } from '../types';

interface LobbyProps {
  onCreateGame: (playerName: string, maxPlayers: number, gameMode: GameMode) => void;
  onJoinGame: (gameId: string, playerName:string) => void;
}

const Lobby: React.FC<LobbyProps> = ({ onCreateGame, onJoinGame }) => {
  const [playerName, setPlayerName] = useState('');
  const [joinGameId, setJoinGameId] = useState('');
  const [error, setError] = useState('');
  const [maxPlayers, setMaxPlayers] = useState(2);
  const [gameMode, setGameMode] = useState<GameMode>('CLASSIC');

  const handleCreate = () => {
    if (!playerName.trim()) {
      setError('Player name cannot be empty.');
      return;
    }
    setError('');
    onCreateGame(playerName.trim(), maxPlayers, gameMode);
  };

  const handleJoin = () => {
    if (!playerName.trim() || !joinGameId.trim()) {
      setError('Both Game ID and Player Name are required to join.');
      return;
    }
    setError('');
    onJoinGame(joinGameId.trim(), playerName.trim());
  };
  
  const getGameModeDescription = () => {
      if (gameMode === 'TACTICAL') return "1v1 strategic combat. Sink the enemy Mothership to win using unique ship skills.";
      if (maxPlayers > 2) return "Score Attack: Ships are placed automatically. The player with the highest score wins!";
      return "Classic Mode: Place your ships and be the last one standing.";
  }
  
  const handlePlayerCountChange = (num: number) => {
      setMaxPlayers(num);
      if (num > 2) {
          setGameMode('SCORE_ATTACK');
      } else {
          // If we were on score attack and go back to 2, default to classic
          if (gameMode === 'SCORE_ATTACK') {
              setGameMode('CLASSIC');
          }
      }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4 fade-in">
      <div className="w-full max-w-md bg-slate-800 p-6 md:p-8 rounded-xl shadow-2xl space-y-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-center text-cyan-400 tracking-wider">
            GEMINI BATTLESHIP
          </h1>
          <p className="text-center text-slate-400 mt-2 text-lg">FLEET COMMAND</p>
        </div>

        {error && <p className="text-red-400 text-center bg-red-900/50 p-3 rounded-md">{error}</p>}
        
        <div className="space-y-4">
           <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Enter Your Name"
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition text-lg"
          />
        </div>

        <div className="space-y-6">
          <div className="bg-slate-700/50 p-4 rounded-lg">
            <h2 className="text-2xl font-semibold text-center text-white mb-4">Create a New Game</h2>
            <div className="mb-4">
              <label className="block text-center text-slate-300 mb-2">Number of Players:</label>
              <div className="flex justify-center gap-2">
                  {[2, 3, 4].map(num => (
                      <button
                          key={num}
                          onClick={() => handlePlayerCountChange(num)}
                          className={`px-4 py-2 rounded-md font-bold transition-colors w-16 ${maxPlayers === num ? 'bg-cyan-600 text-white' : 'bg-slate-600 hover:bg-slate-500'}`}
                      >
                          {num}
                      </button>
                  ))}
              </div>
            </div>
            {maxPlayers === 2 && (
                 <div className="mb-4">
                    <label className="block text-center text-slate-300 mb-2">Game Mode:</label>
                    <div className="flex justify-center gap-2">
                        <button onClick={() => setGameMode('CLASSIC')} className={`px-4 py-2 rounded-md font-bold transition-colors flex-1 ${gameMode === 'CLASSIC' ? 'bg-cyan-600 text-white' : 'bg-slate-600 hover:bg-slate-500'}`}>Classic</button>
                        <button onClick={() => setGameMode('TACTICAL')} className={`px-4 py-2 rounded-md font-bold transition-colors flex-1 ${gameMode === 'TACTICAL' ? 'bg-cyan-600 text-white' : 'bg-slate-600 hover:bg-slate-500'}`}>Tactical</button>
                    </div>
                 </div>
            )}
             <p className="text-center text-xs text-slate-400 mt-1 px-2 min-h-[40px] flex items-center justify-center">{getGameModeDescription()}</p>

            <button
              onClick={handleCreate}
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded-md transition-transform transform hover:scale-105 text-lg mt-4"
            >
              Create Game
            </button>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-600" />
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="bg-slate-800 px-2 text-slate-400">OR</span>
            </div>
          </div>

          <div className="bg-slate-700/50 p-4 rounded-lg space-y-4">
            <h2 className="text-2xl font-semibold text-center text-white">Join an Existing Game</h2>
            <input
              type="text"
              value={joinGameId}
              onChange={(e) => setJoinGameId(e.target.value)}
              placeholder="Enter Game ID"
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition text-lg"
            />
            <button
              onClick={handleJoin}
              className="w-full bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-md transition-transform transform hover:scale-105 text-lg"
            >
              Join Game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lobby;