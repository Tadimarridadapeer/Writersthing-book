export const promptExamples = [
    // SCIENCE
    {
        topic: "Biology",
        bad: "Explain cells.",
        badReason: "Too vague. You'll get a massive amount of information on every type of cell.",
        good: "Explain the differences between plant and animal cells for a 9th grade biology student. Use a table to compare their structures.",
        goodReason: "Specific audience, clear comparison request, and defined output format."
    },
    {
        topic: "Chemistry",
        bad: "What is the periodic table?",
        badReason: "Textbook definition that lacks specific learning depth.",
        good: "Explain how elements are organized in the periodic table using a sports team analogy. Focus on groups and periods for a high school student.",
        goodReason: "Uses a specific analogy to aid understanding and targets a clear level."
    },
    {
        topic: "Physics",
        bad: "Tell me about gravity.",
        badReason: "Too broad. You might get complex math or just a simple sentence.",
        good: "Explain Einstein's theory of general relativity using a 'trampoline' analogy. Keep the explanation suitable for a 10th grade physics class.",
        goodReason: "Specific theory, clear analogy, and target audience."
    },
    {
        topic: "Astronomy",
        bad: "What are black holes?",
        badReason: "Generic request yielding standard facts.",
        good: "Describe the life cycle of a star that eventually becomes a black hole. Use a numbered list to show the stages of development.",
        goodReason: "Clear process-based task with a structured format."
    },
    {
        topic: "Science",
        bad: "How do plants grow?",
        badReason: "Lacks detail on what specific aspect of growth you want to know.",
        good: "Explain the process of photosynthesis for a middle school student. Include a step-by-step breakdown of how light, water, and CO2 are converted into energy.",
        goodReason: "Targets a specific process and asks for a structured breakdown."
    },
    {
        topic: "Geology",
        bad: "Explain volcanoes.",
        badReason: "Too vague. There are many types and processes.",
        good: "Compare the three main types of volcanoes (Shield, Cinder Cone, and Composite) in a table. Include examples of each.",
        goodReason: "Specific comparison task with a defined output format."
    },
    {
        topic: "Environmental Science",
        bad: "What is global warming?",
        badReason: "Yields a standard definition without context.",
        good: "Explain the 'Greenhouse Effect' using an analogy of a car sitting in the sun. Write it for a 9th grade environmental science project.",
        goodReason: "Specific process described through a relatable analogy for a particular project level."
    },
    {
        topic: "Science",
        bad: "Tell me about DNA.",
        badReason: "Too broad. Could cover structure, replication, or history.",
        good: "Describe the structure of DNA as a 'spiral staircase' and explain the roles of the four nitrogenous bases for a beginner biology student.",
        goodReason: "Uses a specific visual analogy and focuses on a key concept."
    },
    {
        topic: "Physics",
        bad: "How do magnets work?",
        badReason: "Might result in complex quantum mechanics or just 'they pull things'.",
        good: "Explain magnetic fields to an 8th grader. Use an analogy of 'invisible invisible paths' and describe why some metals are magnetic and others are not.",
        goodReason: "Age-appropriate explanation with a helpful conceptual model."
    },
    {
        topic: "Astronomy",
        bad: "What is the solar system?",
        badReason: "Very basic. You'll get a list of planets.",
        good: "Create a list of the planets in our solar system ordered by their distance from the sun. For each planet, include one interesting fact related to its atmosphere.",
        goodReason: "Specific sorting and refined content request for each item."
    },
    {
        topic: "Biology",
        bad: "How do we breathe?",
        badReason: "Too simple. Doesn't specify if you want the chemical or mechanical process.",
        good: "Explain the mechanical process of human breathing, focusing on the role of the diaphragm and lungs. Use a step-by-step list for a health class.",
        goodReason: "Focuses on mechanics and specifies a structured list for a clear subject."
    },
    {
        topic: "Chemistry",
        bad: "What are atoms?",
        badReason: "Textbook answer. Doesn't help visualize the structure.",
        good: "Explain the structure of an atom using a 'miniature solar system' analogy. Define protons, neutrons, and electrons for a 9th grader.",
        goodReason: "Effective visual model and clear definitions of sub-components."
    },
    {
        topic: "Physics",
        bad: "What is light?",
        badReason: "Too profound. Could lead to wave-particle duality or just 'it's bright'.",
        good: "Explain the electromagnetic spectrum to a high schooler. Create a list showing the different types of waves from longest to shortest wavelength.",
        goodReason: "Targets a specific scientific concept with a sorted list format."
    },
    {
        topic: "Science",
        bad: "Explain the water cycle.",
        badReason: "Known topic, but lacks specific detail on the transitions.",
        good: "Describe the water cycle for a 4th grade science presentation. Use simple analogies for evaporation, condensation, and precipitation.",
        goodReason: "Audience-specific language and requested use of analogies/definitions."
    },
    {
        topic: "Biology",
        bad: "Tell me about bacteria.",
        badReason: "Too generic. Could be about diseases, benefits, or structure.",
        good: "Explain the difference between 'good' and 'bad' bacteria in the human body. Focus on gut health and list three examples of beneficial bacteria.",
        goodReason: "Narrowed focus on a specific health aspect with a requirement for examples."
    },
    {
        topic: "Chemistry",
        bad: "What is a chemical reaction?",
        badReason: "Very broad. Could cover types, speeds, or energy changes.",
        good: "Explain the difference between endothermic and exothermic reactions using an analogy of an ice cube melting vs. a campfire. Write it for a chemistry lab report intro.",
        goodReason: "Specific sub-types explained through contrasting analogies for a particular use case."
    },
    {
        topic: "Earth Science",
        bad: "Explain earthquakes.",
        badReason: "Too vague. Doesn't mention plate tectonics or scales.",
        good: "Describe how tectonic plate boundaries cause earthquakes. Use a bulleted list to explain Divergent, Convergent, and Transform boundaries.",
        goodReason: "Scientific focus on the underlying cause with a structured classification list."
    },
    {
        topic: "Physics",
        bad: "What is energy?",
        badReason: "Too broad. Could be kinetic, potential, thermal, etc.",
        good: "Explain the Law of Conservation of Energy using an analogy of a person on a roller coaster. Focus on the swap between potential and kinetic energy.",
        goodReason: "Uses a classic physics example to demonstrate a specific law clearly."
    },
    {
        topic: "Biology",
        bad: "How does the heart work?",
        badReason: "Might result in a medical lecture or a simple 'it pumps blood'.",
        good: "Trace the path of a red blood cell through the human heart. Use a numbered list for the chambers and valves it passes through for a biology quiz prep.",
        goodReason: "Process-oriented task with a specific structural requirement (numbered list)."
    },
    {
        topic: "Astronomy",
        bad: "Tell me about the moon.",
        badReason: "Too basic. Could be about phases, tides, or landings.",
        good: "Explain the phases of the moon using an analogy of a person walking around a bright light. Describe why we see different shapes from Earth in a 3-paragraph summary.",
        goodReason: "Specific physical phenomenon explained through a model with a set length constraint."
    },

    // MATH
    {
        topic: "Algebra",
        bad: "Solve for x.",
        badReason: "The AI needs an equation to solve!",
        good: "Show me the step-by-step steps to solve the linear equation 2x + 5 = 15. Explain why we subtract 5 from both sides first.",
        goodReason: "Specifies the equation and asks for educational reasoning behind the steps."
    },
    {
        topic: "Geometry",
        bad: "What is a triangle?",
        badReason: "Too simple. You know what a triangle is.",
        good: "Explain the Pythagorean theorem for an 8th grade math student. Use a real-world example of measuring the height of a wall using a ladder.",
        goodReason: "Specific theorem, clear target audience, and a practical application example."
    },
    {
        topic: "Math",
        bad: "How do I do fractions?",
        badReason: "Too broad. Do you mean adding, multiplying, or simplifying?",
        good: "Teach me how to find a common denominator to add the fractions 1/4 and 2/3. Use a 'pizza' analogy to help me visualize the parts.",
        goodReason: "Specific operation (adding with unlike denominators) and a helpful visual aid."
    },
    {
        topic: "Statistics",
        bad: "What is average?",
        badReason: "Might result in just a formula without conceptual understanding.",
        good: "Explain the difference between Mean, Median, and Mode using the heights of 5 basketball players as an example. Write it for a 7th grade math class.",
        goodReason: "Comprehensive coverage of the three 'averages' with a concrete example set."
    },
    {
        topic: "Calculus",
        bad: "What is a derivative?",
        badReason: "Too technical. You might get a wall of symbols.",
        good: "Explain the concept of a derivative as 'instantaneous rate of change' using the analogy of a car's speedometer vs. its total trip distance.",
        goodReason: "Conceptual explanation through a relatable real-world comparison."
    },
    {
        topic: "Math",
        bad: "How do I calculate percentage?",
        badReason: "Too vague. Percent of what? Increase? Decrease?",
        good: "Show me how to calculate a 15% tip on a restaurant bill of $42.50. Break it down into two ways: moving the decimal and multiplying.",
        goodReason: "Concrete practical problem with a request for multiple solution methods."
    },
    {
        topic: "Algebra",
        bad: "Explain functions.",
        badReason: "Might result in abstract set theory or just 'y=x'.",
        good: "Explain the concept of a mathematical 'function' using the analogy of a juice machine where you put in an input and get a specific output.",
        goodReason: "Classic, effective analogy for a fundamental concept."
    },
    {
        topic: "Geometry",
        bad: "Tell me about circles.",
        badReason: "Too broad. Could be area, circumference, or chords.",
        good: "Explain the relationship between the radius, diameter, and circumference of a circle. Provide the formulas for each for a 6th grade math helper.",
        goodReason: "Focuses on the core relationships and requests the necessary formulas."
    },
    {
        topic: "Math",
        bad: "What are prime numbers?",
        badReason: "Standard definition. Doesn't show why they are special.",
        good: "List the first 20 prime numbers. For each number, briefly explain why it is prime (e.g., its only factors are 1 and itself).",
        goodReason: "Specific list request with an incorporated educational check."
    },
    {
        topic: "Probability",
        bad: "What are the odds of flipping heads?",
        badReason: "Too simple. One-off answer.",
        good: "Explain the probability of independent events using the example of flipping a coin twice. Create a table showing all possible outcomes (HH, HT, TH, TT).",
        goodReason: "Explains a broader concept (independence) using a specific tool (outcome table)."
    },
    {
        topic: "Math",
        bad: "How do I solve equations?",
        badReason: "Every equation is different. The AI doesn't know where to start.",
        good: "Act as a math tutor. Show me how to use the 'FOIL' method to multiply two binomials like (x+2)(x+3). Use Color-coding (text colors) to show which terms are multiplied.",
        goodReason: "Specific method, clear target problem, and a creative formatting request."
    },
    {
        topic: "Trigonometry",
        bad: "What is sine and cosine?",
        badReason: "Too technical. Likely results in a unit circle you don't understand yet.",
        good: "Explain SOH CAH TOA to a beginner trigonometry student. Use a right-triangle diagram description to show which sides are Opposite, Adjacent, and Hypotenuse.",
        goodReason: "Focuses on the mnemonic and uses a descriptive model to help visualize."
    },
    {
        topic: "Math",
        bad: "Explain negative numbers.",
        badReason: "Abstract definition without a mental model.",
        good: "Explain adding and subtracting negative numbers for a 6th grader. Use the analogy of a 'number line' and 'walking forward or backward'.",
        goodReason: "Age-appropriate mental model (number line) for a tricky concept."
    },
    {
        topic: "Geometry",
        bad: "How do I find area?",
        badReason: "Area of what? A square? A circle? A trapezoid?",
        good: "Show me the formula for the area of a trapezoid. Then, walk me through an example calculation where the bases are 5cm and 7cm, and the height is 4cm.",
        goodReason: "Specifies the shape and asks for a guided example with numbers."
    },
    {
        topic: "Math",
        bad: "What is Pi?",
        badReason: "Standard definition (3.14...) without showing the origin.",
        good: "Explain where the number Pi (3.14159...) comes from in geometry. Summarize it in 2 paragraphs for a middle school math project.",
        goodReason: "Focuses on the 'why' and sets a clear length constraint."
    },
    {
        topic: "Algebra",
        bad: "What is the quadratic formula?",
        badReason: "Standard formula block. Doesn't explain when to use it.",
        good: "When should I use the quadratic formula instead of factoring? Give me 3 examples of equations where the quadratic formula is the better choice.",
        goodReason: "Strategic learning question that asks for application criteria and examples."
    },
    {
        topic: "Math",
        bad: "How do I divide decimals?",
        badReason: "Standard procedural request. Might be hard to follow in text.",
        good: "Provide a 4-step guide to dividing decimals by whole numbers. Use a 'long division' layout with text to show exactly where the decimal point moves.",
        goodReason: "Structured guide with a visual layout request for clarity."
    },
    {
        topic: "Geometry",
        bad: "What is volume?",
        badReason: "Too broad. Volume of a cube? A sphere?",
        good: "Explain the difference between Surface Area and Volume using a 'gift box' analogy (the paper wrapping vs. the space inside).",
        goodReason: "Clever analogy to distinguish two commonly confused concepts."
    },
    {
        topic: "Math",
        bad: "What is an exponent?",
        badReason: "Simple definition. Doesn't show the power of growth.",
        good: "Explain exponents for a 7th grader. Use a 'doubling bacteria' story to show how quickly numbers grow with higher powers.",
        goodReason: "Uses a narrative to demonstrate a mathematical property (exponential growth)."
    },
    {
        topic: "Statistics",
        bad: "What is a graph?",
        badReason: "Too vague. Bar graph? Line graph? Pie chart?",
        good: "When is it better to use a Bar Graph instead of a Pie Chart? Provide a specific example for each for a data science class.",
        goodReason: "Comparative question that asks for selection criteria and context."
    },

    // HISTORY
    {
        topic: "Ancient History",
        bad: "Tell me about Egypt.",
        badReason: "3,000 years of history in one prompt? Too broad.",
        good: "Explain the importance of the Nile River to Ancient Egyptian civilization. Focus on farming, transportation, and religion in a bulleted list.",
        goodReason: "Specific theme (Nile importance) and clear sub-topics to cover."
    },
    {
        topic: "Modern History",
        bad: "What was the industrial revolution?",
        badReason: "Resulting in a long essay on every invention.",
        good: "Summarize the top 3 inventions of the first Industrial Revolution. For each, describe how it changed the life of an average factory worker.",
        goodReason: "Specific number of items and a refined 'human impact' focus."
    },
    {
        topic: "History",
        bad: "Who was Abraham Lincoln?",
        badReason: "Generic biography that lacks focus.",
        good: "Analyze Abraham Lincoln's role during the American Civil War. Focus specifically on the Emancipation Proclamation in a 3-paragraph summary.",
        goodReason: "Narrowed focus on a specific event/document and set length limit."
    },
    {
        topic: "Ancient History",
        bad: "Explain the Roman Empire.",
        badReason: "Too broad. Covers centuries and continents.",
        good: "Compare the Roman Republic to the Roman Empire. Create a table showing the differences in leadership, the role of the Senate, and expansion.",
        goodReason: "Clear comparison task with a defined output format."
    },
    {
        topic: "Modern History",
        bad: "What was the Cold War?",
        badReason: "Too broad. Might miss the core ideological struggle.",
        good: "Explain the concept of 'Containment' during the Cold War. Use the Korean War as an example of how this policy was applied.",
        goodReason: "Focuses on a specific policy and requests a concrete case study example."
    },
    {
        topic: "Ancient History",
        bad: "What happened in Ancient Greece?",
        badReason: "A massive topic. Democracy? Philosophy? Warfare?",
        good: "Compare the city-states of Athens and Sparta. Create a table comparing their education systems, governments, and views on military life.",
        goodReason: "Ideal comparison of the two most famous city-states with specific metrics."
    },
    {
        topic: "History",
        bad: "Tell me about the French Revolution.",
        badReason: "Very complex and messy. You'll get lost in names.",
        good: "Explain the 'Three Estates' system in pre-revolutionary France. How did this lead to the storming of the Bastille? Summarize in a short essay outline.",
        goodReason: "Focuses on the root cause and requests a specific structural format (outline)."
    },
    {
        topic: "Modern History",
        bad: "What was the Great Depression?",
        badReason: "Standard economic summary. Might miss the human factor.",
        good: "Act as a person living during the Great Depression in the US. Describe a typical day and explain three ways the economy changed your life.",
        goodReason: "Immersive persona (first-person) to gain a human perspective on history."
    },
    {
        topic: "History",
        bad: "Who was Gandhi?",
        badReason: "Standard biography. Usually too long.",
        good: "Explain Gandhi's principle of 'Satyagraha' (non-violent resistance). Use the Salt March as an example of this principle in action.",
        goodReason: "Specific philosophical concept described through a landmark event."
    },
    {
        topic: "World History",
        bad: "What was the Silk Road?",
        badReason: "Basic summary of a trade route.",
        good: "Explain how the Silk Road facilitated the exchange of cultures and religions, not just goods. List three specific examples in a bulleted list.",
        goodReason: "Focuses on the 'cultural' impact and requests a specific list format."
    },
    {
        topic: "American History",
        bad: "Tell me about the Declaration of Independence.",
        badReason: "You'll get a copy of the text and general facts.",
        good: "Analyze the 3 main parts of the Declaration of Independence. Summarize the 'Grievances' section in simple language for a middle schooler.",
        goodReason: "Structural analysis with a request for simplified translation of complex parts."
    },
    {
        topic: "Modern History",
        bad: "What was the Renaissance?",
        badReason: "Too broad. Leads to a list of every artist ever.",
        good: "Explain the concept of 'Humanism' during the Renaissance. How did this shift away from the Middle Ages' focus on religion? Write it for a history class.",
        goodReason: "Focuses on the core 'intellectual' shift of the era."
    },
    {
        topic: "Ancient History",
        bad: "Explain the Aztecs.",
        badReason: "Cultural, military, and religious history all in one.",
        good: "Describe the 'Chinampas' farming system used by the Aztecs. Why was this technology so important for their capital, Tenochtitlan?",
        goodReason: "Deep dive into a specific technological achievement of the civilization."
    },
    {
        topic: "History",
        bad: "Tell me about WW1.",
        badReason: "4 years of trench warfare in one prompt? Too long.",
        good: "Explain the four 'M.A.I.N.' causes of World War 1 (Militarism, Alliances, Imperialism, Nationalism). Provide a brief definition for each.",
        goodReason: "Uses a standard historical mnemonic to structure a complex answer."
    },
    {
        topic: "Medieval History",
        bad: "What were the Crusades?",
        badReason: "Complex religious warfare. Hard to summarize without bias.",
        good: "Outline the causes and the outcome of the First Crusade. Summarize it in a table showing the goals of each side.",
        goodReason: "Focuses on one specific event out of many and requests a comparative table."
    },
    {
        topic: "History",
        bad: "Who was Nelson Mandela?",
        badReason: "Standard bio. Doesn't focus on the 'Apartheid' system.",
        good: "Analyze Nelson Mandela's role in ending Apartheid in South Africa. Explain his transition from a prisoner to the first black president in 3 short paragraphs.",
        goodReason: "Narrative focus on a specific historical transition with a length limit."
    },
    {
        topic: "American History",
        bad: "What was the Civil Rights Movement?",
        badReason: "Way too broad. Covers decades and hundreds of leaders.",
        good: "Explain the significance of the 1963 March on Washington. Focus on Martin Luther King Jr.'s 'I Have a Dream' speech and its impact on the nation.",
        goodReason: "Pinpoints a landmark moment and analyzes its specific significance."
    },
    {
        topic: "World History",
        bad: "Tell me about the Vikings.",
        badReason: "General myths vs. reality. Might be too generic.",
        good: "Compare the portrayal of Vikings in pop culture (movies/TV) to the historical reality of their life as traders and farmers. Create a 'Myth vs. Reality' table.",
        goodReason: "Engaging analytical task using a comparison table format."
    },
    {
        topic: "Modern History",
        bad: "What happened in the Space Race?",
        badReason: "Too broad. You'll get every mission from 1957 to 1969.",
        good: "Explain the impact of the 'Sputnik' launch in 1957 on the Cold War. Why did it shock the United States? Write it for a 10th grade history project.",
        goodReason: "Focuses on the 'starting gun' of the race and its political fallout."
    },
    {
        topic: "History",
        bad: "Explain the Magna Carta.",
        badReason: "Old document. Boring summary.",
        good: "Why is the Magna Carta (1215) considered a foundation for modern democracy? List three specific rights it introduced that still exist today.",
        goodReason: "Connects historical facts to modern-day importance with a list of examples."
    },

    // LITERATURE & WRITING
    {
        topic: "Writing",
        bad: "Write an essay about AI.",
        badReason: "No topic focus, no word count, no thesis!",
        good: "Write a 500-word argumentative essay about whether AI should be allowed in the classroom. Focus on the benefits of tutoring and the risks of cheating.",
        goodReason: "Clear length, specific topic, and a defined thesis/focus area."
    },
    {
        topic: "Literature",
        bad: "What is Shakespeare's best play?",
        badReason: "Purely subjective. The AI will just list common favorites.",
        good: "Analyze the character of Macbeth in Act 1. How does his ambition start to show? Provide 2 specific quotes with your analysis for a 10th grade English class.",
        goodReason: "Specific act/character focus and requests textual evidence (quotes)."
    },
    {
        topic: "Creative Writing",
        bad: "Tell me a story about a cat.",
        badReason: "Too generic. You'll get a boring story about a cat sleeping.",
        good: "Write a short story about a stray cat in a futuristic city who discovers a secret robot workshop. The tone should be mysterious and under 300 words.",
        goodReason: "Specific setting, unique premise, defined tone, and length limit."
    },
    {
        topic: "Writing",
        bad: "How do I write an intro?",
        badReason: "Introduction to what? A lab report? A fantasy novel?",
        good: "Provide a template for a 5-paragraph essay introduction. Include a 'hook', 'background info', and a 'clear thesis statement'. Use a 9th grade history essay as an example.",
        goodReason: "Requests a structural template and provides a concrete context for the example."
    },
    {
        topic: "Poetry",
        bad: "Write a poem about summer.",
        badReason: "Resulting in endless clichés about sun and beaches.",
        good: "Write a 14-line sonnet about the feeling of the first day of summer. Use the AABB rhyme scheme and include sensory details like smell and sound.",
        goodReason: "Strict structural constraints (sonnet, 14 lines, rhyme scheme) and specific detail requests."
    },
    {
        topic: "Literature",
        bad: "Explain 'The Great Gatsby'.",
        badReason: "Basic plot summary. Doesn't show depth.",
        good: "Analyze the symbolism of the 'Green Light' in The Great Gatsby. Explain what it represents for Gatsby's American Dream in a short 2-paragraph essay for a literature class.",
        goodReason: "Focuses on a specific literary device (symbolism) and a core theme."
    },
    {
        topic: "Grammar",
        bad: "Fix my essay.",
        badReason: "Fix what? Spelling? Logic? Tone? And where is the text?",
        good: "I will provide a paragraph from my history essay. Please check it specifically for 'comma splices' and 'run-on sentences'. Explain the fixes you make.",
        goodReason: "Clear task (specific grammar errors) and educational requirement (explain the fixes)."
    },
    {
        topic: "Writing",
        bad: "Make this sound better.",
        badReason: "Subjective. 'Better' for a professional email or a rap song?",
        good: "Rewrite the following sentence to sound more formal and academic for my science paper: 'The results were really crazy and changed everything.'",
        goodReason: "Clear goal (more formal) and specific context (science paper)."
    },
    {
        topic: "Literature",
        bad: "Who is the protagonist of To Kill a Mockingbird?",
        badReason: "Simple one-word answer. Not very educational.",
        good: "Explain how Scout Finch grows and changes as a character throughout To Kill a Mockingbird. Provide 3 turning points in the book where her perspective on society shifts.",
        goodReason: "Focuses on character development and requests specific plot points as evidence."
    },
    {
        topic: "Writing",
        bad: "Give me some hooks for my essay.",
        badReason: "Hooks for what? A biology report or a personal travel blog?",
        good: "I am writing a persuasive essay on why school should start at 10 AM. Provide 5 different 'hooks' (a question, a shocking stat, a story, a quote, and a bold statement).",
        goodReason: "Specific topic and requests a variety of creative options for a particular purpose."
    },
    {
        topic: "Journalism",
        bad: "Write a news article.",
        badReason: "News about what? Where? When? No 'who/what/where/when' provided.",
        good: "Write a short local news article about a high school football game where the underdog team won in the last second. Focus on the '5 Ws' and a catchy headline.",
        goodReason: "Precise story premise and standard journalistic requirements (5 Ws, headline)."
    },
    {
        topic: "Literature",
        bad: "What is a metaphor?",
        badReason: "Dictionary definition. Need examples to understand.",
        good: "Explain the difference between a Simile and a Metaphor. Provide 3 examples of each that relate to 'nature' or 'emotions'.",
        goodReason: "Comparative request with specific thematic examples to test understanding."
    },
    {
        topic: "Creative Writing",
        bad: "Improve my dialogue.",
        badReason: "Dialogue for what characters? What's the scene? Need the text!",
        good: "Rewrite this dialogue between a nervous student and a strict principal to sound more realistic and tense. Show, don't tell, the student's anxiety through their speech.",
        goodReason: "Clear scene context, specific character personas, and a sophisticated writing goal (show don't tell)."
    },
    {
        topic: "Literature",
        bad: "Summary of Animal Farm.",
        badReason: "You'll just get a list of talking animals.",
        good: "Explain how Animal Farm by George Orwell is an 'Allegory' for the Russian Revolution. Match the primary animal characters to their real-world historical counterparts in a table.",
        goodReason: "Analytical task (allegory) with a highly structured formatting request (table)."
    },
    {
        topic: "Writing",
        bad: "How do I cite sources?",
        badReason: "MLA? APA? Chicago? And citing what? A book? A YouTube video?",
        good: "Show me how to cite a website with an author using MLA (9th edition) format. Create an example for a fake website about honeybees.",
        goodReason: "Specifies the exact style guide and provide a concrete example scenario."
    },
    {
        topic: "Poetry",
        bad: "Write a haiku.",
        badReason: "Haiku about what? No theme!",
        good: "Write a haiku about the transition from winter to spring. It must strictly follow the 5-7-5 syllable rule and focus on a single piece of nature (like a melting icicle).",
        goodReason: "Specific theme and strict structural and focus constraints."
    },
    {
        topic: "Literature",
        bad: "What are themes for my essay?",
        badReason: "Themes for what book? AI can't help if it doesn't know the text!",
        good: "I am writing an essay on Lord of the Flies. List the top 3 themes of the book. For each, give a short 2-sentence explanation of how the author shows that theme through the characters.",
        goodReason: "Specifies the book and requests a structured list with brief analytical evidence."
    },
    {
        topic: "Writing",
        bad: "Help me write a conclusion.",
        badReason: "Conclusion for a movie review or a scientific research paper?",
        good: "Summarize the key points for a conclusion on an essay about the importance of sleep for teenagers. Remind me how to 'restate the thesis' without repeating it.",
        goodReason: "Specific topic and a clear requests for a particular writing technique (restating the thesis)."
    },
    {
        topic: "Literature",
        bad: "Explain 'The Odyssey'.",
        badReason: "24 books of epic poetry? Too much for one prompt.",
        good: "Explain the 'Hero's Journey' (Monomyth) structure in Homer's The Odyssey. List 5 specific stages Odysseus goes through in a numbered list.",
        goodReason: "Applies a specific literary theory to a well-known text with a structured output."
    },
    {
        topic: "Creative Writing",
        bad: "Give me story ideas.",
        badReason: "Ideas for horror? Romance? Sci-fi? Need a starting point!",
        good: "Provide 3 short creative writing prompts for a 'Time Travel' story set in the 1920s. Each prompt should include a conflict and a specific main character.",
        goodReason: "Genre-specific (Sci-fi/1920s) and requests specific narrative elements (conflict, character)."
    },

    // CODING & TECHNOLOGY
    {
        topic: "Python",
        bad: "How do I code?",
        badReason: "Too massive. Coding what? A game? A website?",
        good: "Write a simple Python script to calculate the area of a rectangle. Explain what each line of code does for a total beginner.",
        goodReason: "Small, specific task with an educational requirement for line-by-line explanation."
    },
    {
        topic: "Web Development",
        bad: "Make me a website.",
        badReason: "Resulting in a wall of code you can't use or understand.",
        good: "Provide the HTML and CSS for a modern, responsive navigation bar with 4 links (Home, About, Services, Contact). Keep the code clean and commented.",
        goodReason: "Specific component request with a focus on code quality (commented/clean)."
    },
    {
        topic: "JavaScript",
        bad: "What is a variable?",
        badReason: "Basic definition. Hard to grasp for beginners.",
        good: "Explain the difference between 'let', 'const', and 'var' in JavaScript. Use an analogy of a labeled storage box that can either be emptied or locked shut.",
        goodReason: "Comparative technical explanation using a helpful physical analogy."
    },
    {
        topic: "Technology",
        bad: "How do computers work?",
        badReason: "Lacks focus. Binary? Hardware? The Internet?",
        good: "Explain the difference between RAM and a Hard Drive to a 9th grader. Use a 'desk vs. filing cabinet' analogy to show short-term and long-term storage.",
        goodReason: "Classic, effective analogy for a foundational computer concept."
    },
    {
        topic: "Python",
        bad: "Explain loops.",
        badReason: "Syntax varies by language. AI needs to know which one!",
        good: "Show me how to write a 'for loop' in Python that prints numbers from 1 to 10. Then, show me how to do the same thing using a 'while loop'.",
        goodReason: "Specific syntax request with a comparative task (for vs while)."
    },
    {
        topic: "Cybersecurity",
        bad: "How do I hack a password?",
        badReason: "Unethical and unsafe. AI will likely refuse.",
        good: "Explain the importance of 'Multi-Factor Authentication' (MFA). List 3 common methods of MFA and explain how they help prevent unauthorized access for a school security project.",
        goodReason: "Focuses on the defensive, educational side of security with specific list requests."
    },
    {
        topic: "Coding",
        bad: "Fix my code.",
        badReason: "AI can't see your code! You must paste it.",
        good: "I have a Python error: 'SyntaxError: invalid syntax'. I will paste my code below. Can you find the error and explain why it happened?",
        goodReason: "Prepares the AI for a specific error and asks for the 'why' to help with learning."
    },
    {
        topic: "Artificial Intelligence",
        bad: "What is AI?",
        badReason: "You'll get a general wiki-style summary.",
        good: "Explain the difference between 'Machine Learning' and 'Deep Learning' using an analogy of a student learning to recognize fruits. Write it for a beginner computer science class.",
        goodReason: "Comparative explanation of sub-fields using a teaching analogy."
    },
    {
        topic: "Hardware",
        bad: "What does a CPU do?",
        badReason: "Standard technical summary.",
        good: "Explain the role of the CPU using a 'Brain' or 'Chef in a Kitchen' analogy. Focus on the Fetch-Decode-Execute cycle for a beginner hardware guide.",
        goodReason: "Strong analogy and focus on a specific, important technical cycle."
    },
    {
        topic: "Data Science",
        bad: "Explain big data.",
        badReason: "Too vague. Storage? Analysis? Privacy?",
        good: "Describe the '3 Vs' of Big Data (Volume, Velocity, Variety). Provide a simple example of each for a business class presentation.",
        goodReason: "Uses a structured framework (3 Vs) and requests specific examples."
    },
    {
        topic: "Mobile Development",
        bad: "How do I make an app?",
        badReason: "iOS? Android? React Native? Flutter?",
        good: "List the differences between a 'Native App' and a 'Hybrid App'. Create a table showing the pros and cons of each for a student developer.",
        goodReason: "Comparative task focusing on architecture with a structured table output."
    },
    {
        topic: "Coding",
        bad: "What is an array?",
        badReason: "Abstract data structure definition.",
        good: "Explain how an 'Array' works using an analogy of a 'numbered row of mailboxes'. Show a code example in JavaScript or Python.",
        goodReason: "Couples a visual analogy with a konkrete code example."
    },
    {
        topic: "Internet Technology",
        bad: "How does the internet work?",
        badReason: "Too broad. WiFi? Servers? DNS? HTTP?",
        good: "Explain the role of a DNS (Domain Name System) using a 'Phonebook' analogy. Why is it necessary for browsing the web?",
        goodReason: "Focuses on a specific, critical piece of infrastructure with a classic analogy."
    },
    {
        topic: "Software Engineering",
        bad: "What is Agile?",
        badReason: "Management jargon that's hard to follow without context.",
        good: "Explain the 'Agile' software development method to a beginner. Contrast it with the 'Waterfall' method using a project like 'building a LEGO set vs. building a house'.",
        goodReason: "Comparative explanation using a great contrasting project analogy."
    },
    {
        topic: "Algorithms",
        bad: "Explain sorting.",
        badReason: "Dozens of sorting algorithms. Which one?",
        good: "Explain the 'Bubble Sort' algorithm using a list of 5 random numbers as an example. Show each pass of the sorting process in a numbered list.",
        goodReason: "Specific algorithm focus with a request for a step-by-step trace."
    },
    {
        topic: "Artificial Intelligence",
        bad: "Is AI going to take over?",
        badReason: "Resulting in sci-fi speculation instead of technical reality.",
        good: "Explain the difference between 'Generative AI' and 'Predictive AI'. List two real-world examples of how each is used today in 2024.",
        goodReason: "Technical distinction between current AI types with contemporary examples."
    },
    {
        topic: "Coding",
        bad: "What is an IDE?",
        badReason: "Acronym definition. Doesn't show why students need it.",
        good: "Explain what an 'Integrated Development Environment' (IDE) is and how it differs from a simple Text Editor (like Notepad). List 3 features like 'Auto-complete' that help coders.",
        goodReason: "Comparative request that lists specific benefits to aid understanding."
    },
    {
        topic: "Python",
        bad: "Write a function.",
        badReason: "Function to do what? Calculations? List manipulation?",
        good: "Write a Python function called 'greet_user' that takes a name as an input and returns a personalized greeting. Explain what 'parameters' and 'return' mean.",
        goodReason: "Small, actionable code task with a request for definitions of core concepts."
    },
    {
        topic: "Web Design",
        bad: "What is CSS?",
        badReason: "Standard 'it styles things' answer.",
        good: "Explain the difference between HTML and CSS using an analogy of a 'house structure' vs. its 'paint and furniture'. Create a small CSS code block to change a page's color.",
        goodReason: "Foundational web analogy with a concrete code snippet."
    },
    {
        topic: "Artificial Intelligence",
        bad: "How do I use ChatGPT?",
        badReason: "Too broad. Promoting, summarizing, brainstorming?",
        good: "Show me 3 different 'Prompting Techniques' for students, such as 'Chain of Thought' and 'Few-Shot Prompting'. Provide an example for each technique.",
        goodReason: "Expert-level request focusing on specific methodologies."
    },

    // GEOGRAPHY & SOCIAL STUDIES
    {
        topic: "Geography",
        bad: "What is the capital of India?",
        badReason: "One-word answer you could easily google.",
        good: "Act as a tour guide for New Delhi. Create a 1-day itinerary for a student visiting the city's most important historical and government landmarks.",
        goodReason: "Immersive persona, clear constraints (1-day), and a structured itinerary format."
    },
    {
        topic: "Geography",
        bad: "Tell me about climate zones.",
        badReason: "Resulting in a long list of every sub-zone.",
        good: "Summarize the 5 main climate zones (Tropical, Dry, Temperate, Continental, Polar). List two countries that fall into each zone in a table.",
        goodReason: "Structured summary of a high-level concept with a requirement for examples."
    },
    {
        topic: "Economics",
        bad: "What is a budget?",
        badReason: "Too simple. Likely gives a generic 'don't spend too much' answer.",
        good: "Help me create a budget for a high school student with a $100 monthly allowance. Use the 50/30/20 rule (Needs, Wants, Savings) and present it as a table.",
        goodReason: "Applied practical problem with a specific mathematical framework (50/30/20)."
    },
    {
        topic: "Social Studies",
        bad: "How do elections work in the US?",
        badReason: "Massively complex. You'll get more information than you can use.",
        good: "Explain the difference between the 'Popular Vote' and the 'Electoral College' for a 9th grade Civics class. Use a sports analogy to explain why the Popular Vote doesn't always win.",
        goodReason: "Focuses on a core points of confusion using an analogy to aid understanding."
    },
    {
        topic: "Geography",
        bad: "What are tectonic plates?",
        badReason: "General science summary. Lacks geographical impact.",
        good: "Explain how tectonic plate movement created the Himalayan mountain range. Focus on the impact on the geography of India and China in 3 short paragraphs.",
        goodReason: "Connects a geological process to a specific, important geographic region."
    },
    {
        topic: "Economics",
        bad: "What is supply and demand?",
        badReason: "Abstract theory. Hard to relate to.",
        good: "Explain the concept of 'Supply and Demand' using the example of a new, popular video game release. Use a 2-paragraph summary for a beginner economics student.",
        goodReason: "Concrete, relatable example (video games) to ground an abstract theory."
    },
    {
        topic: "Sociology",
        bad: "What is culture?",
        badReason: "Too abstract. Could cover anything from food to politics.",
        good: "Define 'Material Culture' vs 'Non-material Culture'. Provide 3 specific examples of each for a 10th grade sociology project.",
        goodReason: "Distinguishes between key sub-categories with specific example requests."
    },
    {
        topic: "Government",
        bad: "What is democracy?",
        badReason: "Dictionary definition.",
        good: "Compare 'Direct Democracy' to 'Representative Democracy'. List one modern country that uses each system and explain which one the US uses.",
        goodReason: "Comparative task with real-world examples and a specific context application."
    },
    {
        topic: "Geography",
        bad: "Tell me about the Amazon Rainforest.",
        badReason: "Too broad. Biology? Geography? Deforestation?",
        good: "Explain the global importance of the Amazon Rainforest. Focus specifically on its role in 'Carbon Sequestration' for a biology presentation.",
        goodReason: "Narrowed focus on one specific scientific/environmental role."
    },
    {
        topic: "Human Geography",
        bad: "What is urbanization?",
        badReason: "Dry, academic definition.",
        good: "Explain the main 'push and pull' factors that cause people to move from rural areas to big cities. List 3 examples of each in a bulleted list.",
        goodReason: "Uses a standard geographic framework (Push/Pull) to structure the answer."
    },
    {
        topic: "Economics",
        bad: "What are taxes?",
        badReason: "Too broad. Income tax? Sales tax? Property tax?",
        good: "Explain the difference between 'Direct' and 'Indirect' taxes. Provide one common example for each that a high school student would encounter.",
        goodReason: "Comparative request focusing on relatable examples for the target audience."
    },
    {
        topic: "Sociology",
        bad: "What is globalization?",
        badReason: "Generic summary of something very complex.",
        good: "Analyze the impact of 'Globalization' on local cultures, specifically focusing on food and movies. List 2 pros and 2 cons in a table.",
        goodReason: "Specifies a focus area (Food/Media) and requires a balanced pros/cons table."
    },
    {
        topic: "Geography",
        bad: "What is latitude and longitude?",
        badReason: "Basic definition that doesn't help you use them.",
        good: "Explain how to find a location on a map using Latitude and Longitude. Use an analogy of an 'X and Y grid' for an 8th grade geography class.",
        goodReason: "Focuses on the practical 'how-to' using a relatable math model (the grid)."
    },
    {
        topic: "Government",
        bad: "What are the three branches of US government?",
        badReason: "Known facts. Too simple.",
        good: "Explain the concept of 'Checks and Balances' between the three branches of the US Government. Give one specific example of how the President can check the Congress.",
        goodReason: "Analyzes the *relationship* between the groups, rather than just listing them."
    },
    {
        topic: "Human Geography",
        bad: "How many people are in the world?",
        badReason: "Changing numbers. Doesn't lead to deeper learning.",
        good: "Explain the concept of 'Population Density'. Compare a country with high density like Singapore to one with low density like Australia in 3 paragraphs.",
        goodReason: "Analyzes a geographic metric using two contrasting real-world case studies."
    },
    {
        topic: "Economics",
        bad: "What is a monopoly?",
        badReason: "Likely to talk about the board game first.",
        good: "Explain what a 'Monopoly' is in business. Why are they often considered bad for consumers? Give one historical example from the US (like Standard Oil).",
        goodReason: "Critical thinking task asking for the 'why' plus a historical relevant example."
    },
    {
        topic: "Sociology",
        bad: "What are social norms?",
        badReason: "Vague. Could be about anything from manners to laws.",
        good: "Provide 3 examples of 'unspoken social norms' in a school cafeteria. Explain what happens (the social consequence) when someone breaks them.",
        goodReason: "Connects an abstract concept to a highly relatable student environment (the cafeteria)."
    },
    {
        topic: "Geography",
        bad: "What is a desert?",
        badReason: "You'll just get 'it's hot and sandy'.",
        good: "Explain why Antarctica is technically classified as a desert. Contrast it with the Sahara Desert using a comparative table focus on rainfall and temperature.",
        goodReason: "Educational challenge that uses an interesting 'subversion' of typical desert facts."
    },
    {
        topic: "Geography",
        bad: "What are renewable resources?",
        badReason: "Standard list of 'wind, solar, etc'.",
        good: "Compare Wind energy to Solar energy. Create a table showing which one is better for different geographic locations (like a coastal plain vs. a desert).",
        goodReason: "Applies environmental science to specific geographic locations."
    },
    {
        topic: "Social Studies",
        bad: "What is human rights?",
        badReason: "Extremely broad. No focus.",
        good: "Explain what the 'Universal Declaration of Human Rights' (1948) is. Summarize the importance of the top 3 rights listed in the document for a history project.",
        goodReason: "Focuses on a specific landmark document and analyzes its core components."
    },

    // ARTS & MUSIC
    {
        topic: "Art History",
        bad: "Who was Leonardo da Vinci?",
        badReason: "Massive biography. Lacks focus on his 'Renaissance Man' identity.",
        good: "Explain why Leonardo da Vinci is known as the ultimate 'Renaissance Man'. List 3 of his achievements outside of painting (e.g., engineering, anatomy).",
        goodReason: "Focuses on a specific theme (polymathy) and requests diverse examples."
    },
    {
        topic: "Music Theory",
        bad: "What is a scale?",
        badReason: "Too complex. Could lead to every mode or just 'do re mi'.",
        good: "Explain the pattern of 'Whole Steps and Half Steps' for a Major Scale. Show the pattern for the C Major scale on a piano for a beginner.",
        goodReason: "Technical breakdown of the underlying pattern with a concrete example (C Major)."
    },
    {
        topic: "Visual Arts",
        bad: "How do I draw?",
        badReason: "Too broad. Draw what? With what? Ink? Digital?",
        good: "Provide a 5-step beginner's guide to drawing 'one-point perspective'. Use a simple example of drawing a straight road disappearing into the distance.",
        goodReason: "Specific artistic technique with a structured guide and a clear exercise."
    },
    {
        topic: "Photography",
        bad: "What is a good photo?",
        badReason: "Completely subjective. No technical direction.",
        good: "Explain the 'Rule of Thirds' in photography. How does it help create a more balanced and interesting image? Write it for a beginner photography course.",
        goodReason: "Focuses on a foundational compositional rule and its purpose."
    },
    {
        topic: "Art History",
        bad: "What is Impressionism?",
        badReason: "General summary. Lacks focus on the *technique* used.",
        good: "Describe the primary techniques used by Impressionist painters like Monet. Focus on brushstrokes and light in 2 short paragraphs.",
        goodReason: "Narrowed focus on specific artistic methods and their visual effect."
    },
    {
        topic: "Graphic Design",
        bad: "What is a good logo?",
        badReason: "Subjective. AI can't see 'good' without design rules.",
        good: "List the 5 key principles of logo design (Simplicity, Memorability, Versatility, etc.). Briefly explain why each one is important for a branding project.",
        goodReason: "Relies on established industry principles to structure a professional answer."
    },
    {
        topic: "Music History",
        bad: "Tell me about Jazz.",
        badReason: "100 years of music in one prompt? Too broad.",
        good: "Explain the importance of 'Improvisation' in Jazz music. Contrast this with the structure of Classical music for a music appreciation class.",
        goodReason: "Comparative request focusing on a core, distinguishing element of the genre."
    },
    {
        topic: "Art History",
        bad: "What is Surrealism?",
        badReason: "General summary that might just describe 'weird art'.",
        good: "Analyze the themes of Surrealism using Salvador Dalí's 'The Persistence of Memory' (the melting clocks) as an example. Explain its connection to the subconscious.",
        goodReason: "Focuses on a landmark work of art to explain the broader movement's philosophy."
    },
    {
        topic: "Music Theory",
        bad: "What are chords?",
        badReason: "Abstract definition. Need examples to understand.",
        good: "Explain how to build a 'Major Triad' chord. Use the C Major chord as an example and name the three specific notes it contains for a beginner pianist.",
        goodReason: "Foundational theory task with a clear example and specific note breakdown."
    },
    {
        topic: "Art",
        bad: "Teach me color theory.",
        badReason: "Massively broad. Color wheel? Psychology? Mixing?",
        good: "Compare 'Complementary Colors' to 'Analogous Colors'. Use a color wheel analogy and give 2 real-world examples of how artists use each for a painting class.",
        goodReason: "Comparative theory task with specific contextual examples for artists."
    },
    {
        topic: "Architecture",
        bad: "What are the best buildings?",
        badReason: "Purely subjective. AI doesn't have taste.",
        good: "Contrast the 'Gothic' architectural style with the 'Modernist' style. Create a table comparing their materials, structures, and primary design goals.",
        goodReason: "Objective comparative task focusing on distinct eras with a structured table output."
    },
    {
        topic: "Theater",
        bad: "How do I act?",
        badReason: "Too broad. Theater? Film? Voice acting?",
        good: "Explain the concept of 'The Method' acting style developed by Lee Strasberg. Give 2 examples of how an actor might use their own memories to play a sad scene.",
        goodReason: "Focuses on a specific, famous technique with actionable examples for actors."
    },
    {
        topic: "Music History",
        bad: "Tell me about Beethoven.",
        badReason: "Massive bio. Lacks musical significance.",
        good: "Analyze Beethoven's role in the transition from the Classical era to the Romantic era in music history. Focus on his '9th Symphony' in 3 paragraphs.",
        goodReason: "Historical transition focus using a landmark work as the case study."
    },
    {
        topic: "Graphic Design",
        bad: "What is typography?",
        badReason: "Likely just a list of fonts.",
        good: "Explain the difference between 'Serif' and 'Sans-Serif' fonts. When is it better to use each one in a school magazine project?",
        goodReason: "Comparative request focusing on practical usage for a specific project."
    },
    {
        topic: "Art History",
        bad: "What is Pop Art?",
        badReason: "Generic summary of 'comic book looking art'.",
        good: "Analyze the works of Andy Warhol in the context of the Pop Art movement. Why did he use everyday subjects like 'Campbell's Soup' for high art?",
        goodReason: "Philosophical analysis of a core movement leader's motivations."
    },
    {
        topic: "Photography",
        bad: "How do I use my camera?",
        badReason: "Every camera is different. Need an abstract photography concept.",
        good: "Explain the relationship between 'Aperture', 'Shutter Speed', and 'ISO' (The Exposure Triangle). Use a 'buckets of water' analogy to make it easy for a beginner.",
        goodReason: "Uses a brilliant standard analogy for the hardest foundational topic in photography."
    },
    {
        topic: "Modern Art",
        bad: "What is abstract art?",
        badReason: "Standard 'non-objective art' answer. Doesn't help one 'get it'.",
        good: "Explain how Abstract Expressionists like Jackson Pollock used 'Action Painting' to express emotion. Summarize his process in 2 short paragraphs.",
        goodReason: "Focuses on a specific artist's radical process to explain a difficult concept."
    },
    {
        topic: "Music Theory",
        bad: "What is rhythm?",
        badReason: "Dull, technical definition.",
        good: "Explain the difference between 4/4 time and 3/4 time for a music student. Use a 'walking' vs 'waltz' analogy to show the feel of each beat.",
        goodReason: "Distinguishes technical signatures using relatable physical movement analogies."
    },
    {
        topic: "Film",
        bad: "How do movies work?",
        badReason: "Too broad. Technology? Acting? Screenwriting?",
        good: "Analyze the role of a 'Screenwriter' vs. a 'Director' in basic movie production. Create a table of their primary responsibilities for a student film club.",
        goodReason: "Clear role distinction for a specific, relevant student audience."
    },
    {
        topic: "Career Advice",
        bad: "How do I get a job?",
        badReason: "No industry, no age, no experience level!",
        good: "I am a 10th grader looking for my first part-time job at a grocery store. provide 3 tips for my first interview and one sample answer to the question: 'Why do you want to work here?'",
        goodReason: "Strong context (10th grader, grocery store), specific task (interview tips), and a concrete example answer."
    },

    // LIFE SKILLS & PRODUCTIVITY
    {
        topic: "Productivity",
        bad: "How do I study?",
        badReason: "Too broad. AI doesn't know what you are studying or your learning style.",
        good: "Provide 3 different study techniques for a student who has 'test anxiety'. Include the 'Spider Diagram' and 'Retrieval Practice' as specific examples.",
        goodReason: "Focuses on a specific problem (test anxiety) and requests diverse, named methodologies."
    },
    {
        topic: "Time Management",
        bad: "Make me a routine.",
        badReason: "AI doesn't know your schedule, your goals, or your limits.",
        good: "Help me create a 'Deep Work' study routine for my biology exams. I have 2 hours of time after school. How should I break it up to stay focused (e.g., Pomodoro timing)?",
        goodReason: "Provides specific constraints (2 hours, biology) and asks for advice using a structured method (Pomodoro)."
    },
    {
        topic: "Health",
        bad: "Am I sick?",
        badReason: "Unsafe. AI is not a doctor! Always seek real medical advice.",
        good: "Provide a list of 5 healthy, high-protein snacks a high-school student can carry in their backpack for after-school sports. Include options that are nut-free.",
        goodReason: "Specific dietary goal (high protein), practical context (backpack/sports), and a safety constraint (nut-free)."
    },
    {
        topic: "Finance",
        bad: "How do I make money?",
        badReason: "Too vague. Could lead to risky or irrelevant advice.",
        good: "Explain the difference between 'Saving' and 'Investing' to a 15-year-old. Use an analogy of 'storing seeds in a jar' vs. 'planting them in a garden'.",
        goodReason: "Age-appropriate explanation using a brilliant, standard financial analogy."
    },
    {
        topic: "Study Skills",
        bad: "Help me take notes.",
        badReason: "Notes on what? A video? A lecture? A textbook?",
        good: "Explain the 'Cornell Note-Taking Method'. provide a visual template using text that shows how to layout the 'Questions', 'Notes', and 'Summary' sections.",
        goodReason: "Requests a specific, high-quality note-taking system and a visual layout template."
    },
    {
        topic: "Productivity",
        bad: "What should I do today?",
        badReason: "Complete lack of context/tasks. AI isn't your personal assistant.",
        good: "I have 4 tasks today: Math homework (1hr), Soccer (1.5hr), Reading (30m), and Chores (20m). Help me prioritize them if I am most tired in the evening.",
        goodReason: "Provides a full task list with a specific personal constraint (evening fatigue) to aid planning."
    },
    {
        topic: "Well-being",
        bad: "I'm always tired.",
        badReason: "Too vague. Could be medical, sleep habits, or stress.",
        good: "List 5 evidence-based 'Sleep Hygiene' tips for teenagers to help improve their focus during the school day. Summarize them in a bulleted list.",
        goodReason: "Focuses on a specific, non-medical behavioral area (sleep hygiene) for a particular goal (school focus)."
    },
    {
        topic: "Life Skills",
        bad: "How do I cook?",
        badReason: "Too broad. Beginners need a specific dish to start with.",
        good: "Provide a beginner's step-by-step guide to making a 'One-Pan Pasta' dish with vegetables. Include a list of ingredients and explain what 'al dente' means.",
        goodReason: "Specific, reachable goal for a beginner with built-in educational vocabulary check."
    },
    {
        topic: "Career",
        bad: "What should I be when I grow up?",
        badReason: "AI doesn't know your interests, skills, or favorite subjects.",
        good: "I love science, hate sitting at a desk, and am good at problem-solving. List 5 career paths that match these traits and briefly explain why they fit.",
        goodReason: "provides specific likes/dislikes and asks for career matches based on a clear profile."
    },
    {
        topic: "Productivity",
        bad: "How do I stop scrolling?",
        badReason: "Generic problem. Won't lead to actionable behavioral change.",
        good: "Provide 3 actionable 'Digital Detox' tips for a high school student that doesn't involve giving up their phone entirely. Use a bulleted list format.",
        goodReason: "Relatable problem with a specific constraint (don't take the phone away) to find moderate solutions."
    },
    {
        topic: "Study Skills",
        bad: "Read this for me.",
        badReason: "AI can't learn for you! Summarizing is better for checking understanding.",
        good: "I will paste a 3-page article about climate change below. please list the 5 most important 'Key takeaways' for a 10th grade science summary.",
        goodReason: "Uses AI as a tool to extract core info for a specific grade level summary."
    },
    {
        topic: "Communication",
        bad: "Write an email to my teacher.",
        badReason: "Email about what? Absence? A bad grade? A question?",
        good: "Draft a formal email to my math teacher asking for an extension on my homework because I was out sick. Include a clear subject line and a polite tone.",
        goodReason: "Provides the exact situation (extension/sickness), the recipient, and the required tone."
    },
    {
        topic: "Life Skills",
        bad: "Help me buy a car.",
        badReason: "Too broad. Used? New? Budget? Location?",
        good: "Provide a 5-step checklist for a first-time buyer inspecting a used car. What are the top 3 'red flags' I should look for when checking the engine?",
        goodReason: "Actionable checklist for a specific life event with a focus on 'red flags' for safety."
    },
    {
        topic: "Mental Health",
        bad: "I'm nervous.",
        badReason: "Nervous about a date? A speech? A shark?",
        good: "Provide a short 'Grounding Exercise' (like the 5-4-3-2-1 technique) to help me calm down before giving a big presentation in front of my class.",
        goodReason: "Specific situation (public speaking) and requests a proven psychological technique."
    },
    {
        topic: "Organization",
        bad: "My room is a mess.",
        badReason: "AI can't clean your room! It needs a specific strategy request.",
        good: "Teach me the '15-minute tidying' strategy for an overwhelmed student. Break it down into 3-minute chunks for different areas of a bedroom.",
        goodReason: "Requests a specific organizational strategy and its practical application."
    },
    {
        topic: "Finance",
        bad: "What are credit cards?",
        badReason: "Basic definition. Doesn't show the danger of debt.",
        good: "Explain how 'Interest Rates' on credit cards work using an analogy of 'renting money'. Why is it dangerous to only pay the minimum balance each month?",
        goodReason: "Uses a brilliant analogy and asks a critical thinking question about financial debt."
    },
    {
        topic: "Study Skills",
        bad: "How do I memorize things?",
        badReason: "Memorization strategy depends on the content (language vs date).",
        good: "Explain the 'Mnemonic Device' technique. provide 3 different examples for memorizing the planets in order and the order of operations in math.",
        goodReason: "Focuses on a specific technique and asks for multiple practical examples for school subjects."
    },
    {
        topic: "Productivity",
        bad: "How do I focus?",
        badReason: "Generic advice. AI needs to know the context of your distraction.",
        good: "I get distracted by my phone every 5 minutes when I study. Give me 3 'Focus Apps' or 'Phone settings' I can use to block distractive apps during my 1hr study session.",
        goodReason: "Pinpoints the exact distraction and asks for specific tool-based solutions."
    },
    {
        topic: "Health",
        bad: "How do I get fit?",
        badReason: "Completely broad. No level, no goals, no constraints.",
        good: "I am a total beginner looking for a full-body bodyweight workout I can do in my dorm room. Provide a 20-minute routine with simple exercises like pushups and squats.",
        goodReason: "Clear level (total beginner), context (dorm room), and equipment constraint (bodyweight only)."
    },
    {
        topic: "Social Skills",
        bad: "Help me talk to my parents.",
        badReason: "Too vague. Talk about what? A bad grade? A trip? A conflict?",
        good: "I need to talk to my parents about a bad grade in Math. Draft 3 'I statements' that show I'm taking responsibility and have a plan to improve.",
        goodReason: "Uses a specific communication technique ('I statements') for a concrete difficult scenario."
    },
    {
        topic: "Physics",
        bad: "How do planes fly?",
        badReason: "Vagueness leads to a long lecture on fluid dynamics.",
        good: "Explain 'Bernoulli's Principle' and how it creates 'Lift' on an airplane wing. Use a simple analogy of air moving over a curved surface for a science poster.",
        goodReason: "Focuses on the specific physical principle and its application with an analogy."
    },
    {
        topic: "History",
        bad: "What happened in the 60s?",
        badReason: "Covers too many massive global events (Moon landing, Vietnam, Beatles, Civil Rights).",
        good: "Analyze the 'Space Race' between the US and USSR in the 1960s. Why was being the first to the moon such a major political goal? Summarize in 3 paragraphs.",
        goodReason: "Narrowed focus on one major 60s event and its political context."
    },
    {
        topic: "Math",
        bad: "Solve this triangle.",
        badReason: "AI needs the sides or angles to solve it!",
        good: "Find the hypotenuse of a right triangle where side A is 3cm and side B is 4cm. Show the Pythagorean theorem formula and each step of the calculation.",
        goodReason: "Provides the data and requests a guided, step-by-step solution."
    },
    {
        topic: "Writing",
        bad: "Make my paper better.",
        badReason: "Need the text and what part of it is 'not good'.",
        good: "Check this paragraph for 'redundant words' (like saying 'past history'). Highlight the words I should remove to make the writing more concise.",
        goodReason: "Specific editing goal (conciseness/redundancy) and a clear feedback method."
    },
    {
        topic: "Economics",
        bad: "How do I save money?",
        badReason: "Generic advice. AI doesn't know your income or goals.",
        good: "I want to save $500 for a new laptop by next summer. Create a simple monthly savings plan that shows how much I need to set aside each month starting today.",
        goodReason: "Provides a konkrete financial goal and timeline for a customized plan."
    },
    {
        topic: "Geography",
        bad: "Tell me about the ocean.",
        badReason: "Too broad. Fish? Tides? Pollution? Depth?",
        good: "Describe the different 'Zones' of the ocean (Sunlight, Twilight, Midnight). For each zone, list one animal that lives there and how it survives in those conditions.",
        goodReason: "Structural breakdown of a massive topic with specific biological addition for each part."
    },
    {
        topic: "Astronomy",
        bad: "What is a star?",
        badReason: "You'll get a general wiki-style summary.",
        good: "Explain how a star's color (Blue, White, Yellow, Red) relates to its temperature. Provide a sorted list from Hottest to Coolest for an astronomy project.",
        goodReason: "Focuses on a specific relationship (color/temp) and requests a sorted output."
    },
    {
        topic: "Literature",
        bad: "Summary of Frankenstein.",
        badReason: "Plot summary that might miss the philosophical point.",
        good: "Analyze the theme of 'Responsibility' in Mary Shelley's Frankenstein. How does Victor Frankenstein fail his creation? Write it for a high school essay outline.",
        goodReason: "Focuses on a specific core theme and requests a structural format."
    },
    {
        topic: "Math",
        bad: "What is a graph?",
        badReason: "Too vague. Bar graph? Line graph? Function graph?",
        good: "Explain how to plot coordinates (x, y) on a Cartesian Plane for a beginner. Use an analogy of 'walking to an address' in a city grid.",
        goodReason: "Age-appropriate teaching analogy for a fundamental math skill."
    },
    {
        topic: "Health",
        bad: "What should I eat?",
        badReason: "AI doesn't have your medical history or nutritional needs.",
        good: "Suggest 3 balanced 'Power Breakfasts' for a student who has an early morning sports practice. Focus on a mix of complex carbs and protein.",
        goodReason: "Specific nutritional goal and context (early sports) for the advice."
    },
    {
        topic: "Social Studies",
        bad: "How do laws work?",
        badReason: "Too broad. Covers everything from local ordinances to international law.",
        good: "Trace the path of a 'Bill' becoming a 'Law' in the US Congress. Use a numbered list to show the steps from being introduced to being signed by the President.",
        goodReason: "Detailed process request for a cornerstone of civics education."
    },
    {
        topic: "Computer Science",
        bad: "What is the internet?",
        badReason: "Generic summary.",
        good: "Explain the difference between the 'World Wide Web' (WWW) and the 'Internet'. Use an analogy of 'tracks' vs 'trains' for computer science class.",
        goodReason: "Clarifies a very common point of confusion using a clear analogy."
    },
    {
        topic: "Writing",
        bad: "Give me an ending.",
        badReason: "Ending to what story? What's the conflict?",
        good: "I am writing a story about a girl who discovers her cat is an alien. Provide 2 different ending ideas: one that is a happy reunion and one that is a surprising twist.",
        goodReason: "Provides story context and requests specific types of creative resolutions."
    },
    {
        topic: "Languages",
        bad: "Spanish phrases.",
        badReason: "AI needs a situation! Tourist? Student? Professional?",
        good: "I am a student visiting Mexico for a week. Create a list of 10 polite phrases for ordering street food and asking for prices in Spanish, including pronunciation help.",
        goodReason: "Clear context, specific goal, and added value (pronunciation)."
    },
    {
        topic: "Chemistry",
        bad: "Explain water.",
        badReason: "Too broad. Chemical formula? States of matter? Importance for life?",
        good: "Explain why water is called the 'Universal Solvent'. Describe why its polar molecular structure allows it to dissolve so many things for 9th grade chemistry.",
        goodReason: "Focuses on a specific unique property of water and the underlying chemical reason."
    },
    {
        topic: "Geometry",
        bad: "How big is a circle?",
        badReason: "Do you mean Area? Circumference? Or just diameter?",
        good: "Show me how to calculate the Circumference of a bicycle wheel with a 26-inch diameter. Include the formula and show the steps using Pi as 3.14.",
        goodReason: "Provides the data and requests a guided, step-by-step solution."
    },
    {
        topic: "Biology",
        bad: "Tell me about evolution.",
        badReason: "3.5 billion years of history? Too broad.",
        good: "Explain the concept of 'Natural Selection' using Charles Darwin's finches as an example. Focus on how beak shape changed based on the available food source.",
        goodReason: "Focuses on the core mechanism using a famous historical case study."
    },
    {
        topic: "History",
        bad: "What was the French Revolution?",
        badReason: "Very complex. Needs focus on a specific event or cause.",
        good: "Summarize the causes of the French Revolution for a 9th grade history project. Use the '3 Estates' system as the core explanation for the social inequality.",
        goodReason: "Focuses on the root cause and uses a key historical framework for the summary."
    },
    {
        topic: "Writing",
        bad: "Help with my conclusion.",
        badReason: "Conclusion for a movie review or a scientific research paper?",
        good: "I am writing an argumentative essay on why school uniforms are good. Help me write a conclusion that summarizes the main points and leaves a lasting final thought.",
        goodReason: "Provides the topic and requests a specific structural goal for the writing."
    },
    {
        topic: "Art",
        bad: "How do I color?",
        badReason: "Paints? Digital? Crayons? Need a specific medium and technique.",
        good: "Explain how to use 'Hatching' and 'Cross-hatching' to create shadow in a pencil sketch. Use an analogy of 'knitting' or 'woven fabric' for the lines.",
        goodReason: "Specific artistic technique with a helpful visual analogy for a common tool (pencil)."
    },
    {
        topic: "Entertainment",
        bad: "What's a good TV show?",
        badReason: "Too subjective. AI needs to know your preferred genre or mood.",
        good: "I'm looking for a sci-fi TV show similar to 'Stranger Things' that I can watch with my younger brother. Suggest 3 shows and mention their age ratings.",
        goodReason: "Provides a reference point (Stranger Things), specific genre, and a constraint (kid-friendly)."
    },
    {
        topic: "Sports",
        bad: "How do I play soccer?",
        badReason: "Too broad. You'll get every rule from offsides to throw-ins.",
        good: "Explain the 'Offside Rule' in soccer for a beginner. Use an analogy of a 'cherry picker' in basketball or a similar simple concept.",
        goodReason: "Narrowed focus on one specific rule and requests a helpful analogy."
    },
    {
        topic: "Fitness",
        bad: "Give me a workout.",
        badReason: "AI doesn't know your goals or equipment.",
        good: "Design a 15-minute 'desk stretch' routine for a student who spends 6 hours a day studying. Focus on neck, shoulders, and lower back.",
        goodReason: "Specific context (studying at desk) and clear area focus (neck/shouders/back)."
    },
    {
        topic: "Cooking",
        bad: "How do I make eggs?",
        badReason: "Fried? Scrambled? Poached? Omelet?",
        good: "Provide a foolproof guide to making perfect scrambled eggs. Include 2 small tips for making them extra 'fluffy' and use a numbered list for the steps.",
        goodReason: "Specific dish and a particular quality goal (fluffy) with a clear format."
    },
    {
        topic: "Gardening",
        bad: "How do I grow plants?",
        badReason: "Indoor? Outdoor? Flowers? Vegetables?",
        good: "I want to start a small indoor herb garden in my kitchen. List 3 easy-to-grow herbs and provide one tip for how much sunlight each needs.",
        goodReason: "Specific context (indoor/kitchen) and a narrowed list of items with care instructions."
    },
    {
        topic: "DIY",
        bad: "How do I fix my room?",
        badReason: "Fixing a hole in the wall? Painting? Redecorating?",
        good: "Provide a 5-step guide to painting a single 'accent wall' in a bedroom. Mention what type of tape I should use to get clean lines.",
        goodReason: "Specific project (accent wall) and a particular technical detail request (tape)."
    },
    {
        topic: "Travel",
        bad: "Where should I go on vacation?",
        badReason: "AI isn't a travel agent without your budget and interests.",
        good: "I'm a college student with a tight budget in Europe. Suggest 3 'hidden gem' cities that are affordable and have great street food culture.",
        goodReason: "Specific profile (student/budget/location) and clear interests (hidden gems/street food)."
    },
    {
        topic: "Shopping",
        bad: "What laptop should I buy?",
        badReason: "Need a budget and what you'll use it for (gaming, coding, writing).",
        good: "I need a laptop for high school that costs under $700. I mainly use it for Google Docs, watching YouTube, and light coding in Python. Suggest 2 models.",
        goodReason: "Provides a budget, specific use cases, and requests a limited number of suggestions."
    },
    {
        topic: "Etiquette",
        bad: "How do I be polite?",
        badReason: "Etiquette varies wildly by culture and situation.",
        good: "Provide 3 tips for 'Thank You' note etiquette after receiving a gift from a relative. Should I mention the specific gift? Write it for a teenager.",
        goodReason: "Specific situation and a particular question about the content of the note."
    },
    {
        topic: "Academic",
        bad: "Explain research.",
        badReason: "Scientific research? Literature review? Quantitative? Qualitative?",
        good: "Explain the difference between a 'Primary Source' and a 'Secondary Source' for a history research paper. Give 2 examples of each.",
        goodReason: "Distinguishes between two core academic concepts with specific example requests."
    },
    {
        topic: "Analysis",
        bad: "Critique this.",
        badReason: "AI needs the text and what criteria you want it to critique.",
        good: "Analyze the 'Tone' of the following marketing email. Is it too aggressive or just right for a young audience? Give one suggestion for making it sound more friendly.",
        goodReason: "Specific criteria (tone), target audience, and an actionable improvement request."
    },
    {
        topic: "Theory",
        bad: "What is games theory?",
        badReason: "Complex mathematical field. You'll get lost in equations.",
        good: "Explain the 'Prisoner's Dilemma' in Game Theory using a simple story about two students who both broke a school rule. Why is it hard for them to cooperate?",
        goodReason: "Uses a narrative to explain a difficult theory in a relatable context."
    },
    {
        topic: "Trivia",
        bad: "Tell me something cool.",
        badReason: "Too generic. AI will give a random fact you might already know.",
        good: "Tell me an interesting 'Science Fact' about octopuses that most people don't know. Focus on their biology or intelligence.",
        goodReason: "Specific category (science/octopuses) and focus area."
    },
    {
        topic: "Music",
        bad: "What should I listen to?",
        badReason: "Subjective. Need a genre or 'vibe'.",
        good: "I'm looking for 'Lo-fi' music to study to. Suggest 3 artists or channels that are known for having no lyrics and a relaxing beat.",
        goodReason: "Specific genre and a clear use case (studying) with a particular constraint (no lyrics)."
    },
    {
        topic: "Design",
        bad: "Make this look good.",
        badReason: "AI can't 'see' your design style without a brief.",
        good: "Provide 3 'Complementary Color' palettes for a website about a beach resort. Include the hex codes for a primary blue and an accent orange.",
        goodReason: "Specific theme and technical request (color palettes/hex codes)."
    },
    {
        topic: "Safety",
        bad: "Is it safe to go out?",
        badReason: "AI can't monitor real-time safety or your location.",
        good: "Provide a 5-point 'Digital Safety' checklist for a student using a public Wi-Fi network at a coffee shop for the first time.",
        goodReason: "Specific, non-real-time safety advice for a common student scenario."
    },
    {
        topic: "Health",
        bad: "How do I sleep better?",
        badReason: "Generic problem. Need specific habits to analyze.",
        good: "Explain the concept of 'Blue Light' and how it affects sleep. Provide 2 suggestions for how a student can reduce blue light exposure before bed.",
        goodReason: "Focuses on a specific biological factor and requests actionable solutions."
    },
    {
        topic: "Finance",
        bad: "What is a bank?",
        badReason: "Too simple. Likely gives a dictionary definition.",
        good: "Explain the difference between a 'Checking Account' and a 'Savings Account' for a teenager opening their first account. Mention why interest matters.",
        goodReason: "Comparative look at two common products with a specific callout for a key concept (interest)."
    },
    {
        topic: "Productivity",
        bad: "Help me focus.",
        badReason: "Vagueness leads to 'just put your phone away' advice.",
        good: "I struggle with 'task paralysis' when I have a big project due. Explain the '2-minute rule' and how it can help me get started on a 5-page history report.",
        goodReason: "Identifies a specific psychological barrier and requests a named productivity technique."
    },
    {
        topic: "Writing",
        bad: "Write a letter.",
        badReason: "To whom? About what? Formal or informal?",
        good: "Draft a polite letter of resignation for a part-time job at a library. Mention my last day will be in two weeks and thank them for the opportunity.",
        goodReason: "Precise situation, tone, and necessary details (last day, thanks)."
    },
    {
        topic: "Hobbies",
        bad: "How do I play D&D?",
        badReason: "300 pages of rules in one prompt? Too much.",
        good: "Explain the difference between a 'D20' and a 'D6' in Dungeons & Dragons. When do I use each one during a typical combat turn?",
        goodReason: "Narrowed focus on one specific tool of the game and its usage."
    },
    {
        topic: "Science",
        bad: "Explain space.",
        badReason: "Infinite topic. Literal and metaphorical.",
        good: "Explain the concept of 'Light Years' to a middle schooler. If a star is 10 light years away, what does that mean for the light we see tonight?",
        goodReason: "Age-appropriate explanation of a fundamental measurement with a check for understanding."
    },
    {
        topic: "Career",
        bad: "How do I interview?",
        badReason: "Interview for what? A CEO position or a volunteer spot?",
        good: "Provide 3 tips for a 'Video Interview' (like on Zoom). Mention one thing I should check about my background and one thing about my audio.",
        goodReason: "Specific format (video) and particular technical check requests."
    },
    {
        topic: "Language",
        bad: "Speak Spanish.",
        badReason: "Not a task. AI will just say 'Hola'.",
        good: "Act as a Spanish language partner. I want to practice ordering breakfast at a cafe. You start the conversation as the waiter.",
        goodReason: "Immersive persona, specific scenario, and clearly defines the 'starting' role."
    },
    {
        topic: "Literature",
        bad: "Tell me about metaphors.",
        badReason: "Dictionary definition.",
        good: "Identify and explain the metaphor in the following sentence: 'The classroom was a zoo during the fire drill.' why is this an effective metaphor?",
        goodReason: "Interactive task (identify) and an analytical 'why' question."
    },
    {
        topic: "Math",
        bad: "Explain graphs.",
        badReason: "Dozens of types. Which one?",
        good: "When is a 'Line Graph' better than a 'Bar Graph'? Provide a specific example of data that is best shown as a trend over time.",
        goodReason: "Comparative selection criteria with a request for a concrete example."
    },
    {
        topic: "Art",
        bad: "Make it look professional.",
        badReason: "Subjective. 'Professional' for a law firm or a creative agency?",
        good: "I have a presentation slide about 'Climate Change'. Suggest 3 ways to make it look more professional using 'Whitespace' and a limited color palette.",
        goodReason: "Provides a topic and asks for specific design principles (whitespace/palette) to be applied."
    },
    {
        topic: "History",
        bad: "Talk about kings.",
        badReason: "Thousands of kings in history. Which one?",
        good: "Analyze King Henry VIII's impact on the English Reformation. Why did he want to break away from the Catholic Church? Summarize in 3 bullet points.",
        goodReason: "Focuses on a specific figure and a major historical event with a structured output."
    },
    {
        topic: "Science",
        bad: "Why does it rain?",
        badReason: "Standard science fact. Might be too simple.",
        good: "Explain the 'Condensation' part of the water cycle. How do tiny water droplets eventually turn into rain clouds? Write it for a 4th grade project.",
        goodReason: "Narrowed focus on one stage of a cycle for a specific age group."
    },
    {
        topic: "Writing",
        bad: "Fix my grammar.",
        badReason: "AI needs the text!",
        good: "I will paste a sentence below. Please check if I used 'it's' or 'its' correctly. explain the rule for the difference between the two.",
        goodReason: "Pinpoints a specific grammar hurdle and asks for the underlying rule."
    },
    {
        topic: "Life Skills",
        bad: "How do I be a leader?",
        badReason: "Abstract 'business-speak' advice.",
        good: "Provide 3 ways a student can show 'Leadership' during a group project if they aren't the official group leader. Focus on organization and communication.",
        goodReason: "Relatable scenario for students and focuses on 'informal' leadership skills."
    },
    {
        topic: "Finance",
        bad: "How do I get rich?",
        badReason: "Likely leads to scams or irrelevant high-level investing advice.",
        good: "Explain the 'Power of Compound Interest' using an analogy of a 'snowball rolling down a hill'. show a simple example of $100 growing over 10 years.",
        goodReason: "Focuses on a core mathematical principle of finance with a clear analogy and example."
    },
    {
        topic: "Geography",
        bad: "What are maps?",
        badReason: "Too simple.",
        good: "Explain the difference between a 'Physical Map' and a 'Political Map'. Provide 2 examples of what information you'd find on each for a 6th grade test.",
        goodReason: "Comparative look at map types with specific data requirements."
    },
    {
        topic: "Tech",
        bad: "What is an app?",
        badReason: "Generic. Usually results in 'software for your phone'.",
        good: "Explain the difference between a 'Native App', a 'Web App', and a 'Hybrid App'. Which one is usually faster and why?",
        goodReason: "Technical comparison of architecture with an analytical 'why' question."
    },
    {
        topic: "Study Skills",
        bad: "How do I take notes?",
        badReason: "Note-taking depends on the subject and format.",
        good: "Explain the 'Charting Method' of note-taking. provide a text-based table template that shows how to use it for comparing 3 different historical figures.",
        goodReason: "Requests a specific high-quality system and a visual template for a particular use case."
    },
    {
        topic: "Writing",
        bad: "Write my homework.",
        badReason: "Ethical violation and unhelpful for learning.",
        good: "I have to write a 500-word essay about the themes in '1984'. Help me brainstorm a thesis statement and 3 main points I could use for my outline.",
        goodReason: "Focuses on the 'pre-writing' and 'structuring' phase to aid the student's own work."
    },
    {
        topic: "Communication",
        bad: "Talk to my friend.",
        badReason: "About what? Conflict? A party? A secret?",
        good: "I need to tell my friend that I can't go to their birthday party. Draft a polite but honest text message that shows I'm sorry for missing it.",
        goodReason: "Clear situation and requested tone for a common personal interaction."
    },
    {
        topic: "Architecture",
        bad: "What's a cool building?",
        badReason: "Subjective.",
        good: "Explain the architectural concept of 'Form follows Function'. Use a modern skyscraper as an example of why it looks the way it does.",
        goodReason: "Analyzes a core design philosophy through a concrete architectural example."
    },
    {
        topic: "Physics",
        bad: "What is motion?",
        badReason: "Too broad. Speed? Velocity? Acceleration? Friction?",
        good: "Explain the difference between 'Speed' and 'Velocity' for a high school student. Use an analogy of 'driving in a circle' to show why they aren't the same.",
        goodReason: "Distinguishes between two commonly confused terms using a clear directional analogy."
    },
    {
        topic: "History",
        bad: "Who was Napoleon?",
        badReason: "Massively complex. You'll get every battle in Europe.",
        good: "Analyze Napoleon's 'Napoleonic Code'. Why was this laws system so significant for the future of Europe? Summarize in 3 bullet points.",
        goodReason: "Focuses on a specific legacy/document rather than just military history."
    },
    {
        topic: "Writing",
        bad: "Fix my essay.",
        badReason: "Need the text!",
        good: "I will paste my introduction below. please check if my 'Thesis Statement' is clear and strong. Suggest one way to make it more specific.",
        goodReason: "Pinpoints a specific critical part of an essay and asks for constructive feedback."
    },
    {
        topic: "Economics",
        bad: "What is money?",
        badReason: "Too broad. History of barter? Fiat currency? Digital money?",
        good: "Explain the 3 functions of money (Medium of Exchange, Unit of Account, Store of Value) using an analogy of 'trading school supplies'.",
        goodReason: "Uses a theoretical framework and a relatable student analogy."
    },
    {
        topic: "Art",
        bad: "How do I sketch?",
        badReason: "Need a specific subject or technique.",
        good: "Explain the 'Gesture Drawing' technique. Why do artists use it to capture movement and energy in a quick 30-second sketch?",
        goodReason: "Specific artistic methodology and an analytical question about its purpose."
    },
    {
        topic: "Science",
        bad: "Tell me about the ocean.",
        badReason: "Too broad.",
        good: "Explain how 'Deep Sea Hydrothermal Vents' support life without any sunlight. focus on 'Chemosynthesis' for a 10th grade biology class.",
        goodReason: "Deep dive into a specific, high-level scientific niche with a core concept focus."
    },
    {
        topic: "Social Media",
        bad: "Make a post.",
        badReason: "About what? For who?",
        good: "Create a LinkedIn-style post for a high school student celebrating their first internship. Keep the tone professional and humble.",
        goodReason: "Precise platform (LinkedIn), scenario (internship), and defined tone."
    }
];

export const getRandomExamples = (count = 1) => {
    const shuffled = [...promptExamples].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};
