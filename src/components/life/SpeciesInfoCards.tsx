import AudioButton from "../AudioButton";
import FullScreenImg from "../FullScreenImg";
import type { ReactNode } from "react";

interface BuildCardProps {
    src?: string,
    alt?: string,
    size?: string,
    weight?: string,
    lifespan?: string,
    habitat?: string
}

export const SpeciesBuildCard = ({ src, alt, size, weight, lifespan, habitat }: BuildCardProps) => {
    return (
        <>
            <div
                className="relative flex flex-col sm:flex-row lg:block w-full lg:w-60 float-left text-sm bg-light-gray border border-font-secondary md:mr-4 mb-2"
            >
                <img src={src} alt={alt} className="object-cover h-40 opacity-80 sm:opacity-100 lg:h-fit" />
                <img src={src} alt={alt} className="absolute m-auto left-0 right-0 w-fit h-40 sm:hidden" />
                <div className="p-3">
                    {size && <p><span className="font-bold">Size: </span>{size}</p>}
                    {weight && <p><span className="font-bold">Weight: </span>{weight}</p>}
                    {lifespan && <p><span className="font-bold">Lifespan: </span>{lifespan}</p>}
                    {habitat && <p><span className="font-bold">Habitat: </span>{habitat}</p>}
                </div>
            </div>
        </>
    );
}

interface MapCardProps {
    src: string,
    alt: string,
    text?: any,
}

export const SpeciesMapCard = ({ src, alt, text }: MapCardProps) => {
    return (
        <>
            <div
                className="w-full md:w-80 float-right text-sm bg-light-gray border border-font-secondary p-3 md:ml-4 mb-2"
            >
                <div className="flex flex-col">
                    <FullScreenImg src={src} alt={alt} className="rounded-[100%] w-full max-w-75 m-auto aspect-[2/1]" />
                    <p className="text-center text-xs">Click to view in full screen</p>
                </div>
                <div className="pt-2">{text}</div>
            </div>
        </>
    );
}

interface HeaderProps {
    children: ReactNode,
    roman: string,
    ipa: string,
    audio?: string
}

export const SpeciesHeader = ({children, roman, ipa, audio}: HeaderProps) => {
    return (
        <>
            <div className="flex gap-3 flex-wrap">
                <span>{children}</span>
                <span className="naunohlo">{roman}</span>
                <div className="flex gap-1 w-min mt-0.5">
                    <span className="arial text-sm mt-0.5">[{ipa}]</span>
                    {/* TODO: audio path */}
                    {audio &&
                        <AudioButton file={audio} />
                    }
                </div>
            </div>
            <hr />
        </>
    )
}