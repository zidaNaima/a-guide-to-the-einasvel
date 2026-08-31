import { useState } from "react";
import HotJupiterData from "./HotJupiterData";
import GasGiantOneData from "./GasGiantOneData";

interface selectorProps {
    planet: string;
    size: string;
    position: string;
    isPadded?: boolean;
    zIndex?: string;
}

const bodySet = [
    { name: "Star", id: "star" },
    { name: "Hot Jupiter", id: "hot-jupiter" },
    { name: "Mk&deg;mih' oh", id: "mkmihoh" },
    { name: "Rocky", id: "rocky" },
    { name: "Asteroid Belt", id: "asteroid-belt" },
    { name: "Gas Giant One", id: "gas-giant-one" },
];

const SolarSystemDataHalf = () => {
    const params = new URLSearchParams(window.location.search);
    const [activePlanet, setActivePlanet] = useState(params.get('body') || "hot-jupiter");
    
    const handleClick = (planet: string) => {
        setActivePlanet(planet);
        const url = new URL(window.location.href);
        url.searchParams.set('body', planet);
        window.history.pushState({}, '', url.toString());
    }

    // catch invalid bodies
    if (!bodySet.find(p => p.id === activePlanet)) handleClick("hot-jupiter");
    
    const PlanetSelector = ({ planet, size, position, isPadded }: selectorProps) => {
        return (
            <button onClick={() => handleClick(planet)} className={`group absolute rounded-full ${size} cursor-pointer ${position} ${isPadded && "px-[1%] -mx-[1%] py-[4%] -my-[4%]"}`}>
                <div className={`w-full p-0.25 aspect-square rounded-full ${isPadded ? "group-hover:shadow-[0_0_11px_4px_rgba(253,248,241,1)]" : "group-hover:shadow-[0_0_15px_0_rgba(253,248,241,1)]"} group-hover:inset-shadow-[0_0_5px_0_rgba(253,248,241,1)] ${activePlanet === planet && "!shadow-[0_0_0_2px_rgba(253,248,241,1)]"}`} />
            </button>
        )
    }

    const OrbitSelector = ({ planet, size, position, zIndex }: selectorProps) => {
        return (
            <div onClick={() => handleClick(planet)} className={`absolute rounded-[100%] cursor-pointer shadow-white hover:shadow-[0_0_8px_0_rgba(253,248,241,1)] hover:inset-shadow-[0_0_8px_0_rgba(253,248,241,1)] ${size} ${position} ${activePlanet === planet && "border-2 border-off-white"} ${zIndex}`} >
                <div className="inner-circle" onClick={() => { }}></div>
            </div>
        )
    }

    const AsteroidBeltSection = ({ position }: { position: string }) => {
        return (
            <div className={`z-1 absolute top-0 -left-2 rounded-r-[100%] w-1 aspect-[1/10] sm:aspect-[1/15] md:aspect-[1/10] lg:aspect-[1/15] cursor-pointer group-hover:shadow-[0_0_15px_2px_rgba(253,248,241,0.75)] group-hover:bg-off-white/25  ${activePlanet === "asteroid-belt" && "border-r-2 border-off-white"} ${position}`} />
        )
    }

    return (
        <>
            {/* buttons that overlay solar system image to the left */}
            <div className="absolute aspect-square left-0 top-0 md:bottom-0 w-full md:w-[40%] md:my-auto">
                <div className="w-full h-full relative">
                    <OrbitSelector planet="star" size="w-[2.25%] h-[2.25%]" position="left-[48.75%] mt-[7%] md:mt-[-9.5%]" zIndex="z-2" />
                    <OrbitSelector planet="hot-jupiter" size="w-[19%] h-[8.5%]" position="left-[40.25%] mt-[3.75%] md:mt-[-12.75%]" zIndex="z-1" />
                    <OrbitSelector planet="mkmihoh" size="w-[13.5%] h-[5%]" position="left-[43.25%] mt-[30.75%] md:mt-[14%]" zIndex="z-4" />
                    <OrbitSelector planet="rocky" size="w-[24.75%] h-[9%]" position="left-[37.5%] mt-[28.75%] md:mt-[12.25%]" zIndex="z-3" />
                    <OrbitSelector planet="asteroid-belt" size="w-[47.75%] h-[17%]" position="left-[26%] mt-[24.75%] md:mt-[8%]" zIndex="z-2" />
                    <OrbitSelector planet="gas-giant-one" size="w-[94%] h-[33.5%]" position="left-[3%] mt-[16.5%] md:mt-[0]" zIndex="z-1" />
                </div>
            </div>

            <div className="flex flex-col h-full">
                <div
                    className="font-serif text-4xl sm:text-7xl md:text-4xl lg:text-7xl uppercase mb-4 text-center"
                >
                    <>{bodySet.find(({name}) => name === activePlanet)}</>
                </div>

                <div className="overflow-y-auto pr-4">
                    <section className="relative mb-4">
                        <img src="/solarSystemPlanets.png" alt="Fourteen main planetary bodies of a solar system shown with various designs and sizes." className="w-full object-cover" />

                        <div className="absolute top-0 w-full">
                            <PlanetSelector planet="star" size="w-[58%]" position="left-[-50%] mt-[-2%]" />
                            <PlanetSelector planet="hot-jupiter" size="w-[8.5%]" position="left-[10.2%] mt-[23%]" />
                            <PlanetSelector planet="mkmihoh" size="w-[3.2%]" position="left-[20.9%] mt-[22.75%]" isPadded />
                            <PlanetSelector planet="rocky" size="w-[3.2%]" position="z-2 left-[24.4%] mt-[22.75%]" isPadded />

                            {/* asteroid belt is unique in shape */}
                            <button
                                onClick={() => handleClick("asteroid-belt")}
                                className="z-1 w-[4%] left-[26.5%] aspect-[1/14] group relative"
                            >
                                <AsteroidBeltSection position="-rotate-20 -ml-[5%]" />
                                <AsteroidBeltSection position="-rotate-12 mt-[200%] ml-[52%]" />
                                <AsteroidBeltSection position="-rotate-3 mt-[400%] ml-[80%]" />
                                <AsteroidBeltSection position="mt-[600%] ml-[85%]" />
                                <AsteroidBeltSection position="rotate-8 mt-[800%] ml-[70%]" />
                                <AsteroidBeltSection position="rotate-15 mt-[1000%] ml-[30%]" />
                                <AsteroidBeltSection position="rotate-20 mt-[1100%]" />
                            </button>

                            <PlanetSelector planet="gas-giant-one" size="w-[12.5%]" position="left-[32.75%] mt-[21.25%]" />
                        </div>
                    </section>

                    {activePlanet === "hot-jupiter" && <HotJupiterData />}
                    {activePlanet === "gas-giant-one" && <GasGiantOneData />}
                </div>
            </div>
        </>
    )
}

export default SolarSystemDataHalf