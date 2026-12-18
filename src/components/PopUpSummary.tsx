interface PopUpProps {
    text: string,
    href: string,
    summary: string,
    src?: string,
}

// Note: make sure the parent is styled inline if breaks occur
export const PopUpSummary = ({ text, summary, href, src }: PopUpProps) => {
    return (
        <>
            <div className="inline relative w-full">
                <a href={href} className="peer">{text}</a>
                <div className="hidden peer-hover:flex flex-col justify-end absolute right-0 left-0 w-60 -top-32 h-30 z-2">
                    <div className="w-full max-h-30 h-min bg-light-gray text-font-secondary text-sm p-2 shadow-md shadow-shadow">
                        {src && <img src={src} alt="" className="float-left size-20 object-cover pr-2" />}
                        <p className="overflow-hidden text-ellipsis line-clamp-5">{summary}</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export const DauhlSummary = () => {
    return (
        <PopUpSummary
            src="/map.png"
            text={`Dtauhlsaumik!`}
            href="TODO"
            summary={`A continent located on the northern pole of Mk!mih' o`}
        />
    )
}
