import { LatinK } from "../components/Constants";

const TRIVIA_QUESTIONS = [
    {
        "question": "What makes the plants on Mikimoh a deep orange color?",
        "hint": <>See the page on <a href='' target="_blank">Mikimoh</a></>,
        "options": [
            {
                "text": "It's always Fall",
                "isAnswer": false
            },
            {
                "text": "The atmospheric pressure is greater and the sun is larger, giving off a redder light",
                "isAnswer": true
            }
        ],
        "fact": "Yeah."
    },
    {
        "question": "What is the name of the Hot Jupiter planet? The closest planet to the Sun.",
        "hint": "It's not Jupiter",
        "options": [
            {
                "text": "Option A",
                "isAnswer": false
            },
            {
                "text": "Option B",
                "isAnswer": false
            },
            {
                "text": "Option C",
                "isAnswer": false
            },
            {
                "text": "Option D (correct)",
                "isAnswer": true
            }
        ],
        "fact": "Option d is the correct one"
    },
    {
        "question": "Which of these animals is NOT a predator of the enaus\uA7B0hl?",
        "hint": "They're not cannibals",
        "options": [
            {
                "text": "Option A",
                "isAnswer": false
            },
            {
                "text": "Option B (correct)",
                "isAnswer": true
            },
            {
                "text": "Option C",
                "isAnswer": false
            },
            {
                "text": "Option D",
                "isAnswer": false
            }
        ],
        "fact": "It must B option B!"
    },
    {
        "question": "What is the name of the creator of this website?",
        "hint": "It's the name of the first tab on the About page",
        "options": [
            {
                "text": "Eleanor",
                "isAnswer": false
            },
            {
                "text": "Naima",
                "isAnswer": true
            },
            {
                "text": "Gabriel",
                "isAnswer": false
            },
            {
                "text": "Sariah",
                "isAnswer": false
            }
        ],
        "fact": <>Naima <i>should</i> be spelled with an umlat over the i (as Na&iuml;ma), but the hospital I was born in didn't have that on their keyboard...</>
    },
    {
        "question": <>What is the symbol used for the tooth/beak clacking sound (<LatinK/>) in the Extended International Phonetic Alphabet?</>,
        "hint": <>See the second table on <a href="/language/naunohlo#consonants" target="_blank">naunohlo's consonants</a> which features its non-pulmonic consonants.</>,
        "options": [
            {
                "text": <>t&#810;</>,
                "isAnswer": false
            },
            {
                "text": <>k&#664;</>,
                "isAnswer": false
            },
            {
                "text": "p",
                "isAnswer": false
            },
            {
                "text": <>&#685;</>,
                "isAnswer": true
            }
        ],
        "fact": <>The symbol for the bidental (two teeth) percussive (striking) is the bridged superscript and subscript <a href="https://en.wikipedia.org/wiki/Diacritic">diacritic</a> of a <a href="https://en.wikipedia.org/wiki/Dental_consonant">dental consonant</a>. </>
    }
]

export default TRIVIA_QUESTIONS