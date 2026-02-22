import { useEffect, useState } from "react";

export default function Team({
    name,
    goalKeeperSkill,
    shirtColor,
    shortsColor,
    onShoot,
    isGameActive
}){


const [isDisabled, setIsDisabled] = useState(false);


useEffect(()=>{
    if (!isGameActive){
        setIsDisabled(true);
    }
}, [isGameActive]);


const handleShoot = () => {
    const power = Math.floor(Math.random()*10)+1;
    onShoot(power);
    handleDebounce();
};


const handleDebounce = () => {
    setIsDisabled(true);
    setTimeout(()=>{
        if(!isGameActive) {
            setIsDisabled(false);
        }
    }, 3000);
};


return (
    <>
        <div className="team">
            <div className="team-colors">
                <div className="shirt-color" style={{backgroundColor: shirtColor}}></div>

                <div className="shorts-color" style={{backgroundColor: shortsColor}}></div>
                <h2>{name}</h2>
                <p className="goalkeeper-skill">Portero: {goalKeeperSkill}</p>
                <button onClick={handleShoot}>TIRA</button>
            </div>
        </div>
    </>
);
}