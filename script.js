// ═══════════════════════════════════════════════════════════════
//  ENG101 HAZIRLIK – script.js
//  Çıkmış sorulara (questionBank) DOKUNULMAMIŞTUR.
// ═══════════════════════════════════════════════════════════════

// --- 1. ÇIKMIŞ SORU BANKASI (DEĞİŞTİRİLMEDİ) ---

const questionBank = [
    { id: 1, topic: "Kelime Bilgisi", text: "We are fine. Don't worry about ___.", options: { A: "our", B: "your", C: "you", D: "us", E: "we" }, correct: "D" },
    { id: 2, topic: "Geniş Zaman", text: "He ___ basketball. He's not very good at it.", options: { A: "is playing", B: "can't play", C: "don't play", D: "plays", E: "can play" }, correct: "B" },
    { id: 3, topic: "Geçmiş Zaman", text: "I ___ in London today, but yesterday I ___ in Brighton.", options: { A: "am / was", B: "was / was", C: "was / am", D: "am / am", E: "am / were" }, correct: "A" },
    { id: 4, topic: "Geçmiş Zaman", text: "I ___ a taxi because I ___ any money.", options: { A: "didn't go / didn't have", B: "didn't went / didn't had", C: "didn't got / didn't had", D: "didn't get / didn't have", E: "wasn't get / wasn't have" }, correct: "D" },
    { id: 5, topic: "Geçmiş Zaman", text: "We ___ an interesting film last night. It was great!", options: { A: "saw", B: "see", C: "did see", D: "seen", E: "seed" }, correct: "A" },
    { id: 6, topic: "Kelime Bilgisi", text: "Jessica is ___. She is from Barcelona.", options: { A: "England", B: "British", C: "Spanish", D: "English", E: "Spain" }, correct: "C" },
    { id: 7, topic: "Kelime Bilgisi", text: "Find the wrong match.", options: { A: "apple - fruit", B: "fish - vegetable", C: "onion - vegetable", D: "potato - vegetable", E: "cherry - fruit" }, correct: "B" },
    { id: 8, topic: "Geçmiş Zaman", text: "Jack: Why ___ you at school yesterday? Bill: I ___ ill.", options: { A: "were / was", B: "weren't / was", C: "was / were", D: "weren't / were", E: "wasn't / was" }, correct: "B" },
    { id: 9, topic: "Kelime Bilgisi", text: "Robin: Who is that? Lucy: ___ is my boyfriend. ___ name is Brad.", options: { A: "He / His", B: "She / Her", C: "It / His", D: "He / He's", E: "She / She's" }, correct: "A" },
    { id: 10, topic: "Geniş Zaman", text: "He ___ eats meat because he is a vegetarian.", options: { A: "never", B: "always", C: "often", D: "usually", E: "sometimes" }, correct: "A" },
    { id: 11, topic: "Kelime Bilgisi", text: "Jack and Sam are friends. ___ are from South Africa.", options: { A: "He", B: "We", C: "His", D: "They", E: "You" }, correct: "D" },
    { id: 12, topic: "Kelime Bilgisi", text: "___ hour is 60 minutes.", options: { A: "The", B: "A", C: "These", D: "Those", E: "An" }, correct: "E" },
    { id: 13, topic: "Kelime Bilgisi", text: "Where is Colin? Is this ___ book?", options: { A: "his", B: "hers", C: "he", D: "him", E: "his's" }, correct: "A" },
    { id: 14, topic: "Geniş Zaman", text: "___ you ___ pizza?", options: { A: "Does / eat", B: "Does / eats", C: "Do / eats", D: "Do / eating", E: "Do / eat" }, correct: "E" },
    { id: 15, topic: "Geniş Zaman", text: "Put the words into the right order: does / for / drink / ? / what / he / breakfast", options: { A: "Does he drink breakfast what for?", B: "What he does drink for breakfast?", C: "What does he drink for breakfast?", D: "What for breakfast does he eat?", E: "He does eat what for breakfast?" }, correct: "C" },
    { id: 16, topic: "Kelime Bilgisi", text: "Jack: ___ come late! I call ___ if you are late.", options: { A: "Do / him", B: "Don't / you", C: "Don't / she", D: "Do / they", E: "Don't / we" }, correct: "B" },
    { id: 17, topic: "Modals (Can)", text: "I'm busy on Saturday. So, I ___ to her birthday party.", options: { A: "can come", B: "can't coming", C: "can coming", D: "can't come", E: "can to come" }, correct: "D" },
    { id: 18, topic: "Geniş Zaman", text: "My friends ___ basketball every weekend.", options: { A: "likes playing", B: "like play", C: "like playing", D: "liking play", E: "like plays" }, correct: "C" },
    { id: 19, topic: "Kelime Bilgisi", text: "Which is the eleventh month of the year?", options: { A: "May", B: "August", C: "April", D: "March", E: "November" }, correct: "E" },
    { id: 20, topic: "Kelime Bilgisi", text: "Read the time: 12:30", options: { A: "half past eleven", B: "quarter to twelve", C: "half past twelve", D: "twelve past half", E: "quarter past twelve" }, correct: "C" },
    { id: 21, topic: "Şimdiki Zaman", text: "They ___ to music at the moment.", options: { A: "are listening", B: "are listen", C: "is listening", D: "listen", E: "do listening" }, correct: "A" },
    { id: 22, topic: "Miktar Belirteçleri", text: "There is ___ supermarket near my home.", options: { A: "any", B: "an", C: "some", D: "a", E: "Ø" }, correct: "D" },
    { id: 23, topic: "Kelime Bilgisi", text: "Susan is ___ a plane now. She is going to Spain.", options: { A: "in", B: "on", C: "at", D: "under", E: "behind" }, correct: "B" },
    { id: 24, topic: "Geçmiş Zaman", text: "In February there ___ 29 days two years ago.", options: { A: "am", B: "is", C: "are", D: "was", E: "were" }, correct: "D" },
    { id: 25, topic: "Geçmiş Zaman", text: "Penelope ___ in Florida in 2022.", options: { A: "am", B: "is", C: "are", D: "was", E: "were" }, correct: "D" },
    { id: 26, topic: "Geçmiş Zaman", text: "I ___ home at seven every day last year.", options: { A: "come", B: "came", C: "did comes", D: "comes", E: "was came" }, correct: "B" },
    { id: 27, topic: "Geçmiş Zaman", text: "I ___ a blue bike when I was a child.", options: { A: "have", B: "has", C: "had", D: "did have", E: "does have" }, correct: "C" },
    { id: 28, topic: "Şimdiki Zaman", text: "My sister likes ___ out with her friends at the weekend.", options: { A: "goes", B: "going", C: "go", D: "went", E: "to going" }, correct: "B" },
    { id: 29, topic: "Kelime Bilgisi", text: "Sally: When were you born? Adam: ___ (16/7/2015)", options: { A: "The sixteen of July two thousand and fifteen", B: "The sixteen of July twenty fifteen", C: "The sixteenth of July two thousand and fifteen", D: "The sixteen of June twenty fifteen", E: "The sixteenth of July twenty fifteen" }, correct: "C" },
    { id: 30, topic: "Şimdiki Zaman", text: "Yasmin: Can you lend me your laptop? Mark: Sure. ___ it at the moment.", options: { A: "I use", B: "I can use", C: "I don't use", D: "I'm using", E: "I'm not using" }, correct: "E" },
    { id: 31, topic: "Şimdiki Zaman", text: "Jess: What ___ tomorrow evening? Max: I'm not sure. Why?", options: { A: "you doing", B: "do you do", C: "are you doing", D: "you do", E: "you are doing" }, correct: "C" },
    { id: 32, topic: "Kelime Bilgisi", text: "I can't hear you, Sue. I'm ___ a train.", options: { A: "in", B: "at", C: "under", D: "on", E: "behind" }, correct: "D" },
    { id: 33, topic: "Kelime Bilgisi", text: "___ some people in the room. Who are they?", options: { A: "There isn't", B: "They are", C: "There are", D: "There aren't", E: "There is" }, correct: "C" },
    { id: 34, topic: "Kelime Bilgisi", text: "___ children over there are my sons.", options: { A: "That", B: "Those", C: "These", D: "They", E: "This" }, correct: "B" },
    { id: 35, topic: "Geniş Zaman", text: "Jane: Do you like music? Erin: Yes, I play ___.", options: { A: "computer games", B: "chess", C: "badminton", D: "tennis", E: "the piano" }, correct: "E" },
    { id: 36, topic: "Kelime Bilgisi", text: "It's very cold in here. ___ the window please.", options: { A: "Open", B: "Go", C: "Don't open", D: "Don't go", E: "Don't close" }, correct: "C" },
    { id: 37, topic: "Okuma Anlaması", text: "(Metne Göre) How many people are there in the family?", options: { A: "Two", B: "Three", C: "Four", D: "Five", E: "Six" }, correct: "D" },
    { id: 38, topic: "Okuma Anlaması", text: "(Metne Göre) Who doesn't like working in the garden?", options: { A: "Andy", B: "Mother", C: "Clara", D: "Father", E: "Grandmother" }, correct: "C" },
    { id: 39, topic: "Okuma Anlaması", text: "(Metne Göre) What does grandmother do in the evening?", options: { A: "reads books", B: "listens to music", C: "works on the computer", D: "washes the dishes", E: "watches TV" }, correct: "E" },
    { id: 40, topic: "Geniş Zaman", text: "Tim: ___ do you work? Nathan: At the hospital.", options: { A: "When", B: "Who", C: "What", D: "What time", E: "Where" }, correct: "E" },
    { id: 41, topic: "Kelime Bilgisi", text: "Sandy: What's ___ name? Terry: He's Alex.", options: { A: "your", B: "he", C: "his", D: "him", E: "you" }, correct: "C" },
    { id: 42, topic: "Geniş Zaman", text: "Henry ___ a shower in the morning.", options: { A: "doesn't has", B: "isn't has", C: "doesn't have", D: "don't have", E: "isn't have" }, correct: "C" },
    { id: 43, topic: "Geniş Zaman", text: "Order the words to make a question: does / usually / every / he / day / bed / go / to / late", options: { A: "Does he usually go to bed late every day?", B: "Usually late every day he does go to bed?", C: "Does he usually go to bed late every day?", D: "Every day he usually does go to bed late?", E: "Does every bed he usually go to late day?" }, correct: "A" },
    { id: 44, topic: "Kelime Bilgisi", text: "___ that water. It's very dirty.", options: { A: "Drink", B: "Don't drink", C: "Doesn't drink", D: "Drinks", E: "Is drinking" }, correct: "B" },
    { id: 45, topic: "Kelime Bilgisi", text: "We are going to the cinema. You can come with ___.", options: { A: "us", B: "we", C: "our", D: "I", E: "my" }, correct: "A" },
    { id: 46, topic: "Modals (Can)", text: "Dogs ___ run but they ___ fly.", options: { A: "can't / can", B: "can / can't", C: "are / aren't", D: "aren't / are", E: "can / can" }, correct: "B" },
    { id: 47, topic: "Kelime Bilgisi", text: "Order the words below to make a question: going / cook / what / evening / you / to / this / are / ?", options: { A: "What you are this evening cook going to?", B: "What are you going to cook this evening?", C: "Are what you going to cook this evening?", D: "What are you cook this evening going to?", E: "Are you going to cook what this evening?" }, correct: "B" },
    { id: 48, topic: "Miktar Belirteçleri", text: "Mandy: Do you drink ___ water a day? Wendy: Yes, ___ . About two litres.", options: { A: "how much / a lot", B: "much / a lot", C: "much / lots of", D: "how much / lots of", E: "much / quite a lot of" }, correct: "B" },
    { id: 49, topic: "Miktar Belirteçleri", text: "There is ___ man at ___ door. ___ man is wearing a cap.", options: { A: "a / the / A", B: "a / a / A", C: "the / the / The", D: "a / a / The", E: "a / the / The" }, correct: "E" },
    { id: 50, topic: "Geniş Zaman", text: "Water ___ at 100 °C.", options: { A: "boiling", B: "boil", C: "boils", D: "is boil", E: "was boil" }, correct: "C" },
    { id: 51, topic: "Miktar Belirteçleri", text: "___ milk is good for our health.", options: { A: "A few", B: "Ø", C: "An", D: "The", E: "A" }, correct: "B" },
    { id: 52, topic: "Miktar Belirteçleri", text: "Terry: ___ eggs do you eat a day? Jack: ___ . I'm a vegan.", options: { A: "How many / none", B: "How many / any", C: "How much / any", D: "How many / a little", E: "How much / none" }, correct: "A" },
    { id: 53, topic: "Geçmiş Zaman", text: "Caroline ___ great photos of the mountains last summer.", options: { A: "was took", B: "takes", C: "is taking", D: "took", E: "take" }, correct: "D" },
    { id: 54, topic: "Miktar Belirteçleri", text: "Waiter: Would you like ___ milk in your coffee, madam? Mrs. Robinson: Yes, but only ___ , please.", options: { A: "some / a little", B: "any / a few", C: "any / a little", D: "some / a few", E: "some / none" }, correct: "A" },
    { id: 55, topic: "Kelime Bilgisi", text: "Can you give me the scissors to open the ___ of apple juice?", options: { A: "carton", B: "tin", C: "bottle", D: "packet", E: "can" }, correct: "A" },
    { id: 56, topic: "Gelecek Zaman", text: "Rick: Did you call your mother? Liz: Oh. I forgot it. I ___ her in a minute.", options: { A: "calls", B: "call", C: "am going to call", D: "will call", E: "called" }, correct: "D" },
    { id: 57, topic: "Geçmiş Zaman", text: "I couldn't sleep well last night because ___ a party upstairs.", options: { A: "there are", B: "there was", C: "there were", D: "there is", E: "they were" }, correct: "B" },
    { id: 58, topic: "Gelecek Zaman", text: "We ___ abroad tomorrow. We got the tickets last week.", options: { A: "will travel", B: "travelling", C: "travelled", D: "are going to travel", E: "travel" }, correct: "D" },
    { id: 59, topic: "Geçmiş Zaman", text: "It was cold yesterday, so we ___ out.", options: { A: "weren't / went", B: "weren't go", C: "didn't go", D: "didn't went", E: "don't go" }, correct: "C" },
    { id: 60, topic: "Kelime Bilgisi", text: "Liz: Where ___ for holiday this summer? Charles: I'm not sure. Why?", options: { A: "you going", B: "do you go", C: "are you going", D: "you go", E: "you are going" }, correct: "C" },
    { id: 61, topic: "Kelime Bilgisi", text: "There aren't ___ students in the class.", options: { A: "a", B: "one", C: "an", D: "any", E: "some" }, correct: "D" },
    { id: 62, topic: "Kelime Bilgisi", text: "___ a man at the door. Who is he?", options: { A: "There isn't", B: "They are", C: "There is", D: "There are", E: "There aren't" }, correct: "C" },
    { id: 63, topic: "Geçmiş Zaman", text: "Jack: ___ the concert? Bill: No, I ___ like it very much.", options: { A: "You liked / did", B: "Did you liked / didn't", C: "Were you like / was", D: "Did you like / didn't", E: "Were you like / wasn't" }, correct: "D" },
    { id: 64, topic: "Geçmiş Zaman", text: "I ___ my wallet at school yesterday. It was awful!", options: { A: "lost", B: "lose", C: "did lose", D: "loses", E: "losed" }, correct: "A" }
];


// ═══════════════════════════════════════════════════════════════
// --- 2. ALIŞTİRMA SORU BANKASI (Konu Bazlı – Yeni Eklendi) ---
// ═══════════════════════════════════════════════════════════════

const practiceBank = {
    "Geniş Zaman": [
        { id: "p_gt_1", text: "She ___ to school every day.", options: { A: "go", B: "goes", C: "is going", D: "went", E: "gone" }, correct: "B" },
        { id: "p_gt_2", text: "Tom and Jerry ___ very good friends.", options: { A: "is", B: "am", C: "are", D: "be", E: "was" }, correct: "C" },
        { id: "p_gt_3", text: "___ your brother work in a bank?", options: { A: "Is", B: "Are", C: "Does", D: "Do", E: "Has" }, correct: "C" },
        { id: "p_gt_4", text: "The sun ___ in the east.", options: { A: "rise", B: "is risen", C: "rises", D: "rose", E: "rising" }, correct: "C" },
        { id: "p_gt_5", text: "She ___ like spicy food.", options: { A: "don't", B: "isn't", C: "doesn't", D: "aren't", E: "hasn't" }, correct: "C" },
        { id: "p_gt_6", text: "How often ___ you go to the gym?", options: { A: "is", B: "does", C: "are", D: "do", E: "was" }, correct: "D" },
        { id: "p_gt_7", text: "My cat ___ fish every evening.", options: { A: "eat", B: "eats", C: "is eating", D: "ate", E: "eating" }, correct: "B" },
        { id: "p_gt_8", text: "We ___ coffee in the morning.", options: { A: "drinks", B: "is drinking", C: "drink", D: "drank", E: "drunk" }, correct: "C" },
        { id: "p_gt_9", text: "He ___ football on Sundays.", options: { A: "play", B: "is play", C: "plays", D: "played", E: "playing" }, correct: "C" },
        { id: "p_gt_10", text: "Bees ___ honey.", options: { A: "makes", B: "is making", C: "made", D: "make", E: "making" }, correct: "D" },
        { id: "p_gt_11", text: "What time ___ the train leave?", options: { A: "do", B: "is", C: "does", D: "are", E: "has" }, correct: "C" },
        { id: "p_gt_12", text: "She ___ study English every day. She is very busy.", options: { A: "don't", B: "doesn't", C: "isn't", D: "aren't", E: "hasn't" }, correct: "B" },
    ],
    "Geçmiş Zaman": [
        { id: "p_gec_1", text: "She ___ to Paris last year.", options: { A: "go", B: "goes", C: "gone", D: "went", E: "going" }, correct: "D" },
        { id: "p_gec_2", text: "They ___ at home yesterday.", options: { A: "are", B: "is", C: "were", D: "be", E: "was" }, correct: "C" },
        { id: "p_gec_3", text: "___ you enjoy the party last night?", options: { A: "Do", B: "Did", C: "Were", D: "Are", E: "Has" }, correct: "B" },
        { id: "p_gec_4", text: "He ___ his keys at home this morning.", options: { A: "forget", B: "forgets", C: "forgotten", D: "forgot", E: "forgetting" }, correct: "D" },
        { id: "p_gec_5", text: "We ___ a lot of fun at the beach.", options: { A: "have", B: "has", C: "had", D: "having", E: "was have" }, correct: "C" },
        { id: "p_gec_6", text: "She ___ a letter to her friend two days ago.", options: { A: "write", B: "writes", C: "written", D: "wrote", E: "writing" }, correct: "D" },
        { id: "p_gec_7", text: "The movie ___ very interesting last night.", options: { A: "is", B: "are", C: "am", D: "was", E: "were" }, correct: "D" },
        { id: "p_gec_8", text: "I ___ my homework before dinner.", options: { A: "do", B: "does", C: "did", D: "done", E: "doing" }, correct: "C" },
        { id: "p_gec_9", text: "They ___ to the museum last Saturday.", options: { A: "go", B: "goes", C: "gone", D: "went", E: "going" }, correct: "D" },
        { id: "p_gec_10", text: "She ___ very tired after the long walk.", options: { A: "is", B: "are", C: "was", D: "were", E: "been" }, correct: "C" },
        { id: "p_gec_11", text: "He ___ speak English very well as a child.", options: { A: "can", B: "could", C: "couldn't", D: "can't", E: "isn't" }, correct: "B" },
        { id: "p_gec_12", text: "We ___ go out because it was raining.", options: { A: "can't", B: "couldn't", C: "didn't could", D: "weren't", E: "don't" }, correct: "B" },
    ],
    "Şimdiki Zaman": [
        { id: "p_sim_1", text: "Look! The baby ___.", options: { A: "sleep", B: "sleeps", C: "is sleeping", D: "slept", E: "sleeping" }, correct: "C" },
        { id: "p_sim_2", text: "She ___ a book right now.", options: { A: "read", B: "reads", C: "is reading", D: "read", E: "readed" }, correct: "C" },
        { id: "p_sim_3", text: "We ___ for the bus at the moment.", options: { A: "wait", B: "waits", C: "waited", D: "are waiting", E: "is waiting" }, correct: "D" },
        { id: "p_sim_4", text: "He ___ TV at the moment.", options: { A: "watch", B: "watches", C: "is watching", D: "watched", E: "was watch" }, correct: "C" },
        { id: "p_sim_5", text: "They ___ dinner now.", options: { A: "have", B: "has", C: "is having", D: "are having", E: "had" }, correct: "D" },
        { id: "p_sim_6", text: "___ she ___ a coffee right now?", options: { A: "Does / drink", B: "Is / drinking", C: "Are / drinking", D: "Do / drink", E: "Was / drinking" }, correct: "B" },
        { id: "p_sim_7", text: "I ___ my phone. Have you seen it?", options: { A: "look for", B: "am looking for", C: "looks for", D: "looked for", E: "look" }, correct: "B" },
        { id: "p_sim_8", text: "The children ___ in the garden now.", options: { A: "play", B: "plays", C: "played", D: "are playing", E: "is playing" }, correct: "D" },
        { id: "p_sim_9", text: "She ___ her hair at the moment.", options: { A: "dry", B: "dries", C: "dried", D: "is drying", E: "are drying" }, correct: "D" },
        { id: "p_sim_10", text: "Why ___ you ___? Did something happen?", options: { A: "do / cry", B: "does / cry", C: "are / crying", D: "is / crying", E: "were / crying" }, correct: "C" },
        { id: "p_sim_11", text: "He can't talk now. He ___ an important email.", options: { A: "write", B: "writes", C: "is writing", D: "wrote", E: "writing" }, correct: "C" },
        { id: "p_sim_12", text: "They ___ on holiday next week. (arranged plan)", options: { A: "go", B: "goes", C: "went", D: "are going", E: "will go" }, correct: "D" },
    ],
    "Gelecek Zaman": [
        { id: "p_gel_1", text: "I think it ___ tomorrow.", options: { A: "rains", B: "is going to rain", C: "will rain", D: "rained", E: "rain" }, correct: "C" },
        { id: "p_gel_2", text: "They ___ a new house next month. They already signed the contract.", options: { A: "will buy", B: "buy", C: "bought", D: "are going to buy", E: "buys" }, correct: "D" },
        { id: "p_gel_3", text: "Oh no! The glass ___ fall!", options: { A: "will", B: "is going to", C: "goes to", D: "shall", E: "would" }, correct: "B" },
        { id: "p_gel_4", text: "A: I'm thirsty. B: I ___ get you some water.", options: { A: "am going to", B: "will", C: "go to", D: "would", E: "was going to" }, correct: "B" },
        { id: "p_gel_5", text: "She has already packed her bags. She ___ leave tonight.", options: { A: "will", B: "is going to", C: "leaves", D: "left", E: "was leaving" }, correct: "B" },
        { id: "p_gel_6", text: "I promise I ___ late again.", options: { A: "won't be", B: "am not going to be", C: "don't be", D: "wasn't", E: "am not" }, correct: "A" },
        { id: "p_gel_7", text: "___ you help me with this? It's too heavy.", options: { A: "Are", B: "Do", C: "Will", D: "Did", E: "Was" }, correct: "C" },
        { id: "p_gel_8", text: "They ___ to get married in June. They booked the venue.", options: { A: "will", B: "are going to", C: "go to", D: "shall", E: "have" }, correct: "B" },
        { id: "p_gel_9", text: "Maybe I ___ a doctor one day.", options: { A: "am going to be", B: "am", C: "will be", D: "was", E: "be" }, correct: "C" },
        { id: "p_gel_10", text: "Watch out! You ___ hit that tree!", options: { A: "will", B: "are going to", C: "were going to", D: "shall", E: "would" }, correct: "B" },
        { id: "p_gel_11", text: "I ___ call you as soon as I arrive.", options: { A: "am going to", B: "will", C: "was", D: "am", E: "go to" }, correct: "B" },
        { id: "p_gel_12", text: "Our flight ___ at 9:00 tomorrow morning. (schedule)", options: { A: "will leave", B: "leaves", C: "left", D: "is leaving", E: "going to leave" }, correct: "B" },
    ],
    "Miktar Belirteçleri": [
        { id: "p_mik_1", text: "There are ___ eggs in the fridge.", options: { A: "much", B: "a little", C: "a few", D: "a lot", E: "less" }, correct: "C" },
        { id: "p_mik_2", text: "We don't have ___ time. Let's hurry.", options: { A: "many", B: "few", C: "some", D: "much", E: "a few" }, correct: "D" },
        { id: "p_mik_3", text: "___ coffee is left in the pot.", options: { A: "Few", B: "A few", C: "Many", D: "A little", E: "Some of" }, correct: "D" },
        { id: "p_mik_4", text: "I need ___ apples for this recipe.", options: { A: "much", B: "a little", C: "some", D: "any of", E: "less" }, correct: "C" },
        { id: "p_mik_5", text: "Are there ___ messages for me?", options: { A: "some", B: "a little", C: "any", D: "much", E: "less" }, correct: "C" },
        { id: "p_mik_6", text: "___ students passed the exam. The rest failed.", options: { A: "Much", B: "A little", C: "A few", D: "Any", E: "A lot" }, correct: "C" },
        { id: "p_mik_7", text: "She doesn't have ___ friends in her new city.", options: { A: "some", B: "many", C: "much", D: "a lot", E: "few" }, correct: "B" },
        { id: "p_mik_8", text: "Please add ___ salt to the soup.", options: { A: "many", B: "few", C: "a little", D: "any of", E: "several" }, correct: "C" },
        { id: "p_mik_9", text: "___ money do you need for the trip?", options: { A: "How many", B: "How few", C: "How little", D: "How much", E: "How some" }, correct: "D" },
        { id: "p_mik_10", text: "There is ___ sugar in the bowl. We need to buy more.", options: { A: "no", B: "none of", C: "any of", D: "few", E: "many" }, correct: "A" },
        { id: "p_mik_11", text: "He has ___ experience in this field – he just started.", options: { A: "many", B: "a few", C: "little", D: "some", E: "any" }, correct: "C" },
        { id: "p_mik_12", text: "Would you like ___ more tea?", options: { A: "any", B: "some", C: "many", D: "few", E: "much" }, correct: "B" },
    ],
    "Modals (Can)": [
        { id: "p_mod_1", text: "She ___ play the violin beautifully.", options: { A: "can to", B: "cans", C: "can", D: "is can", E: "does can" }, correct: "C" },
        { id: "p_mod_2", text: "We ___ use our phones in the exam.", options: { A: "can", B: "can't", C: "cans't", D: "couldn't to", E: "is not can" }, correct: "B" },
        { id: "p_mod_3", text: "___ you speak any foreign language?", options: { A: "Do", B: "Are", C: "Can", D: "Have", E: "Does" }, correct: "C" },
        { id: "p_mod_4", text: "Elephants ___ jump.", options: { A: "can", B: "can to", C: "cans", D: "can't", E: "could to" }, correct: "D" },
        { id: "p_mod_5", text: "He was only three, but he ___ already read.", options: { A: "can", B: "can't", C: "could", D: "couldn't", E: "is able to" }, correct: "C" },
        { id: "p_mod_6", text: "___ I open the window? It's hot in here.", options: { A: "Does", B: "Do", C: "Am", D: "Can", E: "Have" }, correct: "D" },
        { id: "p_mod_7", text: "She ___ swim when she was five.", options: { A: "can", B: "could", C: "can't", D: "couldn't", E: "is able" }, correct: "B" },
        { id: "p_mod_8", text: "I'm sorry, I ___ help you right now. I'm busy.", options: { A: "can", B: "could", C: "can't", D: "am able", E: "should" }, correct: "C" },
        { id: "p_mod_9", text: "Fish ___ breathe underwater.", options: { A: "can't", B: "can", C: "could", D: "couldn't", E: "cans" }, correct: "B" },
        { id: "p_mod_10", text: "He ___ run very fast – he's the champion.", options: { A: "can't", B: "couldn't", C: "can", D: "does", E: "could to" }, correct: "C" },
        { id: "p_mod_11", text: "___ you lend me your pen, please?", options: { A: "Do", B: "Are", C: "Could", D: "Were", E: "Did" }, correct: "C" },
        { id: "p_mod_12", text: "She ___ drive yet. She failed the test.", options: { A: "can", B: "could", C: "couldn't", D: "can't", E: "isn't" }, correct: "D" },
    ],
    "Okuma Anlaması": [
        {
            id: "p_oku_1",
            passage: "My name is Lisa. I am 28 years old. I work as a nurse at a big hospital. I start work at 7 am and finish at 3 pm. I usually have lunch at the hospital cafeteria. After work, I go to the gym three times a week. I love my job, but it is very tiring.",
            text: "What is Lisa's job?",
            options: { A: "Teacher", B: "Nurse", C: "Doctor", D: "Chef", E: "Engineer" }, correct: "B"
        },
        {
            id: "p_oku_2",
            passage: "My name is Lisa. I am 28 years old. I work as a nurse at a big hospital. I start work at 7 am and finish at 3 pm. I usually have lunch at the hospital cafeteria. After work, I go to the gym three times a week. I love my job, but it is very tiring.",
            text: "When does Lisa finish work?",
            options: { A: "7 am", B: "12 pm", C: "3 pm", D: "5 pm", E: "9 pm" }, correct: "C"
        },
        {
            id: "p_oku_3",
            passage: "My name is Lisa. I am 28 years old. I work as a nurse at a big hospital. I start work at 7 am and finish at 3 pm. I usually have lunch at the hospital cafeteria. After work, I go to the gym three times a week. I love my job, but it is very tiring.",
            text: "How often does Lisa go to the gym?",
            options: { A: "Once a week", B: "Every day", C: "Twice a week", D: "Three times a week", E: "Never" }, correct: "D"
        },
        {
            id: "p_oku_4",
            passage: "Tom is 35 years old and lives in London. He is married and has two children, a boy and a girl. He works as a software engineer and usually works from home. In his free time, he likes reading science fiction novels. His family goes on holiday every summer.",
            text: "How many children does Tom have?",
            options: { A: "One", B: "Two", C: "Three", D: "Four", E: "None" }, correct: "B"
        },
        {
            id: "p_oku_5",
            passage: "Tom is 35 years old and lives in London. He is married and has two children, a boy and a girl. He works as a software engineer and usually works from home. In his free time, he likes reading science fiction novels. His family goes on holiday every summer.",
            text: "Where does Tom usually work?",
            options: { A: "At an office", B: "In a library", C: "At school", D: "From home", E: "At a hospital" }, correct: "D"
        },
        {
            id: "p_oku_6",
            passage: "Tom is 35 years old and lives in London. He is married and has two children, a boy and a girl. He works as a software engineer and usually works from home. In his free time, he likes reading science fiction novels. His family goes on holiday every summer.",
            text: "What does Tom like doing in his free time?",
            options: { A: "Playing football", B: "Watching films", C: "Reading novels", D: "Cooking", E: "Going to the gym" }, correct: "C"
        },
        {
            id: "p_oku_7",
            passage: "Anna is a university student. She studies Biology. She lives in a dormitory near the campus. She gets up at 6:30 every morning. She has breakfast and then goes to class. She studies in the library in the evenings. She calls her parents every Sunday.",
            text: "What does Anna study?",
            options: { A: "Chemistry", B: "Physics", C: "Biology", D: "English", E: "History" }, correct: "C"
        },
        {
            id: "p_oku_8",
            passage: "Anna is a university student. She studies Biology. She lives in a dormitory near the campus. She gets up at 6:30 every morning. She has breakfast and then goes to class. She studies in the library in the evenings. She calls her parents every Sunday.",
            text: "When does Anna call her parents?",
            options: { A: "Every day", B: "Every Saturday", C: "Every Sunday", D: "Every evening", E: "Every Monday" }, correct: "C"
        },
        {
            id: "p_oku_9",
            passage: "Anna is a university student. She studies Biology. She lives in a dormitory near the campus. She gets up at 6:30 every morning. She has breakfast and then goes to class. She studies in the library in the evenings. She calls her parents every Sunday.",
            text: "Where does Anna study in the evenings?",
            options: { A: "In her room", B: "In the cafeteria", C: "At home", D: "In the library", E: "In the classroom" }, correct: "D"
        },
        {
            id: "p_oku_10",
            passage: "Peter and his wife Susan went on holiday to Italy last summer. They visited Rome and Florence. They ate pasta and pizza every day. They also visited many famous museums and churches. They took hundreds of photos. It was the best holiday of their lives.",
            text: "Where did Peter and Susan go on holiday?",
            options: { A: "Spain", B: "France", C: "Italy", D: "Greece", E: "Turkey" }, correct: "C"
        },
        {
            id: "p_oku_11",
            passage: "Peter and his wife Susan went on holiday to Italy last summer. They visited Rome and Florence. They ate pasta and pizza every day. They also visited many famous museums and churches. They took hundreds of photos. It was the best holiday of their lives.",
            text: "What did they eat every day?",
            options: { A: "Sushi and rice", B: "Burgers and fries", C: "Fish and chips", D: "Pasta and pizza", E: "Kebab and bread" }, correct: "D"
        },
        {
            id: "p_oku_12",
            passage: "Peter and his wife Susan went on holiday to Italy last summer. They visited Rome and Florence. They ate pasta and pizza every day. They also visited many famous museums and churches. They took hundreds of photos. It was the best holiday of their lives.",
            text: "How did they feel about the holiday?",
            options: { A: "They were bored", B: "They were disappointed", C: "It was terrible", D: "It was their best holiday", E: "They didn't enjoy it" }, correct: "D"
        },
    ],
    "Kelime Bilgisi": [
        { id: "p_kel_1", text: "He is from Germany. He is ___.", options: { A: "France", B: "German", C: "Italy", D: "Spain", E: "Turkish" }, correct: "B" },
        { id: "p_kel_2", text: "Which one is a vegetable?", options: { A: "apple", B: "banana", C: "strawberry", D: "carrot", E: "cherry" }, correct: "D" },
        { id: "p_kel_3", text: "Mary is my mother's daughter. She is my ___.", options: { A: "aunt", B: "cousin", C: "sister", D: "niece", E: "grandmother" }, correct: "C" },
        { id: "p_kel_4", text: "___ bag is red. It belongs to Anna.", options: { A: "Her", B: "His", C: "He", D: "She", E: "Him" }, correct: "A" },
        { id: "p_kel_5", text: "The meeting is ___ Monday.", options: { A: "in", B: "on", C: "at", D: "by", E: "for" }, correct: "B" },
        { id: "p_kel_6", text: "I was born ___ 1998.", options: { A: "on", B: "at", C: "in", D: "by", E: "for" }, correct: "C" },
        { id: "p_kel_7", text: "The class starts ___ 9 o'clock.", options: { A: "in", B: "on", C: "by", D: "at", E: "for" }, correct: "D" },
        { id: "p_kel_8", text: "Which is the fourth month of the year?", options: { A: "January", B: "March", C: "February", D: "April", E: "May" }, correct: "D" },
        { id: "p_kel_9", text: "Read the time: 7:15", options: { A: "quarter to seven", B: "seven fifteen", C: "quarter past seven", D: "half past seven", E: "seven past quarter" }, correct: "C" },
        { id: "p_kel_10", text: "She is standing ___ the door. She is about to go in.", options: { A: "behind", B: "under", C: "in front of", D: "between", E: "at" }, correct: "C" },
        { id: "p_kel_11", text: "Please ___ quiet in the library.", options: { A: "being", B: "to be", C: "be", D: "is", E: "are" }, correct: "C" },
        { id: "p_kel_12", text: "The book is ___ the shelf.", options: { A: "at", B: "in", C: "on", D: "by", E: "under" }, correct: "C" },
    ]
};


// ═══════════════════════════════════════════════════════════════
// --- 3. KONU META VERİSİ (Anlatım + İkon + Renk) ---
// ═══════════════════════════════════════════════════════════════

const topicMeta = {
    "Geniş Zaman": {
        icon: "📅",
        color: "linear-gradient(90deg,#4f8ef7,#3a7bd5)",
        subtitle: "Present Simple – Genel gerçekler & alışkanlıklar",
        content: buildGenisTopic()
    },
    "Geçmiş Zaman": {
        icon: "⏮️",
        color: "linear-gradient(90deg,#7c5cbf,#5e4490)",
        subtitle: "Past Simple – Geçmişte yaşanan olaylar",
        content: buildGecmisTopic()
    },
    "Şimdiki Zaman": {
        icon: "▶️",
        color: "linear-gradient(90deg,#27ae60,#1e8449)",
        subtitle: "Present Continuous – Şu an yapılan eylemler",
        content: buildSimdikiTopic()
    },
    "Gelecek Zaman": {
        icon: "🔮",
        color: "linear-gradient(90deg,#f39c12,#d68910)",
        subtitle: "Future – will & be going to",
        content: buildGelecekTopic()
    },
    "Miktar Belirteçleri": {
        icon: "🔢",
        color: "linear-gradient(90deg,#e67e22,#ca6f1e)",
        subtitle: "Quantifiers – some, any, much, many, a few, a little…",
        content: buildMiktarTopic()
    },
    "Modals (Can)": {
        icon: "💪",
        color: "linear-gradient(90deg,#e74c3c,#cb4335)",
        subtitle: "Modal – Yetenek, olasılık ve izin",
        content: buildModalsTopic()
    },
    "Okuma Anlaması": {
        icon: "📖",
        color: "linear-gradient(90deg,#1abc9c,#17a589)",
        subtitle: "Reading Comprehension – Okuduğunu anlama",
        content: buildOkumaTopic()
    },
    "Kelime Bilgisi": {
        icon: "🔤",
        color: "linear-gradient(90deg,#9b59b6,#76448a)",
        subtitle: "Vocabulary – Zamirler, edatlar, zaman & daha fazlası",
        content: buildKelimeTopic()
    }
};


// ═══════════════════════════════════════════════════════════════
// --- 4. KONU ANLATIM İÇERİKLERİ ---
// ═══════════════════════════════════════════════════════════════

function buildGenisTopic() {
    return `
    <div class="study-block">
      <h3>Temel Bilgi</h3>
      <p>Geniş Zaman (<strong>Present Simple</strong>), genel gerçekleri, bilimsel kanunları, alışkanlıkları ve tekrar eden eylemleri ifade eder. Düzenli frekanslara dikkat et: <em>every day, usually, always</em> gibi kelimeler bu zamanın ipucudur.</p>
    </div>

    <div class="study-block">
      <h3>Yapı (Formüller)</h3>
      <div class="formula-box">
        ✅ Olumlu: &nbsp; Subject + V₁ &nbsp;&nbsp; (He/She/It → V₁ + s/es)<br>
        ❌ Olumsuz: Subject + <strong>do/does not</strong> + V₁<br>
        ❓ Soru:    <strong>Do/Does</strong> + Subject + V₁ ?
      </div>
    </div>

    <div class="study-block">
      <h3>He / She / It – Çekim Kuralları</h3>
      <table class="study-table">
        <tr><th>Kural</th><th>Örnek</th><th>Sonuç</th></tr>
        <tr><td>Çoğu fiil → +s</td><td>work</td><td class="highlight">works</td></tr>
        <tr><td>-s, -sh, -ch, -x, -o ile biten → +es</td><td>watch</td><td class="highlight">watches</td></tr>
        <tr><td>Ünsüz + y → y kaldırılır, +ies</td><td>study</td><td class="highlight">studies</td></tr>
        <tr><td>Ünlü + y → sadece +s</td><td>play</td><td class="highlight">plays</td></tr>
        <tr><td>Düzensiz</td><td>have</td><td class="highlight">has</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Sıklık Zarfları (Adverbs of Frequency)</h3>
      <p style="margin-bottom:12px;">Fiilden <strong>önce</strong>, to be'den <strong>sonra</strong> gelir.</p>
      <table class="study-table">
        <tr><th>Zarf</th><th>Türkçe</th><th>Oran</th></tr>
        <tr><td>always</td><td>her zaman</td><td class="highlight">100%</td></tr>
        <tr><td>usually</td><td>genellikle</td><td class="highlight">~80%</td></tr>
        <tr><td>often</td><td>sık sık</td><td class="highlight">~60%</td></tr>
        <tr><td>sometimes</td><td>bazen</td><td class="highlight">~40%</td></tr>
        <tr><td>rarely / seldom</td><td>nadiren</td><td class="highlight">~20%</td></tr>
        <tr><td>never</td><td>hiç / asla</td><td class="highlight">0%</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Sinyal Kelimeleri</h3>
      <div class="signal-tags">
        <span class="signal-tag">every day</span>
        <span class="signal-tag">every week</span>
        <span class="signal-tag">always</span>
        <span class="signal-tag">usually</span>
        <span class="signal-tag">often</span>
        <span class="signal-tag">sometimes</span>
        <span class="signal-tag">never</span>
        <span class="signal-tag">in general</span>
        <span class="signal-tag">at the moment – ❌ (bu, şimdiki!)</span>
      </div>
    </div>

    <div class="study-block">
      <h3>Örnek Cümleler</h3>
      <ul class="example-list">
        <li><span class="en">She studies English every morning.</span><span class="tr">O her sabah İngilizce çalışır.</span></li>
        <li><span class="en">Water boils at 100°C.</span><span class="tr">Su 100°C'de kaynar.</span></li>
        <li><span class="en">He doesn't eat meat – he's a vegetarian.</span><span class="tr">O et yemez – vejeteryan.</span></li>
        <li><span class="en">Do you play tennis on weekends?</span><span class="tr">Hafta sonları tenis oynuyor musun?</span></li>
        <li><span class="en">The train leaves at 9 every day.</span><span class="tr">Tren her gün 9'da ayrılır.</span></li>
      </ul>
    </div>

    <div class="study-block">
      <h3>⚠️ Dikkat Noktaları</h3>
      <div class="tip-box">
        <strong>Tuzak 1:</strong> "He/She/It" ile olumsuzda <em>doesn't</em> kullan → "He <u>doesn't</u> have" ✅ "He <u>don't</u> have" ❌<br><br>
        <strong>Tuzak 2:</strong> Soru ve olumsuzda yardımcı fiilden sonra fiilin <u>yalın hali</u> gelir → "Does she <u>eat</u>?" ✅ "Does she <u>eats</u>?" ❌<br><br>
        <strong>Tuzak 3:</strong> "play <u>the</u> piano / guitar" – enstrümanda THE kullanılır; sporda kullanılmaz: "play football" ✅
      </div>
    </div>`;
}

function buildGecmisTopic() {
    return `
    <div class="study-block">
      <h3>Temel Bilgi</h3>
      <p>Geçmiş Zaman (<strong>Past Simple</strong>), geçmişte başlayıp biten, tamamlanmış olayları anlatır. <em>yesterday, last night, two days ago, in 2010</em> gibi kelimeler bu zamanın sinyal kelimeleridir.</p>
    </div>

    <div class="study-block">
      <h3>Yapı (Formüller)</h3>
      <div class="formula-box">
        ✅ Olumlu: &nbsp; Subject + V₂ (geçmiş zaman formu)<br>
        ❌ Olumsuz: Subject + <strong>did not (didn't)</strong> + V₁<br>
        ❓ Soru:    <strong>Did</strong> + Subject + V₁ ?<br><br>
        🔷 To Be:   was (I/He/She/It) &nbsp;|&nbsp; were (You/We/They)<br>
        ❌ To Be olumsuz: wasn't / weren't<br>
        ❓ To Be soru:    Was/Were + Subject ?
      </div>
    </div>

    <div class="study-block">
      <h3>Düzenli Fiiller (-ed kuralları)</h3>
      <table class="study-table">
        <tr><th>Kural</th><th>Örnek</th><th>Geçmiş Hal</th></tr>
        <tr><td>Çoğu fiil → +ed</td><td>work</td><td class="highlight">worked</td></tr>
        <tr><td>-e ile biten → +d</td><td>like</td><td class="highlight">liked</td></tr>
        <tr><td>Ünsüz + y → +ied</td><td>study</td><td class="highlight">studied</td></tr>
        <tr><td>Kısa ünlü + ünsüz → çiftleme +ed</td><td>stop</td><td class="highlight">stopped</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Önemli Düzensiz Fiiller (V₂)</h3>
      <table class="study-table">
        <tr><th>V₁ (Yalın)</th><th>V₂ (Geçmiş)</th><th>Anlam</th></tr>
        <tr><td>go</td><td class="highlight">went</td><td>gitmek</td></tr>
        <tr><td>see</td><td class="highlight">saw</td><td>görmek</td></tr>
        <tr><td>get</td><td class="highlight">got</td><td>almak / ulaşmak</td></tr>
        <tr><td>take</td><td class="highlight">took</td><td>almak</td></tr>
        <tr><td>have</td><td class="highlight">had</td><td>sahip olmak</td></tr>
        <tr><td>come</td><td class="highlight">came</td><td>gelmek</td></tr>
        <tr><td>give</td><td class="highlight">gave</td><td>vermek</td></tr>
        <tr><td>lose</td><td class="highlight">lost</td><td>kaybetmek</td></tr>
        <tr><td>buy</td><td class="highlight">bought</td><td>satın almak</td></tr>
        <tr><td>sleep</td><td class="highlight">slept</td><td>uyumak</td></tr>
        <tr><td>forget</td><td class="highlight">forgot</td><td>unutmak</td></tr>
        <tr><td>write</td><td class="highlight">wrote</td><td>yazmak</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Sinyal Kelimeleri</h3>
      <div class="signal-tags">
        <span class="signal-tag">yesterday</span>
        <span class="signal-tag">last night / week / year</span>
        <span class="signal-tag">… ago</span>
        <span class="signal-tag">in 2010</span>
        <span class="signal-tag">this morning (bitti)</span>
        <span class="signal-tag">when I was a child</span>
      </div>
    </div>

    <div class="study-block">
      <h3>Örnek Cümleler</h3>
      <ul class="example-list">
        <li><span class="en">I saw a great film last night.</span><span class="tr">Dün gece harika bir film izledim.</span></li>
        <li><span class="en">She didn't go to school yesterday.</span><span class="tr">Dün okula gitmedi.</span></li>
        <li><span class="en">Did you enjoy the concert?</span><span class="tr">Konseri beğendin mi?</span></li>
        <li><span class="en">They were at home when I called.</span><span class="tr">Aradığımda evdeydiler.</span></li>
        <li><span class="en">I lost my keys at school.</span><span class="tr">Anahtarlarımı okulda kaybettim.</span></li>
      </ul>
    </div>

    <div class="study-block">
      <h3>⚠️ Dikkat Noktaları</h3>
      <div class="tip-box">
        <strong>Tuzak 1:</strong> Olumsuz ve sorularda did kullanılınca fiil yalın hale döner → "Did she <u>go</u>?" ✅ "Did she <u>went</u>?" ❌<br><br>
        <strong>Tuzak 2:</strong> "I/He/She/It → was" &nbsp;|&nbsp; "You/We/They → were" – karıştırma!<br><br>
        <strong>Tuzak 3:</strong> "was/were" ile olumsuz → "wasn't / weren't" kullan, "didn't was" ❌
      </div>
    </div>`;
}

function buildSimdikiTopic() {
    return `
    <div class="study-block">
      <h3>Temel Bilgi</h3>
      <p>Şimdiki Zaman (<strong>Present Continuous</strong>), şu anda devam eden eylemleri ve yakın gelecekte planlanmış randevuları ifade eder.</p>
    </div>

    <div class="study-block">
      <h3>Yapı (Formüller)</h3>
      <div class="formula-box">
        ✅ Olumlu: &nbsp; Subject + <strong>am/is/are</strong> + V-ing<br>
        ❌ Olumsuz: Subject + <strong>am/is/are not</strong> + V-ing<br>
        ❓ Soru:    <strong>Am/Is/Are</strong> + Subject + V-ing ?
      </div>
    </div>

    <div class="study-block">
      <h3>-ing Ekleme Kuralları</h3>
      <table class="study-table">
        <tr><th>Kural</th><th>Örnek</th><th>-ing Hali</th></tr>
        <tr><td>Çoğu fiil → +ing</td><td>read</td><td class="highlight">reading</td></tr>
        <tr><td>-e ile biten → e kaldırılır, +ing</td><td>write</td><td class="highlight">writing</td></tr>
        <tr><td>Kısa ünlü + ünsüz → çiftleme +ing</td><td>run</td><td class="highlight">running</td></tr>
        <tr><td>-ie → +ying</td><td>lie</td><td class="highlight">lying</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>am / is / are seçimi</h3>
      <table class="study-table">
        <tr><th>Özne</th><th>Yardımcı</th></tr>
        <tr><td>I</td><td class="highlight">am</td></tr>
        <tr><td>He / She / It</td><td class="highlight">is</td></tr>
        <tr><td>You / We / They</td><td class="highlight">are</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Sinyal Kelimeleri</h3>
      <div class="signal-tags">
        <span class="signal-tag">now</span>
        <span class="signal-tag">at the moment</span>
        <span class="signal-tag">right now</span>
        <span class="signal-tag">currently</span>
        <span class="signal-tag">Look! / Listen!</span>
        <span class="signal-tag">tomorrow (planlı)</span>
      </div>
    </div>

    <div class="study-block">
      <h3>Örnek Cümleler</h3>
      <ul class="example-list">
        <li><span class="en">She is listening to music right now.</span><span class="tr">O şu anda müzik dinliyor.</span></li>
        <li><span class="en">We are not watching TV at the moment.</span><span class="tr">Şu an TV izlemiyoruz.</span></li>
        <li><span class="en">Are you coming to the party tonight?</span><span class="tr">Bu gece partiye geliyor musun?</span></li>
        <li><span class="en">I'm meeting my boss tomorrow. (plan)</span><span class="tr">Yarın patronumla görüşüyorum. (plan)</span></li>
      </ul>
    </div>

    <div class="study-block">
      <h3>⚠️ Dikkat Noktaları</h3>
      <div class="tip-box">
        <strong>Tuzak 1:</strong> "She is <u>listening</u>" ✅ "She is <u>listen</u>" ❌ – -ing zorunlu!<br><br>
        <strong>Tuzak 2:</strong> "I <u>am not using</u> it" ✅ "I <u>don't use</u> it" = Geniş Zaman anlamı verir. Soru sorulduğunda bağlamı iyi oku!<br><br>
        <strong>Stative Verbs:</strong> know, like, love, want, need, believe gibi fiiller genellikle -ing almaz: "I know" ✅ "I am knowing" ❌
      </div>
    </div>`;
}

function buildGelecekTopic() {
    return `
    <div class="study-block">
      <h3>Temel Bilgi</h3>
      <p>Gelecek zamanı ifade etmenin iki ana yolu vardır: <strong>will</strong> ve <strong>be going to</strong>. Hangisini kullanacağın bağlama göre değişir.</p>
    </div>

    <div class="study-block">
      <h3>will vs. be going to</h3>
      <table class="study-table">
        <tr><th>Kullanım</th><th>will</th><th>be going to</th></tr>
        <tr><td>Anlık karar</td><td class="highlight">✅</td><td>❌</td></tr>
        <tr><td>Söz verme / tehdit</td><td class="highlight">✅</td><td>❌</td></tr>
        <tr><td>Tahmin (kanıtsız)</td><td class="highlight">✅</td><td>❌</td></tr>
        <tr><td>Önceden planlanmış eylem</td><td>❌</td><td class="highlight">✅</td></tr>
        <tr><td>Tahmin (kanıtla)</td><td>❌</td><td class="highlight">✅</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Yapı (Formüller)</h3>
      <div class="formula-box">
        <strong>will:</strong><br>
        ✅ Subject + will + V₁<br>
        ❌ Subject + will not (won't) + V₁<br>
        ❓ Will + Subject + V₁ ?<br><br>
        <strong>be going to:</strong><br>
        ✅ Subject + am/is/are + going to + V₁<br>
        ❌ Subject + am/is/are + not + going to + V₁<br>
        ❓ Am/Is/Are + Subject + going to + V₁ ?
      </div>
    </div>

    <div class="study-block">
      <h3>Sinyal Kelimeleri</h3>
      <div class="signal-tags">
        <span class="signal-tag">tomorrow</span>
        <span class="signal-tag">next week / month</span>
        <span class="signal-tag">in the future</span>
        <span class="signal-tag">soon</span>
        <span class="signal-tag">I think…</span>
        <span class="signal-tag">I promise…</span>
        <span class="signal-tag">Look! (going to)</span>
        <span class="signal-tag">already planned</span>
      </div>
    </div>

    <div class="study-block">
      <h3>Örnek Cümleler</h3>
      <ul class="example-list">
        <li><span class="en">A: I'm thirsty! B: I'll get you some water. (anlık karar)</span><span class="tr">Sana hemen su getireyim.</span></li>
        <li><span class="en">We're going to visit Rome next summer. (plan)</span><span class="tr">Gelecek yaz Roma'yı ziyaret etmeyi planlıyoruz.</span></li>
        <li><span class="en">Look at those clouds – it's going to rain! (kanıt)</span><span class="tr">Şu bulutlara bak – yağmur yağacak!</span></li>
        <li><span class="en">I think technology will change our lives. (tahmin)</span><span class="tr">Teknolojinin hayatımızı değiştireceğini düşünüyorum.</span></li>
      </ul>
    </div>

    <div class="study-block">
      <h3>⚠️ Dikkat Noktaları</h3>
      <div class="tip-box">
        <strong>Tuzak 1:</strong> will'den sonra her zaman yalın fiil → "will <u>call</u>" ✅ "will <u>calls</u>" ❌<br><br>
        <strong>Tuzak 2:</strong> "We got the tickets / We have a plan" → be going to ✅<br><br>
        <strong>Tuzak 3:</strong> "I forgot! I'll call her." (o anda karar) → will ✅ &nbsp;&nbsp;&nbsp; "I planned to call her." → going to ✅
      </div>
    </div>`;
}

function buildMiktarTopic() {
    return `
    <div class="study-block">
      <h3>Temel Bilgi</h3>
      <p>Miktar belirteçleri (<strong>Quantifiers</strong>), bir ismin az mı çok mu olduğunu belirtir. İsmin sayılıp sayılamayacağı (countable / uncountable) kullanımı belirler.</p>
    </div>

    <div class="study-block">
      <h3>Sayılabilir mi? (Countable vs Uncountable)</h3>
      <table class="study-table">
        <tr><th>Sayılabilir (Countable)</th><th>Sayılamayan (Uncountable)</th></tr>
        <tr><td>apple, book, egg, student…</td><td>water, milk, sugar, money, time, rice…</td></tr>
        <tr><td>Çoğul yapılabilir: apples</td><td>Çoğul yapılamaz: ~~waters~~</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Hangi Belirteç Nerede?</h3>
      <table class="study-table">
        <tr><th>Belirteç</th><th>Sayılabilir</th><th>Sayılamayan</th><th>Kullanım</th></tr>
        <tr><td>some</td><td>✅</td><td>✅</td><td>Olumlu cümle, teklif/rica</td></tr>
        <tr><td>any</td><td>✅</td><td>✅</td><td>Olumsuz & soru</td></tr>
        <tr><td>many</td><td class="highlight">✅</td><td>❌</td><td>Soru & olumsuz</td></tr>
        <tr><td>much</td><td>❌</td><td class="highlight">✅</td><td>Soru & olumsuz</td></tr>
        <tr><td>a few</td><td class="highlight">✅</td><td>❌</td><td>Olumlu – "birkaç (var)"</td></tr>
        <tr><td>a little</td><td>❌</td><td class="highlight">✅</td><td>Olumlu – "biraz (var)"</td></tr>
        <tr><td>few</td><td class="highlight">✅</td><td>❌</td><td>Olumsuz anlam – "pek az"</td></tr>
        <tr><td>little</td><td>❌</td><td class="highlight">✅</td><td>Olumsuz anlam – "pek az"</td></tr>
        <tr><td>a lot of / lots of</td><td>✅</td><td>✅</td><td>Olumlu cümle</td></tr>
        <tr><td>how many</td><td class="highlight">✅</td><td>❌</td><td>Soru</td></tr>
        <tr><td>how much</td><td>❌</td><td class="highlight">✅</td><td>Soru</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Articles: a / an / the / Ø</h3>
      <table class="study-table">
        <tr><th>Kullanım</th><th>Article</th><th>Örnek</th></tr>
        <tr><td>Sessiz harfle başlayan, ilk kez</td><td class="highlight">a</td><td>a book, a car</td></tr>
        <tr><td>Sesli harfle başlayan, ilk kez</td><td class="highlight">an</td><td>an apple, an hour</td></tr>
        <tr><td>İkinci kez bahsedilen / bilinen</td><td class="highlight">the</td><td>I saw a man. The man…</td></tr>
        <tr><td>Genel isimler (çoğul/sıvı)</td><td class="highlight">Ø (sıfır article)</td><td>Milk is healthy.</td></tr>
      </table>
      <div class="tip-box" style="margin-top:12px;">
        <strong>⚠️ hour, honest, heir</strong> → sessiz harfle başlar ama <strong>sesli</strong> okunur → <em>"an hour"</em> ✅
      </div>
    </div>

    <div class="study-block">
      <h3>Örnek Cümleler</h3>
      <ul class="example-list">
        <li><span class="en">There is a supermarket near my home.</span><span class="tr">Evimin yakınında bir market var.</span></li>
        <li><span class="en">Would you like some tea? (teklif)</span><span class="tr">Çay ister misiniz?</span></li>
        <li><span class="en">There isn't any milk left.</span><span class="tr">Hiç süt kalmadı.</span></li>
        <li><span class="en">How many eggs do you need?</span><span class="tr">Kaç tane yumurtaya ihtiyacın var?</span></li>
        <li><span class="en">She drinks a lot of water every day.</span><span class="tr">Her gün çok su içer.</span></li>
      </ul>
    </div>`;
}

function buildModalsTopic() {
    return `
    <div class="study-block">
      <h3>Temel Bilgi</h3>
      <p><strong>Can</strong>, bir kişinin bir şeyi yapıp yapamayacağını (yetenek), bir şeye izin verilip verilmediğini (izin) veya bir olasılığı ifade eder. Her öznede aynı kalır ve ardından fiilin <strong>yalın hali</strong> gelir.</p>
    </div>

    <div class="study-block">
      <h3>Yapı (Formüller)</h3>
      <div class="formula-box">
        ✅ Olumlu: &nbsp; Subject + <strong>can</strong> + V₁<br>
        ❌ Olumsuz: Subject + <strong>cannot / can't</strong> + V₁<br>
        ❓ Soru:    <strong>Can</strong> + Subject + V₁ ?<br><br>
        🔷 Geçmiş Hali: <strong>could / couldn't</strong><br>
        ✅ She could swim when she was five.<br>
        ❌ He couldn't speak English as a child.
      </div>
    </div>

    <div class="study-block">
      <h3>Kullanım Alanları</h3>
      <table class="study-table">
        <tr><th>Anlam</th><th>Örnek</th></tr>
        <tr><td>Yetenek (ability)</td><td><em>She <span class="highlight">can</span> play the piano.</em></td></tr>
        <tr><td>İzin isteme (permission)</td><td><em><span class="highlight">Can</span> I open the window?</em></td></tr>
        <tr><td>Olasılık (possibility)</td><td><em>This <span class="highlight">can</span> be difficult.</em></td></tr>
        <tr><td>Rica (polite request)</td><td><em><span class="highlight">Can</span> you help me, please?</em></td></tr>
        <tr><td>Yetersizlik / yasak</td><td><em>You <span class="highlight">can't</span> use phones here.</em></td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Örnek Cümleler</h3>
      <ul class="example-list">
        <li><span class="en">I can speak three languages.</span><span class="tr">Üç dil konuşabiliyorum.</span></li>
        <li><span class="en">Dogs can run but they can't fly.</span><span class="tr">Köpekler koşabilir ama uçamazlar.</span></li>
        <li><span class="en">Can I sit here? – Of course!</span><span class="tr">Buraya oturabilir miyim? – Tabii ki!</span></li>
        <li><span class="en">She couldn't come to the party.</span><span class="tr">Partiye gelemedi.</span></li>
        <li><span class="en">I'm busy, so I can't come on Saturday.</span><span class="tr">Meşgulüm, bu yüzden Cumartesi gelemem.</span></li>
      </ul>
    </div>

    <div class="study-block">
      <h3>⚠️ Dikkat Noktaları</h3>
      <div class="tip-box">
        <strong>Tuzak 1:</strong> can'dan sonra her zaman yalın fiil → "can <u>come</u>" ✅ "can <u>coming</u>" ❌ "can <u>to come</u>" ❌<br><br>
        <strong>Tuzak 2:</strong> "cans" diye bir form yoktur – can değişmez!<br><br>
        <strong>Tuzak 3:</strong> Geçmiş zaman için <em>could / couldn't</em> kullan; "can't go yesterday" ❌ → "couldn't go yesterday" ✅
      </div>
    </div>`;
}

function buildOkumaTopic() {
    return `
    <div class="study-block">
      <h3>Temel Bilgi</h3>
      <p>Okuduğunu anlama (<strong>Reading Comprehension</strong>) bölümünde verilen bir metne göre sorulara cevap verilir. Cevapların hepsi metinde gizlidir. Kendi bilgini değil, metni esas al!</p>
    </div>

    <div class="study-block">
      <h3>Strateji: Adım Adım Yaklaşım</h3>
      <table class="study-table">
        <tr><th>Adım</th><th>Ne Yapılmalı?</th></tr>
        <tr><td>1️⃣</td><td>Önce <strong>soruları oku</strong> – ne arandığını anla.</td></tr>
        <tr><td>2️⃣</td><td>Metni <strong>hızlıca tara</strong> (scanning) – anahtar kelimeleri bul.</td></tr>
        <tr><td>3️⃣</td><td>İlgili paragrafı <strong>dikkatli oku</strong> – anlamını anla.</td></tr>
        <tr><td>4️⃣</td><td>Cevabı metinden <strong>doğrula</strong> – tahmin etme.</td></tr>
        <tr><td>5️⃣</td><td>Yanlış seçenekleri <strong>eleyerek</strong> doğru cevabı bul.</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Sıkça Sorulan Soru Türleri</h3>
      <table class="study-table">
        <tr><th>Soru Türü</th><th>Örnek Soru Kalıbı</th></tr>
        <tr><td>Kişi / yer / nesne</td><td><em>Who is… / Where is… / What is…</em></td></tr>
        <tr><td>Zaman / miktar</td><td><em>When does… / How many… / How often…</em></td></tr>
        <tr><td>Eylem / aktivite</td><td><em>What does X do / What did X do</em></td></tr>
        <tr><td>Neden / sonuç</td><td><em>Why does… / What happens when…</em></td></tr>
        <tr><td>Doğru / yanlış</td><td><em>Which sentence is TRUE / FALSE…</em></td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Anahtar Kelime Eşleştirme</h3>
      <p style="margin-bottom:10px;">Metinde kullanılan ifadeler sorularda parafraz (farklı kelimelerle) olarak gelebilir. Örnek:</p>
      <ul class="example-list">
        <li><span class="en">Metin: "She watches TV every evening."</span><span class="tr">Soru: "What does she do in the evening?" → Cevap: watches TV</span></li>
        <li><span class="en">Metin: "He is not fond of vegetables."</span><span class="tr">Soru: "Does he like vegetables?" → Cevap: No</span></li>
      </ul>
    </div>

    <div class="study-block">
      <h3>⚠️ Dikkat Noktaları</h3>
      <div class="tip-box">
        <strong>Tuzak 1:</strong> "True / False" sorularında, <em>kısmi doğru</em> olan seçenekler tuzak olabilir – cümlenin tamamını kontrol et.<br><br>
        <strong>Tuzak 2:</strong> "Probably / Most likely" gibi çıkarım sorularında, metin seni doğrudan cevaba götürmez; mantık kurman gerekir.<br><br>
        <strong>Tuzak 3:</strong> Kendi bilgin veya görüşün yanlış yola götürebilir – her zaman <strong>metni</strong> esas al!
      </div>
    </div>`;
}

function buildKelimeTopic() {
    return `
    <div class="study-block">
      <h3>Temel Bilgi</h3>
      <p>Kelime Bilgisi bölümü, ENG101 sınavında birden fazla konuyu kapsar: zamirler, edatlar, artikel, uyruklar, saat okuma, takvim bilgisi ve emirler.</p>
    </div>

    <div class="study-block">
      <h3>Zamirler (Pronouns)</h3>
      <table class="study-table">
        <tr><th>Özne (Subject)</th><th>Nesne (Object)</th><th>İyelik Sıfatı</th><th>İyelik Zamiri</th></tr>
        <tr><td>I</td><td class="highlight">me</td><td class="highlight">my</td><td>mine</td></tr>
        <tr><td>You</td><td class="highlight">you</td><td class="highlight">your</td><td>yours</td></tr>
        <tr><td>He</td><td class="highlight">him</td><td class="highlight">his</td><td>his</td></tr>
        <tr><td>She</td><td class="highlight">her</td><td class="highlight">her</td><td>hers</td></tr>
        <tr><td>It</td><td class="highlight">it</td><td class="highlight">its</td><td>–</td></tr>
        <tr><td>We</td><td class="highlight">us</td><td class="highlight">our</td><td>ours</td></tr>
        <tr><td>They</td><td class="highlight">them</td><td class="highlight">their</td><td>theirs</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Yer Edatları (Prepositions of Place & Time)</h3>
      <table class="study-table">
        <tr><th>Edat</th><th>Zaman</th><th>Yer</th></tr>
        <tr><td class="highlight">in</td><td>ay, yıl, mevsim (in July, in 2020, in summer)</td><td>kapalı alan (in a car, in a room)</td></tr>
        <tr><td class="highlight">on</td><td>gün, tarih (on Monday, on 5th July)</td><td>yüzey / araç (on a bus, on a plane)</td></tr>
        <tr><td class="highlight">at</td><td>saat (at 9 o'clock, at noon)</td><td>nokta / adres (at the door, at school)</td></tr>
      </table>
      <div class="tip-box" style="margin-top:12px;">
        <strong>Araç / taşıt edatları:</strong> "on a bus / train / plane / bike" ✅ &nbsp;|&nbsp; "in a car / taxi" ✅
      </div>
    </div>

    <div class="study-block">
      <h3>Uyruklar (Nationalities)</h3>
      <table class="study-table">
        <tr><th>Ülke</th><th>Uyruk</th></tr>
        <tr><td>Spain</td><td class="highlight">Spanish</td></tr>
        <tr><td>England / Britain</td><td class="highlight">English / British</td></tr>
        <tr><td>Germany</td><td class="highlight">German</td></tr>
        <tr><td>France</td><td class="highlight">French</td></tr>
        <tr><td>Turkey</td><td class="highlight">Turkish</td></tr>
        <tr><td>Italy</td><td class="highlight">Italian</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Saat Okuma</h3>
      <table class="study-table">
        <tr><th>Saat</th><th>İngilizce Okunuşu</th></tr>
        <tr><td>3:00</td><td class="highlight">three o'clock</td></tr>
        <tr><td>3:15</td><td class="highlight">quarter past three</td></tr>
        <tr><td>3:30</td><td class="highlight">half past three</td></tr>
        <tr><td>3:45</td><td class="highlight">quarter to four</td></tr>
        <tr><td>3:10</td><td class="highlight">ten past three</td></tr>
        <tr><td>3:50</td><td class="highlight">ten to four</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>Emir Cümleleri (Imperatives)</h3>
      <div class="formula-box">
        ✅ Olumlu emir: V₁ (yalın fiil) → "Open the window!"<br>
        ❌ Olumsuz emir: Don't + V₁ → "Don't drink that water!"
      </div>
    </div>

    <div class="study-block">
      <h3>This / That / These / Those</h3>
      <table class="study-table">
        <tr><th></th><th>Yakın</th><th>Uzak</th></tr>
        <tr><td>Tekil</td><td class="highlight">this</td><td class="highlight">that</td></tr>
        <tr><td>Çoğul</td><td class="highlight">these</td><td class="highlight">those</td></tr>
      </table>
    </div>

    <div class="study-block">
      <h3>⚠️ Dikkat Noktaları</h3>
      <div class="tip-box">
        <strong>Tuzak 1:</strong> "Don't worry about <u>us</u>" – cümlenin nesnesi → nesne zamiri (us, him, her, them) kullanılır.<br><br>
        <strong>Tuzak 2:</strong> "An hour" – 'h' sessiz okunmaz, sesli (awr) gibi okunur → <em>an</em> kullanılır.<br><br>
        <strong>Tuzak 3:</strong> "those children over there" – uzak + çoğul → those ✅ "these" (yakın) değil!
      </div>
    </div>`;
}


// ═══════════════════════════════════════════════════════════════
// --- 5. DURUM DEĞİŞKENLERİ ---
// ═══════════════════════════════════════════════════════════════

let currentQuestions = [];
let currentTopic = null;
let quizType = 'all'; // 'all' | 'topic-past' | 'topic-practice'
let lastPage = 'home'; // 'home' | 'study' | 'quiz'


// ═══════════════════════════════════════════════════════════════
// --- 6. DOM REFERANSLARI ---
// ═══════════════════════════════════════════════════════════════

const hamburgerBtn      = document.getElementById('hamburger-btn');
const navLinks          = document.getElementById('nav-links');
const homeSection       = document.getElementById('home-section');
const studySection      = document.getElementById('study-section');
const quizSection       = document.getElementById('quiz-section');
const questionsContainer = document.getElementById('questions-container');
const resultMessage     = document.getElementById('result-message');
const btnSubmit         = document.getElementById('btn-submit');
const btnRetryWrongs    = document.getElementById('btn-retry-wrongs');
const btnBackFromQuiz   = document.getElementById('btn-back-from-quiz');
const topicsGrid        = document.getElementById('topics-grid');


// ═══════════════════════════════════════════════════════════════
// --- 7. SAYFA GÖSTERİM YARDIMCILARI ---
// ═══════════════════════════════════════════════════════════════

function showHome() {
    homeSection.classList.remove('hidden');
    studySection.classList.add('hidden');
    quizSection.classList.add('hidden');
    const vs = document.getElementById('vocab-section');
    if (vs) vs.classList.add('hidden');
    lastPage = 'home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showStudy() {
    homeSection.classList.add('hidden');
    studySection.classList.remove('hidden');
    quizSection.classList.add('hidden');
    lastPage = 'study';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showQuiz() {
    homeSection.classList.add('hidden');
    studySection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    lastPage = 'quiz';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeNav() {
    if (window.innerWidth <= 768) navLinks.classList.remove('active');
}


// ═══════════════════════════════════════════════════════════════
// --- 8. MENÜ VE ANA SAYFA OLUŞTURMA ---
// ═══════════════════════════════════════════════════════════════

function populateMenu() {
    const dropdownContent = document.querySelector('.dropdown-content');
    dropdownContent.innerHTML = '';
    for (let topic in topicMeta) {
        const meta = topicMeta[topic];
        const li = document.createElement('li');
        li.innerHTML = `<a href="#" class="topic-link" data-topic="${topic}">
            <span class="topic-icon" style="background:${meta.color};opacity:0.85;">${meta.icon}</span>
            ${topic}
        </a>`;
        dropdownContent.appendChild(li);
    }
    attachTopicLinkListeners();
}

function populateTopicCards() {
    topicsGrid.innerHTML = '';
    for (let topic in topicMeta) {
        const meta = topicMeta[topic];
        const pastCount = questionBank.filter(q => q.topic === topic).length;
        const practiceCount = (practiceBank[topic] || []).length;
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.style.setProperty('--card-accent', meta.color);
        card.innerHTML = `
            <span class="topic-card-icon">${meta.icon}</span>
            <div class="topic-card-title">${topic}</div>
            <div class="topic-card-count">📋 ${pastCount} çıkmış &nbsp;·&nbsp; ✍️ ${practiceCount} alıştırma</div>
        `;
        card.addEventListener('click', () => openTopic(topic));
        topicsGrid.appendChild(card);
    }
}

function attachTopicLinkListeners() {
    document.querySelectorAll('.topic-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openTopic(e.currentTarget.getAttribute('data-topic'));
            closeNav();
        });
    });
}

populateMenu();
populateTopicCards();


// ═══════════════════════════════════════════════════════════════
// --- 9. KONU SAYFASI AÇMA ---
// ═══════════════════════════════════════════════════════════════

function openTopic(topic) {
    currentTopic = topic;
    const meta = topicMeta[topic];

    document.getElementById('study-icon').textContent = meta.icon;
    document.getElementById('study-title').textContent = topic;
    document.getElementById('study-subtitle').textContent = meta.subtitle;
    document.getElementById('study-content').innerHTML = meta.content;

    showStudy();
}


// ═══════════════════════════════════════════════════════════════
// --- 10. NAVBAR OLAYLARI ---
// ═══════════════════════════════════════════════════════════════

hamburgerBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.getElementById('btn-home').addEventListener('click', (e) => {
    e.preventDefault();
    showHome();
    closeNav();
});

document.getElementById('btn-all-questions').addEventListener('click', (e) => {
    e.preventDefault();
    quizType = 'all';
    document.getElementById('quiz-title').textContent = 'Tüm Çıkmış Sorular';
    document.getElementById('quiz-meta').textContent = `${questionBank.length} soru`;
    startQuiz(questionBank);
    closeNav();
});

document.getElementById('btn-back-home').addEventListener('click', () => {
    showHome();
});

// "Bu Konunun Alıştırma Testini Çöz" butonu
document.getElementById('btn-solve-topic').addEventListener('click', () => {
    const qs = practiceBank[currentTopic] || [];
    if (qs.length === 0) {
        alert('Bu konu için alıştırma sorusu bulunamadı.');
        return;
    }
    quizType = 'topic-practice';
    document.getElementById('quiz-title').textContent = `${currentTopic} – Alıştırma Testi`;
    document.getElementById('quiz-meta').textContent = `${qs.length} soru`;
    startQuiz(qs);
});

// "Çıkmış Soruları Çöz" butonu (konu sayfasından)
document.getElementById('btn-topic-past').addEventListener('click', () => {
    const qs = questionBank.filter(q => q.topic === currentTopic);
    if (qs.length === 0) {
        alert('Bu konuya ait çıkmış soru bulunamadı.');
        return;
    }
    quizType = 'topic-past';
    document.getElementById('quiz-title').textContent = `${currentTopic} – Çıkmış Sorular`;
    document.getElementById('quiz-meta').textContent = `${qs.length} soru`;
    startQuiz(qs);
});

// Geri dön (sınav sayfasından)
btnBackFromQuiz.addEventListener('click', () => {
    if (lastPage === 'study') {
        showStudy();
    } else {
        showHome();
    }
});


// ═══════════════════════════════════════════════════════════════
// --- 11. SINAV MOTORU ---
// ═══════════════════════════════════════════════════════════════

function startQuiz(questionsArray) {
    currentQuestions = [...questionsArray];
    renderQuestions(currentQuestions);
    btnSubmit.classList.remove('hidden');
    btnRetryWrongs.classList.add('hidden');
    resultMessage.textContent = '';
    resultMessage.className = '';
    showQuiz();
}

function renderQuestions(questionsToRender) {
    questionsContainer.innerHTML = '';

    if (questionsToRender.length === 0) {
        questionsContainer.innerHTML = '<p style="color:var(--text-secondary);padding:20px 0;">Bu kategoriye ait soru bulunamadı.</p>';
        btnSubmit.classList.add('hidden');
        return;
    }

    questionsToRender.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.classList.add('question-card');
        questionDiv.id = `card-${q.id}`;

        // Okuma anlaması: passage varsa göster
        let passageHtml = '';
        if (q.passage) {
            passageHtml = `<div style="background:rgba(79,142,247,0.05);border:1px solid rgba(79,142,247,0.2);border-left:4px solid var(--accent-blue);border-radius:8px;padding:14px 16px;margin-bottom:16px;font-size:0.88rem;line-height:1.8;color:var(--text-secondary);font-style:italic;">${q.passage}</div>`;
        }

        let optionsHtml = '';
        for (const [key, value] of Object.entries(q.options)) {
            optionsHtml += `
                <label id="label-${q.id}-${key}">
                    <input type="radio" name="question-${q.id}" value="${key}">
                    <strong>${key})</strong> ${value}
                </label>
            `;
        }

        questionDiv.innerHTML = `
            <div class="question-text">
                <span class="question-number">${index + 1}</span>
                ${q.text}
                <span class="topic-badge">${q.topic}</span>
            </div>
            ${passageHtml}
            <div class="options">${optionsHtml}</div>
        `;
        questionsContainer.appendChild(questionDiv);
    });
}

// Cevapları Kontrol Et
btnSubmit.addEventListener('click', () => {
    let correctCount = 0;
    let wrongQuestions = [];

    currentQuestions.forEach(q => {
        const selectedOption = document.querySelector(`input[name="question-${q.id}"]:checked`);
        const cardDiv = document.getElementById(`card-${q.id}`);

        // Önce temizle
        cardDiv.querySelectorAll('label').forEach(lbl => {
            lbl.classList.remove('correct-answer', 'wrong-answer');
        });

        const correctLabel = document.getElementById(`label-${q.id}-${q.correct}`);

        if (selectedOption) {
            const userAnswer = selectedOption.value;
            if (userAnswer === q.correct) {
                correctCount++;
                correctLabel.classList.add('correct-answer');
            } else {
                const wrongLabel = document.getElementById(`label-${q.id}-${userAnswer}`);
                if (wrongLabel) wrongLabel.classList.add('wrong-answer');
                correctLabel.classList.add('correct-answer');
                wrongQuestions.push(q);
            }
        } else {
            correctLabel.classList.add('correct-answer');
            wrongQuestions.push(q);
        }
    });

    const total = currentQuestions.length;
    const wrongCount = wrongQuestions.length;

    btnSubmit.classList.add('hidden');

    if (wrongCount === 0) {
        resultMessage.textContent = `🎉 Tebrikler! ${total}/${total} – Tüm soruları doğru cevapladın!`;
        resultMessage.className = 'success';
        btnRetryWrongs.classList.add('hidden');
    } else {
        resultMessage.textContent = `Sonuç: ${correctCount} Doğru · ${wrongCount} Yanlış/Boş (toplam ${total} soru)`;
        resultMessage.className = 'fail';
        currentQuestions = wrongQuestions;
        btnRetryWrongs.classList.remove('hidden');
    }
});

// Yanlışları Tekrar Çöz
btnRetryWrongs.addEventListener('click', () => {
    document.getElementById('quiz-meta').textContent = `${currentQuestions.length} soru (yanlışlar)`;
    startQuiz(currentQuestions);
});

// İlk yüklemede ana sayfayı göster
showHome();


// ═══════════════════════════════════════════════════════════════
// --- 12. KELİME EZBER MOTORU ---
// ═══════════════════════════════════════════════════════════════

// ─── Kelime Veritabanı ───────────────────────────────────────────
const vocabDatabase = [
    // --- Zamirler (Pronouns) ---
    { en: "I", tr: "Ben", category: "Zamirler" },
    { en: "you", tr: "Sen / Siz", category: "Zamirler" },
    { en: "he", tr: "O (erkek)", category: "Zamirler" },
    { en: "she", tr: "O (kadın)", category: "Zamirler" },
    { en: "it", tr: "O (nesne/hayvan)", category: "Zamirler" },
    { en: "we", tr: "Biz", category: "Zamirler" },
    { en: "they", tr: "Onlar", category: "Zamirler" },
    { en: "me", tr: "Beni / Bana", category: "Zamirler" },
    { en: "him", tr: "Onu (erkek - nesne)", category: "Zamirler" },
    { en: "her", tr: "Onu (kadın - nesne)", category: "Zamirler" },
    { en: "us", tr: "Bizi / Bize", category: "Zamirler" },
    { en: "them", tr: "Onları / Onlara", category: "Zamirler" },
    { en: "my", tr: "Benim", category: "Zamirler" },
    { en: "your", tr: "Senin / Sizin", category: "Zamirler" },
    { en: "his", tr: "Onun (erkek)", category: "Zamirler" },
    { en: "her (possessive)", tr: "Onun (kadın)", category: "Zamirler" },
    { en: "its", tr: "Onun (nesne)", category: "Zamirler" },
    { en: "our", tr: "Bizim", category: "Zamirler" },
    { en: "their", tr: "Onların", category: "Zamirler" },
    { en: "this", tr: "Bu (yakın, tekil)", category: "Zamirler" },
    { en: "that", tr: "Şu / O (uzak, tekil)", category: "Zamirler" },
    { en: "these", tr: "Bunlar (yakın, çoğul)", category: "Zamirler" },
    { en: "those", tr: "Şunlar / Onlar (uzak, çoğul)", category: "Zamirler" },

    // --- Edatlar (Prepositions) ---
    { en: "in", tr: "İçinde / -de (ay, yıl)", category: "Edatlar" },
    { en: "on", tr: "Üzerinde / -da (gün, tarih)", category: "Edatlar" },
    { en: "at", tr: "Yanında / -da (saat, nokta)", category: "Edatlar" },
    { en: "under", tr: "Altında", category: "Edatlar" },
    { en: "behind", tr: "Arkasında", category: "Edatlar" },
    { en: "in front of", tr: "Önünde", category: "Edatlar" },
    { en: "between", tr: "Arasında (ikisi)", category: "Edatlar" },
    { en: "next to", tr: "Yanında / Bitişiğinde", category: "Edatlar" },
    { en: "near", tr: "Yakınında", category: "Edatlar" },
    { en: "above", tr: "Üzerinde (temas yok)", category: "Edatlar" },

    // --- Miktar Belirteçleri (Quantifiers) ---
    { en: "some", tr: "Biraz / Birkaç (olumlu)", category: "Miktar Belirteçleri" },
    { en: "any", tr: "Hiç / Herhangi (soru/olumsuz)", category: "Miktar Belirteçleri" },
    { en: "much", tr: "Çok (sayılamayan)", category: "Miktar Belirteçleri" },
    { en: "many", tr: "Çok (sayılabilir)", category: "Miktar Belirteçleri" },
    { en: "a few", tr: "Birkaç (sayılabilir)", category: "Miktar Belirteçleri" },
    { en: "a little", tr: "Biraz (sayılamayan)", category: "Miktar Belirteçleri" },
    { en: "few", tr: "Çok az (sayılabilir, yeterli değil)", category: "Miktar Belirteçleri" },
    { en: "little", tr: "Çok az (sayılamayan, yeterli değil)", category: "Miktar Belirteçleri" },
    { en: "a lot of", tr: "Çok fazla", category: "Miktar Belirteçleri" },
    { en: "none", tr: "Hiç yok", category: "Miktar Belirteçleri" },
    { en: "how much", tr: "Ne kadar (sayılamayan)", category: "Miktar Belirteçleri" },
    { en: "how many", tr: "Kaç tane (sayılabilir)", category: "Miktar Belirteçleri" },
    { en: "a", tr: "Bir (sessizle başlayan)", category: "Miktar Belirteçleri" },
    { en: "an", tr: "Bir (sesliyle başlayan)", category: "Miktar Belirteçleri" },
    { en: "the", tr: "Belirli nesne (the)", category: "Miktar Belirteçleri" },

    // --- Sıklık Zarfları (Adverbs of Frequency) ---
    { en: "always", tr: "Her zaman (%100)", category: "Sıklık Zarfları" },
    { en: "usually", tr: "Genellikle (%80)", category: "Sıklık Zarfları" },
    { en: "often", tr: "Sık sık (%60)", category: "Sıklık Zarfları" },
    { en: "sometimes", tr: "Bazen (%40)", category: "Sıklık Zarfları" },
    { en: "rarely", tr: "Nadiren (%20)", category: "Sıklık Zarfları" },
    { en: "seldom", tr: "Nadiren (%20)", category: "Sıklık Zarfları" },
    { en: "never", tr: "Hiç / Asla (%0)", category: "Sıklık Zarfları" },

    // --- Düzensiz Fiiller (Irregular Verbs) ---
    { en: "go → went", tr: "gitmek → gitti", category: "Düzensiz Fiiller" },
    { en: "see → saw", tr: "görmek → gördü", category: "Düzensiz Fiiller" },
    { en: "get → got", tr: "almak/ulaşmak → aldı", category: "Düzensiz Fiiller" },
    { en: "take → took", tr: "almak → aldı", category: "Düzensiz Fiiller" },
    { en: "have → had", tr: "sahip olmak → vardı", category: "Düzensiz Fiiller" },
    { en: "come → came", tr: "gelmek → geldi", category: "Düzensiz Fiiller" },
    { en: "give → gave", tr: "vermek → verdi", category: "Düzensiz Fiiller" },
    { en: "lose → lost", tr: "kaybetmek → kaybetti", category: "Düzensiz Fiiller" },
    { en: "buy → bought", tr: "satın almak → satın aldı", category: "Düzensiz Fiiller" },
    { en: "sleep → slept", tr: "uyumak → uyudu", category: "Düzensiz Fiiller" },
    { en: "forget → forgot", tr: "unutmak → unuttu", category: "Düzensiz Fiiller" },
    { en: "write → wrote", tr: "yazmak → yazdı", category: "Düzensiz Fiiller" },
    { en: "eat → ate", tr: "yemek → yedi", category: "Düzensiz Fiiller" },
    { en: "drink → drank", tr: "içmek → içti", category: "Düzensiz Fiiller" },
    { en: "read → read", tr: "okumak → okudu", category: "Düzensiz Fiiller" },
    { en: "run → ran", tr: "koşmak → koştu", category: "Düzensiz Fiiller" },

    // --- Aylар / Zaman ---
    { en: "January", tr: "Ocak (1. ay)", category: "Aylar & Zaman" },
    { en: "February", tr: "Şubat (2. ay)", category: "Aylar & Zaman" },
    { en: "March", tr: "Mart (3. ay)", category: "Aylar & Zaman" },
    { en: "April", tr: "Nisan (4. ay)", category: "Aylar & Zaman" },
    { en: "May", tr: "Mayıs (5. ay)", category: "Aylar & Zaman" },
    { en: "June", tr: "Haziran (6. ay)", category: "Aylar & Zaman" },
    { en: "July", tr: "Temmuz (7. ay)", category: "Aylar & Zaman" },
    { en: "August", tr: "Ağustos (8. ay)", category: "Aylar & Zaman" },
    { en: "September", tr: "Eylül (9. ay)", category: "Aylar & Zaman" },
    { en: "October", tr: "Ekim (10. ay)", category: "Aylar & Zaman" },
    { en: "November", tr: "Kasım (11. ay)", category: "Aylar & Zaman" },
    { en: "December", tr: "Aralık (12. ay)", category: "Aylar & Zaman" },
    { en: "yesterday", tr: "Dün", category: "Aylar & Zaman" },
    { en: "today", tr: "Bugün", category: "Aylar & Zaman" },
    { en: "tomorrow", tr: "Yarın", category: "Aylar & Zaman" },
    { en: "last night", tr: "Dün gece", category: "Aylar & Zaman" },
    { en: "at the moment", tr: "Şu anda", category: "Aylar & Zaman" },
    { en: "right now", tr: "Hemen şimdi", category: "Aylar & Zaman" },
    { en: "ago", tr: "Önce (2 days ago = 2 gün önce)", category: "Aylar & Zaman" },
    { en: "quarter past", tr: "çeyrek geçiyor", category: "Aylar & Zaman" },
    { en: "quarter to", tr: "çeyrek kala", category: "Aylar & Zaman" },
    { en: "half past", tr: "buçuk", category: "Aylar & Zaman" },
    { en: "o'clock", tr: "tam (saat tam)", category: "Aylar & Zaman" },

    // --- Uyruklar (Nationalities) ---
    { en: "Spanish", tr: "İspanyol (Spain → Spanish)", category: "Uyruklar" },
    { en: "English", tr: "İngiliz (England → English)", category: "Uyruklar" },
    { en: "British", tr: "İngiliz (Britain → British)", category: "Uyruklar" },
    { en: "German", tr: "Alman (Germany → German)", category: "Uyruklar" },
    { en: "French", tr: "Fransız (France → French)", category: "Uyruklar" },
    { en: "Turkish", tr: "Türk (Turkey → Turkish)", category: "Uyruklar" },
    { en: "Italian", tr: "İtalyan (Italy → Italian)", category: "Uyruklar" },

    // --- Yiyecekler & Meyve/Sebze ---
    { en: "fruit", tr: "Meyve", category: "Yiyecek & İçecek" },
    { en: "vegetable", tr: "Sebze", category: "Yiyecek & İçecek" },
    { en: "apple", tr: "Elma", category: "Yiyecek & İçecek" },
    { en: "carrot", tr: "Havuç", category: "Yiyecek & İçecek" },
    { en: "onion", tr: "Soğan", category: "Yiyecek & İçecek" },
    { en: "potato", tr: "Patates", category: "Yiyecek & İçecek" },
    { en: "cherry", tr: "Kiraz", category: "Yiyecek & İçecek" },
    { en: "banana", tr: "Muz", category: "Yiyecek & İçecek" },
    { en: "strawberry", tr: "Çilek", category: "Yiyecek & İçecek" },
    { en: "pasta", tr: "Makarna", category: "Yiyecek & İçecek" },
    { en: "pizza", tr: "Pizza", category: "Yiyecek & İçecek" },
    { en: "fish", tr: "Balık", category: "Yiyecek & İçecek" },
    { en: "meat", tr: "Et", category: "Yiyecek & İçecek" },
    { en: "carton", tr: "Karton kutu (karton)", category: "Yiyecek & İçecek" },
    { en: "tin", tr: "Teneke kutu", category: "Yiyecek & İçecek" },
    { en: "bottle", tr: "Şişe", category: "Yiyecek & İçecek" },
    { en: "packet", tr: "Paket", category: "Yiyecek & İçecek" },

    // --- Meslekler ---
    { en: "nurse", tr: "Hemşire", category: "Meslekler" },
    { en: "doctor", tr: "Doktor", category: "Meslekler" },
    { en: "teacher", tr: "Öğretmen", category: "Meslekler" },
    { en: "engineer", tr: "Mühendis", category: "Meslekler" },
    { en: "chef", tr: "Aşçı", category: "Meslekler" },
    { en: "software engineer", tr: "Yazılım mühendisi", category: "Meslekler" },

    // --- Aktiviteler & Fiiller ---
    { en: "play the piano", tr: "Piyano çalmak", category: "Aktiviteler" },
    { en: "play football", tr: "Futbol oynamak", category: "Aktiviteler" },
    { en: "play chess", tr: "Satranç oynamak", category: "Aktiviteler" },
    { en: "work in the garden", tr: "Bahçede çalışmak", category: "Aktiviteler" },
    { en: "read (science fiction novels)", tr: "Okumak (bilim kurgu romanları)", category: "Aktiviteler" },
    { en: "watch TV", tr: "TV izlemek", category: "Aktiviteler" },
    { en: "listen to music", tr: "Müzik dinlemek", category: "Aktiviteler" },
    { en: "wash the dishes", tr: "Bulaşık yıkamak", category: "Aktiviteler" },
    { en: "go to the gym", tr: "Spor salonuna gitmek", category: "Aktiviteler" },
    { en: "go on holiday", tr: "Tatile gitmek", category: "Aktiviteler" },
    { en: "take photos", tr: "Fotoğraf çekmek", category: "Aktiviteler" },
    { en: "cook", tr: "Yemek pişirmek", category: "Aktiviteler" },

    // --- Ulaşım / Araçlar ---
    { en: "on a bus", tr: "Otobüste (on a bus)", category: "Ulaşım" },
    { en: "on a train", tr: "Trende (on a train)", category: "Ulaşım" },
    { en: "on a plane", tr: "Uçakta (on a plane)", category: "Ulaşım" },
    { en: "in a car", tr: "Arabada (in a car)", category: "Ulaşım" },
    { en: "in a taxi", tr: "Takside (in a taxi)", category: "Ulaşım" },
    { en: "on a bike", tr: "Bisiklette (on a bike)", category: "Ulaşım" },

    // --- Can / Modal ---
    { en: "can", tr: "Yapabilmek (yetenek)", category: "Modal (Can)" },
    { en: "can't / cannot", tr: "Yapamamak (yetersizlik)", category: "Modal (Can)" },
    { en: "could", tr: "Yapabiliyordu (geçmiş yetenek)", category: "Modal (Can)" },
    { en: "couldn't", tr: "Yapamıyordu (geçmiş yetersizlik)", category: "Modal (Can)" },

    // --- Gelecek Zaman ---
    { en: "will", tr: "Yapacak (anlık karar/tahmin)", category: "Gelecek Zaman" },
    { en: "won't", tr: "Yapmayacak", category: "Gelecek Zaman" },
    { en: "be going to", tr: "Yapacak (önceden planlı)", category: "Gelecek Zaman" },

    // --- Önemli İfadeler ---
    { en: "Don't worry", tr: "Endişelenme", category: "Önemli İfadeler" },
    { en: "vegetarian", tr: "Vejeteryan (et yemeyen)", category: "Önemli İfadeler" },
    { en: "vegan", tr: "Vegan (hiç hayvansal ürün kullanmayan)", category: "Önemli İfadeler" },
    { en: "dormitory", tr: "Yurt / Yatakhane", category: "Önemli İfadeler" },
    { en: "campus", tr: "Kampüs", category: "Önemli İfadeler" },
    { en: "cafeteria", tr: "Kafeterya", category: "Önemli İfadeler" },
    { en: "library", tr: "Kütüphane", category: "Önemli İfadeler" },
    { en: "museum", tr: "Müze", category: "Önemli İfadeler" },
    { en: "hospital", tr: "Hastane", category: "Önemli İfadeler" },
    { en: "experience", tr: "Deneyim / Tecrübe", category: "Önemli İfadeler" },
    { en: "champion", tr: "Şampiyon", category: "Önemli İfadeler" },
    { en: "venue", tr: "Mekan / Etkinlik yeri", category: "Önemli İfadeler" },
    { en: "contract", tr: "Sözleşme", category: "Önemli İfadeler" },
    { en: "scissors", tr: "Makas", category: "Önemli İfadeler" },
    { en: "boil", tr: "Kaynamak", category: "Önemli İfadeler" },
    { en: "belong to", tr: "Ait olmak", category: "Önemli İfadeler" },

    // --- Aile ---
    { en: "sister", tr: "Kız kardeş", category: "Aile" },
    { en: "brother", tr: "Erkek kardeş", category: "Aile" },
    { en: "aunt", tr: "Teyze / Hala", category: "Aile" },
    { en: "uncle", tr: "Amca / Dayı", category: "Aile" },
    { en: "cousin", tr: "Kuzen", category: "Aile" },
    { en: "niece", tr: "Yeğen (kız)", category: "Aile" },
    { en: "nephew", tr: "Yeğen (erkek)", category: "Aile" },
    { en: "grandmother", tr: "Büyükanne", category: "Aile" },
    { en: "grandfather", tr: "Büyükbaba", category: "Aile" },
    { en: "husband", tr: "Koca / Eş (erkek)", category: "Aile" },
    { en: "wife", tr: "Eş (kadın)", category: "Aile" },
    { en: "boyfriend", tr: "Erkek arkadaş", category: "Aile" },
];

// ─── Durum Değişkenleri ──────────────────────────────────────────
const vocabState = {
    mode: 'flashcard',        // 'flashcard' | 'quiz' | 'reverse'
    category: 'Tümü',
    currentDeck: [],
    currentIndex: 0,
    knownIds: new Set(),
    unknownIds: new Set(),
    isFlipped: false,
    // quiz
    quizQuestions: [],
    quizIndex: 0,
    quizCorrect: 0,
    quizWrong: 0,
};

// ─── Yardımcı: Shuffle ──────────────────────────────────────────
function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ─── Yardımcı: Kategorileri al ──────────────────────────────────
function getCategories() {
    const cats = ['Tümü', ...new Set(vocabDatabase.map(v => v.category))];
    return cats;
}

// ─── Yardımcı: Mevcut deste ─────────────────────────────────────
function getFilteredDeck() {
    if (vocabState.category === 'Tümü') return [...vocabDatabase];
    return vocabDatabase.filter(v => v.category === vocabState.category);
}

// ─── DOM Referansları (Vocab) ───────────────────────────────────
const vocabSection   = document.getElementById('vocab-section');
const vocabCard      = document.getElementById('vocab-card');
const vocabCardWord  = document.getElementById('vocab-card-word');
const vocabCardMeaning = document.getElementById('vocab-card-meaning');
const vocabCardCategory = document.getElementById('vocab-card-category');
const vocabCounter   = document.getElementById('vocab-counter');
const vocabProgressFill = document.getElementById('vocab-progress-fill');
const vocabFlashcardArea = document.getElementById('vocab-flashcard-area');
const vocabQuizArea  = document.getElementById('vocab-quiz-area');
const vocabQuizCounter = document.getElementById('vocab-quiz-counter');
const vocabQuizProgressFill = document.getElementById('vocab-quiz-progress-fill');
const vocabQuizQuestion = document.getElementById('vocab-quiz-question');
const vocabQuizOptions  = document.getElementById('vocab-quiz-options');
const vocabQuizResult   = document.getElementById('vocab-quiz-result');
const vocabResultScore  = document.getElementById('vocab-result-score');
const vocabResultDetail = document.getElementById('vocab-result-detail');
const vocabQuizCard     = document.getElementById('vocab-quiz-card');

// ─── Sayfa Göster/Gizle ─────────────────────────────────────────
function showVocab() {
    homeSection.classList.add('hidden');
    studySection.classList.add('hidden');
    quizSection.classList.add('hidden');
    vocabSection.classList.remove('hidden');
    lastPage = 'vocab';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initVocab();
}

function hideVocab() {
    vocabSection.classList.add('hidden');
}

// ─── Kategori Butonlarını Doldur ─────────────────────────────────
function populateVocabCategories() {
    const container = document.getElementById('vocab-category-btns');
    container.innerHTML = '';
    getCategories().forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'vocab-cat-btn' + (cat === vocabState.category ? ' active' : '');
        btn.textContent = cat;
        btn.addEventListener('click', () => {
            vocabState.category = cat;
            vocabState.knownIds.clear();
            vocabState.unknownIds.clear();
            container.querySelectorAll('.vocab-cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            initVocabMode();
        });
        container.appendChild(btn);
    });
}

// ─── Başlat ─────────────────────────────────────────────────────
function initVocab() {
    populateVocabCategories();
    initVocabMode();
}

function initVocabMode() {
    vocabState.currentDeck = shuffleArray(getFilteredDeck());
    vocabState.currentIndex = 0;
    vocabState.knownIds.clear();
    vocabState.unknownIds.clear();

    if (vocabState.mode === 'flashcard') {
        showFlashcardArea();
        renderFlashcard();
    } else {
        showQuizArea();
        startVocabQuiz();
    }
}

// ─── Flashcard ───────────────────────────────────────────────────
function showFlashcardArea() {
    vocabFlashcardArea.classList.remove('hidden');
    vocabQuizArea.classList.add('hidden');
}

function renderFlashcard() {
    const deck = vocabState.currentDeck;
    if (deck.length === 0) {
        vocabCardWord.textContent = 'Kelime yok';
        vocabCardMeaning.textContent = '—';
        return;
    }
    const idx = vocabState.currentIndex;
    const item = deck[idx];

    // Kart ön yüz
    if (vocabState.mode === 'reverse') {
        document.getElementById('vocab-card-front').querySelector('.vocab-card-label').textContent = 'Türkçe';
        vocabCardWord.textContent = item.tr;
        vocabCardMeaning.textContent = item.en.replace(' (possessive)', '');
        document.getElementById('vocab-card-back').querySelector('.vocab-card-label').textContent = 'İngilizce';
    } else {
        document.getElementById('vocab-card-front').querySelector('.vocab-card-label').textContent = 'İngilizce';
        vocabCardWord.textContent = item.en.replace(' (possessive)', '');
        vocabCardMeaning.textContent = item.tr;
        document.getElementById('vocab-card-back').querySelector('.vocab-card-label').textContent = 'Türkçe Anlamı';
    }
    vocabCardCategory.textContent = item.category;

    // Çevrilmişse sıfırla
    vocabState.isFlipped = false;
    vocabCard.classList.remove('flipped');

    // Progress & counter
    const pct = ((idx + 1) / deck.length) * 100;
    vocabProgressFill.style.width = pct + '%';
    vocabCounter.textContent = `${idx + 1} / ${deck.length}  |  ✅ ${vocabState.knownIds.size}  ❌ ${vocabState.unknownIds.size}`;
}

// Kart tıklama → çevir
vocabCard.addEventListener('click', () => {
    vocabState.isFlipped = !vocabState.isFlipped;
    vocabCard.classList.toggle('flipped', vocabState.isFlipped);
});

// Önceki
document.getElementById('vocab-prev-btn').addEventListener('click', () => {
    if (vocabState.currentIndex > 0) {
        vocabState.currentIndex--;
        renderFlashcard();
    }
});

// Sonraki
document.getElementById('vocab-next-btn').addEventListener('click', () => {
    if (vocabState.currentIndex < vocabState.currentDeck.length - 1) {
        vocabState.currentIndex++;
        renderFlashcard();
    }
});

// Bildim
document.getElementById('vocab-know-btn').addEventListener('click', () => {
    const item = vocabState.currentDeck[vocabState.currentIndex];
    vocabState.knownIds.add(item.en);
    vocabState.unknownIds.delete(item.en);
    animateCard('known');
    setTimeout(() => {
        if (vocabState.currentIndex < vocabState.currentDeck.length - 1) {
            vocabState.currentIndex++;
        } else {
            vocabState.currentIndex = 0;
        }
        renderFlashcard();
    }, 300);
});

// Bilmiyorum
document.getElementById('vocab-dontknow-btn').addEventListener('click', () => {
    const item = vocabState.currentDeck[vocabState.currentIndex];
    vocabState.unknownIds.add(item.en);
    vocabState.knownIds.delete(item.en);
    animateCard('unknown');
    setTimeout(() => {
        if (vocabState.currentIndex < vocabState.currentDeck.length - 1) {
            vocabState.currentIndex++;
        } else {
            vocabState.currentIndex = 0;
        }
        renderFlashcard();
    }, 300);
});

function animateCard(type) {
    const wrapper = document.querySelector('.vocab-card-wrapper');
    wrapper.style.transform = type === 'known' ? 'translateX(30px)' : 'translateX(-30px)';
    wrapper.style.opacity = '0';
    setTimeout(() => {
        wrapper.style.transition = 'none';
        wrapper.style.transform = 'translateX(0)';
        wrapper.style.opacity = '1';
        setTimeout(() => { wrapper.style.transition = ''; }, 50);
    }, 280);
}

// ─── Quiz Modu ────────────────────────────────────────────────────
function showQuizArea() {
    vocabFlashcardArea.classList.add('hidden');
    vocabQuizArea.classList.remove('hidden');
    vocabQuizCard.classList.remove('hidden');
    vocabQuizResult.classList.add('hidden');
}

function startVocabQuiz() {
    const deck = shuffleArray(getFilteredDeck()).slice(0, 15);
    vocabState.quizQuestions = deck;
    vocabState.quizIndex = 0;
    vocabState.quizCorrect = 0;
    vocabState.quizWrong = 0;
    vocabQuizCard.classList.remove('hidden');
    vocabQuizResult.classList.add('hidden');
    renderVocabQuestion();
}

function renderVocabQuestion() {
    const qs = vocabState.quizQuestions;
    const idx = vocabState.quizIndex;

    if (idx >= qs.length) {
        showVocabResult();
        return;
    }

    const item = qs[idx];
    const total = qs.length;
    const pct = (idx / total) * 100;
    vocabQuizProgressFill.style.width = pct + '%';
    vocabQuizCounter.textContent = `Soru ${idx + 1} / ${total}`;

    // Soru metni
    const isReverse = vocabState.mode === 'reverse';
    vocabQuizQuestion.textContent = isReverse
        ? `"${item.tr}" kelimesinin İngilizcesi nedir?`
        : `"${item.en.replace(' (possessive)', '')}" kelimesinin Türkçe anlamı nedir?`;

    // Şıklar: 1 doğru + 3 yanlış
    const allItems = vocabDatabase.filter(v => v !== item);
    const wrongChoices = shuffleArray(allItems)
        .slice(0, 3)
        .map(v => isReverse ? v.en.replace(' (possessive)', '') : v.tr);
    const correctAnswer = isReverse ? item.en.replace(' (possessive)', '') : item.tr;
    const allChoices = shuffleArray([correctAnswer, ...wrongChoices]);

    vocabQuizOptions.innerHTML = '';
    allChoices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'vocab-option-btn';
        btn.textContent = choice;
        btn.addEventListener('click', () => handleVocabAnswer(btn, choice, correctAnswer));
        vocabQuizOptions.appendChild(btn);
    });
}

function handleVocabAnswer(clickedBtn, chosen, correct) {
    // Tüm butonları devre dışı bırak
    vocabQuizOptions.querySelectorAll('.vocab-option-btn').forEach(b => {
        b.disabled = true;
        if (b.textContent === correct) b.classList.add('correct');
    });

    if (chosen === correct) {
        clickedBtn.classList.add('correct');
        vocabState.quizCorrect++;
    } else {
        clickedBtn.classList.add('wrong');
        vocabState.quizWrong++;
    }

    setTimeout(() => {
        vocabState.quizIndex++;
        renderVocabQuestion();
    }, 900);
}

function showVocabResult() {
    vocabQuizCard.classList.add('hidden');
    vocabQuizResult.classList.remove('hidden');

    const total = vocabState.quizQuestions.length;
    const correct = vocabState.quizCorrect;
    const pct = Math.round((correct / total) * 100);

    let emoji = pct === 100 ? '🏆' : pct >= 70 ? '🎉' : pct >= 40 ? '📚' : '💪';
    vocabResultScore.textContent = `${emoji} ${correct} / ${total}`;

    let msg = '';
    if (pct === 100) msg = 'Mükemmel! Tüm soruları doğru cevapladın!';
    else if (pct >= 70) msg = `Harika! %${pct} başarı – çok iyi gidiyorsun!`;
    else if (pct >= 40) msg = `Fena değil! %${pct} başarı – biraz daha çalışırsan süper olacak.`;
    else msg = `%${pct} başarı – Bunları tekrar gözden geçirmeye ne dersin?`;

    vocabResultDetail.textContent = msg;

    // İlerleme çubuğunu doldur
    vocabQuizProgressFill.style.width = '100%';
    vocabQuizCounter.textContent = `Tamamlandı!  ✅ ${correct}  ❌ ${total - correct}`;
}

// Tekrar Dene
document.getElementById('vocab-retry-btn').addEventListener('click', () => {
    startVocabQuiz();
});

// Yeni Quiz
document.getElementById('vocab-new-quiz-btn').addEventListener('click', () => {
    initVocabMode();
});

// ─── Mod Butonları ────────────────────────────────────────────────
document.querySelectorAll('.vocab-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        vocabState.mode = btn.dataset.mode;
        document.querySelectorAll('.vocab-mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        vocabState.knownIds.clear();
        vocabState.unknownIds.clear();
        initVocabMode();
    });
});

// ─── Alt Butonlar ─────────────────────────────────────────────────
document.getElementById('vocab-shuffle-btn').addEventListener('click', () => {
    vocabState.currentDeck = shuffleArray(getFilteredDeck());
    vocabState.currentIndex = 0;
    vocabState.knownIds.clear();
    vocabState.unknownIds.clear();
    if (vocabState.mode === 'flashcard' || vocabState.mode === 'reverse') {
        showFlashcardArea();
        renderFlashcard();
    } else {
        showQuizArea();
        startVocabQuiz();
    }
});

document.getElementById('vocab-restart-btn').addEventListener('click', () => {
    initVocabMode();
});

document.getElementById('btn-back-from-vocab').addEventListener('click', () => {
    hideVocab();
    showHome();
});

// ─── Navbar Kelime Ezber Butonu ───────────────────────────────────
document.getElementById('btn-vocab-game').addEventListener('click', (e) => {
    e.preventDefault();
    showVocab();
    closeNav();
});