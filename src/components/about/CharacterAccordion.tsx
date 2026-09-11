import { useEffect, type ReactElement } from "react";
import Carousel from "../Carousel";
import Tag from "../Tag";
import { Chrysaora } from "../Constants";

interface CardProps {
    bg: string,
    stripV: string,
    stripH: string,
    name: string,
    bday: string,
    zodiac: string,
    type: string,
    prns: string,
    hgt: string,
    race: string,
    trait: string,
    phrase: string,
    carousel: ReactElement,
    summary: ReactElement,
    relations: ReactElement,
    moreInfo: string,
    meta: string,
    seeMore: ReactElement
    startsActive?: boolean,
}

const CharacterCard = ({ bg, stripV, stripH, name, bday, zodiac, type, prns, hgt, race, trait, phrase, carousel, summary, relations, moreInfo, meta, seeMore, startsActive }: CardProps) => {
    return (
        <div className={`acc-item ${startsActive && "active"}`}>
            <section className="acc-name">
                <img src={stripV} className="hidden lg:block" alt="" /><p>{name.split(" ")[0]}</p>
                <img src={stripH} className="lg:hidden" alt="" /><p>{name.split(" ")[0]}</p>
            </section>
            <section className="acc-slide">
                <img src={bg} className="acc-bg" alt="" />
                <div className="acc-content underline-link link-on-light lg:flex gap-4 justify-between">
                    <section className="lg:w-min">
                        <div className="flex flex-col sm:flex-row gap-4 justify-between">
                            <section className="sm:float-left sm:mr-4 lg:mr-0 lg:float-none flex flex-col self-center">
                                <div className="mb-4 font-lg border-y border-font-secondary py-1 mt-2">
                                    <p><span className="font-bold">Name: </span>{name}</p>
                                    <p><span className="font-bold">Birthday: </span>{bday}</p>
                                </div>
                                {carousel}
                            </section>
                            <section className="lg:w-80">
                                <div className="mb-4">{summary}</div>
                                <div className="border-y border-font-secondary py-1">{relations}</div>
                            </section>
                        </div>
                        <div className="flex flex-wrap gap-3 my-3.5">
                            <Tag content={zodiac} color="red" />
                            <Tag content={type} color="green" />
                            <Tag content={prns} color="yellow" />
                            <Tag content={hgt} color="blue" />
                            <Tag content={race} color="gray" />
                            <Tag content={trait} color="teal" />
                            <Tag content={phrase} color="orange" />
                        </div>
                    </section>

                    <section className="mt-4 lg:mt-0 lg:w-120 flex flex-col gap-4">
                        <p>{moreInfo}</p>
                        <p className="border-y py-1">{meta}</p>
                        <p><span className="font-bold">Want to see more of them?</span> {seeMore}</p>
                    </section>
                </div>
            </section >
        </div >
    )
}

const CharacterAccordion = () => {
    let isAnimating = false;

    useEffect(() => {
        const accItems = document.querySelectorAll(".acc-item");
        accItems.forEach((item, index) => {
            item.addEventListener("click", () => {
                if (isAnimating) return;
                isAnimating = true;
                for (let i = 0; i < accItems.length; i++) {
                    if (i !== index)
                        accItems[i].classList.remove("active");
                    else
                        accItems[i].classList.add("active");
                }
                // wait for length of animation duration
                setTimeout(function () {
                    isAnimating = false;
                }, 800);
            });
        });
    }, []);

    return (
        <div id="char-accordion">
            <CharacterCard
                name="Eleanor Delia Balan"
                bg="/eleanor.png"
                stripV="/stripVEl.png"
                stripH="/stripHEl.png"
                bday="August 20 (age 8)"
                zodiac="Leo"
                type="ENFP-A"
                prns="She/Her"
                hgt="4ft 2in"
                race="Romanian/American"
                trait="Bug collector"
                phrase={`"Where on earth did you get this puppy??"`}
                relations={<>
                    <p className="font-bold">How she sees...</p>
                    <p><span className="font-bold">Maukkohd: </span>Mother (Adopter)</p>
                    <p><span className="font-bold">Hubert: </span>Acquaintances</p>
                    <p><span className="font-bold">Tobias: </span>Acquaintances</p>
                </>}
                carousel={<Carousel uniqueId="c-eleanor" images={[
                    { "src": "/eleanor.png", "alt": "Character sheet for a young girl. She is sunburnt with dirty overalls and messy blonde hair and holds a large stick." },
                    { "src": "/livingRoom.png", "alt": "Drawing of two characters (Hubert and Tobias) sitting on a couch in their living room while a young girl (Eleanor) marches through the front door, soaked and carrying a large stick." },
                    { "src": "/kitchen.png", "alt": "Drawing of a young girl (Eleanor) standing in the kitchen doorway out of sight of a human adult (Maukkohd) washing dishes." }
                ]} />}
                summary={<p>The leader of the neighborhood kids' "Forest exporation and animal rescue squad" (the FEARS), she spends most of her time outside climbing trees and making mud puddles bigger. She's an optimistic kid and an assertive leader with good instincts and loyalty; She's only hot headed at times&mdash;such as bedtime.</p>}
                moreInfo="Knowing your mother only through the stories of others and a couple acrylic paintings of fairies isn't what any kid wants, but Eleanor tries hard to make it seem like it doesn't bother her. She likes her family now and doesn't see them as all too different from others."
                meta="Eleanor started as the humanized version of the Oele'in E/hl/aunoh. She is translated more leniently than Maukkohd, as I mainly focused on making her an outdoorsy and adventurous character. I enjoy making characters this way, as it helps to discover their personalities. Her forehead needs to be darker than her face? She must be sunburnt from being outside all day and careless for not wearing sunscreen!"
                seeMore={<p>Like the others, you can find more drawing on my Instagram <Chrysaora/>, and I have more content for her planned in the future, although there's no timeline for when that will come out.</p>}
            />

            <CharacterCard
                name="Tobias James Aundry"
                bg="/tobias.png"
                stripV="/stripVToby.png"
                stripH="/stripHToby.png"
                bday="April 17th (age 20)"
                zodiac="Aries"
                type="INFJ-T"
                prns="He/It"
                hgt="5ft 8in"
                race="Mongolian/African American"
                trait="Horse fanatic"
                phrase={`"PLEASE tell me that's fake blood."`}
                relations={<>
                    <p className="font-bold">How he sees...</p>
                    <p><span className="font-bold">Eleanor: </span>Acquaintances</p>
                    <p><span className="font-bold">Hubert: </span>Fixation</p>
                    <p><span className="font-bold">Maukkohd: </span>Acquaintances</p>
                </>}
                carousel={<Carousel uniqueId="c-tobias" images={[
                    { "src": "/tobias.png", "alt": "Character collage of a man with tan skin, no arms, a facial wound exposing teeth, and dirty, matted hair." },
                    {
                        "src": "/tobiasWalk.gif", "alt": "Grainy animation of a man with scrap-parts prosthetic arms wearing only jeans walking slowly with a slouch."
                    }
                ]} />}
                summary={<p>Many things can be said about Tobias, and if they're not from Hubert or Maukkohd, they're all negative. He's a rude, pessimistic misanthrope with a terrible slouch and even worse temper tantrums. He also may or may not be a serial killer; One that's not widely known due to a morally questionable agreement with the Chief of Police.</p>}
                moreInfo="As outcasts, the relationships between him, Hubert, and Maukkohd are simply &quot;complicated&quot;. They all end up getting along because in the end, none of them want to change. Despite his (many) flaws, Hubert and Maukkohd also know him to be a good listener and&mdash;despite a pollen allergy&mdash;fond of flowers; When nobody's looking, of course."
                meta="My first fully fleshed out character. I made him near the start of highschool, and every edgy highschooler just has to have one character with part of their face burnt or teeth exposed. I'm still quite fond of him and enjoy exploring the more complex sides of his character through poetry."
                seeMore={<p>There's more drawings of him in posts and in the highlights section of my Instagram <Chrysaora />. I hope to write a comic including him in it one day, but I have no timeline for this yet.</p>}
            />

            <CharacterCard
                startsActive
                name="Maukkohd (Mau) Eihoru"
                bg="/maukkohdHead.png"
                stripV="/stripVMauk.png"
                stripH="/stripHMauk.png"
                bday="March 24th (age 26)"
                zodiac="Aries"
                type="ESTJ-A"
                prns="Any pronouns"
                hgt="6ft 4in"
                race="Indian/Kenyan/Lebanese"
                trait="Blue enjoyer"
                phrase={`"Are you eating a RAW potato?!"`}
                relations={<>
                    <p className="font-bold">How she sees...</p>
                    <p><span className="font-bold">Eleanor: </span>Daughter (Adopted)</p>
                    <p><span className="font-bold">Hubert: </span>Close friends</p>
                    <p><span className="font-bold">Tobias: </span>Acquaintances</p>
                </>}
                carousel={<Carousel uniqueId="c-mau" images={[
                    { "src": "/maukkohdHead.png", "alt": "Collage of a woman with dark skin, wide eyes, and blue locs, facial hair, and makeup." },
                    { "src": "/maukkohd.png", "alt": "Collage of Maukkohd facing in various directions." }
                ]} />}
                summary={<>
                    <p className="mb-4">
                        She uses the same lipstick to draw on her eyebrows as she does to do her lips. Why? "So the colors match, of course."
                    </p>
                    <p>
                        An aspiring mechanic taking night classes at community college while working constuction. Luckily, even after their highschool sweetheart died, they've still got a bit to remember her by; The paintings in their house and, more importantly, her daughter Eleanor.
                    </p>
                </>}
                moreInfo={`Quite the interesting character, his quirks make anyone give a side eye at least once. An uncannily straight posture, constant wide eyes, and an insistence on various consipracy theories such as "Unicorns are real but narwhals aren't" spoken in a quiet voice do it for most. On the more typical side, he's a wonderful parent to Eleanor, often letting her color in the tattoos on his arms.`}
                meta="My favourite of them all to draw. She started out as a doodle of me playing around with the idea of a humanized Enasq'/hl/ (specifically Mauk&deg;k&deg;ohd). I wanted to play with how he would be on Earth while keeping as many of his original features as possible. I added strong cheekbones and the facial hair/bangs to outline the face similarly to how the fur does."
                seeMore={<p>There's more drawings of them in the highlights section of my Instagram <Chrysaora />. Like the others, I hope to write a comic (or perhaps get a tattoo) of them one day.</p>}
            />

            <CharacterCard
                name="Hubert Harlan Hester"
                bg="/hubert.png"
                stripV="/stripVHube.png"
                stripH="/stripHHube.png"
                bday="Nov. 22nd (age 23)"
                zodiac="Saggitarius"
                type="INFP-T"
                prns="He/Him"
                hgt="5ft 3in"
                race="British"
                trait="Tinkerer"
                phrase={`"Those socks were white when you bought them..."`}
                relations={<>
                    <p className="font-bold">How he sees...</p>
                    <p><span className="font-bold">Eleanor: </span>Acquaintances</p>
                    <p><span className="font-bold">Maukkohd: </span>Close friends</p>
                    <p><span className="font-bold">Tobias: </span>"It's complicated"</p>
                </>}
                carousel={<Carousel uniqueId="c-hubert" images={[
                    { "src": "/hubert.png", "alt": "Character sheet for a man with messy brown hair, droopy eyes, and a pimply face with strong colorful undertones." },
                    { "src": "/livingRoom.png", "alt": "Drawing of two characters (Hubert and Tobias) sitting on a couch in their living room while a young girl (Eleanor) marches through the front door, soaked and carrying a large stick." }
                ]} />}
                summary={<>
                    <p className="mb-4">
                        A genius robotics builder with a not-so-positive outlook on life. He shies away from most things exept for cigarettes and his cat Thomas Theodore Alfrederick George III, or Tommy. His cat is female.
                    </p>
                    <p>
                        He made Tobias's mechanical arm after some minor blackmailing, but really, Hubert was just glad someone noticed him. It was only later he discovered that might not have been a good idea.
                    </p>
                </>}
                moreInfo={`Bullied in his youger years, he decided borderline isolation was an ok way to live until a strange blue-haired person walked up to him at community college one day and simply said "You will be my roommate". For an "explanation", see Maukkohd.`}
                meta="He started out as a clay sculpture I made of a highly saturated yet very sad clown, and I grew to really like him. For some reason, I find him the most difficult to draw the same way consistently."
                seeMore={<p>There's more drawings of him in the highlights section of my Instagram <Chrysaora />, usually next to Tobias. I did a storyboard for a short film of the two of them surviving the apocalypse for an art class right around the time I created the Einasvel, but it was never taken further. I hope to one day finish it and write a comic including him in it one day, but I have no timeline for this yet.</p>}
            />

            <CharacterCard
                name="Leowarrin Danderfur"
                bg="/leoDeath.png"
                stripV="/stripVLeo.png"
                stripH="/stripHLeo.png"
                bday="Spring (age 29)"
                zodiac="Light purple creeping phlox"
                type="ENTJ-A"
                prns="He/Him"
                hgt="3ft 6in"
                race="Harengon (English Lop/Mini Lop)"
                trait="Fast walker"
                phrase={`"Hey! Where's my wallet?"`}
                relations={<>
                    <p className="font-bold">Relationships...</p>
                    A morally gray character, Leowarrin puts his loyalty to only those he feels are worth: His family and one other party member.
                </>}
                carousel={<Carousel uniqueId="c-leo" images={[
                    { "src": "/leoDeath.png", "alt": "DnD fight scene showing a Harengon Rogue in a defensive pose across from an armored Warrior Goddess with a sword." },
                    { "src": "/leowalkin.gif", "alt": "Fullbody sketch animation of a Harengon happily walking at a fast speed and carrying a shoulder bag." },
                    { "src": "/handstand.png", "alt": "DnD scene showing a Harengon Rogue doing a handstand atop a sword that's lodged into the forehead of a Demon." }

                ]} />}
                summary={<p>
                    A rogue? A wizard? After six of his younger siblings went missing 19 years ago, he tried to be both. Leowarrin was never gifted in magic the way his older brother Petzaltor was, but he was sure hell-bent enough to trick the rest of the world into thinking he was. Calling his bluff does not end well. He's got a knack for theft and a compulsion for lying.
                </p>}
                moreInfo="The disappearance of his siblings tore his happy family apart. His brother Petzaltor spent day and night researching what could have happened to them, while his brother MacAlpin&mdash;who was in charge of watching them at the time&mdash;ran into the forest himself never to return. All of Petzaltor's notes are copied by hand into the blank pages at the back of his history textbook, even though he may not know what they all mean."
                meta={`My DnD character from a campaign where we try to escape Hell! I homebrewed some of the Harengon culture because there wasn't much canon, which is why you see his birthday as just "Spring" and a flower in place of a zodiac sign.`}
                seeMore={<p>I have over 40 pages of imformation on this guys life, so it's hard picking what to put here. There's a bit more on him on my Instagram <Chrysaora />. I am happy to yap about him whenever and wherever as well!</p>}
            />
        </div >
    )
}

export default CharacterAccordion