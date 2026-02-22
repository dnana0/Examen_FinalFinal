import { useEffect, useState } from "react";
import Team from "./Team";
import "../styles/Match.css";



const teamA = {
    name: "Celta",
    goalKeeperSkill: 7,
    shirtColor: "#66a5d6",
    shortsColor: "#ffffff"
};

const teamB= {
    name: "Pontevedra",
    goalKeeperSkill: 6,
    shirtColor: "#870e4b",
    shortsColor: "#143580"
};


export default function partido(){
    const [teamAScore, setTeamAScore] = useState(0);
    const [teamBScore, setTeamBScore] = useState(0);
    const [timeRemaining, setTimeRemaining] = useState(30);
    const [gameState, setGameState] = useState("starting");


    useEffect(() =>{

        let timer = null;

        if (gameState === "running"){
            timer = setInterval(()=>{
                setTimeRemaining((prev)=>{
                    if (prev <= 1){
                        setGameState("finished");
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return () => {
            if (timer) clearInterval(timer);
        };
    }, [gameState]);


    const handleStartGame = () => {
        setGameState("running");
    };


    const handleTeamAShoot = (power) => {
        if (power > teamB.goalKeeperSkill){
            setTeamAScore((prev) =>  prev + 1);
        }
    };


    const handleTeamBShoot = (power) => {
        if (power > teamA.goalKeeperSkill){
            setTeamBScore((prev) =>  prev + 1);
        }
    };


    const getWinner = () => {
        if (teamAScore > teamBScore) return teamB.name;
        if (teamBScore > teamAScore) return teamA.name;
        return "Empate";
    };


    const isGameActive = gameState === "running";


    return (
    <div className="match-container">
      <h1>Simulador de Partido de Fútbol</h1>

      <div className="scoreboard">
        <div className="score-team">
          <h3>{teamA.name}</h3>
          <div className="score">{teamAScore}</div>
        </div>

        <div className="time-display">
          <div className="time">{timeRemaining}s</div>
          <div className="game-status">
            {gameState === "starting" && "Listo para empezar"}
            {gameState === "running" && "En juego"}
            {gameState === "finished" && "Partido finalizado"}
          </div>
        </div>

        <div className="score-team">
          <h3>{teamB.name}</h3>
          <div className="score">{teamBScore}</div>
        </div>
      </div>

      {gameState === "starting" && (
        <div className="controls">
          <button className="btn btn-primary" onClick={handleStartGame}>
            Iniciar Partido
          </button>
        </div>
      )}

      {gameState !== "starting" && (
        <div className="teams-container">
          <Team
            name={teamA.name}
            goalKeeperSkill={teamA.goalKeeperSkill}
            shirtColor={teamA.shirtColor}
            shortsColor={teamA.shortsColor}
            onShoot={handleTeamAShoot}
            isGameActive={isGameActive}
          />
          <Team
            name={teamB.name}
            goalKeeperSkill={teamB.goalKeeperSkill}
            shirtColor={teamB.shirtColor}
            shortsColor={teamB.shortsColor}
            onShoot={handleTeamBShoot}
            isGameActive={isGameActive}
          />
        </div>
      )}

      {gameState === "finished" && (
        <div className="winner-display">
          <h2>🏆 Ganador 🏆</h2>
          <p className="winner-name">{getWinner()}</p>
        </div>
      )}
    </div>
    );

}