export const gameScenarios = [
    {
        id: 1,
        scenario: "You need an essay about the solar system.",
        targetGrade: "10th grade",
        options: [
            {
                id: "a",
                text: "Write me an essay about the solar system.",
                isCorrect: false,
                feedback: "Too vague! The AI doesn't know how long it should be, or who it's for."
            },
            {
                id: "b",
                text: "Write a 500-word essay explaining the planets in our solar system. Make it understandable for a 10th-grade science student.",
                isCorrect: true,
                feedback: "Perfect! You included the Task (essay), Format (500-words), and Audience (10th-grade)."
            },
            {
                id: "c",
                text: "Act as an astronaut and give me a bunch of facts about space for my homework.",
                isCorrect: false,
                feedback: "Good context (astronaut), but 'a bunch of facts' isn't specific enough. Ask for an essay format!"
            }
        ]
    },
    {
        id: 2,
        scenario: "You need help solving a tough Algebra equation.",
        targetGrade: "9th grade",
        options: [
            {
                id: "a",
                text: "I am a 9th-grade student struggling with Algebra. Please act as a math tutor and explain step-by-step how to solve this equation: 2x + 5 = 15.",
                isCorrect: true,
                feedback: "Excellent! You gave Context (9th-grader/tutor), clear Task (solve equation), and exact Format (step-by-step)."
            },
            {
                id: "b",
                text: "Solve this: 2x + 5 = 15.",
                isCorrect: false,
                feedback: "The AI will just give you the answer. As a student, you want it to explain the steps so you actually learn!"
            },
            {
                id: "c",
                text: "What is 2x + 5 = 15?",
                isCorrect: false,
                feedback: "Too simple. The AI will likely only output 'x = 5' without helping you understand the process."
            }
        ]
    },
    {
        id: 3,
        scenario: "You want to understand photosynthesis but it's too confusing.",
        targetGrade: "10th grade",
        options: [
            {
                id: "a",
                text: "Tell me about photosynthesis.",
                isCorrect: false,
                feedback: "Too broad! The AI might give you a college-level biology lecture that is impossible to read."
            },
            {
                id: "b",
                text: "What is the exact chemical equation for photosynthesis?",
                isCorrect: false,
                feedback: "This only answers a tiny part of the question. It won't help you understand the overall concept."
            },
            {
                id: "c",
                text: "Explain the process of photosynthesis using a simple analogy, like a solar panel. Keep the explanation suitable for a 10th-grader.",
                isCorrect: true,
                feedback: "Spot on! Asking for an analogy is a fantastic format constraint when you are confused."
            }
        ]
    },
    {
        id: 4,
        scenario: "You are writing a story for English class and need ideas for a villain.",
        targetGrade: "Creative Writing",
        options: [
            {
                id: "a",
                text: "Give me ideas for a villain.",
                isCorrect: false,
                feedback: "Boring! You'll get generic bad guys. Give the AI some constraints to work with."
            },
            {
                id: "b",
                text: "I'm writing a sci-fi story. Act as a creative writing coach and give me a bulleted list of 3 unique villain concepts who control time. Include their motivation.",
                isCorrect: true,
                feedback: "Brilliant! You gave Context (sci-fi/coach), Task (villain concepts), Format (bulleted list/motivation), and Constraints (controls time)."
            },
            {
                id: "c",
                text: "Who is the best villain in literature?",
                isCorrect: false,
                feedback: "This is a search query, not a generative prompt! It won't help you write your own story."
            }
        ]
    },
    {
        id: 5,
        scenario: "You have a list of historical dates you need to memorize.",
        targetGrade: "History",
        options: [
            {
                id: "a",
                text: "I'm studying for a history test. Turn these 5 dates (1492, 1776, 1861, 1914, 1945) into a fun, rhyming poem to help me memorize them.",
                isCorrect: true,
                feedback: "Awesome use of AI! You're using it to create a mnemonic device (Format: rhyming poem) for a specific Context (studying)."
            },
            {
                id: "b",
                text: "What happened on 1492, 1776, 1861, 1914, 1945?",
                isCorrect: false,
                feedback: "The AI will just list facts. You wanted help MEMORIZING them!"
            },
            {
                id: "c",
                text: "Help me study history.",
                isCorrect: false,
                feedback: "Way too vague. The AI won't know what era, what dates, or how you prefer to study."
            }
        ]
    },
    {
        id: 6,
        scenario: "You need to summarize a long, boring article about the economy.",
        targetGrade: "Economics",
        options: [
            {
                id: "a",
                text: "Summarize this: [Paste Article]",
                isCorrect: false,
                feedback: "It might still be too long or complicated. Tell the AI HOW you want the summary!"
            },
            {
                id: "b",
                text: "Is this article about the economy?",
                isCorrect: false,
                feedback: "You already know what it's about! You need it summarized."
            },
            {
                id: "c",
                text: "Act as an economics professor. Summarize the following article into 3 key bullet points. Ensure a 10th-grade reading level. [Paste Article]",
                isCorrect: true,
                feedback: "Perfect. Context (professor), Format (3 bullet points), and Constraint (10th-grade level)."
            }
        ]
    },
    {
        id: 7,
        scenario: "You want to learn how to code a Python loop, but you're a complete beginner.",
        targetGrade: "Computer Science",
        options: [
            {
                id: "a",
                text: "I have no coding experience. Please explain how a 'for loop' works in Python. Provide one simple code example and comment the code so I understand each line.",
                isCorrect: true,
                feedback: "Fantastic! You set the Context (no experience), Task (explain loop), and Format (code example with comments)."
            },
            {
                id: "b",
                text: "Write a python loop.",
                isCorrect: false,
                feedback: "This will output code, but it won't EXPLAIN it to you. You are trying to learn!"
            },
            {
                id: "c",
                text: "Python loops for beginners.",
                isCorrect: false,
                feedback: "This is a Google search, not an AI prompt. Be conversational and specific!"
            }
        ]
    },
    {
        id: 8,
        scenario: "You are preparing for an in-class debate about renewable energy.",
        targetGrade: "Debate",
        options: [
            {
                id: "a",
                text: "Why is solar energy good?",
                isCorrect: false,
                feedback: "Too basic. This won't help you prepare for counter-arguments from the other team."
            },
            {
                id: "b",
                text: "Act as my debate opponent. I am arguing IN FAVOR of solar energy. Give me the top 3 strongest arguments AGAINST solar energy so I can prepare counter-points.",
                isCorrect: true,
                feedback: "Genius! You are using Persona (opponent) to simulate a real-world task. This is expert prompting."
            },
            {
                id: "c",
                text: "Write my debate speech about solar energy.",
                isCorrect: false,
                feedback: "This is academic dishonesty! AI is for brainstorming and practicing, not doing the work for you."
            }
        ]
    },
    {
        id: 9,
        scenario: "You need a study schedule for your upcoming finals week.",
        targetGrade: "Life Skills",
        options: [
            {
                id: "a",
                text: "Make me a study schedule.",
                isCorrect: false,
                feedback: "The AI doesn't know what classes you have, or how long you have until finals!"
            },
            {
                id: "b",
                text: "Make a table schedule.",
                isCorrect: false,
                feedback: "Good format (table), but ZERO context. The AI will just guess."
            },
            {
                id: "c",
                text: "I am a 10th-grader with finals next week in Math, Biology, and History. Create a 7-day study schedule formatted as a table. Give me 2 hours of study time each evening, with 15-minute breaks.",
                isCorrect: true,
                feedback: "Incredibly detailed! Context (10th-grade/finals), Format (table), Constraints (2 hours, 15m breaks). Flawless."
            }
        ]
    },
    {
        id: 10,
        scenario: "You are confused by the ending of the novel 'The Great Gatsby'.",
        targetGrade: "English Lit",
        options: [
            {
                id: "a",
                text: "I just finished The Great Gatsby. Act as an English teacher and explain the symbolism of the green light at the end of the book. Keep it under 2 paragraphs.",
                isCorrect: true,
                feedback: "Great! Context (English teacher), Task (explain green light), Constraint (under 2 paragraphs)."
            },
            {
                id: "b",
                text: "What happens at the end of The Great Gatsby?",
                isCorrect: false,
                feedback: "You already know what happens, you are confused about what it MEANS! Ask for an explanation."
            },
            {
                id: "c",
                text: "Gatsby green light meaning.",
                isCorrect: false,
                feedback: "Treat the LLM like an expert tutor, not a search engine! Speak in complete sentences for better results."
            }
        ]
    }
];
