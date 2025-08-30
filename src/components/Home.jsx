import React, {useContext, useEffect} from 'react';
import Hero from "./Hero.jsx";
import DreamTeam from "./DreamTeam.jsx";
import FarGalaxy from "./FarGalaxy.jsx";
import {useParams} from "react-router";
import {HeroContext} from "../utils/useContext.js";


const Home = () => {
    const {heroId} = useParams();
    const {setHero} = useContext(HeroContext);

    useEffect(() =>{
        if(heroId){
            setHero(heroId);
        } else {
            setHero("luke")
        }
        }, [heroId]);

    return (
        <div>
        <main className="clearfix">
            <Hero />
            <DreamTeam />
            <FarGalaxy/>
        </main>

</div>
    );
};

export default Home;