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
    { name: "Mk!mih' o", id: "mk!mih'o" },
    { name: "Rocky", id: "rocky" },
    { name: "Asteroid Belt", id: "asteroid-belt" },
    { name: "Gas Giant One", id: "gas-giant-one" },
];

const SolarSystemDataHalf = () => {
    const params = new URLSearchParams(window.location.search);
    const [activeId, setActiveId] = useState(params.get('body') || "hot-jupiter");
    const activeName = (bodySet.find(planet => planet.id === activeId) || bodySet[1]).name
    
    const handleClick = (planet: string) => {
        setActiveId(planet);
        const url = new URL(window.location.href);
        url.searchParams.set('body', planet);
        window.history.pushState({}, '', url.toString());
    }

    // catch invalid bodies
    if (!bodySet.find(p => p.id === activeId)) handleClick("hot-jupiter");
    
    const PlanetSelector = ({ planet, size, position, isPadded }: selectorProps) => {
        return (
            <button onClick={() => handleClick(planet)} className={`group absolute rounded-full ${size} cursor-pointer ${position} ${isPadded && "px-[1%] -mx-[1%] py-[4%] -my-[4%]"}`}>
                <div className={`w-full p-0.25 aspect-square rounded-full ${isPadded ? "group-hover:shadow-[0_0_11px_4px_rgba(253,248,241,1)]" : "group-hover:shadow-[0_0_15px_0_rgba(253,248,241,1)]"} group-hover:inset-shadow-[0_0_5px_0_rgba(253,248,241,1)] ${activeId === planet && "!shadow-[0_0_0_2px_rgba(253,248,241,1)]"}`} />
            </button>
        )
    }

    const OrbitSelector = ({ planet, size, position, zIndex }: selectorProps) => {
        return (
            <div onClick={() => handleClick(planet)} className={`absolute rounded-[100%] cursor-pointer shadow-white hover:shadow-[0_0_8px_0_rgba(253,248,241,1)] hover:inset-shadow-[0_0_8px_0_rgba(253,248,241,1)] ${size} ${position} ${activeId === planet && "border-2 border-off-white"} ${zIndex}`} >
                <div className="inner-circle" onClick={() => { }}></div>
            </div>
        )
    }

    const AsteroidBeltSection = ({ position }: { position: string }) => {
        return (
            <div className={`z-1 absolute top-0 -left-2 rounded-r-[100%] w-1 aspect-[1/10] sm:aspect-[1/15] md:aspect-[1/10] lg:aspect-[1/15] cursor-pointer group-hover:shadow-[0_0_15px_2px_rgba(253,248,241,0.75)] group-hover:bg-off-white/25  ${activeId === "asteroid-belt" && "border-r-2 border-off-white"} ${position}`} />
        )
    }

    return (
        <>
            {/* buttons that overlay solar system image to the left */}
            <div className="absolute aspect-square left-0 top-0 md:bottom-0 w-full md:w-[40%] md:my-auto">
                <div className="w-full h-full relative">
                    <OrbitSelector planet="star" size="size-[1.5%] md:size-[2.25%]" position="left-[49.2%] mt-[5.5%] md:left-[48.75%] md:mt-[-9.5%]" zIndex="z-2" />
                    <OrbitSelector planet="hot-jupiter" size="w-[14.2%] h-[6.5%] md:w-[19%] md:h-[8.5%]" position="left-[43%] mt-[3%] md:left-[40.25%] md:mt-[-12.75%]" zIndex="z-1" />
                    <OrbitSelector planet="mk!mih'o" size="w-[10%] h-[3.75%] md:w-[13.5%] md:h-[5%]" position="left-[45%] mt-[23.1%] md:left-[43.25%] md:mt-[14%]" zIndex="z-4" />
                    <OrbitSelector planet="rocky" size="w-[18.75%] h-[7%] md:w-[24.75%] md:h-[9%]" position="left-[40.75%] mt-[21.5%] md:left-[37.5%] md:mt-[12.25%]" zIndex="z-3" />
                    <OrbitSelector planet="asteroid-belt" size="w-[36%] h-[13%] md:w-[47.75%] md:h-[17%]" position="left-[32%] mt-[18.5%] md:left-[26%] md:mt-[8%]" zIndex="z-2" />
                    <OrbitSelector planet="gas-giant-one" size="w-[70.5%] h-[25%] md:w-[94%] md:h-[33.5%]" position="left-[14.75%] mt-[12.5%] md:left-[3%] md:mt-[0]" zIndex="z-1" />
                </div>
            </div>

            <div className="flex flex-col h-full">
                <div className="overflow-y-auto pr-4">
                    <section className="relative mb-2">
                        <img src="/solarSystemPlanets.png" alt="Fourteen main planetary bodies of a solar system shown with various designs and sizes." className="w-full object-cover" />

                        <div className="absolute top-0 w-full">
                            <PlanetSelector planet="star" size="w-[58%]" position="left-[-50%] mt-[-7%]" />
                            <PlanetSelector planet="hot-jupiter" size="w-[8.5%]" position="left-[10.9%] mt-[18.3%]" />
                            <PlanetSelector planet="mk!mih'o" size="w-[3.2%]" position="left-[21.4%] mt-[18.1%]" isPadded />
                            <PlanetSelector planet="rocky" size="w-[3.2%]" position="z-2 left-[25%] mt-[18.2%]" isPadded />

                            {/* asteroid belt is unique in shape */}
                            <button
                                onClick={() => handleClick("asteroid-belt")}
                                className="z-1 w-[4%] left-[28.2%] mt-[1%] rotate-1 aspect-[1/14] group relative"
                            >
                                <AsteroidBeltSection position="-rotate-16 ml-[12%]" />
                                <AsteroidBeltSection position="-rotate-10 mt-[180%] ml-[50%]" />
                                <AsteroidBeltSection position="-rotate-3 mt-[350%] ml-[70%]" />
                                <AsteroidBeltSection position="mt-[520%] ml-[75%]" />
                                <AsteroidBeltSection position="rotate-7 mt-[700%] ml-[63%]" />
                                <AsteroidBeltSection position="rotate-12 mt-[880%] ml-[33%]" />
                            </button>

                            <PlanetSelector planet="gas-giant-one" size="w-[12.5%]" position="left-[34.5%] mt-[16.6%]" />
                        </div>
                    </section>

                    <div className="p-4 font-serif text-4xl sm:text-7xl md:text-4xl lg:text-7xl uppercase text-center">
                        <>{activeName}</>
                    </div>

                    {activeId === "hot-jupiter" && <HotJupiterData />}
                    {activeId === "gas-giant-one" && <GasGiantOneData />}
                </div>
            </div>
        </>
    )
}

export default SolarSystemDataHalf