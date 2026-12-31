// ---------- Verses: key Sanskrit line, plain-English meaning, keywords ----------
const V = {
"2.3":["क्लैब्यं मा स्म गमः पार्थ","Do not give in to faint-heartedness. Shake off this weakness and stand up.","fear afraid scared nervous courage give up quit"],
"2.14":["मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः","Pleasure and pain come and go like winter and summer. Learn to bear them patiently.","pain hard suffering phase difficult illness tough"],
"2.20":["न जायते म्रियते वा कदाचित्","The Self is never born and never dies; it is not destroyed when the body is.","death died passed away loss grief"],
"2.22":["वासांसि जीर्णानि यथा विहाय","As a person puts aside worn clothes for new ones, the soul moves from one body to another.","death died mother father grandmother grandfather grief mourning"],
"2.38":["सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ","Meet joy and sorrow, gain and loss, victory and defeat with the same balance, and then act.","competition win lose conflict decision risk"],
"2.47":["कर्मण्येवाधिकारस्ते मा फलेषु कदाचन","Your right is to your action, never to its fruits. Do not let results be your motive, or slip into inaction.","result exam promotion job interview work effort reward appraisal salary"],
"2.48":["समत्वं योग उच्यते","Act steadily, letting go of attachment to success or failure. This evenness of mind is yoga.","failure failed success pressure stress rejected"],
"2.56":["दुःखेष्वनुद्विग्नमनाः सुखेषु विगतस्पृहः","One whose mind is unshaken in sorrow, and free of craving, fear and anger, is called steady in wisdom.","anxiety anxious worry calm upset"],
"2.62":["ध्यायतो विषयान्पुंसः सङ्गस्तेषूपजायते","Dwelling on objects breeds attachment; attachment breeds desire; desire breeds anger.","addiction phone social media obsessed crush craving distraction"],
"2.63":["क्रोधाद्भवति सम्मोहः","Anger clouds judgement, a clouded mind forgets what it knows, and then good sense is lost.","angry anger temper shout fight argument rage"],
"2.70":["आपूर्यमाणमचलप्रतिष्ठं","As the ocean stays still while rivers pour into it, peace comes to one who is not swept away by every desire.","restless peace want desire comparison"],
"3.8":["नियतं कुरु कर्म त्वं कर्म ज्यायो ह्यकर्मणः","Do the duty before you. Action is better than inaction.","lazy laziness procrastinate motivation stuck bored delay"],
"3.21":["यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः","Whatever a respected person does, others follow. Lead by your example.","team boss manager leader parent child children kids"],
"3.35":["श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्","Better your own path done imperfectly than another's done well.","career choose compare friends others passion pressure parents"],
"4.38":["न हि ज्ञानेन सदृशं पवित्रमिह विद्यते","Nothing purifies like knowledge; with practice one finds it within, in time.","confused learn study knowledge understand"],
"4.39":["श्रद्धावाँल्लभते ज्ञानं","The one with faith, dedication and self-control gains wisdom, and through it, peace.","doubt faith trust confidence"],
"5.10":["ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः","Offer your work to the Divine and drop attachment; then you stay untouched, like a lotus leaf in water.","office politics criticism burnout"],
"5.22":["ये हि संस्पर्शजा भोगा दुःखयोनय एव ते","Pleasures born of the senses begin and end, and carry the seeds of sorrow. The wise do not rest their happiness on them.","money shopping spend temptation habit"],
"6.5":["उद्धरेदात्मनात्मानं नात्मानमवसादयेत्","Lift yourself by your own mind; do not drag yourself down. The mind can be your friend or your enemy.","worthless useless self esteem confidence failure lonely alone sad"],
"6.17":["युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु","Balance in food, rest, work and recreation is the yoga that ends sorrow.","sleep health tired exhausted balance burnout eating"],
"6.26":["यतो यतो निश्चरति मनश्चञ्चलमस्थिरम्","Whenever the restless mind wanders, gently bring it back under your own care.","overthink overthinking thoughts focus concentrate night"],
"6.35":["अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते","The mind is hard to hold, but it can be trained by steady practice and detachment.","mind control habit discipline overthink meditation"],
"6.40":["न हि कल्याणकृत्कश्चिद्दुर्गतिं तात गच्छति","No one who does good ever comes to a bad end. No sincere effort is wasted.","honest good unfair wasted hopeless"],
"9.22":["योगक्षेमं वहाम्यहम्","To those devoted to Me with a single heart, I bring what they lack and protect what they have.","future security god pray faith money"],
"12.13":["अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च","Bear no hatred toward any being. Be friendly, compassionate and forgiving.","hate hurt forgive betrayed breakup revenge friend relationship"],
"12.15":["यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः","Dear to Me is one who does not disturb others and is not easily disturbed by them.","people neighbour colleague gossip sensitive"],
"16.21":["कामः क्रोधस्तथा लोभस्तस्मादेतत्त्रयं त्यजेत्","Craving, anger and greed are three gates that lead to ruin. Turn away from them.","greed jealous jealousy envy lust"],
"17.15":["अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत्","Speak words that do not wound, that are true, kind and helpful.","speak talk conversation marriage wife husband spouse apologize"],
"18.48":["सहजं कर्म कौन्तेय सदोषमपि न त्यजेत्","Do not abandon your natural work for its flaws; every undertaking has some, as fire has smoke.","leave quit job business perfect perfectionism"],
"18.63":["यथेच्छसि तथा कुरु","Reflect on this fully, and then do as you choose.","choice decide decision confused should"],
"18.66":["मामेकं शरणं व्रज","Take refuge in Me alone; I will free you from all wrong. Do not grieve.","guilt guilty sin mistake regret surrender helpless"]
};


// ---------- Sources: each entry is [reference, original line (optional), plain-English meaning, keywords] ----------
const gita = Object.fromEntries(Object.entries(V).map(([id,v]) => ["G"+id, ["Bhagavad Gita "+id, ...v]]));
const GUIDES = {
krishna:{name:"Krishna", sources:"the Bhagavad Gita and the Bhagavata Purana", sound:"river", call:"O Krishna", fallback:["G2.47","G6.5"], lib:{...gita,
 B1:["Bhagavata Purana 1.2.6","स वै पुंसां परो धर्मो","The highest duty is selfless, unbroken devotion, which brings deep contentment to the self.","purpose meaning empty god faith"],
 B2:["Bhagavata Purana, Book 4: Dhruva","","The child Dhruva, hurt by harsh words, turned his pain into steady effort and found something far greater than what he first wanted.","insult hurt rejected humiliated determination goal"],
 B3:["Bhagavata Purana, Book 8: Gajendra","","The elephant Gajendra struggled with all his strength, and when it failed he called for help and was rescued.","helpless stuck exhausted trouble help"],
 B4:["Bhagavata Purana 11.8.44","आशा हि परमं दुःखं नैराश्यं परमं सुखम्","Pingala found that clinging expectation is great sorrow, and letting it go is great peace.","waiting expectation relationship love lonely disappointment"],
 B5:["Bhagavata Purana, Book 10: Sudama","","Krishna welcomed his poor friend Sudama with love. True friendship does not measure wealth or status.","money poor friend status comparison ashamed"],
 B6:["Bhagavata Purana, Book 11: the Avadhuta's teachers","","The wandering sage learned from the earth, the sea and even a bird. Every situation can teach, as the earth teaches patience.","patience learn mistake criticism anger"]}},
rama:{name:"Rama", sources:"Tulsidas's Ramcharitmanas and Valmiki's Ramayana", sound:"hills", call:"O Rama", fallback:["R2","R9"], lib:{
 R1:["Ramcharitmanas, Ayodhya Kand","करम प्रधान बिस्व करि राखा","The world is ordered around action: each one reaps what one does.","work effort result exam job karma unfair"],
 R2:["Ramcharitmanas, Aranya Kand","धीरज धर्म मित्र अरु नारी। आपद काल परिखिअहिं चारी॥","Patience, righteousness, friend and spouse: these four are tested in hard times.","hard crisis difficult patience wife husband marriage friend"],
 R3:["Ramcharitmanas, Uttar Kand","परहित सरिस धरम नहिं भाई","There is no duty like doing good to others, and no wrong like causing them pain.","purpose help others selfish meaning"],
 R4:["Ramcharitmanas, Sundar Kand","जहाँ सुमति तहँ संपति नाना","Where there is good understanding, all kinds of well-being follow; where it is lost, trouble follows.","family fight argument conflict brother home team"],
 R5:["Ramcharitmanas, Kishkindha Kand","जे न मित्र दुख होहिं दुखारी","A true friend feels your sorrow and stands by you.","friend betrayed lonely support"],
 R6:["Ramcharitmanas, Sundar Kand","काम क्रोध मद लोभ सब नाथ नरक के पंथ","Lust, anger, pride and greed all lead toward ruin.","anger angry ego greed jealous temptation"],
 R7:["Ramcharitmanas, Lanka Kand","सौरज धीरज तेहि रथ चाका","The chariot that wins has courage and patience as its wheels, with truth and good conduct as its banner.","fear competition enemy courage battle afraid"],
 R8:["Ramcharitmanas, Bal Kand","होइहि सोइ जो राम रचि राखा","What Rama has ordained will come to pass; do your part without endless worrying.","worry future anxiety overthink uncertain"],
 R9:["Valmiki Ramayana, Sundara Kanda","अनिर्वेदः श्रियो मूलम्","Hanuman, close to despair in Lanka, reminds himself that not losing heart is the root of success.","failure failed give up hopeless tired sad"],
 R10:["Valmiki Ramayana, Kishkindha Kanda","उत्साहो बलवानार्य","Lakshmana tells a grieving Rama that enthusiasm is a great strength; with it little is out of reach.","grief motivation lazy loss stuck"],
 R11:["Valmiki Ramayana, Kishkindha Kanda: Jambavan","","Jambavan reminds Hanuman of the strength he had forgotten, and Hanuman rises to cross the ocean.","confidence doubt capable weak interview"],
 R12:["Valmiki Ramayana, Ayodhya Kanda","","Rama meets the sudden loss of his throne with composure and keeps his father's word.","change loss promotion career duty parents sudden"]}},
shiva:{name:"Shiva", sources:"the Shiva Purana", sound:"snow", call:"O Shiva", fallback:["S2","S8"], lib:{
 S1:["Shiva Purana, Vidyeshvara Samhita","","Brahma and Vishnu quarrel over who is greater until a pillar of light with no end humbles them both. Pride and untruth lead nowhere.","ego pride argument boss credit lie honest"],
 S2:["Shiva Purana, Rudra Samhita: Parvati's penance","","Parvati holds to her goal through long austerity, unshaken by those who try to discourage her.","goal effort patience discourage exam career failure dream"],
 S3:["Shiva Purana, Rudra Samhita: Kama","","Shiva, in meditation, burns the god of desire. A steady mind is not dragged about by every impulse.","desire addiction phone distraction focus temptation"],
 S4:["Shiva Purana, Rudra Samhita: Daksha and Sati","","Daksha's contempt at his own sacrifice brings ruin on everyone. Disrespect and resentment within a family cost dearly.","insult family in-laws disrespect marriage hurt"],
 S5:["Shiva Purana, Rudra Samhita: Ganesha","","Shiva's anger strikes Ganesha; afterwards he restores him and honours him. Harm done in anger must be repaired.","anger angry shout child son daughter guilt sorry"],
 S6:["Shiva Purana, Rudra Samhita: the race of the brothers","","Ganesha circles his parents while Kartikeya circles the world. Understanding what matters can count for more than speed.","compare sibling competition priorities parents choose"],
 S7:["Shiva Purana, Kotirudra Samhita: the hunter","","A hunter keeping an unknowing vigil on Shivaratri is transformed. No one is beyond a fresh beginning.","guilt regret mistake past sin ashamed"],
 S8:["Shiva Purana: the five-syllable mantra","ॐ नमः शिवाय","Repeating this mantra with attention is taught as a way to steady and purify the mind.","anxiety worry stress overthink sleep peace fear grief death"]}},
devi:{name:"Devi", sources:"the Devi Bhagavata Purana", sound:"temple", call:"O Mother", fallback:["D2","D7"], lib:{
 D1:["Devi Bhagavata, Book 1: Madhu and Kaitabha","","Vishnu can act only once the Goddess, as sleep, releases him. Clear action begins by waking from dullness.","lazy procrastinate sleep motivation dull stuck"],
 D2:["Devi Bhagavata, Book 3: Prince Sudarshana","","The exiled Sudarshana keeps faith in the Goddess through years of weakness, and is protected and restored.","fear job loss unfair enemy patience future money"],
 D3:["Devi Bhagavata, Book 3: the Navaratri vow","","Narada advises a grieving Rama to worship the Goddess, and Rama gathers strength through disciplined devotion.","grief loss separation discipline prayer strength"],
 D4:["Devi Bhagavata, Book 4","","Even the gods and great sages are bound by the results of actions, so hardship is not proof that you are uniquely cursed.","why me unfair karma suffering bad luck illness death"],
 D5:["Devi Bhagavata, Book 5: Mahishasura","","When the gods are defeated, their joined radiance takes form as the Goddess. Strength appears when it is gathered.","bully abuse fight confidence weak alone team courage"],
 D6:["Devi Bhagavata, Book 5: Suratha and Samadhi","","A king and a merchant cannot stop longing for those who wronged them, and seek a sage to understand attachment.","attachment betrayed family breakup forget relationship"],
 D7:["Devi Bhagavata, Book 7: Devi Gita","","The Goddess teaches that she dwells in all beings; devotion and self-knowledge dissolve fear.","fear anxiety peace hate anger lonely worry"],
 D8:["Devi Bhagavata, Book 7: Harishchandra","","King Harishchandra keeps his truthfulness through the loss of everything he has.","honest truth lie pressure office corruption hard"]}},
guru:{name:"Guru", sources:"the teachings of Sadhguru, Sri Sri Ravi Shankar, Osho, Sant Tukaram and Sant Dnyaneshwar", sound:"hills", call:"O Guru", fallback:["T1","A2"], lib:{
 J1:["Sadhguru: a recurring theme","","Your inner experience is made within you. Taking responsibility means being able to choose your response.","stress anger blame boss office control"],
 A1:["Sri Sri Ravi Shankar: a recurring theme","","The breath is a bridge to the mind; slow, attentive breathing can settle strong emotion.","anxiety panic angry overthink sleep calm"],
 A2:["Sri Sri Ravi Shankar: a recurring theme","","Accept people and situations as they are in this moment, then act from a calm mind.","family conflict people accept colleague change"],
 O1:["Osho: a recurring theme","","Watch your thoughts and feelings as a witness, without fighting or judging them.","overthink thoughts sad jealous fear meditation"],
 O2:["Osho: a recurring theme","","Comparison takes away your joy. Have the courage to be yourself.","compare career confidence others pressure marriage"],
 T1:["Sant Tukaram, abhang","असाध्य ते साध्य करिता सायास","With steady effort and practice, what seems impossible becomes possible.","exam failure study habit goal give up work promotion"],
 T2:["Sant Tukaram, abhang","निंदकाचे घर असावे शेजारी","Keep your critic close as a neighbour: criticism can help cleanse you.","criticism insult gossip feedback"],
 T3:["Sant Tukaram, abhang","जे का रंजले गांजले","One who takes the weary and oppressed as one's own is a true saint.","lonely purpose help empty meaning"],
 N1:["Sant Dnyaneshwar, Pasaydan","जे खळांची व्यंकटी सांडो","Pray that even those who do wrong lose their crookedness and grow to love good.","hate revenge enemy forgive betrayed hurt"],
 N2:["Sant Dnyaneshwar, Haripath","","Remembering the divine name in the middle of ordinary life steadies the heart.","grief death peace faith god restless"]}}
};

const CRISIS = /suicid|kill(ing)? myself|end(ing)? (my|this) life|want to die|wanna die|self[- ]?harm|hurt(ing)? myself|no reason to live|don'?t want to live|marna chaht|jeena nahi|आत्महत्या|मरना चाहत|जीना नहीं/i;

function rules(key){
  const g = GUIDES[key];
  return `You offer warm, practical guidance for a trouble from daily life, drawing ONLY on ${g.sources}.
Speak as a gentle counsellor in that spirit. Never claim to be a deity or a living or historical teacher, and never speak in their first-person voice.
Choose 1 or 2 entries that truly fit, ONLY from the library below, by id. The app displays their reference and text. Do not quote scripture or any person, do not invent stories, sayings, verse numbers or teachings, and do not bring in other sources. If nothing fits well, choose the closest and say honestly how far it applies.`
+ (key==="guru" ? `\nThese teachers are real people. Refer only to the themes listed, as your own paraphrase, never as their words, and do not suggest they have said anything about this person's situation.` : "")
+ `\nNever use a teaching to tell someone to endure abuse or violence, or to skip medical, legal or professional help; put that advice in "note". Do not predict the future or claim divine certainty. If the message is not a trouble or a question about life, answer briefly and invite them to share one, with an empty verses list.
Reply in the person's language and script.
Return ONLY JSON: {"crisis":false,"opening":"1-2 sentences acknowledging their feeling","verses":["id"],"guidance":"one or two short paragraphs applying the entries to their exact situation","step":"one small concrete action for today","note":""}
Set "crisis" to true if there is any sign of suicide, self-harm or immediate danger.

LIBRARY:
` + Object.entries(g.lib).map(([id,v]) => id+": "+v[0]+" - "+v[2]).join("\n");
}

if(typeof module!=="undefined") module.exports = {GUIDES, CRISIS, rules};
