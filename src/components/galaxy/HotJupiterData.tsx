const HotJupiterData = () => {
    return (
        <>
            {/* <!-- TODO: navigate to id --> */}
            <div id="hot-jupiter" className="mb-4">
                <div className="text-lg font-bold mb-4">
                    <p>Planet Data</p>
                    <hr />
                </div>

                <section className="flex gap-3 mb-4">
                    {/* flex flex-col sm:flex-row md:flex-col xl:flex-row gap-0 sm:gap-3 md:gap-0 xl:gap-3 mb-4 */}
                    <div className="galaxy-table flex-1">
                        <p><span className="font-bold">Data: </span>Lorem ipsum</p>
                        <p><span className="font-bold">Data: </span>Lorem ipsum dolor sit amet.</p>
                        <p><span className="font-bold">Data: </span>Lorem ipsum</p>
                        <p><span className="font-bold">Data: </span>Lorem ipsum</p>
                    </div>
                    <div className="galaxy-table flex-1">
                        <p><span className="font-bold">Data: </span>Lorem ipsum</p>
                        <p><span className="font-bold">Data: </span>Lorem ipsum</p>
                        <p><span className="font-bold">Data: </span>Lorem ipsum</p>
                        <p><span className="font-bold">Data: </span>Lorem ipsum</p>
                    </div>
                </section>

                <img src="/planetHotJup.png" alt="Gray-toned gas giant with a lighter stripe throught the middle." className="border border-off-white size-50 float-left mr-4 my-2" />
                <p>
                    <a href="">This is a Link</a> Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Inventore adipisci obcaecati quas sit, aut porro, accusamus
                    nihil nobis autem officia quia. Nemo a eius facilis! Unde
                    beatae praesentium, adipisci voluptatibus expedita quis
                    reprehenderit porro vero dolorem blanditiis alias earum,
                    natus et dolorum dolor, hic explicabo sequi exercitationem
                    illo ipsam nam. Ducimus, ipsum tempora expedita tempore sit
                    commodi, libero necessitatibus, veritatis ratione optio
                    reiciendis.
                </p>
                <div className="clear-both" />
                <div className="size-comp float-right ml-4 my-2">
                    <img src="/compHotJup.png" alt="Hot Jupiter next to Jupiter" />
                    <p>Size comparison of Hot Jupiter with Jupiter</p>
                </div>
                <p>
                    At consequatur, autem recusandae et aspernatur
                    possimus ad, sint illo praesentium reiciendis quam iure
                    quae. Beatae omnis repellendus autem? Asperiores
                    reprehenderit, tempore temporibus at optio id iusto tenetur
                    ipsam expedita blanditiis aut, quod corrupti saepe nesciunt
                    sit!
                </p>
                <div className="clear-both" />
            </div>
        </>
    );
}

export default HotJupiterData