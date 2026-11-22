/*
 * SmallTalk – content datasets
 * ------------------------------------------------------------
 * Add new prompts by appending strings to any array below.
 * No other file needs to change.
 *
 *   questions → the student sees a QUESTION and writes a 2-sentence answer
 *   answers   → the student sees a STATEMENT and writes the question for it
 */
window.SMALLTALK_DATA = {
  b2: {
    questions: [
      "What do you usually do to relax after a stressful day at work or university?",
      "Do you think people should be allowed to work from home all the time? Why or why not?",
      "Describe a time when you had to learn something difficult. How did you cope?",
      "How has technology changed the way you keep in touch with friends?",
      "If you could live in any city in the world, where would you choose and why?",
      "What are the advantages of studying in a group rather than alone?",
      "How important is it to you to eat healthily, and what do you do to achieve this?",
      "Have you ever had a problem while travelling? What happened?",
      "Would you rather have a high salary or a job you really enjoy? Why?",
      "What do you think is the biggest challenge facing young people today?",
      "How do you usually prepare for an important exam or presentation?",
      "Is it better to rent or to buy a home? What is your opinion?",
      "What kind of music do you listen to when you need to concentrate, and does it really help?",
      "Tell me about a person who has had a big influence on your life.",
      "How do you think your town or city could be improved for people your age?",
      "What would you do if you were offered a job in another country?"
    ],
    answers: [
      "I've been learning the guitar for about three years now.",
      "Honestly, I'd much rather take the train because it's less stressful than driving.",
      "We usually go to the mountains for a week in August.",
      "It took me nearly two hours because the traffic was dreadful.",
      "My sister is the one who persuaded me to apply for the scholarship.",
      "I'm not sure yet, but I'm thinking of studying abroad next year.",
      "Mostly because the rent in the city centre is far too high.",
      "No, I've never been there, but I'd love to go one day.",
      "I'd say it's the best decision I've made in the last few years.",
      "Usually just a quick sandwich, as I don't have much time at lunch.",
      "Because I wanted to improve my chances of finding a better job.",
      "Since last September, when the company moved to the new office.",
      "Twice a week, usually on Tuesday and Thursday evenings after work.",
      "I'd have to say my grandmother, because she taught me to be independent.",
      "Not really, I find that online shopping is much more convenient.",
      "About forty minutes by bus, but it's quicker if I cycle."
    ]
  },

  c1: {
    questions: [
      "To what extent should governments regulate social media platforms in the interest of public safety?",
      "Is it ever justifiable to prioritise economic growth over environmental protection?",
      "Some argue that a university degree is no longer a guarantee of career success. How far do you agree?",
      "What role should art and culture play in a society facing economic hardship?",
      "Do you think the notion of a 'work-life balance' is realistic in today's competitive job market?",
      "How might artificial intelligence reshape the concept of creativity?",
      "Should voting be compulsory in a democratic society? Weigh up the arguments.",
      "In your view, does globalisation erode cultural identity or enrich it?",
      "Is there a point at which personal privacy must be sacrificed for collective security?",
      "How reliable is intuition compared with rational analysis when making major decisions?",
      "Are people today better informed, or merely more exposed to information?",
      "What does it mean to say that someone 'has the courage of their convictions'?",
      "Can a society be considered truly meritocratic when access to education is unequal?",
      "How far is it reasonable to hold public figures to a higher moral standard than ordinary citizens?",
      "Does the pursuit of perfection help or hinder personal fulfilment?",
      "Should a government's priority be the wellbeing of its own citizens or its global responsibilities?"
    ],
    answers: [
      "Not so much the salary as the opportunity to have a genuine impact on the community.",
      "Had I known the deadline was so tight, I would have started far earlier.",
      "On balance, I'd argue that the benefits outweigh the drawbacks, albeit only marginally.",
      "It's hardly surprising, given how little investment the sector has received over the past decade.",
      "Only after months of deliberation did the committee reach a unanimous decision.",
      "By and large, I find that people tend to underestimate how adaptable they really are.",
      "I suppose it depends on whether you regard short-term convenience as outweighing long-term consequences.",
      "Far from being a setback, the failure turned out to be the making of her career.",
      "The reason I hesitate is that the evidence on the subject remains, at best, inconclusive.",
      "Well, it's a double-edged sword: it empowers some, yet it leaves others behind.",
      "Not until I moved abroad did I fully appreciate how much I had taken for granted.",
      "I'd be lying if I said I wasn't a little apprehensive about the whole thing.",
      "Frankly, it's the sort of decision that can only be made with the benefit of hindsight.",
      "Provided that the funding is secured, the project should be completed by the end of the year.",
      "What struck me most was not the scale of the exhibition but the sheer attention to detail.",
      "She would have accepted the offer had it not been for the relocation clause."
    ]
  }
  
};

/*
 * Cambridge Speaking Simulator content
 * part1: topic sets (3 questions each) | part2: two photos + task
 * part3: collaborative task + options + Part 4 discussion questions
 */
window.SMALLTALK_SPEAKING = {
  b2: {
    part1: [
      { topic: "Free time", questions: ["What do you enjoy doing at weekends?", "Tell me about a hobby you would like to try.", "How do you usually spend time with your friends?"] },
      { topic: "Study and work", questions: ["What are you studying, and why did you choose it?", "What kind of job would you like to have in the future?", "Do you prefer studying alone or with other people?"] },
      { topic: "Travel", questions: ["Where did you go on your last holiday?", "Do you prefer city breaks or beach holidays?", "What place in your country would you recommend to a visitor?"] }
    ],
    part2: [
      { task: "Compare the two photographs and say why the people might have chosen to travel in these ways.",
        photos: [{ alt: "A crowded commuter train at rush hour", src: "speaking/rush_hour.jpg" }, { alt: "A person cycling along a quiet country road", src: "speaking/cycling_country_road.jpg" }] },
      { task: "Compare the two photographs and say how the people might be feeling in these situations.",
        photos: [{ alt: "Students revising together in a library", src: "speaking/students_revising.jpg" }, { alt: "A student studying alone at home late at night", src: "speaking/student_studying.jpg" }] }
    ],
    part3: [
      { task: "Talk about how each idea could encourage more people to use public transport, then decide which two would be most effective.",
        options: ["Cheaper tickets", "More frequent services", "Free Wi-Fi on board", "Safer bus stops", "Real-time travel apps"],
        discussion: ["Why do some people prefer to use their own car?", "How could cities reduce traffic in the future?", "Do you think public transport should be free? Why or why not?"] },
      { task: "Talk about how useful each activity could be for helping new students feel welcome, then decide which two are best.",
        options: ["A campus tour", "A welcome party", "A buddy system", "An online forum", "A free lunch"],
        discussion: ["How important is it to make friends at university?", "What makes a good teacher?", "Is it better to study in your own country or abroad?"] }
    ]
  },

  c1: {
    part1: [
      { topic: "Technology", questions: ["How has technology changed the way you work or study?", "Do you think we rely too heavily on our phones?", "What new technology are you most looking forward to?"] },
      { topic: "Work and career", questions: ["What qualities do you think make someone successful at work?", "How important is job satisfaction compared with salary?", "Would you ever consider working abroad?"] },
      { topic: "Culture and identity", questions: ["What traditions are important in your family or community?", "How far do you think language shapes identity?", "Is it important to preserve local customs?"] }
    ],
    part2: [
      { task: "Compare the two photographs and say what challenges the people might face, and how they might overcome them.",
        photos: [{ alt: "A surgeon operating with robotic equipment", src: "" }, { alt: "A farmer working a field by hand", src: "" }] },
      { task: "Compare the two photographs and say what the people might be gaining and losing in these situations.",
        photos: [{ alt: "A family eating dinner while all looking at phones", src: "" }, { alt: "A group hiking together with no phones", src: "" }] }
    ],
    part3: [
      { task: "Discuss how each factor could influence a company's decision to introduce a four-day working week, then decide which is most significant.",
        options: ["Employee wellbeing", "Productivity", "Customer expectations", "Operating costs", "Competitors' practices"],
        discussion: ["Is flexible working likely to widen or narrow the gap between different types of job?", "To what extent should employers be responsible for their staff's wellbeing?", "How might work look in thirty years' time?"] },
      { task: "Discuss how effective each measure might be in protecting a city's cultural heritage, then decide which would have the greatest long-term impact.",
        options: ["Stricter planning laws", "Tourist taxes", "School education programmes", "Public funding for restoration", "Digital archives"],
        discussion: ["Should heritage ever take priority over development?", "How can tourism both help and harm local culture?", "Who should pay for preserving historic sites?"] }
    ]
  }
};