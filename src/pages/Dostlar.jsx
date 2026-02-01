import React from 'react'
import Johongir from "../assets/Johongir.png";
import Izzat from "../assets/Izzat.png";
import Abdurahmon from "../assets/Abdurahmon.png";
import Mirjalol from "../assets/Mirjalol.png";
import Nurdavlet from "../assets/Nurdavlet.png";
import Fazliddin from "../assets/Fazliddin.png";
import Xafiz from "../assets/Xafiz1.png";
import Otabek from "../assets/Otabek.png";
import Abdujabbor from "../assets/Abdujabbor.png";
import Muhammad from "../assets/Muhammad.png";



const Dostlar = () => {
    return (
        <>
            <div className="page">
                <h1>Brothers</h1>

                <div className='dostlarsss'>
                    <span>
                        <img className='students__img' src={Johongir} alt="dost rasmi" />
                        <h1 className='dost__title'>Johongir aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Izzat} alt="dost rasmi" />
                        <h1 className='dost__title'>Izzat aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Abdurahmon} alt="dost rasmi" />
                        <h1 className='dost__title'>Abdurahmon aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Mirjalol} alt="dost rasmi" />
                        <h1 className='dost__title'>Mirjalol aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Nurdavlet} alt="dost rasmi" />
                        <h1 className='dost__title'>Nurdavlet aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Fazliddin} alt="dost rasmi" />
                        <h1 className='dost__title'>Fazliddin aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Xafiz} alt="dost rasmi" />
                        <h1 className='dost__title'>Xafiz aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Otabek} alt="dost rasmi" />
                        <h1 className='dost__title'>Otabek aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Abdujabbor} alt="dost rasmi" />
                        <h1 className='dost__title'>Abdujabbor aka</h1>
                    </span>
                    <span>
                        <img className='students__img' src={Muhammad} alt="dost rasmi" />
                        <h1 className='dost__title'>Muhammad uka</h1>
                    </span>
                </div>
            </div>
        </>
    )
}

export default Dostlar  