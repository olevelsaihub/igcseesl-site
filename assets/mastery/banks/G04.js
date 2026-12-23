/* Group G04 mastery bank: Writing: the semi-formal article and report; Reading: opinions, purpose and meaning in context. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};

  // The first option given is the correct one; the engine shuffles options before showing them.
  function m(skill, q, options, why) { return { skill: skill, kind: 'mcq', q: q, options: options, answer: 0, why: why }; }
  function mm(skill, q, options, answers, why) { return { skill: skill, kind: 'multi', q: q, options: options, answers: answers, why: why }; }
  function t(text) { return '“' + text + '”<br><br>'; }

  /* ---------- ESL-WR-02: magazine article ---------- */
  var food = '<b>Article task (school magazine): food waste.</b><br>Write about two ways students can waste less food, two benefits of this to families, and how important it is to you.<br><br>';
  var sleep = '<b>Article task (school magazine): sleep.</b><br>Write about two reasons why teenagers sleep too little, two ways to sleep better, and your own view on whether school should start later.<br><br>';

  B['ESL-WR-02'] = { title: 'Task 2: magazine article (about 180 words)', items: [
    m('bullet-coverage', food + 'Which plan covers every part of the task?', [
      'Plan lunches; save leftovers / saves money; less cooking / why it matters to me',
      'Plan lunches; save leftovers / cleaner oceans; fewer lorries / why it matters to me',
      'Plan lunches / saves money; less cooking / why it matters to me and my friends',
      'Plan lunches; save leftovers / saves money; less cooking / what my teacher thinks'],
      'The task needs <b>two ways</b>, two benefits <b>to families</b> and <b>your own</b> view. The other plans lose a way, change who benefits, or give another person\'s opinion.'),
    m('bullet-coverage', food + 'A student writes: “Wasting less food helps the planet because less rubbish is burnt. It also protects wild animals.” What is the problem?', [
      'These are not benefits to families, which the second bullet asks for.',
      'There is only one benefit here, and the second bullet asks for two.',
      'These are ways to waste less food, so they belong in the first bullet.',
      'The second sentence starts with “It”, which is not allowed in an article.'],
      'The bullet says benefits <b>to families</b>. The planet and wild animals are good points, but they do not answer that bullet.'),
    m('bullet-coverage', sleep + 'Which sentence answers the <b>third</b> bullet?', [
      'For me, a later start would be a mistake, as I would simply go to bed later.',
      'One reason teenagers sleep too little is that they look at phones in bed.',
      'A good way to sleep better is to put your phone in another room at night.',
      'Some schools in other countries begin lessons much later than ours does.'],
      'The third bullet asks for <b>your own view</b> about a later start. “For me ... would be a mistake, as ...” gives a view and a reason.'),
    mm('bullet-coverage', sleep + 'Which points belong under the <b>second</b> bullet (ways to sleep better)?', [
      'Stop using screens an hour before bed.',
      'Go to bed at the same time each night.',
      'Homework often keeps students up very late.',
      'Many teenagers chat online until midnight.'], [0, 1],
      'Stopping screens and keeping a regular bedtime are <b>things to do</b> to sleep better. Late homework and late chatting are <b>reasons</b> for poor sleep, so they belong under the first bullet.'),

    m('article-format', 'Which is the best title for a school magazine article about saving water at home?', [
      'Every Drop Counts: Saving Water at Home',
      'Dear Editor, I Am Writing About Water',
      'Question 2: My Answer About the Water',
      'water and stuff u can do about it lol'],
      'A title should be short, clear and catch the reader\'s eye. “Dear Editor” starts a letter, and “u ... lol” is text-message language.'),
    m('article-format', 'Which is the best opening for an article about walking to school?', [
      'Do you sit in a traffic jam every morning? There may be a better way.',
      'Dear Sir or Madam, I wish to bring the matter of walking to your notice.',
      'In this answer I am going to write about the three bullet points given.',
      'Walking. School. Cars. Those are the things that this is going to be about.'],
      'A good opening catches the reader, and a question to “you” suits an article. It should not sound like a formal letter or talk about the exam.'),
    m('article-format', 'Which paragraph plan suits an article with three bullets best?', [
      'Title, short opening, one paragraph for each bullet, then an ending line',
      'Title, then one long paragraph that mixes all of the bullets together',
      'Address, date, “Dear Editor”, one paragraph, then “Yours faithfully”',
      'A new line for every sentence, with numbers and no title or ending line'],
      'Separate paragraphs make each bullet easy to find, and a title and ending make it read like an article.'),
    m('article-format', 'You want to end an article about reading for pleasure. Which ending works best?', [
      'So why not pick up a book tonight? You might be surprised by what you find.',
      'That is all the bullet points, so I will now stop writing my article here.',
      'Yours sincerely, a student who has written about the reading of books.',
      'Another reason to read is that it improves your spelling and also your grammar.'],
      'A good ending rounds off the article and can speak to the reader. Adding another reason, such as better spelling, starts a new point instead of ending.'),

    m('register', 'Which sentence has the right tone for a school magazine article?', [
      'Volunteering is a great way to meet people and learn new skills.',
      'Volunteering is gonna get u loads of mates, so just do it!!',
      'I hereby wish to state that voluntary labour is most advantageous.',
      'Volunteering? Nah, it\'s kinda cool tho, if you\'re into that.'],
      'Semi-formal means polite and clear. “Gonna”, “u” and “nah” are too informal, and “I hereby wish to state” is far too formal.'),
    m('register', 'Make this more suitable for a magazine article: “Loads of kids are totally glued to their phones.”', [
      'Many young people spend a great deal of time on their phones.',
      'Tons of kids are completely stuck on their phones these days.',
      'It is hereby noted that juveniles remain affixed to telephones.',
      'Kids + phones = glued!!! You know what I mean, right?'],
      '“Many young people” and “a great deal of time” keep the meaning in a polite, natural tone. The others are still slang or are far too stiff.'),
    mm('register', 'Which sentences would fit a semi-formal magazine article?', [
      'Have you ever thought about where your old clothes go?',
      'If we all make small changes, we can make a big difference.',
      'OMG, the amount of stuff people chuck out is mental.',
      'I remain, Sir, your most humble and obedient servant.'], [0, 1],
      'An article may speak to readers with a question or “we”. “OMG ... mental” is slang, and “your most humble and obedient servant” belongs in a very old formal letter.'),

    m('development', 'Which sentence <b>develops</b> the point best?', [
      'Cycling keeps you fit because you exercise every day without needing a gym.',
      'Cycling keeps you fit, and it is also cheap, quick, fun, green and popular.',
      'Cycling keeps you really, really fit and it is very, very good for fitness.',
      'Cycling keeps you fit. Many people in my town have bicycles of all colours.'],
      '“... because you exercise every day” adds a reason. The others list more points, repeat the idea or add something that does not explain it.'),
    m('development', 'A student writes: “Online lessons save time.” Which sentence should come next to develop this idea?', [
      'For example, I no longer spend an hour on the bus, so I can revise instead.',
      'In addition, online lessons are a kind of lesson that happens on a computer.',
      'Online lessons are also cheap, and some of them are interesting as well.',
      'However, my cousin has a new laptop that she received for her birthday.'],
      '“For example ... so ...” gives a real example and its result. The other sentences move to a new point, repeat the idea or go off the topic.'),
    m('development', 'Your third bullet asks how important sport is to you. Which answer is the strongest?', [
      'Sport matters a lot to me, since a swim after school helps me forget exam stress.',
      'Sport is important. I think it is very important. It is important for everyone.',
      'Sport is important to many people, and it is shown on television every weekend.',
      'My brother says that sport is the most important thing in his whole life.'],
      'It gives <b>your</b> view and supports it with a real example. Repeating the view or giving someone else\'s does not develop it.'),
    m('development', 'Which words best complete the sentence? “Planting trees in the schoolyard would be useful, ______ gives students shade on hot days.”', [
      'which', 'who', 'where', 'what'],
      'A relative clause with <b>which</b> adds a result of the whole idea. “Who” is for people, and “what” cannot start this kind of clause.'),

    m('linking', 'Your bullet asks for two ways to save energy. Which pair of openings organises them most clearly?', [
      'Firstly, ... Secondly, ...', 'However, ... Although, ...', 'For example, ... Finally, ...', 'Because, ... So that, ...'],
      '“Firstly” and “Secondly” show the reader clearly that there are two ways. The other pairs signal contrast, examples or reasons.'),
    m('linking', 'Choose the best linker: “Buying second-hand clothes saves money. ______, it means that less clothing is thrown away.”', [
      'In addition', 'However', 'For instance', 'Otherwise'],
      'The second sentence adds another good point, so <b>In addition</b> fits. “However” shows contrast, which there is not here.'),
    m('linking', 'Choose the best words: “______ video games can be relaxing, playing them late at night may harm your sleep.”', [
      'Although', 'Because', 'Therefore', 'Despite'],
      '<b>Although</b> joins two contrasting ideas in one sentence. “Despite” cannot be followed directly by “video games can be”.'),

    m('accuracy', 'Which sentence is correct?', [
      'If we recycle more, there will be less rubbish in our streets.',
      'If we will recycle more, there will be less rubbish in our streets.',
      'If we recycle more, there would been less rubbish in our streets.',
      'If we recycling more, there will be less rubbish in our streets.'],
      'The first conditional is <b>if + present simple, will + verb</b>. Do not put “will” in the if-part.'),
    m('accuracy', 'Which sentence has no mistakes?', [
      'Every student has a responsibility to look after the environment.',
      'Every students have a responsibility to look after the environment.',
      'Every student have responsibility to look after environment.',
      'Every student has a responsibility for look after the environment.'],
      '“Every” takes a singular noun and verb (<b>student has</b>), and we say “a responsibility <b>to</b> look after”.'),
    m('accuracy', 'Find the correct version: “Exercise helps people ...”', [
      'to feel more confident and to sleep better.',
      'for feeling more confident and sleeping good.',
      'feeling more confident and to sleeping better.',
      'to feels more confident and sleeps more better.'],
      'After “helps people” use <b>to + base verb</b>. “Better” needs no extra “more”.'),

    m('staying-on-task', 'This paragraph is about two ways to reduce plastic:<br>(1) Firstly, carry a refillable bottle. (2) Secondly, take a cloth bag to the shops. (3) My favourite shop sells very nice shoes. (4) Both habits are easy and cheap.<br>Which sentence should be removed?', [
      'Sentence 3', 'Sentence 1', 'Sentence 2', 'Sentence 4'],
      'Sentence 3 is about shoes, not about reducing plastic. Every sentence should support the bullet.'),
    m('staying-on-task', sleep + 'Which sentence is <b>off-task</b>?', [
      'My school has a large library with many computers and comfortable chairs.',
      'Heavy homework can mean that students do not get to bed until very late.',
      'A quiet, dark bedroom helps many people to fall asleep more quickly.',
      'In my view, starting an hour later would help students to concentrate.'],
      'The library has nothing to do with sleep or start times. The other three each answer one of the bullets.'),
    m('task-choice', 'Task 2 gives you three options. What is the best way to start?', [
      'Choose the one you have most ideas and words for, cross its box and plan.',
      'Begin writing about all three at once and decide later which one to keep.',
      'Choose the option with the shortest wording, because it is always easiest.',
      'Write a little on each of the three so that you can collect extra marks.'],
      'You answer <b>one</b> option only. Pick the topic you know best, mark the box and make a quick plan.')
  ] };

  /* ---------- ESL-WR-03: report with headings ---------- */
  var cyc = '<b>Report task (community magazine): cycling in towns.</b><br>Write about two benefits of cycling, two problems that cyclists face, and whether your town should spend more money on cycle lanes.<br><br>';
  var vol = '<b>Report task (for a youth organisation): volunteering.</b><br>Write about two ways young people can volunteer, two skills they gain, and what would encourage more of them to join in.<br><br>';

  B['ESL-WR-03'] = { title: 'Task 2: report with headings (about 180 words)', items: [
    m('headings', cyc + 'Which set of headings suits this report best?', [
      'Introduction / Benefits of cycling / Problems for cyclists / Conclusion',
      'Introduction / All about bikes / My bike / Goodbye',
      'Dear Editor / Cycling / More cycling / Yours faithfully',
      'Benefits of cycling / Types of bicycle / Famous cyclists / The end'],
      'There should be an introduction and a clear heading for <b>each bullet</b>, using words from the bullet. The third bullet is answered in the conclusion.'),
    m('headings', vol + 'What is the best heading for the <b>second</b> bullet?', [
      'Skills that volunteers gain', 'Places where you can volunteer', 'Why I am writing to you', 'Guess what you could learn!'],
      'A good heading is neutral and uses words from the bullet. The second bullet is about <b>skills</b>, not places.'),
    m('headings', cyc + 'This paragraph appears in the report: “Many roads are narrow, so cyclists ride very close to lorries. In addition, there are few safe places to leave a bicycle.” Which heading should it go under?', [
      'Problems for cyclists', 'Benefits of cycling', 'Introduction', 'Purpose of the report'],
      'Narrow roads and nowhere safe to leave a bike are both <b>problems</b> that cyclists face.'),
    m('headings', 'Why should a report have a heading for each bullet?', [
      'It helps the reader find each part and shows the report is organised.',
      'It means that you do not need to explain the points under each heading.',
      'It turns the report into a letter, which gains extra marks for format.',
      'It lets you leave out the introduction and the final view completely.'],
      'Headings help organisation. You still need an introduction, developed points and a view.'),

    m('introduction', cyc + 'Which is the best introduction?', [
      'The purpose of this report is to examine cycling in our town.',
      'Hi everyone! Are you crazy about bikes? I bet you are, just like me!',
      'Dear Sir, I hope you are well. I am writing to you about my new bicycle.',
      'Cycle lanes are a waste of money and nobody should ever use a bicycle.'],
      'An introduction states the <b>purpose</b> in a neutral tone. It should not chat to the reader, start like a letter or jump to a strong opinion.'),
    m('introduction', vol + 'Which introduction matches the task?', [
      'This report looks at how young people can volunteer and what they can gain.',
      'This report looks at how adults can find paid jobs and earn a higher salary.',
      'This report looks at why my friends and I enjoyed our holiday last summer.',
      'So, you want to know about volunteering? Well, sit back and I will tell you!'],
      'It names the topic of the task, <b>young people volunteering</b>, in a neutral way. “Sit back and I will tell you” is chatty.'),
    m('introduction', 'What should the introduction of a report mainly do?', [
      'Say briefly what the report is about and why it has been written',
      'Give every point in full detail so that the headings can be shorter',
      'Tell a funny story that makes the reader want to carry on reading',
      'Thank the reader and ask them how they and their family are doing'],
      'One or two sentences giving the <b>purpose</b> are enough. The details go under the headings.'),

    m('neutral-tone', 'Which sentence has the right tone for a report?', [
      'Many residents are concerned about the amount of litter in the park.',
      'You won\'t believe how much rubbish is in our park. It\'s gross!',
      'Honestly, guys, the park is a total mess and I\'m fed up with it.',
      'Hey, have you seen the litter lately? What on earth is going on?'],
      'A report is neutral and polite: no slang, contractions, jokes or questions to the reader.'),
    m('neutral-tone', 'Improve this for a report: “Kids can\'t get enough of online shopping, can they?”', [
      'Online shopping is very popular with young people.',
      'Kids are mad about online shopping, aren\'t they?',
      'You know how kids love a bit of online shopping!',
      'Online shopping? Young people can\'t stop, seriously.'],
      '“Is very popular with young people” is a neutral statement. The other versions keep a question tag, slang or contractions.'),
    mm('neutral-tone', 'Which phrases are suitable in a report?', [
      'It is clear that',
      'This means that',
      'Guess what?',
      'No way!'], [0, 1],
      '“It is clear that” and “This means that” are neutral report phrases. “Guess what?” and “No way!” are conversational.'),
    m('neutral-tone', 'Which sentence would an examiner see as too chatty for a report?', [
      'I reckon you\'ll love the new bus service, so hop on!',
      'The new bus service has reduced journey times for many.',
      'However, some passengers find the fares rather high.',
      'It is recommended that more evening buses are provided.'],
      '“I reckon”, “you\'ll” and “hop on” are informal and speak directly to the reader.'),

    m('bullet-coverage', cyc + 'A report has an introduction, two benefits and two problems, and then stops. What should the writer add?', [
      'A conclusion saying whether more should be spent on cycle lanes, and why',
      'A third benefit of cycling, so that the report has more than it needs',
      'A heading listing the different kinds of bicycle that shops now sell',
      'A friendly goodbye to the reader and the writer\'s full home address'],
      'The <b>third bullet</b> has not been answered. Missing a bullet keeps the answer out of the top band.'),
    m('bullet-coverage', vol + 'Under “Skills that volunteers gain” a student writes only: “Volunteers learn to work in a team, which is useful in any job.” What is missing?', [
      'A second skill, because the bullet asks for two',
      'A reason, because no result of the skill is given',
      'A question to the reader, to keep them interested',
      'A second way to volunteer, placed under this heading'],
      'The task asks for <b>two skills</b>. The one skill given is already explained by “which is useful in any job”.'),
    m('bullet-coverage', vol + 'Which sentence answers the <b>third</b> bullet?', [
      'More students would join if schools offered sessions at weekends.',
      'Young people can volunteer by reading to patients in a hospital.',
      'Helping at an animal shelter teaches volunteers to be patient.',
      'Volunteering has existed in this area for a very long time.'],
      'The third bullet asks what would <b>encourage</b> more young people. “More students would join if ...” says what would make them join.'),

    m('development', 'Which point is developed best for a report?', [
      'Recycling points are useful because they reduce the rubbish sent to landfill.',
      'Recycling points are useful, good, helpful and a very nice thing to have.',
      'Recycling points are useful. There is one near the shop with a green door.',
      'Recycling points are useful, and there are also parks, libraries and pools.'],
      'It gives a reason with <b>because</b> and a clear result. The others repeat the idea or move away from it.'),
    m('development', 'Under “Problems of food delivery apps” a student writes: “The meals often come in a lot of packaging.” Which sentence develops this best?', [
      'As a result, household bins fill up quickly and some waste ends up in the street.',
      'In addition, the apps can be expensive for families who have a small budget.',
      'The packaging is packaging which is used in order to package the meals.',
      'My favourite meal to order is pizza, especially on a Friday evening.'],
      '“As a result” explains the <b>effect</b> of the packaging. The high price of apps is a new problem and does not develop this one.'),
    m('development', 'A heading says “Benefits of school gardens”. Which answer under it is the strongest?', [
      'Firstly, pupils learn how food grows. For example, they can plant beans and watch them.',
      'Gardens are nice. Gardens are green. Gardens have plants. Gardens have flowers in them.',
      'Firstly, gardens. Secondly, food. Thirdly, nature. Fourthly, outdoors. Fifthly, fun.',
      'The benefits of school gardens are the good things that are beneficial about gardens.'],
      'It states a benefit and adds an <b>example</b>. Lists and repeated words do not develop a point.'),

    m('conclusion', cyc + 'Which conclusion is the best?', [
      'Overall, I believe more should be spent on lanes, as they would make riding safer.',
      'So that is my report. I hope you liked reading it. See you all next time, bye!',
      'In conclusion, there are benefits and there are also problems, as I said above.',
      'Finally, another problem is that riding in heavy rain is unpleasant for many.'],
      'A conclusion gives your <b>view with a reason</b>. A conclusion should not just say there are benefits and problems, or add a new problem such as rain.'),
    m('conclusion', 'Which sentence is a recommendation suitable for a report?', [
      'I would recommend that the library stays open later during exam weeks.',
      'The library closes at five o\'clock from Monday to Friday at present.',
      'You should totally go to the library, because it is an awesome place!',
      'Some students visit the library, while others prefer to study at home.'],
      'A recommendation says what <b>should be done</b>, politely: “I would recommend that ...”.'),
    m('linking', 'Choose the best linker: “The sports centre is popular with families. ______, many people say that it is too expensive.”', [
      'However', 'Therefore', 'In addition', 'For example'],
      'Being too expensive contrasts with being popular, so <b>However</b> is needed.'),
    m('linking', 'Choose the best linker: “The town has very few litter bins. ______, rubbish is often left on the pavements.”', [
      'As a result', 'On the other hand', 'In contrast', 'Nevertheless'],
      'The second sentence is the <b>effect</b> of the first, so “As a result” fits. The other three show contrast.'),

    m('accuracy', 'Which sentence is correct?', [
      'This report describes the advantages of working from home.',
      'This report describe the advantages of working from home.',
      'This report is describe the advantages of work from home.',
      'This report describes about the advantages of working from home.'],
      '“This report” is singular, so the verb is <b>describes</b>, with no “about” after it.'),
    m('accuracy', 'Which sentence about the museum is correct?', [
      'The number of visitors to the museum has increased this year.',
      'The number of visitors to the museum have increase this year.',
      'The number of visitor to the museum has increasing this year.',
      'The numbers of visitors to museum has been increased this year.'],
      'The subject is “The number”, which is singular: <b>has increased</b>.')
  ] };

  /* ---------- ESL-RD-09: explain a word or phrase ---------- */
  B['ESL-RD-09'] = { title: 'Explain a word or phrase in the text', items: [
    m('reference', t('Our town has opened a new skate park behind the station. <b>It</b> is already busy every evening.') + 'What does “It” refer to? Which answer would get the mark?', [
      'the new skate park', 'the station', 'our town', 'every evening'],
      'Test it in the sentence: “<b>The new skate park</b> is already busy every evening.” That is the thing the writer has just introduced.'),
    m('reference', t('My aunt gave me a sewing machine and a book of patterns last spring. I have used <b>the former</b> almost every day since.') + 'What does “the former” refer to?', [
      'the sewing machine', 'the book of patterns', 'last spring', 'my aunt'],
      '“The former” means the <b>first</b> of two things already named: the sewing machine.'),
    m('reference', t('Farid wanted to join the drama club, but his timetable was full. His friend Omar suggested <b>this</b> anyway, saying that rehearsals could be moved.') + 'What does “this” refer to?', [
      'joining the drama club', 'filling his timetable', 'moving to a new school', 'leaving the drama club'],
      'Omar suggests the action Farid wanted: <b>joining the drama club</b>. That is why he talks about moving rehearsals.'),
    m('reference', t('The museum lends tablets to visitors. Children love using them, and guides say <b>they</b> now ask them far more questions than before.') + 'What does “they” refer to?', [
      'the children', 'the guides', 'the tablets', 'the museums'],
      'The <b>children</b> are now asking the guides more questions. Tablets cannot ask questions.'),
    m('reference', t('We walked from the harbour to the old lighthouse. <b>There</b> we ate our sandwiches and watched the boats.') + 'What does “There” refer to?', [
      '(at) the old lighthouse', '(at) the harbour', '(on) the boats', '(on) the walk'],
      'The walk <b>ended</b> at the old lighthouse, so that is where they stopped to eat.'),

    m('group-reference', t('Some jobs, such as piloting and surgery, require years of training. <b>Others</b>, like fruit picking, can be learnt in a morning.') + 'What does “Others” refer to? Which answer would get the mark?', [
      'other jobs', 'fruit picking', 'other people', 'piloting and surgery'],
      '“Others” replaces the plural noun <b>jobs</b>. Fruit picking is only one example of them.'),
    m('group-reference', t('The bakery sells brown loaves and white <b>ones</b>, all baked before six in the morning.') + 'What does “ones” refer to?', [
      'loaves', 'bakeries', 'mornings', 'colours'],
      '“White ones” means white <b>loaves</b>: “ones” replaces the plural noun just before it.'),
    m('group-reference', t('Lena has tried keeping rabbits, fish and hamsters. Of all these, <b>the last</b> were the most work.') + 'What does “the last” refer to?', [
      'the hamsters', 'the fish', 'the rabbits', 'the final week'],
      '“The last” means the <b>final item in the list</b>: hamsters.'),
    m('group-reference', t('Volunteers repair bicycles, toasters, lamps and radios at our monthly repair café. Most <b>items</b> leave in working order.') + 'What are the “items”? Which answer would get the mark?', [
      'the broken things people bring to be mended', 'just the bicycles that need new tyres', 'the tools that the volunteers use', 'the meals and drinks sold at the café'],
      '“Items” covers the whole group: bicycles, toasters, lamps and radios brought for repair. “Just bicycles” is only one example.'),
    m('group-reference', t('Many shops have stopped giving plastic bags, and several cafés have banned plastic straws. <b>Such measures</b> have cut litter on our beach.') + 'What does “Such measures” refer to?', [
      'stopping plastic bags and banning straws', 'banning the plastic straws in cafés', 'measuring the litter found on the beach', 'the shops and cafés near to the beach'],
      '“Such measures” means <b>both actions</b> in the first sentence. Giving only the straws is half the idea.'),

    m('meaning-in-context', t('Ticket prices are a <b>burning</b> issue for our supporters: it is the first thing raised at every club meeting.') + 'What does “burning” mean here?', [
      'urgent and much discussed', 'on fire and dangerous', 'painful to the skin', 'recently solved'],
      'It is “the first thing raised at every club meeting”, so the issue is <b>pressing</b>. Nothing is on fire.'),
    m('meaning-in-context', t('After three defeats, the team\'s <b>spirits</b> were low, and few players wanted to train.') + 'What does “spirits” mean here?', [
      'mood', 'ghosts', 'scores', 'fitness'],
      '“Spirits were low” means the players felt <b>unhappy</b> after losing.'),
    m('meaning-in-context', t('The café was struggling until a travel writer praised it. Since then, business has <b>picked up</b> and there are queues at lunchtime.') + 'What does “picked up” mean here?', [
      'improved', 'collected', 'lifted', 'closed'],
      'There are now queues, so business has <b>got better</b>. “Lifted” and “collected” are meanings for objects.'),
    m('meaning-in-context', t('Dr Rahman says her study is only a <b>drop in the ocean</b>: thousands more are needed before we understand coral.') + 'What does “a drop in the ocean” mean here?', [
      'a very small part of what is needed', 'a dive deep under the sea water', 'a fall in the level of the ocean', 'a piece of work that has failed'],
      'She says “thousands more are needed”, so her study is just a <b>tiny contribution</b>.'),
    m('meaning-in-context', t('The new rules on homework were <b>welcomed</b> by most parents, who had asked for them for years.') + 'What does “welcomed” mean here?', [
      'received with approval', 'greeted at the door', 'refused politely', 'explained clearly'],
      'Parents had asked for the rules for years, so they were <b>pleased</b> to get them.'),
    m('meaning-in-context', t('Grandma has a <b>gift</b> for growing tomatoes: hers thrive even in poor summers.') + 'What does “gift” mean here?', [
      'natural ability', 'birthday present', 'free sample', 'large garden'],
      'Her tomatoes do well even in bad weather, so she has a special <b>talent</b>.'),

    m('find-phrase', t('Jonas did not learn to juggle in one afternoon. He added a third ball only when two felt easy, improving <b>bit by bit</b> over a whole summer.') + 'Which phrase from the text shows that his skill grew gradually?', [
      'bit by bit', 'in one afternoon', 'added a third ball', 'two felt easy'],
      '“<b>Bit by bit</b>” means gradually. The task asks for the short phrase, not a whole sentence.'),
    m('find-phrase', t('When the lights failed, Priya did not panic. She kept a cool head, found a torch and led the younger children outside.') + 'Which phrase shows that Priya stayed calm? Which answer would get the mark?', [
      'kept a cool head', 'When the lights failed, Priya', 'found a torch and led', 'led the younger children outside'],
      '“<b>Kept a cool head</b>” means stayed calm. The other phrases describe events or actions.'),
    m('find-phrase', t('The tickets for the science fair went on sale at nine. By half past nine they had been snapped up, and latecomers were left disappointed.') + 'Which phrase tells us that the tickets sold very quickly?', [
      'had been snapped up', 'went on sale at nine', 'latecomers were left', 'for the science fair'],
      '“<b>Snapped up</b>” means bought very fast. “Went on sale” only says when selling began.'),
    m('find-phrase', t('My first week at the riding stables was hard. I was thrown in at the deep end, cleaning six horses before anyone had shown me how.') + 'Which phrase shows that the writer started a job with no preparation?', [
      'thrown in at the deep end', 'My first week was hard', 'cleaning six horses', 'at the riding stables'],
      '“<b>Thrown in at the deep end</b>” means given a difficult task without help or training first.'),

    m('check-answer', t('Night markets have spread across the region. <b>Their</b> low rents allow young cooks to try out new dishes.') + 'What does “Their” refer to? Which answer would get the mark?', [
      'the night markets', 'the young cooks', 'the new dishes', 'the whole region'],
      'The low rents are the rents at the <b>night markets</b>. Cooks and dishes do not charge rent.'),
    m('check-answer', t('The school library now stays open until six. This <b>scheme</b> has helped pupils who have no quiet place at home.') + 'What is the “scheme”? Which answer would get the mark?', [
      'opening the library until six', 'the pupils without a quiet home', 'the quiet place that pupils have', 'a scheme to help the school pupils'],
      'The scheme is the change just described: <b>late opening</b>. “A scheme to help” only repeats the word you were asked to explain.'),
    m('check-answer', t('Mr Ali collects old maps, coins and tickets. He says these <b>treasures</b> tell the story of his town.') + 'What are the “treasures”? Which answer would get the mark?', [
      'his old maps, coins and tickets', 'the old coins in his collection', 'gold and jewels found in his town', 'the stories that are told about his town'],
      '“Treasures” refers to <b>everything he collects</b>. “Coins” alone is one example, and he means things he values, not gold.'),
    m('check-answer', t('Our neighbour walks dogs for people who work late. She finds the job <b>rewarding</b>, although the pay is small.') + 'A student explains “rewarding” as “well paid”. Which answer is better?', [
      'satisfying', 'expensive', 'very tiring', 'paid in prizes'],
      '“Although the pay is small” shows it cannot mean well paid. It means the job makes her feel <b>satisfied</b>.')
  ] };

  /* ---------- ESL-RD-08: opinion, feeling, purpose ---------- */
  B['ESL-RD-08'] = { title: 'Longer texts: opinion, feeling or purpose', items: [
    m('purpose', t('Dear Councillor, I was shocked to read that the Elm Street playground is to become a car park. Children here have nowhere else to play. I urge you to think again before any work begins.') + 'What is the purpose of this letter?', [
      'to object to a decision', 'to propose a new playground', 'to find out parking charges'],
      '“I was shocked” and “I urge you to think again” show the writer <b>opposes</b> the car park.'),
    m('purpose', t('Before you set off up Raven Hill, check the forecast and pack a warm layer, even in July. Tell someone which path you are taking, and turn back if cloud comes down.') + 'Why was this text written?', [
      'to advise walkers', 'to complain about weather', 'to advertise a hotel'],
      'The verbs “check”, “pack”, “tell” and “turn back” give <b>advice</b> for staying safe on a walk.'),
    m('purpose', t('Imagine your Saturdays filled with paint, music and new friends. The Riverside Arts Club has a few places left, and your first session is free. Why wait? Sign up this week!') + 'What is the main aim of this text?', [
      'to persuade people to join', 'to report on a past event', 'to warn people about costs'],
      '“Why wait? Sign up this week!” and the free first session are meant to <b>persuade</b> readers to join.'),
    m('purpose', t('The town library will close on 3 May for new flooring and reopen on 17 May. During this time, books may be returned at the sports centre, and no late fees will be charged.') + 'Why was this notice written?', [
      'to give people information', 'to protest about a closure', 'to persuade people to read'],
      'It gives <b>facts</b>: dates, where to return books and fees. There is no complaint and no attempt to persuade.'),

    m('feeling', t('I had practised my speech for weeks. Then, halfway through, my mind went completely blank, and two hundred people sat waiting. I still go red when I think about it.') + 'How does the writer feel about the speech now?', [
      'embarrassed', 'proud', 'bored'],
      '“I still go red when I think about it” is a clue for <b>embarrassment</b>, even though the word is never used.'),
    m('feeling', t('My brother leaves for university on Sunday. I used to complain about his loud music, but I keep standing at his door, wondering how quiet the house will be.') + 'How does the writer feel about her brother leaving?', [
      'She will miss him.', 'She is glad of the peace.', 'She is jealous of him.'],
      'The word <b>but</b> turns the idea: she complained before, yet now she keeps thinking about how quiet it will be.'),
    m('feeling', t('Our team came fourth, just outside the medals. Still, we beat our best time by six seconds, and I honestly could not have asked for more from the others.') + 'How does the writer feel about the result?', [
      'satisfied with the performance', 'angry with the other runners', 'upset about missing a medal'],
      '“Still” changes the direction, and “could not have asked for more” shows the writer is <b>satisfied</b>.'),
    m('feeling', t('The glacier I visited as a child has shrunk to a dirty patch. Scientists expect it to vanish within twenty years, and I see little sign that anyone in charge is acting.') + 'How does the writer feel about the glacier\'s future?', [
      'worried', 'hopeful', 'relaxed'],
      'The glacier may vanish and the writer sees “little sign” of action, which shows <b>worry</b>.'),
    m('feeling', t('Our new neighbour practises the trumpet at seven each morning. At first I buried my head under the pillow. Lately I find myself waiting for the first note.') + 'How have the writer\'s feelings changed?', [
      'from annoyance to enjoyment', 'from enjoyment to annoyance', 'from curiosity to boredom'],
      'Hiding under the pillow shows annoyance; “waiting for the first note” shows the writer now <b>likes</b> it.'),

    m('opinion', t('Many people say that school uniform stops children expressing themselves. I understand this view. However, in my experience it saves a great deal of worry each morning.') + 'What does the writer think about uniform?', [
      'It has a real benefit.', 'It stops self-expression.', 'It should be abolished.'],
      'The first view belongs to “many people”. After <b>However</b>, the writer\'s own view is that uniform saves worry.'),
    m('opinion', t('The new shopping centre is bright and has plenty of parking, I grant you. But I believe it has drained the life out of our high street, and no free parking can make up for that.') + 'What is the writer\'s opinion of the new centre?', [
      'Overall, it has done harm.', 'Overall, it is a welcome change.', 'It needs more places to park.'],
      '“<b>But I believe</b> it has drained the life out of our high street” gives the writer\'s real view.'),
    m('opinion', t('My father insists that films are always worse than books. For years I agreed. Last week\'s adaptation changed my mind: it showed me things that the novel had only hinted at.') + 'What does the writer now think?', [
      'A film can add to a book.', 'Films are always worse than books.', 'Books are too difficult to follow.'],
      '“Films are always worse” is the father\'s view. The writer says one film <b>changed my mind</b>.'),
    m('opinion', t('Robots in care homes may remind residents to take medicine, and that is useful. Yet a reminder is not a conversation. We must not let machines become an excuse for fewer visitors.') + 'Which statement matches the writer\'s view?', [
      'Robots help, but cannot replace people.', 'Robots should be banned from care homes.', 'Robots are better company than visitors.'],
      'The writer calls reminders “useful” but says they are not a conversation. “Banned” is <b>too strong</b>.'),
    mm('opinion', t('I doubt that longer school days would raise marks. Tired pupils learn little. What would help, in my view, is smaller classes. My headteacher disagrees and wants lessons until five.') + 'Which views belong to the <b>writer</b>?', [
      'Longer days may not improve results.',
      'Smaller classes would be useful.',
      'Lessons should continue until five.',
      'Tired pupils learn better than others.'], [0, 1],
      '“I doubt” and “in my view” mark the writer\'s opinions. Lessons until five is the <b>headteacher\'s</b> view.'),

    m('inference', t('When my sister said she had joined a sandcastle league, I laughed. Then she showed me the drawings, the timed practices and the coach\'s twelve-page plan.') + 'What does the writer suggest?', [
      'The hobby is more serious than expected.', 'The hobby is only suitable for children.', 'The sister has stopped going to practices.'],
      'The writer laughed at first, but the drawings, timed practices and long plan show it is <b>taken very seriously</b>.'),
    m('inference', t('The café owner said the soup of the day would be ready “shortly”. We read the menu, then the newspaper, then every poster on the wall.') + 'What does the writer suggest?', [
      'They had to wait a long time.', 'The soup tasted very good.', 'There was plenty to see in town.'],
      'Reading the menu, a newspaper and every poster shows that “shortly” turned into a <b>long wait</b>.'),
    m('inference', t('When the council asked who wanted an allotment, it expected a dozen replies. The office received three hundred, and the form has now been withdrawn.') + 'What can we understand from this?', [
      'Demand was far higher than expected.', 'Very few people enjoy growing food.', 'The form was too hard to complete.'],
      'The council expected 12 replies but received 300, so interest was <b>much greater</b> than it had planned for.'),

    m('include-reason', t('Repairing is often cheaper than replacing. Mr Osei\'s washing machine stopped in March. A new one would have cost a month\'s wages, but a small part and an hour\'s work put it right.') + 'Why does the writer describe what happened to Mr Osei?', [
      'to give an example that supports a point', 'to complain about how machines are made', 'to persuade readers to buy a new model'],
      'The first sentence makes the point, and Mr Osei\'s cheap repair is <b>evidence</b> for it.'),
    m('include-reason', t('Some think it is too late to learn an instrument after sixty. My neighbour began the cello at seventy-two and played in her first concert last month.') + 'Why does the writer mention the neighbour?', [
      'to challenge a common belief', 'to advertise a local concert', 'to show how costly cellos are'],
      'The neighbour is evidence <b>against</b> the idea that it is “too late” to learn after sixty.'),
    m('include-reason', t('Is screen time really a problem? Last term our class counted its hours. The average was five a day, and one pupil reached nine. Figures like these are hard to ignore.') + 'Why does the writer give the figures?', [
      'to support the idea that it is a concern', 'to show that the class is good at maths', 'to prove that screens help pupils to learn'],
      '“Hard to ignore” shows the numbers are used to <b>support</b> the idea that screen time is a problem.'),

    m('writer-audience', t('Hi all! Day four in the mountains. My legs ache, the hostel shower is freezing and I have never been happier. Photos of the goats coming tonight!') + 'Where is this text most likely from?', [
      'a travel blog', 'a science textbook', 'a hotel brochure'],
      '“Hi all!”, “Day four” and promising photos are typical of a <b>blog</b>. A brochure would not complain about the shower.'),
    m('writer-audience', t('After thirty-one years of teaching, I now have time to do what I kept telling my classes to do: sit quietly and read. It is harder than I made it sound.') + 'Who is the writer?', [
      'a retired teacher', 'a secondary student', 'a new librarian'],
      '“After thirty-one years of teaching, I now have time” shows the writer has <b>stopped working</b> as a teacher.'),
    m('writer-audience', t('Your child will need a named water bottle and a sun hat. Please collect him or her from the side gate at three, and let us know in advance if someone else is coming.') + 'Who is this text written for?', [
      'parents of young children', 'children starting school', 'people applying to teach'],
      '“<b>Your child</b>” and “collect him or her” show that the readers are parents.')
  ] };
})();
