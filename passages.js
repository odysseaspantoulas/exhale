/* ============================================================
   Passages — a curated rotation of verified quotes.

   Sources (where verifiable):
   - Da Vinci: Notebooks (Richter, McCurdy translations) and Wikiquote-attributed.
   - George Lois: Damn Good Advice (Phaidon, 2012) and interviews.
   - Steve Jobs: Stanford Commencement Address (June 12, 2005).
   - Phil Knight: Shoe Dog (Scribner, 2016).
   - Jony Ive: Various interviews (Vanity Fair, Telegraph, Dezeen)
     and Designed by Apple in California foreword.
   - Tom Sachs: 10 Bullets, A Space Program, studio commentary.
   - Virgil Abloh: Harvard GSD lecture (Oct 2017), Free Game writings.
   - Basquiat: Basquiat-isms (Princeton UP), interviews from 1981–1986.
   - Rick Rubin: The Creative Act (2023), interviews.
   - Picasso: Statement to Marius de Zayas (1923).
   - Camus: The Myth of Sisyphus (1942), The Rebel (1951).
   - Beauvoir: The Second Sex (1949), The Ethics of Ambiguity.
   - Sartre, Bachelard, Barthes: published works.
   - Baudelaire, Rimbaud: published works.
   - Matisse, Cezanne, Monet, Bonnard: Matisse on Art (Flam),
     letters, correspondence.
   ============================================================ */

const PASSAGES = [

  // ========== RICK RUBIN ==========
  { text: "If you have an idea you\u2019re excited about and you don\u2019t bring it to life, it\u2019s not uncommon for the idea to find its voice through another maker. This isn\u2019t because the other artist stole your idea, but because the idea\u2019s time has come.", author: "Rick Rubin" },
  { text: "Look for what you notice but no one else sees.", author: "Rick Rubin" },
  { text: "Living life as an artist is a practice. You are either engaging in the practice or you\u2019re not. It makes no sense to say you\u2019re not good at it. It\u2019s like saying, I\u2019m not good at being a monk.", author: "Rick Rubin" },
  { text: "Zoom in and obsess. Zoom out and observe. We get to choose.", author: "Rick Rubin" },
  { text: "We are all participating in a larger creative act we are not conducting. We are being conducted.", author: "Rick Rubin" },
  { text: "The best art divides the audience. If everyone likes it, you probably haven\u2019t made something interesting.", author: "Rick Rubin" },
  { text: "The world is whispering to you all the time. Are you listening?", author: "Rick Rubin" },
  { text: "Make what you want to see in the world.", author: "Rick Rubin" },

  // ========== LEONARDO DA VINCI ==========
  { text: "Art is never finished, only abandoned.", author: "Leonardo da Vinci" },
  { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
  { text: "I have been impressed with the urgency of doing. Knowing is not enough; we must apply. Being willing is not enough; we must do.", author: "Leonardo da Vinci" },
  { text: "It had long since come to my attention that people of accomplishment rarely sat back and let things happen to them. They went out and happened to things.", author: "Leonardo da Vinci" },
  { text: "Iron rusts from disuse; stagnant water loses its purity, and in cold weather becomes frozen; even so does inaction sap the vigor of the mind.", author: "Leonardo da Vinci" },
  { text: "Where the spirit does not work with the hand, there is no art.", author: "Leonardo da Vinci" },
  { text: "All our knowledge has its origins in our perceptions.", author: "Leonardo da Vinci" },
  { text: "Painting is poetry that is seen rather than felt, and poetry is painting that is felt rather than seen.", author: "Leonardo da Vinci" },
  { text: "He who loves practice without theory is like the sailor who boards a ship without a rudder and compass and never knows where he may cast.", author: "Leonardo da Vinci" },
  { text: "As a well-spent day brings happy sleep, so a life well spent brings happy death.", author: "Leonardo da Vinci" },
  { text: "Anyone who conducts an argument by appealing to authority is not using his intelligence; he is just using his memory.", author: "Leonardo da Vinci" },
  { text: "Wisdom is the daughter of experience.", author: "Leonardo da Vinci" },
  { text: "Every now and then go away, have a little relaxation, for when you come back to your work your judgment will be surer.", author: "Leonardo da Vinci" },
  { text: "Painting is a mental thing.", author: "Leonardo da Vinci" },
  { text: "Nature never breaks her own laws.", author: "Leonardo da Vinci" },
  { text: "Study without desire spoils the memory, and it retains nothing that it takes in.", author: "Leonardo da Vinci" },
  { text: "Once you have tasted flight, you will forever walk the earth with your eyes turned skyward, for there you have been, and there you will always long to return.", author: "Leonardo da Vinci" },
  { text: "I love those who can smile in trouble, who can gather strength from distress, and grow brave by reflection.", author: "Leonardo da Vinci" },
  { text: "Experience never errs; it is only your judgments that err by promising themselves results which are not caused by your experiments.", author: "Leonardo da Vinci" },
  { text: "Although nature commences with reason and ends in experience, it is necessary for us to do the opposite \u2014 to commence with experience and from this proceed to investigate the reason.", author: "Leonardo da Vinci" },
  { text: "While I thought I was learning how to live, I have been learning how to die.", author: "Leonardo da Vinci" },
  { text: "In rivers, the water that you touch is the last of what has passed and the first of that which comes; so with present time.", author: "Leonardo da Vinci" },

  // ========== GEORGE LOIS ==========
  { text: "Creativity can solve almost any problem. The creative act, the defeat of habit by originality, overcomes everything.", author: "George Lois" },
  { text: "All the tools in the world are meaningless without an essential idea. Always go for the big idea.", author: "George Lois" },
  { text: "Any great creative idea should stun momentarily \u2014 it should seem to be outrageous.", author: "George Lois" },
  { text: "If it takes more than three sentences to explain your entrepreneurial idea, it\u2019s not a Big Idea.", author: "George Lois" },
  { text: "Safe, conventional work is a ticket to oblivion.", author: "George Lois" },
  { text: "A trend is always a trap.", author: "George Lois" },
  { text: "Only with absolute fearlessness can we slay the dragons of mediocrity that invade our gardens.", author: "George Lois" },
  { text: "Most people work at keeping their job, rather than doing a good job.", author: "George Lois" },
  { text: "The joy of the creative process, minute by minute, hour after hour, day by day, is the sublime path to true happiness.", author: "George Lois" },
  { text: "If you think people are dumb, you\u2019ll spend a lifetime doing dumb work.", author: "George Lois" },
  { text: "Onwards and upwards, and never give your failures a second thought.", author: "George Lois" },
  { text: "If a man does not work passionately \u2014 even furiously \u2014 at being the best in the world at what he does, he fails his talent, his destiny, and his God.", author: "George Lois" },
  { text: "Follow your bliss. That which you love you must spend your life doing, as passionately and as perfectly as your heart, mind and instincts allow.", author: "George Lois" },
  { text: "You can\u2019t create the future without knowing what came before it.", author: "George Lois" },
  { text: "Getting a Big Idea is not an act of inspiration, but rather one of discovery.", author: "George Lois" },
  { text: "Nothing comes from nothing. You must continuously feed the inner beast that sparks and inspires.", author: "George Lois" },
  { text: "Be true to yourself, and you\u2019ll ring true to the world.", author: "George Lois" },
  { text: "The accurate measure of a human being is what he or she actually gets done.", author: "George Lois" },

  // ========== STEVE JOBS ==========
  { text: "You can\u2019t connect the dots looking forward; you can only connect them looking backward. So you have to trust that the dots will somehow connect in your future.", author: "Steve Jobs" },
  { text: "Your time is limited, so don\u2019t waste it living someone else\u2019s life.", author: "Steve Jobs" },
  { text: "Stay hungry. Stay foolish.", author: "Steve Jobs" },
  { text: "Remembering that I\u2019ll be dead soon is the most important tool I\u2019ve ever encountered to help me make the big choices in life.", author: "Steve Jobs" },
  { text: "If today were the last day of my life, would I want to do what I am about to do today? And whenever the answer has been no for too many days in a row, I know I need to change something.", author: "Steve Jobs" },
  { text: "Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work. And the only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "If you haven\u2019t found it yet, keep looking. Don\u2019t settle.", author: "Steve Jobs" },
  { text: "Death is very likely the single best invention of life. It is life\u2019s change agent. It clears out the old to make way for the new.", author: "Steve Jobs" },
  { text: "Almost everything \u2014 all external expectations, all pride, all fear of embarrassment or failure \u2014 these things just fall away in the face of death, leaving only what is truly important.", author: "Steve Jobs" },
  { text: "The heaviness of being successful was replaced by the lightness of being a beginner again, less sure about everything. It freed me to enter one of the most creative periods of my life.", author: "Steve Jobs" },
  { text: "Sometimes life hits you in the head with a brick. Don\u2019t lose faith.", author: "Steve Jobs" },
  { text: "I\u2019m convinced that the only thing that kept me going was that I loved what I did.", author: "Steve Jobs" },
  { text: "Believing that the dots will connect down the road will give you the confidence to follow your heart, even when it leads you off the well-worn path.", author: "Steve Jobs" },
  { text: "You\u2019ve got to find what you love.", author: "Steve Jobs" },

  // ========== PHIL KNIGHT ==========
  { text: "Let everyone else call your idea crazy \u2014 just keep going. Don\u2019t stop. Don\u2019t even think about stopping until you get there, and don\u2019t give much thought to where \u2018there\u2019 is. Whatever comes, just don\u2019t stop.", author: "Phil Knight" },
  { text: "When you see only problems, you\u2019re not seeing clearly.", author: "Phil Knight" },
  { text: "History is one long processional of crazy ideas. The things I loved most \u2014 books, sports, democracy, free enterprise \u2014 started as crazy ideas.", author: "Phil Knight" },
  { text: "The cowards never started and the weak died along the way. That leaves us, ladies and gentlemen. Us.", author: "Phil Knight" },
  { text: "Beating the competition is relatively easy. Beating yourself is a never-ending commitment.", author: "Phil Knight" },
  { text: "The art of competing is the art of forgetting. You must forget your limits. You must forget your doubts, your pain, your past.", author: "Phil Knight" },
  { text: "I\u2019d tell men and women in their midtwenties not to settle for a job or a profession or even a career. Seek a calling.", author: "Phil Knight" },
  { text: "Life is growth. You grow or you die.", author: "Phil Knight" },
  { text: "You are remembered for the rules you break.", author: "Phil Knight" },
  { text: "Sometimes you have to give up. Sometimes knowing when to give up, when to try something else, is genius. Giving up doesn\u2019t mean stopping. Don\u2019t ever stop.", author: "Phil Knight" },
  { text: "Belief is irresistible.", author: "Phil Knight" },
  { text: "Hard work is critical, a good team is essential, brains and determination are invaluable, but luck may decide the outcome.", author: "Phil Knight" },
  { text: "Don\u2019t tell people how to do things; tell them what to do and let them surprise you with their results.", author: "Phil Knight" },
  { text: "Whether you have it or not, whether you want it or not, whether you like it or not, money will try to define your days. Our task as human beings is not to let it.", author: "Phil Knight" },
  { text: "When you make something, when you improve something, when you deliver something \u2014 you\u2019re participating more fully in the whole grand human drama.", author: "Phil Knight" },
  { text: "I wanted to build something that was my own, something I could point to and say: I made that.", author: "Phil Knight" },

  // ========== JONY IVE ==========
  { text: "There is a profound and enduring beauty in simplicity; in clarity, in efficiency. True simplicity is derived from so much more than just the absence of clutter and ornamentation. It\u2019s about bringing order to complexity.", author: "Jony Ive" },
  { text: "The most important thing is that you actually care, that you do something to the very best of your ability.", author: "Jony Ive" },
  { text: "Simplicity is not the absence of clutter. That\u2019s a consequence of simplicity. Simplicity is somehow essentially describing the purpose and place of an object.", author: "Jony Ive" },
  { text: "We sense the people behind the products, people who do more than just make something work, people who care about the smallest unseen details, as well as the big idea.", author: "Jony Ive" },
  { text: "Different and new is relatively easy. Doing something that\u2019s genuinely better is very hard.", author: "Jony Ive" },
  { text: "There\u2019s no learning without trying lots of ideas and failing lots of times.", author: "Jony Ive" },
  { text: "What I love about the creative process \u2014 and this may sound naive \u2014 is the idea that one day there is no idea, and no solution, but the next day there is an idea.", author: "Jony Ive" },
  { text: "We seldom talk about shapes. We talk about processes and materials and how they work.", author: "Jony Ive" },
  { text: "The quest for simplicity has to pervade every part of the process. It really is fundamental.", author: "Jony Ive" },
  { text: "When something exceeds your ability to understand how it works, it sort of becomes magical.", author: "Jony Ive" },
  { text: "A small change at the beginning of the design process defines an entirely different product at the end.", author: "Jony Ive" },
  { text: "Technology is at its very best, at its most empowering, when it disappears.", author: "Jony Ive" },
  { text: "It\u2019s actually a rare and precious thing to discover what it is you love to do. Be faithful to your gift and very confident in its value.", author: "Jony Ive" },
  { text: "We sense care. We also sense carelessness.", author: "Jony Ive" },
  { text: "If something is not good enough, stop doing it.", author: "Jony Ive" },
  { text: "It\u2019s very easy to make something that is new. We are trying to make things that are better.", author: "Jony Ive" },
  { text: "I think a beautiful product that doesn\u2019t work very well is ugly.", author: "Jony Ive" },
  { text: "So much of what we try to do is get to a point where the solution seems inevitable.", author: "Jony Ive" },
  { text: "To create something that\u2019s genuinely new, you have to start again, and I think with great intent, you disconnect from the past.", author: "Jony Ive" },
  { text: "It is only when you personally work with a material with your hands that you come to understand its true nature, its characteristics, its attributes, and very importantly its potential.", author: "Jony Ive" },

  // ========== TOM SACHS ==========
  { text: "Creativity is the enemy.", author: "Tom Sachs" },
  { text: "Always be knolling.", author: "Tom Sachs" },
  { text: "Making it is a way of having it.", author: "Tom Sachs" },
  { text: "Slowly develop new ideas built on a pre-existing language. Just because you can doesn\u2019t mean you should.", author: "Tom Sachs" },
  { text: "Your list is your past and your future. Carry it at all times.", author: "Tom Sachs" },
  { text: "I believe that rituals are the key to being a good artist. Creativity comes from working a lot.", author: "Tom Sachs" },
  { text: "Ideas are unimportant. Ideas are cheap and easy. You can have a million of them. It\u2019s all about the execution.", author: "Tom Sachs" },
  { text: "Begin your day with a sense of accomplishment; resist ending the day unresolved.", author: "Tom Sachs" },
  { text: "It\u2019s easier to beg for forgiveness than to ask for permission.", author: "Tom Sachs" },
  { text: "When you separate designing, prototyping, and making, the final result suffers.", author: "Tom Sachs" },
  { text: "Sacred space: keep your tool kit at the ready, so when inspiration strikes there is no delay between you, your thought, and its realization.", author: "Tom Sachs" },

  // ========== VIRGIL ABLOH ==========
  { text: "It\u2019s easier to be a critic than to produce work. The only way to get to the end means is to start your domino effect, which is basically to put out bad work.", author: "Virgil Abloh" },
  { text: "Speak to the tourist and the purist simultaneously.", author: "Virgil Abloh" },
  { text: "A creative only has to add a three percent tweak to a pre-existing concept in order to generate a cultural contribution deemed innovative.", author: "Virgil Abloh" },
  { text: "I\u2019m a perpetual kid at school.", author: "Virgil Abloh" },
  { text: "Put yourself in my shoes. I\u2019m not that special.", author: "Virgil Abloh" },
  { text: "It\u2019s important to recognize we\u2019re in the lineage of art movements.", author: "Virgil Abloh" },
  { text: "I have mentors who are dead. I have mentors thirty years older than me. I have mentors ten years younger.", author: "Virgil Abloh" },
  { text: "If I hadn\u2019t sat on Illustrator and gone to the screen printers to make it a reality, then it wouldn\u2019t have happened. Everything else is a domino effect.", author: "Virgil Abloh" },
  { text: "My iPhone is my office. As long as my phone has battery power, I can continue to work and produce whatever I want.", author: "Virgil Abloh" },
  { text: "Your brain will tell you when something\u2019s finished. And then post-rationalize.", author: "Virgil Abloh" },
  { text: "My immediate reaction to anyone asking me anything is yes.", author: "Virgil Abloh" },
  { text: "Design is like DJing. You take existing sounds and recontextualize them.", author: "Virgil Abloh" },

  // ========== JEAN-MICHEL BASQUIAT ==========
  { text: "I don\u2019t think about art when I\u2019m working. I try to think about life.", author: "Jean-Michel Basquiat" },
  { text: "I am not a black artist. I am an artist.", author: "Jean-Michel Basquiat" },
  { text: "I cross out words so you will see them more; the fact that they are obscured makes you want to read them.", author: "Jean-Michel Basquiat" },
  { text: "I don\u2019t listen to what art critics say. I don\u2019t know anybody who needs a critic to find out what art is.", author: "Jean-Michel Basquiat" },
  { text: "Every single line means something.", author: "Jean-Michel Basquiat" },
  { text: "If you wanna talk about influence, then you\u2019ve got to realize that influence is not influence. It\u2019s simply someone\u2019s idea going through my new mind.", author: "Jean-Michel Basquiat" },
  { text: "I start a picture and I finish it.", author: "Jean-Michel Basquiat" },
  { text: "I was trying to make paintings different from the paintings that I saw a lot of at the time. I wanted to make very direct paintings that most people would feel the emotion behind when they saw them.", author: "Jean-Michel Basquiat" },
  { text: "The more I paint, the more I like everything.", author: "Jean-Michel Basquiat" },
  { text: "I like to have information rather than just have a brushstroke. Just to have these words to put in these feelings underneath.", author: "Jean-Michel Basquiat" },
  { text: "We were trying to be incomplete, abrasive, oddly beautiful.", author: "Jean-Michel Basquiat" },
  { text: "I like kids\u2019 work more than work by real artists any day.", author: "Jean-Michel Basquiat" },

  // ========== ALBERT CAMUS ==========
  { text: "The struggle itself toward the heights is enough to fill a man\u2019s heart. One must imagine Sisyphus happy.", author: "Albert Camus" },
  { text: "In the depth of winter I finally learned that there was in me an invincible summer.", author: "Albert Camus" },
  { text: "There is but one truly serious philosophical problem, and that is suicide. Judging whether life is or is not worth living amounts to answering the fundamental question of philosophy.", author: "Albert Camus" },
  { text: "Without culture, and the relative freedom it implies, society, even when perfect, is but a jungle. This is why any authentic creation is a gift to the future.", author: "Albert Camus" },
  { text: "Man cannot do without beauty, and this is what our era pretends to want to disregard.", author: "Albert Camus" },
  { text: "Creating is living doubly.", author: "Albert Camus" },
  { text: "A man\u2019s work is nothing but this slow trek to rediscover, through the detours of art, those two or three great and simple images in whose presence his heart first opened.", author: "Albert Camus" },
  { text: "Real generosity toward the future lies in giving all to the present.", author: "Albert Camus" },
  { text: "Don\u2019t wait for the last judgment \u2014 it takes place every day.", author: "Albert Camus" },
  { text: "All great deeds and all great thoughts have a ridiculous beginning.", author: "Albert Camus" },
  { text: "Freedom is nothing but a chance to be better.", author: "Albert Camus" },
  { text: "Integrity has no need of rules.", author: "Albert Camus" },
  { text: "You will never be happy if you continue to search for what happiness consists of. You will never live if you are looking for the meaning of life.", author: "Albert Camus" },
  { text: "We get into the habit of living before acquiring the habit of thinking.", author: "Albert Camus" },
  { text: "But one day the why arises and everything begins in that weariness tinged with amazement.", author: "Albert Camus" },
  { text: "At the heart of all beauty lies something inhuman.", author: "Albert Camus" },
  { text: "If I admit that my freedom has no meaning except in relation to its limited fate, then I must say that what counts is not the best living but the most living.", author: "Albert Camus" },
  { text: "The only thought to liberate the mind is that which leaves it alone, certain of its limits and of its impending end.", author: "Albert Camus" },
  { text: "You cannot create experience. You must undergo it.", author: "Albert Camus" },
  { text: "Blessed are the hearts that can bend; they shall never be broken.", author: "Albert Camus" },
  { text: "There is no love of life without despair of life.", author: "Albert Camus" },

  // ========== SIMONE DE BEAUVOIR ==========
  { text: "One is not born, but rather becomes, a woman.", author: "Simone de Beauvoir" },
  { text: "I am too intelligent, too demanding, and too resourceful for anyone to be able to take charge of me entirely. No one knows me or loves me completely. I have only myself.", author: "Simone de Beauvoir" },
  { text: "I am awfully greedy; I want everything from life. I want to be a woman and to be a man, to have many friends and to have loneliness, to work much and write good books.", author: "Simone de Beauvoir" },
  { text: "Change your life today. Don\u2019t gamble on the future, act now, without delay.", author: "Simone de Beauvoir" },
  { text: "To be free is not to have the power to do anything you like; it is to be able to surpass the given toward an open future.", author: "Simone de Beauvoir" },
  { text: "I wish that every human life might be pure transparent freedom.", author: "Simone de Beauvoir" },
  { text: "Self-knowledge is no guarantee of happiness, but it is on the side of happiness and can supply the courage to fight for it.", author: "Simone de Beauvoir" },
  { text: "To will oneself free is also to will others free.", author: "Simone de Beauvoir" },
  { text: "Art, literature, and philosophy are attempts to found the world anew on a human freedom: that of the creator.", author: "Simone de Beauvoir" },
  { text: "Life is occupied in both perpetuating itself and in surpassing itself; if all it does is maintain itself, then living is only not dying.", author: "Simone de Beauvoir" },
  { text: "Capabilities are clearly manifested only when they have been realized.", author: "Simone de Beauvoir" },
  { text: "I tore myself away from the safe comfort of certainties through my love for truth \u2014 and truth rewarded me.", author: "Simone de Beauvoir" },
  { text: "To show your true ability is always, in a sense, to surpass the limits of your ability, to go a little beyond them: to dare, to seek, to invent.", author: "Simone de Beauvoir" },
  { text: "It is in the knowledge of the genuine conditions of our lives that we must draw our strength to live and our reasons for living.", author: "Simone de Beauvoir" },

  // ========== HENRI MATISSE ==========
  { text: "Creativity takes courage.", author: "Henri Matisse" },
  { text: "There are always flowers for those who want to see them.", author: "Henri Matisse" },
  { text: "Don\u2019t wait for inspiration. It comes while one is working.", author: "Henri Matisse" },
  { text: "An artist must never be a prisoner. Prisoner of style, prisoner of reputation, prisoner of success.", author: "Henri Matisse" },
  { text: "It has bothered me all my life that I do not paint like everybody else.", author: "Henri Matisse" },
  { text: "I do not literally paint that table, but the emotion it produces upon me.", author: "Henri Matisse" },
  { text: "Color was not given to us in order that we should imitate Nature. It was given to us so that we can express our emotions.", author: "Henri Matisse" },
  { text: "There is nothing more difficult for a truly creative painter than to paint a rose, because before he can do so he has first to forget all the roses that were ever painted.", author: "Henri Matisse" },
  { text: "Exactitude is not truth.", author: "Henri Matisse" },
  { text: "Drawing is like making an expressive gesture with the advantage of permanence.", author: "Henri Matisse" },
  { text: "Derive happiness in oneself from a good day\u2019s work, from illuminating the fog that surrounds us.", author: "Henri Matisse" },
  { text: "You study, you learn, but you guard the original na\u00efvet\u00e9. It has to be within you.", author: "Henri Matisse" },
  { text: "I would like to recapture that freshness of vision which is characteristic of extreme youth when all the world is new to it.", author: "Henri Matisse" },
  { text: "Work cures everything.", author: "Henri Matisse" },
  { text: "I don\u2019t paint things. I only paint the difference between things.", author: "Henri Matisse" },
  { text: "An artist must possess Nature. He must identify himself with her rhythm, by efforts that will prepare the mastery which will later enable him to express himself in his own language.", author: "Henri Matisse" },
  { text: "In the beginning you must subject yourself to the influence of nature. You must be able to walk firmly on the ground before you start walking on a tightrope.", author: "Henri Matisse" },
  { text: "Time extracts various values from a painter\u2019s work. When these values are exhausted the pictures are forgotten, and the more a picture has to give, the greater it is.", author: "Henri Matisse" },

  // ========== PAUL CEZANNE ==========
  { text: "Painting must give us the flavour of nature\u2019s eternity.", author: "Paul C\u00e9zanne" },
  { text: "Color is the place where our brain and the universe meet.", author: "Paul C\u00e9zanne" },
  { text: "A work of art which did not begin in emotion is not art.", author: "Paul C\u00e9zanne" },
  { text: "By going deep you automatically go to the truth. You feel a healthy need to be truthful. You\u2019d rather strip your canvas right down than invent or imagine a detail.", author: "Paul C\u00e9zanne" },
  { text: "There\u2019s a pictorial truth in things.", author: "Paul C\u00e9zanne" },
  { text: "I select colours, tones and shades; I set them down, I bring them together. They make lines, they become objects \u2014 rocks, trees \u2014 without my thinking about them.", author: "Paul C\u00e9zanne" },
  { text: "The day is coming when a single carrot, freshly observed, will set off a revolution.", author: "Paul C\u00e9zanne" },

  // ========== CLAUDE MONET ==========
  { text: "I would like to paint the way a bird sings.", author: "Claude Monet" },
  { text: "The richness I achieve comes from nature, the source of my inspiration.", author: "Claude Monet" },
  { text: "The more I live, the more I regret how little I know.", author: "Claude Monet" },
  { text: "Every day I discover even more beautiful things. It is intoxicating me.", author: "Claude Monet" },
  { text: "We are so lucky to be painters. We see so much beauty.", author: "Claude Monet" },
  { text: "People discuss my art and pretend to understand as if it were necessary to understand, when it\u2019s simply necessary to love.", author: "Claude Monet" },

  // ========== PABLO PICASSO (1923 statement to Marius de Zayas) ==========
  { text: "When I paint, my object is to show what I have found and not what I am looking for.", author: "Pablo Picasso" },
  { text: "Art is not truth. Art is a lie that makes us realize truth, at least the truth that is given us to understand.", author: "Pablo Picasso" },
  { text: "To search means nothing in painting. To find is the thing.", author: "Pablo Picasso" },
  { text: "To me there is no past or future in art. If a work of art cannot live always in the present it must not be considered at all.", author: "Pablo Picasso" },
  { text: "Different motives inevitably require different methods of expression.", author: "Pablo Picasso" },
  { text: "Whenever I had something to say I have said it in the manner in which I have felt it ought to be said.", author: "Pablo Picasso" },
  { text: "Art does not evolve by itself; the ideas of people change and with them their mode of expression.", author: "Pablo Picasso" },

  // ========== CHARLES BAUDELAIRE ==========
  { text: "Always be a poet, even in prose.", author: "Charles Baudelaire" },
  { text: "Genius is no more than childhood recovered at will.", author: "Charles Baudelaire" },
  { text: "What is exhilarating in bad taste is the aristocratic pleasure of giving offense.", author: "Charles Baudelaire" },
  { text: "The most beautiful trick of the devil is to persuade you that he does not exist.", author: "Charles Baudelaire" },
  { text: "One should always be drunk. That\u2019s all that matters. But on what? On wine, on poetry, on virtue, as you wish. But get drunk.", author: "Charles Baudelaire" },
  { text: "There is no longer any such thing as solitude; one is among one\u2019s thoughts.", author: "Charles Baudelaire" },
  { text: "To glorify the cult of images: my great, my unique, my primitive passion.", author: "Charles Baudelaire" },

  // ========== ARTHUR RIMBAUD ==========
  { text: "I is someone else.", author: "Arthur Rimbaud" },
  { text: "Life is the farce which everyone has to perform.", author: "Arthur Rimbaud" },
  { text: "By being too sensitive, I have wasted my life.", author: "Arthur Rimbaud" },
  { text: "I have stretched ropes from steeple to steeple; garlands from window to window; golden chains from star to star, and I dance.", author: "Arthur Rimbaud" },
  { text: "The poet makes himself a seer through a long, immense, and rational disordering of all the senses.", author: "Arthur Rimbaud" },
  { text: "One must be absolutely modern.", author: "Arthur Rimbaud" },

  // ========== JEAN-PAUL SARTRE ==========
  { text: "Man is condemned to be free; because once thrown into the world, he is responsible for everything he does.", author: "Jean-Paul Sartre" },
  { text: "Existence precedes essence.", author: "Jean-Paul Sartre" },
  { text: "Freedom is what you do with what\u2019s been done to you.", author: "Jean-Paul Sartre" },
  { text: "Life begins on the other side of despair.", author: "Jean-Paul Sartre" },
  { text: "We are our choices.", author: "Jean-Paul Sartre" },
  { text: "Words are loaded pistols.", author: "Jean-Paul Sartre" },
  { text: "Commitment is an act, not a word.", author: "Jean-Paul Sartre" },

  // ========== GASTON BACHELARD ==========
  { text: "One must always maintain one\u2019s connection to the past and yet ceaselessly pull away from it.", author: "Gaston Bachelard" },
  { text: "Imagination allows us to leave the ordinary path of things.", author: "Gaston Bachelard" },
  { text: "The home shelters daydreaming, the home protects the dreamer, the home allows one to dream in peace.", author: "Gaston Bachelard" },
  { text: "All really inhabited space bears the essence of the notion of home.", author: "Gaston Bachelard" },

  // ========== ROLAND BARTHES ==========
  { text: "Language is a skin: I rub my language against the other.", author: "Roland Barthes" },
  { text: "Literature is the question minus the answer.", author: "Roland Barthes" },
  { text: "Every passion, ultimately, has its spectator.", author: "Roland Barthes" },

  // ========== PIERRE BONNARD ==========
  { text: "It\u2019s not a question of painting life. It\u2019s a question of giving life to a painting.", author: "Pierre Bonnard" },
  { text: "Color does not add a pleasant quality to design \u2014 it reinforces it.", author: "Pierre Bonnard" },
  { text: "I have all my subjects to hand. I go to look at them. I take notes. Then I go home. And before I start painting I reflect, I dream.", author: "Pierre Bonnard" }

];
