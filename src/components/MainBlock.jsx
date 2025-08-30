import React, {useContext} from 'react';
import Home from "./Home.jsx";
import AboutMe from "./AboutMe.jsx";
import StarWars from "./StarWars.jsx";
import {Routes} from "react-router";
import {Route} from "react-router/internal/react-server-client";
import {navItems} from "../utils/constants.js";
import Contact from "./Contact.jsx";
import {HeroContext} from "../utils/useContext.js";


const MainBlock = () => {
    const {hero} = useContext(HeroContext);
    return(
        <Routes>
            {
                ['/', `${navItems[0].route}/:heroId`,`${navItems[0].route}`].map(p =>
                    <Route key={p} path={p} element={
                        <Home/>}></Route>
                )
            }

            <Route path={`${navItems[1].route}/:heroId`} element={<AboutMe/>}></Route>
            <Route path={`${navItems[2].route}/:heroId`} element={<StarWars/>}></Route>
            <Route path={`${navItems[3].route}/:heroId`} element={<Contact/>}></Route>
            <Route path={'*'} element={<h1>ERROR!</h1>}></Route>
        </Routes>
    )

};

export default MainBlock;