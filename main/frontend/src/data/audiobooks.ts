export interface Chapter {
  id: string
  number: number
  title: string
  duration: string
  audio: string
}

export interface Audiobook {
  id: string
  title: string
  author: string
  category: string
  description: string
  cover: string
  totalDuration: string
  chapters: Chapter[]
  featured?: boolean
  recentlyAdded?: boolean
}

function chapter(
  bookId: string,
  number: number,
  title: string,
  audio: string,
): Chapter {
  const padded = String(number).padStart(2, '0')
  return {
    id: `${bookId}-chapter-${padded}`,
    number,
    title,
    duration: '—',
    audio,
  }
}

function orderNumber11Chapters(): Chapter[] {
  return Array.from({ length: 49 }, (_, index) => {
    const number = index + 1
    return chapter(
      'order-number-11',
      number,
      `Chapter ${number}`,
      `https://audiobooks11.b-cdn.net/106ed4e67a44e609cca92a4861da6896/Chapter%20${number}.mp3`,
    )
  })
}

function treasureIslandChapters(): Chapter[] {
  const bookId = 'treasure-island'
  const base = 'https://audiobooks11.b-cdn.net/10897943ab6567b0bb563f89c2d340'
  const items: Array<[string, string]> = [
    [
      '01 At the Admiral Benbow - 02 Black Dog Appears and...',
      `${base}/01%20At%20the%20Admiral%20Benbow%20-%2002%20Black%20Dog%20Appears%20and....mp3`,
    ],
    [
      '03 The Black Spot - 04 The Sea-Chest',
      `${base}/03%20The%20Black%20Spot%20-%2004%20The%20Sea-Chest.mp3`,
    ],
    [
      "05 The Last of the Blind Man - 06 The Captain's Pa...",
      `${base}/05%20The%20Last%20of%20the%20Blind%20Man%20-%2006%20The%20Captain's%20Pa....mp3`,
    ],
    [
      '07 I go to Bristol - 08 At the sign of the Spy-Glass',
      `${base}/07%20I%20go%20to%20Bristol%20-%2008%20At%20the%20sign%20of%20the%20Spy-Glass.mp3`,
    ],
    [
      '09 Powder and Arms - 10 The Voyage',
      `${base}/09%20Powder%20and%20Arms%20-%2010%20The%20Voyage.mp3`,
    ],
    [
      '11 What I heard in the Apple Barrel – 12 Council of War',
      `${base}/11%20What%20I%20heard%20in%20the%20Apple%20Barell%20–%2012%20Council%20of%20War.mp3`,
    ],
    [
      '13 How my Shore Adventure Happened – 14...',
      `${base}/13%20How%20my%20Shore%20Adventure%20Happened%20–%2014....mp3`,
    ],
    [
      '15 The Man of the Island - 16 Narrative Continued by...',
      `${base}/15%20The%20Man%20of%20the%20Island%20-%2016%20Narrative%20Continued%20by....mp3`,
    ],
    [
      '17 Narrative Continued by the Doctor – 18 Narrative...',
      `${base}/17%20Narrative%20Continued%20by%20the%20Doctor%20–%2018%20Narrative%20....mp3`,
    ],
    [
      "19 Narrative resumed by Jim Hawkins – 20 Silver's...",
      `${base}/19%20Narrative%20resumed%20by%20Jim%20Hawkins%20–%2020%20Silver's%20....mp3`,
    ],
    [
      '21 The Attack – 22 How My Sea Adventure Began',
      `${base}/21%20The%20Attack%20–%2022%20How%20My%20Sea%20Adventure%20Began.mp3`,
    ],
    [
      '23 The Ebb-Tide Runs – 24 The Cruise of the Coracle',
      `${base}/23%20The%20Ebb-Tide%20Runs%20–%2024%20The%20Cruise%20of%20the%20Coracle.mp3`,
    ],
    [
      '25 I Strike the Jolly Roger – 26 Israel Hands',
      `${base}/25%20I%20Strike%20the%20Jolly%20Roger%20–%2026%20Israel%20Hands.mp3`,
    ],
    [
      "27 Pieces of Eight – 28 In the Enemy's Camp",
      `${base}/27%20Pieces%20of%20Eight%20–%2028%20In%20the%20Enemy's%20Camp.mp3`,
    ],
    [
      '29 The Black Spot Again – 30 On Parole',
      `${base}/29%20The%20Black%20Spot%20Again%20–%2030%20On%20Parole.mp3`,
    ],
    [
      "31 The Treasure Hunt, Flint's Pointer – 32 The Tr...",
      `${base}/31%20The%20Treasure%20Hunt,%20Flint's%20Pointer%20–%2032%20The%20Tr....mp3`,
    ],
    [
      '33 The Fall of a Chieftain – 34 And Last',
      `${base}/33%20The%20Fall%20of%20a%20Chieftan%20–%2034%20And%20Last.mp3`,
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function onTheNatureOfThingsChapters(): Chapter[] {
  const bookId = 'on-the-nature-of-things'
  const base =
    'https://audiobooks11.b-cdn.net/14179434964fd51f879f7e2522eda004'
  const items: Array<[string, string]> = [
    ['Book I, Part 1: Proem', `${base}/Book%20I,%20Part%201_%20Proem.mp3`],
    [
      'Book I, Part 2: Substance is Eternal',
      `${base}/Book%20I,%20Part%202_%20Substance%20is%20Eternal.mp3`,
    ],
    ['Book I, Part 3: The Void', `${base}/Book%20I,%20Part%203_%20The%20Void.mp3`],
    [
      'Book I, Part 4: Nothing Exists per se Except Atoms...',
      `${base}/Book%20I,%20Part%204_%20Nothing%20Exists%20per%20se%20Except%20Atom....mp3`,
    ],
    [
      'Book I, Part 5: Character of the Atoms',
      `${base}/Book%20I,%20Part%205_%20Character%20of%20the%20Atoms.mp3`,
    ],
    [
      'Book I, Part 6: Confutation of Other Philosophers',
      `${base}/Book%20I,%20Part%206_%20Confutation%20of%20Other%20Philosophers.mp3`,
    ],
    [
      'Book I, Part 7: The Infinity of the Universe',
      `${base}/Book%20I,%20Part%207_%20The%20Infinity%20of%20the%20Universe.mp3`,
    ],
    ['Book II, Part 1: Proem', `${base}/Book%20II,%20Part%201_%20Proem.mp3`],
    [
      'Book II, Part 2: Atomic Motions',
      `${base}/Book%20II,%20Part%202_%20Atomic%20Motions.mp3`,
    ],
    [
      'Book II, Part 3: Atomic Forms and Their Combinations...',
      `${base}/Book%20II,%20Part%203_%20Atomic%20Forms%20and%20Their%20Combina....mp3`,
    ],
    [
      'Book II, Part 4: Absence of Secondary Qualities',
      `${base}/Book%20II,%20Part%204_%20Absence%20of%20Secondary%20Qualities.mp3`,
    ],
    [
      'Book II, Part 5: Infinite Worlds',
      `${base}/Book%20II,%20Part%205_%20Infinite%20Worlds.mp3`,
    ],
    ['Book III, Part 1: Proem', `${base}/Book%20III,%20Part%201_%20Proem.mp3`],
    [
      'Book III, Part 2: Nature and Composition of the Mind',
      `${base}/Book%20III,%20Part%202_%20Nature%20and%20Composition%20of%20the%20Mind.mp3`,
    ],
    [
      'Book III, Part 3: The Soul is Mortal',
      `${base}/Book%20III,%20Part%203_%20The%20Soul%20is%20Mortal.mp3`,
    ],
    [
      'Book III, Part 4: Folly of the Fear of Death',
      `${base}/Book%20III,%20Part%204_%20Folly%20of%20the%20Fear%20of%20Death.mp3`,
    ],
    ['Book IV, Part 1: Proem', `${base}/Book%20IV,%20Part%201_%20Proem.mp3`],
    [
      'Book IV, Part 2: Existence and Character of the Images...',
      `${base}/Book%20IV,%20Part%202_%20Existence%20and%20Character%20of%20the%20Imag....mp3`,
    ],
    [
      'Book IV, Part 3: The Senses and Mental Pictures',
      `${base}/Book%20IV,%20Part%203_%20The%20Senses%20and%20Mental%20Pictures.mp3`,
    ],
    [
      'Book IV, Part 4: Some Vital Functions',
      `${base}/Book%20IV,%20Part%204_%20Some%20Vital%20Functions.mp3`,
    ],
    [
      'Book IV, Part 5: The Passion of Love',
      `${base}/Book%20IV,%20Part%205_%20The%20Passion%20of%20Love.mp3`,
    ],
    ['Book V, Part 1: Proem', `${base}/Book%20V,%20Part%201_%20Proem.mp3`],
    [
      'Book V, Part 2: Argument of the Book and New Proem...',
      `${base}/Book%20V,%20Part%202_%20Argument%20of%20the%20Book%20and%20New%20Proem%20....mp3`,
    ],
    [
      'Book V, Part 3: The World is Not Eternal',
      `${base}/Book%20V,%20Part%203_%20The%20World%20is%20Not%20Eternal.mp3`,
    ],
    [
      'Book V, Part 4: Formation of the World and Astronomy...',
      `${base}/Book%20V,%20Part%204_%20Formation%20of%20the%20World%20and%20Astronomic....mp3`,
    ],
    [
      'Book V, Part 5: Origins of Vegetable and Animal Life',
      `${base}/Book%20V,%20Part%205_%20Origins%20of%20Vegetable%20and%20Animal%20Life.mp3`,
    ],
    [
      'Book V, Part 6: Origins and Savage Period of Mankind',
      `${base}/Book%20V,%20Part%206_%20Origins%20and%20Savage%20Period%20of%20Mankind.mp3`,
    ],
    [
      'Book V, Part 7: Beginnings of Civilization',
      `${base}/Book%20V,%20Part%207_%20Beginnings%20of%20Civilization.mp3`,
    ],
    ['Book VI, Part 1: Proem', `${base}/Book%20VI,%20Part%201_%20Proem.mp3`],
    [
      'Book VI, Part 2: Great Meteorological Phenomena...',
      `${base}/Book%20VI,%20Part%202_%20Great%20Meteorological%20Phenomen....mp3`,
    ],
    [
      'Book VI, Part 3: Extraordinary and Paradoxical...',
      `${base}/Book%20VI,%20Part%203_%20Extraordinary%20and%20Paradox....mp3`,
    ],
    [
      'Book VI, Part 4: The Plague Athens',
      `${base}/Book%20VI,%20Part%204_%20The%20Plague%20Athens.mp3`,
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function primeMinisterChapters(): Chapter[] {
  const bookId = 'prime-minister'
  const base =
    'https://audiobooks11.b-cdn.net/15dcaabf9d5624a3370f0e4f697c2787'
  const items: Array<[string, string]> = [
    ['Ferdinand Lopez', `${base}/01%20-%20Ferdinand%20Lopez.mp3`],
    ['Everett Wharton', `${base}/02%20-%20Everett%20Wharton.mp3`],
    ['Mr. Abel Wharton, Q.C.', `${base}/03%20-%20Mr.%20Abel%20Wharton,%20Q.C.mp3`],
    ['Mrs. Roby', `${base}/04%20-%20Mrs.%20Roby.mp3`],
    [
      'No One Knows Anything About Him',
      `${base}/05%20-%20No%20One%20Knows%20Anything%20About%20Him.mp3`,
    ],
    [
      'An Old Friend Goes to Windsor',
      `${base}/06%20-%20An%20Old%20Friend%20Goes%20to%20Windsor.mp3`,
    ],
    [
      'Another Old Friend',
      `${base}/07%20-%20Chapter%20VII%20Another%20Old%20Friend.mp3`,
    ],
    [
      'The Beginning Of A New Career',
      `${base}/08%20-%20The%20Beginning%20Of%20A%20New%20Career.mp3`,
    ],
    ['The Dinner Party No.1', `${base}/09%20-%20The%20Dinner%20Party%20No.1.mp3`],
    ['The Dinner Party No.2', `${base}/10%20-%20The%20Dinner%20Party%20No.2.mp3`],
    ['Carlton Terrace', `${base}/11%20-%20Carlton%20Terrace.mp3`],
    [
      'The Gathering of Clouds',
      `${base}/12%20-%20The%20Gathering%20of%20Clouds.mp3`,
    ],
    ['Mr. Wharton Complains', `${base}/13%20-%20Mr.%20Wharton%20Complains.mp3`],
    [
      "A Lover's Perseverance",
      `${base}/14%20-%20A%20Lover's%20Perseverance.mp3`,
    ],
    ['Arthur Fletcher', `${base}/15%20-%20Arthur%20Fletcher.mp3`],
    ['Never Run Away!', `${base}/16%20-%20Never%20Run%20Away!.mp3`],
    ['Good-Bye', `${base}/17%20-%20Good-Bye.mp3`],
    [
      'The Duke of Omnium Thinks of Himself',
      `${base}/18%20-%20The%20Duke%20of%20Omnium%20Thiniks%20of%20Himself.mp3`,
    ],
    ['Vulgarity', `${base}/19%20-%20Vulgarity.mp3`],
    ["Sir Orlando's Policy", `${base}/20%20-%20Sir%20Orlando's%20Policy.mp3`],
    [
      "The Duchess's New Swan",
      `${base}/21%20-%20The%20Duchess's%20New%20Swan.mp3`,
    ],
    ["St. James's Park", `${base}/22%20-%20St.%20James's%20Park.mp3`],
    ['Surrender', `${base}/23%20-%20Surrender.mp3`],
    ['The Marriage', `${base}/24%20-%20The%20Marriage.mp3`],
    [
      'The Beginning of the Honeymoon',
      `${base}/25%20-%20The%20Beginning%20of%20the%20Honeymoon.mp3`,
    ],
    [
      'The End of the Honeymoon',
      `${base}/26%20-%20The%20End%20of%20the%20Honeymoon.mp3`,
    ],
    ["The Duke's Misery", `${base}/27%20-%20The%20Duke's%20Misery.mp3`],
    [
      'The Duchess is Much Troubled',
      `${base}/28%20-%20The%20Duchess%20is%20Much%20Troubled.mp3`,
    ],
    [
      'The Two Candidates for Silverbridge',
      `${base}/29%20-%20The%20Two%20Candidates%20for%20Silverbridge.mp3`,
    ],
    ['Yew, a Lie!', `${base}/30%20-%20_Yew,%20a%20Lie!_.mp3`],
    [
      'Yes, With a Horsewhip in my Hand',
      `${base}/31%20-%20Yes,%20With%20a%20Horsewhip%20in%20my%20Hand.mp3`,
    ],
    [
      'What Business is it of Yours',
      `${base}/32%20-%20_What%20Business%20is%20it%20of%20Yours_.mp3`,
    ],
    [
      'Showing That a Man Should Not Howl',
      `${base}/33%20-%20Showing%20That%20a%20Man%20Should%20Not%20Howl.mp3`,
    ],
    [
      'The Silverbridge Election',
      `${base}/34%20-%20The%20Silverbridge%20Election.mp3`,
    ],
    ['Lopez Back in London', `${base}/35%20-%20Lopez%20Back%20in%20London.mp3`],
    ['The Jolly Blackbird', `${base}/36%20-%20The%20Jolly%20Blackbird.mp3`],
    ['The Horns', `${base}/37%20-%20The%20Horns.mp3`],
    ['Sir Orlando Retires', `${base}/38%20-%20Sir%20Orlando%20Retires.mp3`],
    ['Get Round Him', `${base}/39%20-%20Get%20Round%20Him.mp3`],
    ['Come and Try It!', `${base}/40%20-%20Come%20and%20Try%20It!.mp3`],
    [
      'The Value of a Thick Skin',
      `${base}/41%20-%20The%20Value%20of%20a%20Thick%20Skin.mp3`,
    ],
    ['Retribution', `${base}/42%20-%20Retribution.mp3`],
    ['Kauri Gum', `${base}/43%20-%20Kauri%20Gum.mp3`],
    [
      'Mr. Wharton Intends to Make a New Will',
      `${base}/44%20-%20Mr.%20Wharton%20Intends%20to%20Make%20a%20New%20Will.mp3`,
    ],
    ['Mrs. Sexty Parker', `${base}/45%20-%20Mrs.%20Sexty%20Parker.mp3`],
    [
      'He Wants to Get Rich Too Quick',
      `${base}/46%20-%20_He%20Wants%20to%20Get%20Rich%20Too%20Quick_.mp3`,
    ],
    ['As for Love!', `${base}/47%20-%20As%20for%20Love!.mp3`],
    [
      'Has He Ill-treated You?',
      `${base}/48%20-%20_Has%20He%20Ill-treated%20You__.mp3`,
    ],
    ['Where Is Guatemala?', `${base}/49%20-%20Where%20Is%20Guatemala_.mp3`],
    ["Mr. Slide's Revenge", `${base}/50%20-%20Mr.%20Slide's%20Revenge.mp3`],
    [
      'Coddling the Prime Minister',
      `${base}/51%20-%20Chapter%2051%20Coddling%20the%20Prime%20Minister.mp3`,
    ],
    [
      "I Can Sleep Here To-night, I Suppose?",
      `${base}/52%20-%20'I%20Can%20Sleep%20Here%20To-night,%20I%20Suppose_'.mp3`,
    ],
    ['Mr. Hartletop', `${base}/53%20-%20Mr.%20Hartletop.mp3`],
    ['Lizzie', `${base}/54%20-%20Lizzie.mp3`],
    [
      "Mrs. Parker's Sorrows",
      `${base}/55%20-%20Mrs.%20Parker's%20Sorrows.mp3`,
    ],
    [
      'What the Duchess Thought of Her Husband',
      `${base}/56%20-%20What%20the%20Duchess%20Thought%20of%20Her%20Husband.mp3`,
    ],
    ['The Explanation', `${base}/57%20-%20The%20Explanation.mp3`],
    ['Quite Settled', `${base}/58%20-%20Quite%20Settled.mp3`],
    ['The First and the Last', `${base}/59%20-%20_The%20First%20and%20the%20Last_.mp3`],
    ['The Tenway Junction', `${base}/60%20-%20The%20Tenway%20Junction.mp3`],
    [
      'The Widow and Her Friends',
      `${base}/61%20-%20The%20Widow%20and%20Her%20Friends.mp3`,
    ],
    [
      'Phineas Finn Has a Book to Read',
      `${base}/62%20-%20Phineas%20Finn%20Has%20a%20Book%20to%20Read.mp3`,
    ],
    [
      'The Duchess and Her Friend',
      `${base}/63%20-%20The%20Duchess%20and%20Her%20Friend.mp3`,
    ],
    ['The New K.G.', `${base}/64%20-%20The%20New%20K.G.mp3`],
    ['There Must Be Time', `${base}/65%20-%20_There%20Must%20Be%20Time_.mp3`],
    [
      'The End of the Session',
      `${base}/66%20-%20The%20End%20of%20the%20Session.mp3`,
    ],
    [
      'Mrs. Lopez Prepares to Move',
      `${base}/67%20-%20Mrs.%20Lopez%20Prepares%20to%20Move.mp3`,
    ],
    [
      "The Prime Minister's Political Creed",
      `${base}/68%20-%20The%20Prime%20Minister's%20Political%20Creed.mp3`,
    ],
    ["Mrs Parker's Fate", `${base}/69%20-%20Mrs%20Parker's%20Fate.mp3`],
    ['At Wharton', `${base}/70%20-%20At%20Wharton.mp3`],
    [
      'The Ladies at Longbarns Doubt',
      `${base}/71%20-%20The%20Ladies%20at%20Longbarns%20Doubt.mp3`,
    ],
    [
      'He Thinks That Our Days Are Numbered',
      `${base}/72%20-%20He%20Thinks%20That%20Our%20Days%20Are%20Numbered.mp3`,
    ],
    [
      'Only the Duke of Omnium',
      `${base}/73%20-%20Only%20the%20Duke%20of%20Omnium.mp3`,
    ],
    [
      'I am Disgraced and Shamed',
      `${base}/74%20-%20I%20am%20Disgraced%20and%20Shamed.mp3`,
    ],
    [
      'The Great Wharton Alliance',
      `${base}/75%20-%20The%20Great%20Wharton%20Alliance.mp3`,
    ],
    ['Who Will It Be?', `${base}/76%20-%20Who%20Will%20It%20Be_.mp3`],
    [
      'The Duchess in Manchester Square',
      `${base}/77%20-%20The%20Duchess%20in%20Manchester%20Square.mp3`,
    ],
    ['The New Ministry', `${base}/78%20-%20The%20New%20Ministry.mp3`],
    ['The Wharton Wedding', `${base}/79%20-%20The%20Wharton%20Wedding.mp3`],
    [
      'The Last Meeting at Matching',
      `${base}/80%20-%20The%20Last%20Meeting%20at%20Matching.mp3`,
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function mindAndTheBrainChapters(): Chapter[] {
  const bookId = 'the-mind-and-the-brain'
  const base =
    'https://audiobooks11.b-cdn.net/1977f563cc5e971efdd941e0e4894960'
  const items: Array<[string, string]> = [
    [
      'Book 1 — The Definition of Matter — Chapter 1: Introduction',
      `${base}/Book%201%20The%20Definition%20of%20Matter%20-%20Chapter%201%20-%20Introd....mp3`,
    ],
    [
      'Book 1 Chapter 2 — Our Knowledge of External Objects...',
      `${base}/Book%201%20Chapter%202%20-%20Our%20Knowledge%20of%20External%20Obj....mp3`,
    ],
    [
      'Book 1 Chapter 3 — The Mechanical Theories of Matter...',
      `${base}/Book%201%20Chapter%203%20-%20The%20Mechanical%20Theories%20of%20M....mp3`,
    ],
    [
      'Book 1 Chapter 4 — Answers to some Objections...',
      `${base}/Book%201%20Chapter%204%20-%20Answers%20to%20some%20Objections,%20and%20S....mp3`,
    ],
    [
      'Book 2 — The Definition of Mind — Chapter 1',
      `${base}/Book%202%20-%20The%20Defnition%20of%20Mind%20-%20Chapter%201%20-%20The%20Dis....mp3`,
    ],
    [
      'Book 2 Chapter 2 — Definition of Sensation',
      `${base}/Book%202%20Chapter%202%20-%20Definition%20of%20Sensation.mp3`,
    ],
    [
      'Book 2 Chapter 3 — Definition of the Image',
      `${base}/Book%202%20Chapter%203%20-%20Definition%20of%20the%20Image.mp3`,
    ],
    [
      'Book 2 Chapter 4 — Definition of the Emotions',
      `${base}/Book%202%20Chapter%204%20-%20Definition%20of%20the%20Emotions.mp3`,
    ],
    [
      'Book 2 Chapter 5 — Definition of the Consciousness...',
      `${base}/Book%202%20Chapter%205%20-%20Definition%20of%20the%20Consciou....mp3`,
    ],
    [
      'Book 2 Chapter 6 — Definition of the Consciousness...',
      `${base}/Book%202%20Chapter%206-%20Definition%20of%20the%20Consciousness—Ca....mp3`,
    ],
    [
      'Book 2 Chapter 7 — Definition of the Consciousness...',
      `${base}/Book%202%20Chapter%207%20-%20Definition%20of%20the%20Consciou....mp3`,
    ],
    [
      'Book 2 Chapter 8 — Definition of the Consciousness...',
      `${base}/Book%202%20Chapter%208%20-%20Definition%20of%20the%20Consciou....mp3`,
    ],
    [
      'Book 2 Chapter 9 — Definitions of Psychology',
      `${base}/Book%202%20Chapter%209%20-%20Definitions%20of%20Psychology.mp3`,
    ],
    [
      'Book 3 — The Union of the Soul and the Body — Chapter 1',
      `${base}/Book%203%20-%20The%20Union%20of%20the%20Soul%20and%20the%20Body%20-%20Chapt....mp3`,
    ],
    [
      'Book 3 Chapter 2 — Spiritualism and Idealism',
      `${base}/Book%203%20Chapter%202%20-%20Spiritualism%20and%20Idealism.mp3`,
    ],
    [
      'Book 3 Chapter 3 — Materialism and Parallelism',
      `${base}/Book%203%20Chapter%203%20-%20Materialism%20and%20Parallelism.mp3`,
    ],
    [
      'Book 3 Chapter 4 — Modern Theories',
      `${base}/Book%203%20Chapter%204%20-%20Modern%20Theories.mp3`,
    ],
    [
      'Book 3 Chapter 5 — Conclusion',
      `${base}/Book%203%20Chapter%205%20-%20Conclusion.mp3`,
    ],
    [
      'Book 3 Chapter 6 — Recapitulation',
      `${base}/Book%203%20Chapter%206%20-%20Recapitulation.mp3`,
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function plagueShipChapters(): Chapter[] {
  const bookId = 'plague-ship'
  const base =
    'https://audiobooks11.b-cdn.net/1c84a017bdbd07a9b01972ad763c64a6'
  const items: Array<[string, string]> = [
    ['Perfumed Planet', `${base}/01%20Perfumed%20Planet.mp3`],
    ['Rivals', `${base}/02%20Rivals.mp3`],
    ['Contact at Last', `${base}/03%20Contact%20at%20Last.mp3`],
    ['Gorp Hunt', `${base}/04%20Gorp%20Hunt.mp3`],
    ['The Perilous Seas', `${base}/05%20The%20Perilous%20Seas.mp3`],
    ["Duellist's Challenge", `${base}/06%20Duellist's%20Challenge.mp3`],
    ['Barring Accident', `${base}/07%20Barring%20Accident.mp3`],
    ['Headaches', `${base}/08%20Headaches.mp3`],
    ['Plague!', `${base}/09%20Plague!.mp3`],
    ['E Stat Landing', `${base}/10%20E%20Stat%20Landing.mp3`],
    ['Desperate Measures', `${base}/11%20Desparate%20Measures.mp3`],
    [
      'Strange Behavior of a Hoobat',
      `${base}/12%20Strange%20Behavior%20of%20a%20Hoobat.mp3`,
    ],
    ['Off the Map', `${base}/13%20Off%20the%20Map.mp3`],
    ['Special Mission', `${base}/14%20Special%20Mission.mp3`],
    ['Medic Hovan Reports', `${base}/15%20Medic%20Hovan%20Reports.mp3`],
    [
      'The Battle of the Video',
      `${base}/16%20The%20Battle%20of%20the%20Video.mp3`,
    ],
    ['In Custody', `${base}/17%20In%20Custody.mp3`],
    ['Bargain Concluded', `${base}/18%20Bargain%20Concluded.mp3`],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function itHappenedInEgyptChapters(): Chapter[] {
  const bookId = 'it-happened-in-egypt'
  const base =
    'https://audiobooks11.b-cdn.net/1edb1bb4d051c75b3c49cb688f5deaae'
  const items: Array<[string, string]> = [
    ['Chapter I', `${base}/01%20-%20Chapter%20I.mp3`],
    ['Chapter II', `${base}/02%20-%20Chapter%20II.mp3`],
    ['Chapter III', `${base}/03%20-%20Chapter%20III.mp3`],
    ['Chapter IV', `${base}/04%20-%20Chapter%20IV.mp3`],
    ['Chapter V', `${base}/05%20-%20Chapter%20V.mp3`],
    ['Chapter VI', `${base}/06%20-%20Chapter%20VI.mp3`],
    ['Chapter VII', `${base}/07%20-%20Chapter%20VII.mp3`],
    ['Chapter VIII', `${base}/08%20-%20Chapter%20VIII.mp3`],
    ['Chapter IX', `${base}/09%20-%20Chapter%20IX.mp3`],
    ['Chapter X', `${base}/10%20-%20Chapter%20X.mp3`],
    ['Chapter XI', `${base}/11%20-%20Chapter%20XI.mp3`],
    ['Chapter XII', `${base}/12%20-%20Chapter%20XII.mp3`],
    ['Chapter XIII', `${base}/13%20-%20Chapter%20XIII.mp3`],
    ['Chapter XIV, part 1', `${base}/14%20-%20Chapter%20XIV,%20part%201.mp3`],
    ['Chapter XIV, part 2', `${base}/15%20-%20Chapter%20XIV,%20part%202.mp3`],
    ['Chapter XV, part 1', `${base}/16%20-%20Chapter%20XV,%20part%201.mp3`],
    ['Chapter XV, part 2', `${base}/17%20-%20Chapter%20XV,%20part%202.mp3`],
    ['Chapter XVI', `${base}/18%20-%20Chapter%20XVI.mp3`],
    ['Chapter XVII', `${base}/19%20-%20Chapter%20XVII.mp3`],
    ['Chapter XVIII', `${base}/20%20-%20Chapter%20XVIII.mp3`],
    ['Chapter XIX, part 1', `${base}/21%20-%20Chapter%20XIX,%20part%201.mp3`],
    ['Chapter XIX, part 2', `${base}/22%20-%20Chapter%20XIX,%20part%202.mp3`],
    ['Chapter XX', `${base}/23%20-%20Chapter%20XX.mp3`],
    ['Chapter XXI', `${base}/24%20-%20Chapter%20XXI.mp3`],
    ['Chapter XXII', `${base}/25%20-%20Chapter%20XXII.mp3`],
    ['Chapter XXIII', `${base}/26%20-%20Chapter%20XXIII.mp3`],
    ['Chapter XXIV', `${base}/27%20-%20Chapter%20XXIV.mp3`],
    ['Chapter XXV, part 1', `${base}/28%20-%20Chapter%20XXV,%20part%201.mp3`],
    ['Chapter XXV, part 2', `${base}/29%20-%20Chapter%20XXV,%20part%202.mp3`],
    ['Chapter XXVI', `${base}/30%20-%20Chapter%20XXVI.mp3`],
    ['Chapter XXVII', `${base}/31%20-%20Chapter%20XXVII.mp3`],
    ['Chapter XXVIII', `${base}/32%20-%20Chapter%20XXVIII.mp3`],
    ['Chapter XXIX', `${base}/33%20-%20Chapter%20XXIX.mp3`],
    ['Chapter XXX', `${base}/34%20-%20Chapter%20XXX.mp3`],
    ['Chapter XXXI', `${base}/35%20-%20Chapter%20XXXI.mp3`],
    ['Chapter XXXII', `${base}/36%20-%20Chapter%20XXXII.mp3`],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function theTimeMachineChapters(): Chapter[] {
  const bookId = 'the-time-machine'
  const base =
    'https://audiobooks11.b-cdn.net/20206ce12156b67c71d4369cc327ec08'
  return Array.from({ length: 12 }, (_, index) => {
    const number = index + 1
    return chapter(
      bookId,
      number,
      `Chapter ${number}`,
      `${base}/Chapter%20${number}.mp3`,
    )
  })
}

function postHasteChapters(): Chapter[] {
  const bookId = 'post-haste'
  const base =
    'https://audiobooks11.b-cdn.net/211d5a98a3b3d43a133fcd471e9095b5'
  const items: Array<[string, string]> = [
    ['Prologue', `${base}/Prologue.mp3`],
    [
      'Chapter 1 — A Hero and His Worshipper',
      `${base}/Chapter%201-%20A%20Hero%20and%20His%20Worshipper.mp3`,
    ],
    [
      "Chapter 2 — Tells of Woman's Work, and Some of Woman...",
      `${base}/Chapter%202-%20Tells%20of%20Woman's%20Work,%20and%20Some%20of%20Woma....mp3`,
    ],
    [
      'Chapter 3 — Brilliant Prospects',
      `${base}/Chapter%203-%20Brilliant%20Prospects.mp3`,
    ],
    [
      'Chapter 4 — The Royal Mail Steamer',
      `${base}/Chapter%204-%20The%20Royal%20Mail%20Steamer.mp3`,
    ],
    [
      'Chapter 5 — Wreck and Rescue',
      `${base}/Chapter%205-%20Wreck%20and%20Rescue.mp3`,
    ],
    [
      'Chapter 6 — Treats of Poverty, Pride and Fidelity',
      `${base}/Chapter%206-%20Treats%20of%20Poverty,%20Pride%20and%20Fidelity.mp3`,
    ],
    [
      'Chapter 7 — Phil Begins Life, and Makes a Friend',
      `${base}/Chapter%207-%20Phil%20Begins%20Life,%20and%20Makes%20a%20Friend.mp3`,
    ],
    [
      'Chapter 8 — Downward — Deeper and Deeper',
      `${base}/Chapter%208-%20Downward-%20Deeper%20and%20Deeper.mp3`,
    ],
    [
      'Chapter 9 — Mr. Blurt and George Aspel in Peculiar...',
      `${base}/Chapter%209-%20Mr.%20Blurt%20and%20George%20Aspel%20in%20Peculiar%20....mp3`,
    ],
    [
      'Chapter 10 — A Mystery Cleared Up',
      `${base}/Chapter%2010-%20A%20Mystery%20Cleared%20Up.mp3`,
    ],
    [
      'Chapter 11 — The Letter-Carrier Goes His Rounds...',
      `${base}/Chapter%2011-%20The%20Letter-Carrier%20Goes%20His%20Rounds,%20....mp3`,
    ],
    [
      'Chapter 12 — In Which a Bosom Friend is Introduced...',
      `${base}/Chapter%2012-%20In%20Which%20a%20Bosom%20Friend%20is%20Introduce....mp3`,
    ],
    [
      'Chapter 13 — Miss Lillycrop Gets a Series of Surprises',
      `${base}/Chapter%2013-%20Miss%20Lillycrop%20Gets%20a%20Series%20of%20Surprises.mp3`,
    ],
    [
      'Chapter 14 — Formation of the Pegaway Literary Association...',
      `${base}/Chapter%2014-%20Formation%20of%20the%20Pegaway%20Literary%20Ass....mp3`,
    ],
    [
      'Chapter 15 — George Aspel Receives Various Visitors...',
      `${base}/Chapter%2015-%20George%20Aspel%20Receives%20Various%20Visitors%20....mp3`,
    ],
    [
      'Chapter 16 — Begins with Juvenile Flirtation, and Ends...',
      `${base}/Chapter%2016-%20Begins%20with%20Juvenile%20Flirtation,%20and%20En....mp3`,
    ],
    [
      'Chapter 17 — Tottie and Mrs Bones in Difficulty',
      `${base}/Chapter%2017-%20Tottie%20and%20Mrs%20Bones%20in%20Difficulty.mp3`,
    ],
    [
      'Chapter 18 — Business Interfered with in a Remarkable...',
      `${base}/Chapter%2018-%20Business%20Interfered%20with%20in%20a%20Remar....mp3`,
    ],
    [
      'Chapter 19 — Deep-Laid Plans for Checkmating Mr....',
      `${base}/Chapter%2019-%20Deep-Laid%20Plans%20for%20Checkmating%20Mr....mp3`,
    ],
    [
      'Chapter 20 — The Post of the Olden Time',
      `${base}/Chapter%2020-%20The%20Post%20of%20the%20Olden%20Time.mp3`,
    ],
    [
      'Chapter 21 — Tells of a Series of Terrible Surprises',
      `${base}/Chapter%2021-%20Tells%20of%20a%20Series%20of%20Terrible%20Surprises.mp3`,
    ],
    [
      'Chapter 22 — Shows How One Thing Leads to Another...',
      `${base}/Chapter%2022-%20Shows%20How%20One%20Thing%20Leads%20to%20Anoth....mp3`,
    ],
    [
      'Chapter 23 — The Turning Point',
      `${base}/Chapter%2023-%20The%20Turning%20Point.mp3`,
    ],
    [
      'Chapter 24 — Plans and Counter Plans',
      `${base}/Chapter%2024-%20Plans%20and%20Counter%20Plans.mp3`,
    ],
    [
      'Chapter 25 — Light Shining in Dark Places',
      `${base}/Chapter%2025-%20Light%20Shining%20in%20Dark%20Places.mp3`,
    ],
    [
      'Chapter 26 — Tells of a Sham Fight, and a Real Battle',
      `${base}/Chapter%2026-%20Tells%20of%20a%20Sham%20Fight,%20and%20a%20Real%20Battle.mp3`,
    ],
    [
      'Chapter 27 — The Greatest Battle of All',
      `${base}/Chapter%2027-%20The%20Greatest%20Battle%20of%20All.mp3`,
    ],
    [
      'Chapter 28 — The Storming of Rocky Cottage and Other...',
      `${base}/Chapter%2028-%20The%20Storming%20of%20Rocky%20Cottage%20and%20Oth....mp3`,
    ],
    [
      'Chapter 29 — Describes an Interview and a Rencontre',
      `${base}/Chapter%2029-%20Describes%20an%20Interview%20and%20a%20Rencontre.mp3`,
    ],
    ['Chapter 30 — The Last', `${base}/Chapter%2030-%20The%20Last.mp3`],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function muchAdoAboutNothingChapters(): Chapter[] {
  const bookId = 'much-ado-about-nothing'
  const items: Array<[string, string]> = [
    [
      "Dramatis Personae",
      "https://audiobooks11.b-cdn.net/216411692cb658e704efc170643cc506/0%20-%20Dramatis%20Personae.mp3",
    ],
    [
      "Act 1",
      "https://audiobooks11.b-cdn.net/216411692cb658e704efc170643cc506/1%20-%20Act%201.mp3",
    ],
    [
      "Act 2",
      "https://audiobooks11.b-cdn.net/216411692cb658e704efc170643cc506/2%20-%20Act%202.mp3",
    ],
    [
      "Act 3",
      "https://audiobooks11.b-cdn.net/216411692cb658e704efc170643cc506/3%20-%20Act%203.mp3",
    ],
    [
      "Act 4",
      "https://audiobooks11.b-cdn.net/216411692cb658e704efc170643cc506/4%20-%20Act%204.mp3",
    ],
    [
      "Act 5",
      "https://audiobooks11.b-cdn.net/216411692cb658e704efc170643cc506/5%20-%20Act%205.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function senseAndSensibilityChapters(): Chapter[] {
  const bookId = 'sense-and-sensibility'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2038.mp3",
    ],
    [
      "Chapter 39",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2039.mp3",
    ],
    [
      "Chapter 40",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2040.mp3",
    ],
    [
      "Chapter 41",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2041.mp3",
    ],
    [
      "Chapter 42",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2042.mp3",
    ],
    [
      "Chapter 43",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2043.mp3",
    ],
    [
      "Chapter 44",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2044.mp3",
    ],
    [
      "Chapter 45",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2045.mp3",
    ],
    [
      "Chapter 46",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2046.mp3",
    ],
    [
      "Chapter 47",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2047.mp3",
    ],
    [
      "Chapter 48",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2048.mp3",
    ],
    [
      "Chapter 49",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2049.mp3",
    ],
    [
      "Chapter 50",
      "https://audiobooks11.b-cdn.net/233b0ef8bd3ccfd2951e703be17948c4/Chapter%2050.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function theRosaryChapters(): Chapter[] {
  const bookId = 'the-rosary'
  const items: Array<[string, string]> = [
    [
      "Enter the Duchess",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/01%20-%20Enter%20the%20Duchess.mp3",
    ],
    [
      "Introduces the Honorable Jane",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/02%20-%20Introduces%20the%20Honorable%20Jane.mp3",
    ],
    [
      "The Surprise Packet",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/03%20-%20The%20Surprise%20Packet.mp3",
    ],
    [
      "Jane Volunteers",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/04%20-%20Jane%20Volunteers.mp3",
    ],
    [
      "Confidences",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/05%20-%20Confidences.mp3",
    ],
    [
      "The Veil is Lifted",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/06%20-%20The%20Veil%20is%20Lifted.mp3",
    ],
    [
      "Garth Finds His Rosary",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/07%20-%20Garth%20Finds%20His%20Rosary.mp3",
    ],
    [
      "Added Pearls",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/08%20-%20Added%20Pearls.mp3",
    ],
    [
      "Lady Ingleby's House Party",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/09%20-%20Lady%20Ingleby's%20House%20Party.mp3",
    ],
    [
      "The Revelation",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/10%20-%20The%20Revelation.mp3",
    ],
    [
      "Garth Finds the Cross",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/11%20-%20Garth%20Finds%20the%20Cross.mp3",
    ],
    [
      "The Doctor's Prescription",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/12%20-%20The%20Doctor's%20Prescription.mp3",
    ],
    [
      "The Answer of the Sphinx",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/13%20-%20The%20Answer%20of%20the%20Sphinx.mp3",
    ],
    [
      "In Deryck's Safe Control",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/14%20-%20In%20Deryck's%20Safe%20Control.mp3",
    ],
    [
      "The Consultation",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/15%20-%20The%20Consultation.mp3",
    ],
    [
      "The Doctor Finds a Way",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/16%20-%20The%20Doctor%20Finds%20a%20Way.mp3",
    ],
    [
      "Enter — Nurse Rosemary",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/17%20-%20Enter%20-%20Nurse%20Rosemary.mp3",
    ],
    [
      "The Napoleon of the Moors",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/18%20-%20The%20Napoleon%20of%20the%20Moors.mp3",
    ],
    [
      "The Voice in the Darkness",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/19%20-%20The%20Voice%20in%20the%20Darkness.mp3",
    ],
    [
      "Jane Reports Progress",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/20%20-%20Jane%20Reports%20Progress.mp3",
    ],
    [
      "Hard on the Secretary",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/21%20-%20Hard%20on%20the%20Secretary.mp3",
    ],
    [
      "Dr. Rob to the Rescue",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/22%20-%20Dr.%20Rob%20to%20the%20Rescue.mp3",
    ],
    [
      "The Only Way",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/23%20-%20The%20Only%20Way.mp3",
    ],
    [
      "The Man's Point of View",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/24%20-%20The%20Man's%20Point%20of%20View.mp3",
    ],
    [
      "The Doctor's Diagnosis",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/25%20-%20The%20Doctor's%20Diagnosis.mp3",
    ],
    [
      "Hearts Meet in Sightless Land",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/26%20-%20Hearts%20Meet%20in%20Sightless%20Land.mp3",
    ],
    [
      "The Eyes Garth Trusted",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/27%20-%20The%20Eyes%20Garth%20Trusted.mp3",
    ],
    [
      "In the Studio",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/28%20-%20In%20the%20Studio.mp3",
    ],
    [
      "Jane Looks Into Love's Mirror",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/29%20-%20Jane%20Looks%20Into%20Love's%20Mirror.mp3",
    ],
    [
      "The Lady Portrayed",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/30%20-%20_The%20Lady%20Portrayed_.mp3",
    ],
    [
      "In Lighter Vein",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/31%20-%20In%20Lighter%20Vein.mp3",
    ],
    [
      "An Interlude",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/32%20-%20An%20Interlude.mp3",
    ],
    [
      "Something is Going to Happen!",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/33%20-%20_Something%20is%20Going%20to%20Happen!_.mp3",
    ],
    [
      "Love Never Faileth",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/34%20-%20_Love%20Never%20Faileth_.mp3",
    ],
    [
      "Nurse Rosemary Has Her Reward",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/35%20-%20Nurse%20Rosemary%20Has%20Her%20Reward.mp3",
    ],
    [
      "The Revelation of the Rosary",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/36%20-%20The%20Revelation%20of%20the%20Rosary.mp3",
    ],
    [
      "In the Face of this Congregation",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/37%20-%20_In%20the%20Face%20of%20this%20Congregation_.mp3",
    ],
    [
      "Perpetual Light",
      "https://audiobooks11.b-cdn.net/247d9ef35b4c00fe8ffb5db0bed90e3b/38%20-%20Perpetual%20Light.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function philosophyOfLogicalAtomismChapters(): Chapter[] {
  const bookId = 'philosophy-of-logical-atomism'
  const items: Array<[string, string]> = [
    [
      "Lecture 1",
      "https://audiobooks11.b-cdn.net/24db9cc1971a1d0e423bbabc07949be3/Lecture%201.mp3",
    ],
    [
      "Lecture 2",
      "https://audiobooks11.b-cdn.net/24db9cc1971a1d0e423bbabc07949be3/Lecture%202.mp3",
    ],
    [
      "Lecture 3",
      "https://audiobooks11.b-cdn.net/24db9cc1971a1d0e423bbabc07949be3/Lecture%203.mp3",
    ],
    [
      "Lecture 4",
      "https://audiobooks11.b-cdn.net/24db9cc1971a1d0e423bbabc07949be3/Lecture%204.mp3",
    ],
    [
      "Lecture 5",
      "https://audiobooks11.b-cdn.net/24db9cc1971a1d0e423bbabc07949be3/Lecture%205.mp3",
    ],
    [
      "Lecture 6",
      "https://audiobooks11.b-cdn.net/24db9cc1971a1d0e423bbabc07949be3/Lecture%206.mp3",
    ],
    [
      "Lecture 7",
      "https://audiobooks11.b-cdn.net/24db9cc1971a1d0e423bbabc07949be3/Lecture%207.mp3",
    ],
    [
      "Lecture 8",
      "https://audiobooks11.b-cdn.net/24db9cc1971a1d0e423bbabc07949be3/Lecture%208.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function countOfMonteCristoChapters(): Chapter[] {
  const bookId = 'count-of-monte-cristo'
  const items: Array<[string, string]> = [
    [
      "A Conjugal Scene",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/A%20Conjugal%20Scene.mp3",
    ],
    [
      "A Flurry in Stocks",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/A%20Flurry%20in%20Stocks.mp3",
    ],
    [
      "A Learned Italian",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/A%20Learned%20Italian.mp3",
    ],
    [
      "A Nocturnal Visit",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/A%20Nocturnal%20Visit.mp3",
    ],
    [
      "A Signed Statement",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/A%20Signed%20Statement.mp3",
    ],
    [
      "A Summer Ball",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/A%20Summer%20Ball.mp3",
    ],
    [
      "Andrea Cavalcanti",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Andrea%20Cavalcanti.mp3",
    ],
    [
      "At the Office of the King’s Attorney",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/At%20the%20Office%20of%20the%20King’s%20Attorney.mp3",
    ],
    [
      "Beauchamp",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Beauchamp.mp3",
    ],
    [
      "Bread and Salt",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Bread%20and%20Salt.mp3",
    ],
    [
      "Conspiracy",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Conspiracy.mp3",
    ],
    [
      "Danglars Signature",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Danglars%20Signature.mp3",
    ],
    [
      "Dividing the Proceeds",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Dividing%20the%20Proceeds.mp3",
    ],
    [
      "Expiation",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Expiation.mp3",
    ],
    [
      "Father and Daughter",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Father%20and%20Daughter.mp3",
    ],
    [
      "Father and Son",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Father%20and%20Son.mp3",
    ],
    [
      "Ghosts",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Ghosts.mp3",
    ],
    [
      "Haidee",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Haidee.mp3",
    ],
    [
      "How a Gardener…",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/How%20a%20Gardener….mp3",
    ],
    [
      "In the Lucerne Patch",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/In%20the%20Lucerne%20Patch.mp3",
    ],
    [
      "Italy: Sinbad the Sailor, alternate version",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Italy_%20Sinbad%20the%20Sailor,%20alternate%20version.mp3",
    ],
    [
      "Italy: Sinbad the Sailor",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Italy_%20Sinbad%20the%20Sailor.mp3",
    ],
    [
      "La Mazzolata",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/La%20Mazzolata.mp3",
    ],
    [
      "Locusta",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Locusta.mp3",
    ],
    [
      "Luigi Vampa’s Bill of Fare",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Luigi%20Vampa’s%20Bill%20of%20Fare.mp3",
    ],
    [
      "M. Noirtier de Villefort",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/M.%20Noirtier%20de%20Villefort.mp3",
    ],
    [
      "Madame de Saint-Meran",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Madame%20de%20Saint-Meran.mp3",
    ],
    [
      "Major Cavalcanti",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Major%20Cavalcanti.mp3",
    ],
    [
      "Marseilles–The Arrival",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Marseilles–The%20Arrival.mp3",
    ],
    [
      "Matrimonial Projects",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Matrimonial%20Projects.mp3",
    ],
    [
      "Maximilian",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Maximilian.mp3",
    ],
    [
      "Maximilian’s Avowal, alternate version",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Maximilian’s%20Avowal,%20alternate%20version.mp3",
    ],
    [
      "Maximilian’s Avowal",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Maximilian’s%20Avowal.mp3",
    ],
    [
      "Monsieur Bertuccio",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Monsieur%20Bertuccio.mp3",
    ],
    [
      "Mother and Son",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Mother%20and%20Son.mp3",
    ],
    [
      "Number 34 and Number 27",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Number%2034%20and%20Number%2027.mp3",
    ],
    [
      "Peppino",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Peppino.mp3",
    ],
    [
      "Pyramus and Thisbe",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Pyramus%20and%20Thisbe.mp3",
    ],
    [
      "Robert le Diable",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Robert%20le%20Diable.mp3",
    ],
    [
      "Roman Bandits, alternate version",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Roman%20Bandits,%20alternate%20version.mp3",
    ],
    [
      "Roman Bandits",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/Roman%20Bandits.mp3",
    ],
    [
      "The Abbe’s Chamb",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Abbe’s%20Chamb.mp3",
    ],
    [
      "The Accusation",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Accusation.mp3",
    ],
    [
      "The Apparition",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Apparition.mp3",
    ],
    [
      "The Assizes",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Assizes.mp3",
    ],
    [
      "The Ball",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Ball.mp3",
    ],
    [
      "The Beggar",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Beggar.mp3",
    ],
    [
      "The Bell and Bottle Tavern",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Bell%20and%20Bottle%20Tavern.mp3",
    ],
    [
      "The Breakfast",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Breakfast.mp3",
    ],
    [
      "The Burglary",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Burglary.mp3",
    ],
    [
      "The Carnival at Rom",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Carnival%20at%20Rom.mp3",
    ],
    [
      "The Catacombs of Saint Sebastian",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Catacombs%20of%20Saint%20Sebastian.mp3",
    ],
    [
      "The Catalans",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Catalans.mp3",
    ],
    [
      "The Cemetary of Chateau D’If",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Cemetary%20of%20Chateau%20D’If.mp3",
    ],
    [
      "The Cemetery of Pere-la-Chaise",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Cemetery%20of%20Pere-la-Chaise.mp3",
    ],
    [
      "The Challenge",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Challenge.mp3",
    ],
    [
      "The Chateau D’If",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Chateau%20D’If.mp3",
    ],
    [
      "The Colosseum part 1",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Colosseum%20part%201.mp3",
    ],
    [
      "The Colosseum part 2",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Colosseum%20part%202.mp3",
    ],
    [
      "The Compact",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Compact.mp3",
    ],
    [
      "The Contract",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Contract.mp3",
    ],
    [
      "The Corsican Ogre",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Corsican%20Ogre.mp3",
    ],
    [
      "The Dappled Greys",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Dappled%20Greys.mp3",
    ],
    [
      "The Departure for Belgium",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Departure%20for%20Belgium.mp3",
    ],
    [
      "The Departure",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Departure.mp3",
    ],
    [
      "The Deputy Procureur du Roi",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Deputy%20Procureur%20du%20Roi.mp3",
    ],
    [
      "The Dinner",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Dinner.mp3",
    ],
    [
      "The Evening of the Betrothal",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Evening%20of%20the%20Betrothal.mp3",
    ],
    [
      "The Examination",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Examination.mp3",
    ],
    [
      "The Fifth of October",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Fifth%20of%20October.mp3",
    ],
    [
      "The Fifth of September",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Fifth%20of%20September.mp3",
    ],
    [
      "The Guest",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Guest.mp3",
    ],
    [
      "The Hand of God",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Hand%20of%20God.mp3",
    ],
    [
      "The House at Auteuil, alternate version",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20House%20at%20Auteuil,%20altenate%20version.mp3",
    ],
    [
      "The House at Auteuil",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20House%20at%20Auteuil.mp3",
    ],
    [
      "The House of Morrel & Son",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20House%20of%20Morrel%20&%20Son.mp3",
    ],
    [
      "The Hundred Days",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Hundred%20Days.mp3",
    ],
    [
      "The Ideology",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Ideology.mp3",
    ],
    [
      "The Indictment",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Indictment.mp3",
    ],
    [
      "The Inquiry",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Inquiry.mp3",
    ],
    [
      "The Insult",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Insult.mp3",
    ],
    [
      "The Island of Monte Cristo",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Island%20of%20Monte%20Cristo.mp3",
    ],
    [
      "The Island of Tiboulen",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Island%20of%20Tiboulen.mp3",
    ],
    [
      "The Journey",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Journey.mp3",
    ],
    [
      "The Judge",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Judge.mp3",
    ],
    [
      "The King’s Closet at the Tuileries",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20King’s%20Closet%20at%20the%20Tuileries.mp3",
    ],
    [
      "The Law",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Law.mp3",
    ],
    [
      "The Lemonade",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Lemonade.mp3",
    ],
    [
      "The Lions’ Den",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Lions’%20Den.mp3",
    ],
    [
      "The Marriage-Feast",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Marriage-Feast.mp3",
    ],
    [
      "The Meeting",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Meeting.mp3",
    ],
    [
      "The Morrel Family",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Morrel%20Family.mp3",
    ],
    [
      "The Pardon",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Pardon.mp3",
    ],
    [
      "The Past",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Past.mp3",
    ],
    [
      "The Pont du Gard Inn, alternate version",
      "https://audiobooks11.b-cdn.net/265fc84cac183f2e3a6212a63913692/The%20Pont%20du%20Gard%20Inn,%20alternate%20version.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function characterBySamuelSmilesChapters(): Chapter[] {
  const bookId = 'character-by-samuel-smiles'
  const items: Array<[string, string]> = [
    [
      "Ch 1a — Influence of Character",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%201a%20-%20Influence%20of%20Character.mp3",
    ],
    [
      "Ch 1b — Influence of Character, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%201b%20-%20Influence%20of%20Character,%20cont.mp3",
    ],
    [
      "Ch 1c — Influence of Character, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%201c%20-%20Influence%20of%20Character,%20cont.mp3",
    ],
    [
      "Ch 1d — Influence of Character, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%201d%20-%20Influence%20of%20Character,%20cont.mp3",
    ],
    [
      "Ch 2a — Home Power",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%202a%20-%20Home%20Power.mp3",
    ],
    [
      "Ch 2b — Home Power, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%202b%20-%20Home%20Power,%20cont.mp3",
    ],
    [
      "Ch 2c — Home Power, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%202c%20-%20Home%20Power,%20cont.mp3",
    ],
    [
      "Ch 2d — Home Power, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%202d%20-%20Home%20Power,%20cont.mp3",
    ],
    [
      "Ch 3a — Companionship and Examples",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%203a%20-%20Companionship%20and%20Examples.mp3",
    ],
    [
      "Ch 3b — Companionship and Examples, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%203b%20-%20Companionship%20and%20Examples,%20cont.mp3",
    ],
    [
      "Ch 3c — Companionship and Examples, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%203c%20-%20Companionship%20and%20Examples,%20cont.mp3",
    ],
    [
      "Ch 4a — Work",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%204a%20-%20Work.mp3",
    ],
    [
      "Ch 4b — Work, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%204b%20-%20Work,%20cont.mp3",
    ],
    [
      "Ch 4c — Work, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%204c%20-%20Work,%20cont.mp3",
    ],
    [
      "Ch 4d — Work, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%204d%20-%20Work,%20cont.mp3",
    ],
    [
      "Ch 5a — Courage",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%205a%20-%20Courage.mp3",
    ],
    [
      "Ch 5b — Courage, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%205b%20-%20Courage,%20cont.mp3",
    ],
    [
      "Ch 5c — Courage, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%205c%20-%20Courage,%20cont.mp3",
    ],
    [
      "Ch 5d — Courage, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%205d%20-%20Courage,%20cont.mp3",
    ],
    [
      "Ch 6a — Self-Control",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%206a%20-%20Self-Control.mp3",
    ],
    [
      "Ch 6b — Self-Control, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%206b%20-%20Self-Control,%20cont.mp3",
    ],
    [
      "Ch 6c — Self-Control, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%206c%20-%20Self-Control,%20cont.mp3",
    ],
    [
      "Ch 6d — Self-Control, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%206d%20-%20Self-Control,%20cont.mp3",
    ],
    [
      "Ch 7a — Duty—Truthfulness",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%207a%20-%20Duty--Truthfulness.mp3",
    ],
    [
      "Ch 7b — Duty—Truthfulness, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%207b%20-%20Duty--Truthfulness,%20cont.mp3",
    ],
    [
      "Ch 7c — Duty—Truthfulness, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%207c%20-%20Duty--Truthfulness,%20cont.mp3",
    ],
    [
      "Ch 7d — Duty—Truthfulness, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%207d%20-%20Duty--Truthfulness,%20cont.mp3",
    ],
    [
      "Ch 8a — Temper",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%208a%20-%20Temper.mp3",
    ],
    [
      "Ch 8b — Temper, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%208b%20-%20Temper,%20cont.mp3",
    ],
    [
      "Ch 9a — Manner—Art",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%209a%20-%20Manner--Art.mp3",
    ],
    [
      "Ch 9b — Manner—Art, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%209b%20-%20Manner--Art,%20cont.mp3",
    ],
    [
      "Ch 9c — Manner—Art, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%209c%20-%20Manner--Art,%20cont.mp3",
    ],
    [
      "Ch 9d — Manner—Art, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%209d%20-%20Manner--Art,%20cont.mp3",
    ],
    [
      "Ch 10a — Companionship of Books",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2010a%20-%20Companionship%20of%20Books.mp3",
    ],
    [
      "Ch 10b — Companionship of Books, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2010b%20-%20Companionship%20of%20Books,%20cont.mp3",
    ],
    [
      "Ch 10c — Companionship of Books, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2010c%20-%20Companionship%20of%20Books,%20cont.mp3",
    ],
    [
      "Ch 10d — Companionship of Books, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2010d%20-%20Companionship%20of%20Books,%20cont.mp3",
    ],
    [
      "Ch 11a — Companionship in Marriage",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2011a%20-%20Companionship%20in%20Marriage.mp3",
    ],
    [
      "Ch 11b — Companionship in Marriage, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2011b%20-%20Companionship%20in%20Marriage,%20cont.mp3",
    ],
    [
      "Ch 11c — Companionship in Marriage, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2011c%20-%20Companionship%20in%20Marriage,%20cont.mp3",
    ],
    [
      "Ch 11d — Companionship in Marriage, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2011d%20-%20Companionship%20in%20Marriage,%20cont.mp3",
    ],
    [
      "Ch 11e — Companionship in Marriage, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch%2011e%20-%20Companionship%20in%20Marriage,%20cont.mp3",
    ],
    [
      "Ch 12a — The Discipline of Experience",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch12a%20-%20The%20Discipline%20of%20Experience.mp3",
    ],
    [
      "Ch 12b — The Discipline of Experience, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch12b%20-%20The%20Discipline%20of%20Experience,%20cont.mp3",
    ],
    [
      "Ch 12c — The Discipline of Experience, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch12c%20-%20The%20Discipline%20of%20Experience,%20cont.mp3",
    ],
    [
      "Ch 12d — The Discipline of Experience, cont.",
      "https://audiobooks11.b-cdn.net/28dccc37431bb4388dec485ecf65789d/Ch12d%20-%20The%20Discipline%20of%20Experience,%20cont.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function briefGrammarPortugueseChapters(): Chapter[] {
  const bookId = 'brief-grammar-of-the-portuguese'
  const items: Array<[string, string]> = [
    [
      "Preface",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/00%20-%20Preface.mp3",
    ],
    [
      "Sounds and Accents",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/01%20-%20Sounds%20and%20Accents.mp3",
    ],
    [
      "Articles",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/02%20-%20Articles.mp3",
    ],
    [
      "Nouns",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/03%20-%20Nouns.mp3",
    ],
    [
      "Adjectives",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/04%20-%20Adjectives.mp3",
    ],
    [
      "Numerals",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/05%20-%20Numerals.mp3",
    ],
    [
      "Pronouns",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/06%20-%20Pronouns.mp3",
    ],
    [
      "Verbs, part 1",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/07%20-%20Verbs,%20part%201.mp3",
    ],
    [
      "Verbs part 2",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/08%20-%20Verbs%20part%202.mp3",
    ],
    [
      "Verbs, part 3",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/09%20-%20Verbs,%20part%203.mp3",
    ],
    [
      "The Indeclinables",
      "https://audiobooks11.b-cdn.net/2b3e4cace6c0d51ab832d0f7f0aa19ee/10%20-%20The%20Indeclinables.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function shakespearesSonnetsChapters(): Chapter[] {
  const bookId = 'shakespeares-sonnets'
  const items: Array<[string, string]> = [
    [
      "Sonnets 1-10",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%201-10.mp3",
    ],
    [
      "Sonnets 11-20",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2011-20.mp3",
    ],
    [
      "Sonnets 21-30",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2021-30.mp3",
    ],
    [
      "Sonnets 31-40",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2031-40.mp3",
    ],
    [
      "Sonnets 41-50",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2041-50.mp3",
    ],
    [
      "Sonnets 51-60",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2051-60.mp3",
    ],
    [
      "Sonnets 61-70",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2061-70.mp3",
    ],
    [
      "Sonnets 71-80",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2071-80.mp3",
    ],
    [
      "Sonnets 81-90",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2081-90.mp3",
    ],
    [
      "Sonnets 91-100",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%2091-100.mp3",
    ],
    [
      "Sonnets 101-110",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%20101-110.mp3",
    ],
    [
      "Sonnets 111-120",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%20111-120.mp3",
    ],
    [
      "Sonnets 121-130",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%20121-130.mp3",
    ],
    [
      "Sonnets 131-140",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%20131-140.mp3",
    ],
    [
      "Sonnets 141-154",
      "https://audiobooks11.b-cdn.net/2bfac948288d80bea6d2f2ac221e65d9/Sonnets%20141-154.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function emmaVersion2Chapters(): Chapter[] {
  const bookId = 'emma'
  const items: Array<[string, string]> = [
    [
      "Volume 1, Chapter 01",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2001.mp3",
    ],
    [
      "Volume 1, Chapter 02",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2002.mp3",
    ],
    [
      "Volume 1, Chapter 03",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2003.mp3",
    ],
    [
      "Volume 1, Chapter 04",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2004.mp3",
    ],
    [
      "Volume 1, Chapter 05",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2005.mp3",
    ],
    [
      "Volume 1, Chapter 06",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2006.mp3",
    ],
    [
      "Volume 1, Chapter 07",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2007.mp3",
    ],
    [
      "Volume 1, Chapter 08",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2008.mp3",
    ],
    [
      "Volume 1, Chapter 09",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2009.mp3",
    ],
    [
      "Volume 1, Chapter 10",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2010.mp3",
    ],
    [
      "Volume 1, Chapter 11",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2011.mp3",
    ],
    [
      "Volume 1, Chapter 12",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2012.mp3",
    ],
    [
      "Volume 1, Chapter 13",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2013.mp3",
    ],
    [
      "Volume 1, Chapter 14",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2014.mp3",
    ],
    [
      "Volume 1, Chapter 15",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2015.mp3",
    ],
    [
      "Volume 1, Chapter 16",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2016.mp3",
    ],
    [
      "Volume 1, Chapter 17",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2017.mp3",
    ],
    [
      "Volume 1, Chapter 18",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%201,%20Chapter%2018.mp3",
    ],
    [
      "Volume 2, Chapter 01",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2001.mp3",
    ],
    [
      "Volume 2, Chapter 02",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2002.mp3",
    ],
    [
      "Volume 2, Chapter 03",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2003.mp3",
    ],
    [
      "Volume 2, Chapter 04",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2004.mp3",
    ],
    [
      "Volume 2, Chapter 05",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2005.mp3",
    ],
    [
      "Volume 2, Chapter 06",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2006.mp3",
    ],
    [
      "Volume 2, Chapter 07",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2007.mp3",
    ],
    [
      "Volume 2, Chapter 08",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2008.mp3",
    ],
    [
      "Volume 2, Chapter 09",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2009.mp3",
    ],
    [
      "Volume 2, Chapter 10",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2010.mp3",
    ],
    [
      "Volume 2, Chapter 11",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2011.mp3",
    ],
    [
      "Volume 2, Chapter 12",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2012.mp3",
    ],
    [
      "Volume 2, Chapter 13",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2013.mp3",
    ],
    [
      "Volume 2, Chapter 14",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2014.mp3",
    ],
    [
      "Volume 2, Chapter 15",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2015.mp3",
    ],
    [
      "Volume 2, Chapter 16",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2016.mp3",
    ],
    [
      "Volume 2, Chapter 17",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2017.mp3",
    ],
    [
      "Volume 2, Chapter 18",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%202,%20Chapter%2018.mp3",
    ],
    [
      "Volume 3, Chapter 01",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2001.mp3",
    ],
    [
      "Volume 3, Chapter 02",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2002.mp3",
    ],
    [
      "Volume 3, Chapter 03",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2003.mp3",
    ],
    [
      "Volume 3, Chapter 04",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2004.mp3",
    ],
    [
      "Volume 3, Chapter 05",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2005.mp3",
    ],
    [
      "Volume 3, Chapter 06",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2006.mp3",
    ],
    [
      "Volume 3, Chapter 07",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2007.mp3",
    ],
    [
      "Volume 3, Chapter 08",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2008.mp3",
    ],
    [
      "Volume 3, Chapter 09",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2009.mp3",
    ],
    [
      "Volume 3, Chapter 10",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2010.mp3",
    ],
    [
      "Volume 3, Chapter 11",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2011.mp3",
    ],
    [
      "Volume 3, Chapter 12",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2012.mp3",
    ],
    [
      "Volume 3, Chapter 13",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2013.mp3",
    ],
    [
      "Volume 3, Chapter 14",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2014.mp3",
    ],
    [
      "Volume 3, Chapter 15",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2015.mp3",
    ],
    [
      "Volume 3, Chapter 16",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2016.mp3",
    ],
    [
      "Volume 3, Chapter 17",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2017.mp3",
    ],
    [
      "Volume 3, Chapter 18",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2018.mp3",
    ],
    [
      "Volume 3, Chapter 19",
      "https://audiobooks11.b-cdn.net/2c8d5ae8dede15afaa5cebed81a7dd5e/Volume%203,%20Chapter%2019.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function greatGatsbyChapters(): Chapter[] {
  const bookId = 'the-great-gatsby'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/2cd141b89146b8066065b1817e874f33/Chapter%209.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function augustusCaesarChapters(): Chapter[] {
  const bookId = 'augustus-caesar'
  const items: Array<[string, string]> = [
    [
      "Preface",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Preface.mp3",
    ],
    [
      "Introduction",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Introduction.mp3",
    ],
    [
      "Chapter I",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20I.mp3",
    ],
    [
      "Chapter II",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20II.mp3",
    ],
    [
      "Chapter III",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20III.mp3",
    ],
    [
      "Chapter IV",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20IV.mp3",
    ],
    [
      "Chapter V",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20V.mp3",
    ],
    [
      "Chapter VI",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20VI.mp3",
    ],
    [
      "Chapter VII",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20VII.mp3",
    ],
    [
      "Chapter VIII",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20VIII.mp3",
    ],
    [
      "Chapter IX",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20IX.mp3",
    ],
    [
      "Chapter X",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20X.mp3",
    ],
    [
      "Chapter XI",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XI.mp3",
    ],
    [
      "Chapter XII",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XII.mp3",
    ],
    [
      "Chapter XIII",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XIII.mp3",
    ],
    [
      "Chapter XIV",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XIV.mp3",
    ],
    [
      "Chapter XV",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XV.mp3",
    ],
    [
      "Chapter XVI",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XVI.mp3",
    ],
    [
      "Chapter XVII",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XVII.mp3",
    ],
    [
      "Chapter XVIII",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XVIII.mp3",
    ],
    [
      "Chapter XIX",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XIX.mp3",
    ],
    [
      "Chapter XX",
      "https://audiobooks11.b-cdn.net/2ead318cbd5e33368c202923995b8dbb/Chapter%20XX.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function hpLovecraftChapters(): Chapter[] {
  const bookId = 'hp-lovecraft'
  const items: Array<[string, string]> = [
    [
      "The Alchemist",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/1%20The%20Alchemist.mp3",
    ],
    [
      "The Beast In Cave",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/2%20The%20Beast%20In%20Cave.mp3",
    ],
    [
      "Beyond Wall of Sleep",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/3%20Beyond%20Wall%20of%20Sleep.mp3",
    ],
    [
      "The Cats of Ulthar",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/4%20The%20Cats%20of%20Ulthar.mp3",
    ],
    [
      "Celephais",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/5%20Celephais.mp3",
    ],
    [
      "The Crawling Chaos",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/6%20The%20Crawling%20Chaos.mp3",
    ],
    [
      "Dagon",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/7%20Dagon.mp3",
    ],
    [
      "The Doom That Came to Sarnath",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/8%20Doom%20That%20Came%20to%20Sarnath,%20The.mp3",
    ],
    [
      "Ex Oblivione",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/9%20Ex%20Oblivione.mp3",
    ],
    [
      "Facts Concerning Late Arthur Jermyn and His Family...",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/10%20Facts%20Concerning%20Late%20Arthur%20Jermyn%20and%20His%20Fa....mp3",
    ],
    [
      "Herbert West: Reanimator, Part A",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/11%20Herbert%20West_%20Reanimator,%20Part%20A.mp3",
    ],
    [
      "Herbert West: Reanimator, Part B",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/12%20Herbert%20West_%20Reanimator,%20Part%20B.mp3",
    ],
    [
      "Memory",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/13%20Memory.mp3",
    ],
    [
      "The Music of Erich Zann",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/14%20The%20Music%20of%20Erich%20Zann.mp3",
    ],
    [
      "The Nameless City",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/15%20The%20Nameless%20City.mp3",
    ],
    [
      "Nyarlathotep",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/16%20Nyarlathotep.mp3",
    ],
    [
      "The Picture in House",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/17%20The%20Picture%20in%20House.mp3",
    ],
    [
      "Polaris",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/18%20Polaris.mp3",
    ],
    [
      "A Reminiscence Of Dr. Samuel Johnson",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/19%20A%20Reminiscence%20Of%20Dr.%20Samuel%20Johnson.mp3",
    ],
    [
      "The Statement of Randolph Carter",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/20%20The%20Statement%20of%20Randolph%20Carter.mp3",
    ],
    [
      "The Street",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/21%20The%20Street.mp3",
    ],
    [
      "The Terrible Old Man",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/22%20The%20Terrible%20Old%20Man.mp3",
    ],
    [
      "The Tomb",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/23%20The%20Tomb.mp3",
    ],
    [
      "The Tree",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/24%20The%20Tree.mp3",
    ],
    [
      "The White Ship",
      "https://audiobooks11.b-cdn.net/3087347e453f9d040015c88982827f8c/25%20The%20White%20Ship.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function ourMrWrennChapters(): Chapter[] {
  const bookId = 'our-mr-wrenn'
  const items: Array<[string, string]> = [
    [
      "Chap. 01 — MR. WRENN IS LONELY",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2001,%20MR.%20WRENN%20IS%20LONELY.mp3",
    ],
    [
      "Chap. 02 — HE WALKS WITH MISS THERESA",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2002,%20HE%20WALKS%20WITH%20MISS%20THERESA.mp3",
    ],
    [
      "Chap. 03 — HE STARTS FOR THE LAND OF ELSEWHERE",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2003,%20HE%20STARTS%20FOR%20THE%20LAND%20OF%20ELSEWHERE.mp3",
    ],
    [
      "Chap. 04 — HE BECOMES THE GREAT LITTLE BILL...",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2004,%20HE%20BECOMES%20THE%20GREAT%20LITTLE%20BILL%20....mp3",
    ],
    [
      "Chap. 05 — HE FINDS MUCH QUAINT ENGLISH FLAVOR",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2005,%20HE%20FINDS%20MUCH%20QUAINT%20ENGLISH%20FLAVOR.mp3",
    ],
    [
      "Chap. 06 — HE IS AN ORPHAN",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2006,%20HE%20IS%20AN%20ORPHAN.mp3",
    ],
    [
      "Chap. 07 — HE MEETS A TEMPERAMENT",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2007,%20HE%20MEETS%20A%20TEMPERAMENT.mp3",
    ],
    [
      "Chap. 08 — HE TIFFINS",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2008,%20HE%20TIFFINS.mp3",
    ],
    [
      "Chap. 09 — HE ENCOUNTERS THE INTELLECTUALS",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2009,%20HE%20ENCOUNTERS%20THE%20INTELLECTUALS.mp3",
    ],
    [
      "Chap. 10 — HE GOES GIPSYING",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2010,%20HE%20GOES%20GIPSYING.mp3",
    ],
    [
      "Chap. 11 — HE BUYS AN ORANGE TIE",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2011,%20HE%20BUYS%20AN%20ORANGE%20TIE.mp3",
    ],
    [
      "Chap. 12 — HE DISCOVERS AMERICA",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2012,%20HE%20DISCOVERS%20AMERICA.mp3",
    ],
    [
      "Chap. 13 — HE IS 'OUR MR. WRENN'",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2013,%20HE%20IS%20'OUR%20MR.%20WRENN'.mp3",
    ],
    [
      "Chap. 14 — HE ENTERS SOCIETY",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2014,%20HE%20ENTERS%20SOCIETY.mp3",
    ],
    [
      "Chap. 15 — HE STUDIES FIVE HUNDRED, SAVOIUR FAIR...",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2015,%20HE%20STUDIES%20FIVE%20HUNDRED,%20SAVOIUR%20FAIR....mp3",
    ],
    [
      "Chap. 16 — HE BECOMES MILDLY RELIGIOUS AND H...",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2016,%20HE%20BECOMES%20MILDLY%20RELIGIOUS%20AND%20H....mp3",
    ],
    [
      "Chap. 17 — HE IS BLOWN BY THE WHIRLWIND",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2017,%20HE%20IS%20BLOWN%20BY%20THE%20WHIRLWIND.mp3",
    ],
    [
      "Chap. 18 — AND FOLLOWS A WANDERING FLAME THR...",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2018,%20AND%20FOLLOWS%20A%20WANDERING%20FLAME%20THR....mp3",
    ],
    [
      "Chap. 19 — TO A HAPPY SHORE",
      "https://audiobooks11.b-cdn.net/30e6511507eaa8c599e37fffa1c1614f/Chap.%2019,%20TO%20A%20HAPPY%20SHORE.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function moonMetalChapters(): Chapter[] {
  const bookId = 'moon-metal'
  const items: Array<[string, string]> = [
    [
      "South Polar Gold",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/1%20South%20Polar%20Gold.mp3",
    ],
    [
      "The Magician of Science",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/2%20The%20Magician%20of%20Science.mp3",
    ],
    [
      "The Grand Teton Mine",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/3%20The%20Grand%20Teton%20Mine.mp3",
    ],
    [
      "The Wealth of the World",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/4%20The%20Wealth%20of%20the%20World.mp3",
    ],
    [
      "Wonders of the New Metal",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/5%20Wonders%20of%20the%20New%20Metal.mp3",
    ],
    [
      "A Strange Discovery",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/6%20A%20Strange%20Discovery.mp3",
    ],
    [
      "A Mystery Indeed!",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/7%20A%20Mystery%20Indeed!.mp3",
    ],
    [
      "More of Dr. Syx's Magic",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/8%20More%20of%20Dr.%20Syx's%20Magic.mp3",
    ],
    [
      "The Detective of Science",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/9%20The%20Detective%20of%20Science.mp3",
    ],
    [
      "The Top of the Grand Teton",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/10%20The%20Top%20of%20the%20Grand%20Teton.mp3",
    ],
    [
      "Strange Fate of a Kite",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/11%20Strange%20Fate%20of%20a%20Kite.mp3",
    ],
    [
      "Better Than Alchemy",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/12%20Better%20Than%20Alchemy.mp3",
    ],
    [
      "The Looting of the Moon",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/13%20The%20Looting%20of%20the%20Moon.mp3",
    ],
    [
      "The Last of Dr. Syx",
      "https://audiobooks11.b-cdn.net/320df5efc89b95a33fe5aca077296fce/14%20The%20Last%20of%20Dr.%20Syx.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function theIdiotChapters(): Chapter[] {
  const bookId = 'the-idiot'
  const items: Array<[string, string]> = [
    [
      "Part I, Chapter 1",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/01%20-%20Part%20I,%20Chapter%201.mp3",
    ],
    [
      "Part I, Chapter 2",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/02%20-%20Part%20I,%20Chapter%202.mp3",
    ],
    [
      "Part I, Chapter 3",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/03%20-%20Part%20I,%20Chapter%203.mp3",
    ],
    [
      "Part I, Chapter 4",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/04%20-%20Part%20I,%20Chapter%204.mp3",
    ],
    [
      "Part I, Chapter 5",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/05%20-%20Part%20I,%20Chapter%205.mp3",
    ],
    [
      "Part I, Chapter 6",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/06%20-%20Part%20I,%20Chapter%206.mp3",
    ],
    [
      "Part I, Chapter 7",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/07%20-%20Part%20I,%20Chapter%207.mp3",
    ],
    [
      "Part I, Chapter 8",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/08%20-%20Part%20I,%20Chapter%208.mp3",
    ],
    [
      "Part I, Chapter 9",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/09%20-%20Part%20I,%20Chapter%209.mp3",
    ],
    [
      "Part I, Chapter 9 (cont.)",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/10%20-%20Part%20I,%20Chapter%209.mp3",
    ],
    [
      "Part I, Chapter 11",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/11%20-%20Part%20I,%20Chapter%2011.mp3",
    ],
    [
      "Part I, Chapter 12",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/12%20-%20Part%20I,%20Chapter%2012.mp3",
    ],
    [
      "Part I, Chapter 13",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/13%20-%20Part%20I,%20Chapter%2013.mp3",
    ],
    [
      "Part I, Chapter 14",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/14%20-%20Part%20I,%20Chapter%2014.mp3",
    ],
    [
      "Part I, Chapter 15",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/15%20-%20Part%20I,%20Chapter%2015.mp3",
    ],
    [
      "Part I, Chapter 16",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/16%20-%20Part%20I,%20Chapter%2016.mp3",
    ],
    [
      "Part II, Chapter 1",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/17%20-%20Part%20II,%20Chapter%201.mp3",
    ],
    [
      "Part II, Chapter 2",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/18%20-%20Part%20II,%20Chapter%202.mp3",
    ],
    [
      "Part II, Chapter XIX",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/19%20-%20Part%20II,%20Chapter%20XIX.mp3",
    ],
    [
      "Part II, Chapter 4",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/20%20-%20Part%20II,%20Chapter%204.mp3",
    ],
    [
      "Part II, Chapter 5",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/21%20-%20Part%20II,%20Chapter%205.mp3",
    ],
    [
      "Part II, Chapter 6",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/22%20-%20Part%20II,%20Chapter%206.mp3",
    ],
    [
      "Part II, Chapter 7",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/23%20-%20Part%20II,%20Chapter%207.mp3",
    ],
    [
      "Part II, Chapter 8",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/24%20-%20Part%20II,%20Chapter%208.mp3",
    ],
    [
      "Part II, Chapter 9",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/25%20-%20Part%20II,%20Chapter%209.mp3",
    ],
    [
      "Part II, Chapter 10",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/26%20-%20Part%20II,%20Chapter%2010.mp3",
    ],
    [
      "Part II, Chapter 11",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/27%20-%20Part%20II,%20Chapter%2011.mp3",
    ],
    [
      "Part II, Chapter 12",
      "https://audiobooks11.b-cdn.net/33055ecff83c098e5411bd8fc498bb5f/28%20-%20Part%20II,%20Chapter%2012.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function prideAndPrejudiceChapters(): Chapter[] {
  const bookId = 'pride-and-prejudice'
  const items: Array<[string, string]> = [
    [
      "Chapters 1-3",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%201-3.mp3",
    ],
    [
      "Chapters 4-5",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%204-5.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%209.mp3",
    ],
    [
      "Chapters 10-11",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2010-11.mp3",
    ],
    [
      "Chapters 12-13",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2012-13.mp3",
    ],
    [
      "Chapters 14-15",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2014-15.mp3",
    ],
    [
      "Chapters 16-17",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2016-17.mp3",
    ],
    [
      "Chapters 18-19",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2018-19.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2020.mp3",
    ],
    [
      "Chapters 21-22",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2021-22.mp3",
    ],
    [
      "Chapters 23-25",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2023-25.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2027.mp3",
    ],
    [
      "Chapters 28-29",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2028-29.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2031.mp3",
    ],
    [
      "Chapters 32-33",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2032-33.mp3",
    ],
    [
      "Chapters 34-35",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2034-35.mp3",
    ],
    [
      "Chapters 36-37",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2036-37.mp3",
    ],
    [
      "Chapters 38-39",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2038-39.mp3",
    ],
    [
      "Chapters 40-41",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2040-41.mp3",
    ],
    [
      "Chapters 42-43",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2042-43.mp3",
    ],
    [
      "Chapters 44-45",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2044-45.mp3",
    ],
    [
      "Chapter 46",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2046.mp3",
    ],
    [
      "Chapters 47-48",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2047-48.mp3",
    ],
    [
      "Chapter 49",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2049.mp3",
    ],
    [
      "Chapters 50-51",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2050-51.mp3",
    ],
    [
      "Chapters 52-53",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2052-53.mp3",
    ],
    [
      "Chapter 54",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2054.mp3",
    ],
    [
      "Chapter 55",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2055.mp3",
    ],
    [
      "Chapters 56-57",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2056-57.mp3",
    ],
    [
      "Chapter 58",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2058.mp3",
    ],
    [
      "Chapter 59",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapter%2059.mp3",
    ],
    [
      "Chapters 60-61",
      "https://audiobooks11.b-cdn.net/3374b9a526f17c1ae6415415e65dc708/Chapters%2060-61.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function returnOfSherlockHolmesChapters(): Chapter[] {
  const bookId = 'return-of-sherlock-holmes'
  const items: Array<[string, string]> = [
    [
      "The Empty House",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Empty%20House.mp3",
    ],
    [
      "The Norwood Builder",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Norwood%20Builder.mp3",
    ],
    [
      "The Dancing Men",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Dancing%20Men.mp3",
    ],
    [
      "The Solitary Cyclist",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Solitary%20Cyclist.mp3",
    ],
    [
      "The Priory School",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Priory%20School.mp3",
    ],
    [
      "Black Peter",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/Black%20Peter.mp3",
    ],
    [
      "Charles Augustus Milverton",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/Charles%20Augustus%20Milverton.mp3",
    ],
    [
      "The Six Napoleons",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Six%20Napoleons.mp3",
    ],
    [
      "The Three Students",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Three%20Students.mp3",
    ],
    [
      "The Golden Pince-Nez",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Golden%20Pince-Nez.mp3",
    ],
    [
      "The Missing Three-Quarter",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Missing%20Three-Quarter.mp3",
    ],
    [
      "The Abbey Grange",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Abbey%20Grange.mp3",
    ],
    [
      "The Second Stain",
      "https://audiobooks11.b-cdn.net/338209b6dbfb1256df13c1e4fa218d3f/The%20Second%20Stain.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function lornaDooneChapters(): Chapter[] {
  const bookId = 'lorna-doone'
  const items: Array<[string, string]> = [
    [
      "Preface",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/00%20-%20Preface.mp3",
    ],
    [
      "Elements Of Education",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/01%20-%20Elements%20Of%20Education.mp3",
    ],
    [
      "An Important Item",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/02%20-%20An%20Important%20Item.mp3",
    ],
    [
      "The Warpath Of The Doones",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/03%20-%20The%20Warpath%20Of%20The%20Doones.mp3",
    ],
    [
      "A Very Rash Visit",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/04%20-%20A%20Very%20Rash%20Visit.mp3",
    ],
    [
      "An Illegal Settlement",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/05%20-%20An%20Illegal%20Settlement.mp3",
    ],
    [
      "Necessary Practice",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/06%20-%20Necessary%20Practice.mp3",
    ],
    [
      "Hard It Is To Climb",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/07%20-%20Hard%20It%20Is%20To%20Climb.mp3",
    ],
    [
      "A Boy And A Girl",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/08%20-%20A%20Boy%20And%20A%20Girl.mp3",
    ],
    [
      "There Is No Place Like Home",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/09%20-%20There%20Is%20No%20Place%20Like%20Home.mp3",
    ],
    [
      "A Brave Rescue And A Rough Ride",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/10%20-%20A%20Brave%20Rescue%20And%20A%20Rough%20Ride.mp3",
    ],
    [
      "Tom Deserves His Supper",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/11%20-%20Tom%20Deserves%20His%20Supper.mp3",
    ],
    [
      "A Man Justly Popular",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/12%20-%20A%20Man%20Justly%20Popular.mp3",
    ],
    [
      "Master Huckaback Comes In",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/13%20-%20Master%20Huckaback%20Comes%20In.mp3",
    ],
    [
      "A Motion Which Ends In A Mull",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/14%20-%20A%20Motion%20Which%20Ends%20In%20A%20Mull.mp3",
    ],
    [
      "Master Huckaback Fails Of Warrant",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/15%20-%20Master%20Huckaback%20Fails%20Of%20Warrant.mp3",
    ],
    [
      "Lorna Grows Formidable",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/16%20-%20Lorna%20Grows%20Formidable.mp3",
    ],
    [
      "John Is Clearly Bewitched",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/17%20-%20John%20Is%20Clearly%20Bewitched.mp3",
    ],
    [
      "Witchery Leads To Witchcraft",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/18%20-%20Witchery%20Leads%20To%20Witchcraft.mp3",
    ],
    [
      "Another Dangerous Interview",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/19%20-%20Another%20Dangerous%20Interview.mp3",
    ],
    [
      "Lorna Begins Her Story",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/20%20-%20Lorna%20Begins%20Her%20Story.mp3",
    ],
    [
      "Lorna Ends Her Story",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/21%20-%20Lorna%20Ends%20Her%20Story.mp3",
    ],
    [
      "A Long Spring Month",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/22%20-%20A%20Long%20Spring%20Month.mp3",
    ],
    [
      "A Royal Invitation",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/23%20-%20A%20Royal%20Invitation.mp3",
    ],
    [
      "A Safe Pass For King's Messenger",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/24%20-%20A%20Safe%20Pass%20For%20King's%20Messenger.mp3",
    ],
    [
      "A Great Man Attends To Business",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/25%20-%20A%20Great%20Man%20Attends%20To%20Business.mp3",
    ],
    [
      "John Is Drained And Cast Aside",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/26%20-%20John%20Is%20Drained%20And%20Cast%20Aside.mp3",
    ],
    [
      "Home Again At Last",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/27%20-%20Home%20Again%20At%20Last.mp3",
    ],
    [
      "John Has Hope Of Lorna",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/28%20-%20John%20Has%20Hope%20Of%20Lorna.mp3",
    ],
    [
      "Reaping Leads To Revelling",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/29%20-%20Reaping%20Leads%20To%20Revelling.mp3",
    ],
    [
      "Annie Gets The Best Of It",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/30%20-%20Annie%20Gets%20The%20Best%20Of%20It.mp3",
    ],
    [
      "John Fry's Errand",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/31%20-%20John%20Fry's%20Errand.mp3",
    ],
    [
      "Feeding Of The Pigs",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/32%20-%20Feeding%20Of%20The%20Pigs.mp3",
    ],
    [
      "An Early Morning Calling",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/33%20-%20An%20Early%20Morning%20Calling.mp3",
    ],
    [
      "Two Negatives Make An Affirmative",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/34%20-%20Two%20Negatives%20Make%20An%20Affirmative.mp3",
    ],
    [
      "Ruth Is Not Like Lorna",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/35%20-%20Ruth%20Is%20Not%20Like%20Lorna.mp3",
    ],
    [
      "John Returns To Business",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/36%20-%20John%20Returns%20To%20Business.mp3",
    ],
    [
      "A Very Desperate Venture",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/37%20-%20A%20Very%20Desperate%20Venture.mp3",
    ],
    [
      "A Good Turn For Jeremy",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/38%20-%20A%20Good%20Turn%20For%20Jeremy.mp3",
    ],
    [
      "A Troubled State And A Foolish Joke",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/39%20-%20A%20Troubled%20State%20And%20A%20Foolish%20Joke.mp3",
    ],
    [
      "Two Fools Together",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/40%20-%20Two%20Fools%20Together.mp3",
    ],
    [
      "Cold Comfort",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/41%20-%20Cold%20Comfort.mp3",
    ],
    [
      "The Great Winter",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/42%20-%20The%20Great%20Winter.mp3",
    ],
    [
      "Not Too Soon",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/43%20-%20Not%20Too%20Soon.mp3",
    ],
    [
      "Brought Home At Last",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/44%20-%20Brought%20Home%20At%20Last.mp3",
    ],
    [
      "A Change Long Needed",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/45%20-%20A%20Change%20Long%20Needed.mp3",
    ],
    [
      "Squire Faggus Makes Some Lucky Hits",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/46%20-%20Squire%20Faggus%20Makes%20Some%20Lucky%20Hits.mp3",
    ],
    [
      "Jeremy In Danger",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/47%20-%20Jeremy%20In%20Danger.mp3",
    ],
    [
      "Every Man Must Defend Himself",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/48%20-%20Every%20Man%20Must%20Defend%20Himself.mp3",
    ],
    [
      "Maiden Sentinels Are Best",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/49%20-%20Maiden%20Sentinels%20Are%20Best.mp3",
    ],
    [
      "A Merry Meeting A Sad One",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/50%20-%20A%20Merry%20Meeting%20A%20Sad%20One.mp3",
    ],
    [
      "A Visit From The Counsellor",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/51%20-%20A%20Visit%20From%20The%20Counsellor.mp3",
    ],
    [
      "The Way To Make The Cream Rise",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/52%20-%20The%20Way%20To%20Make%20The%20Cream%20Rise.mp3",
    ],
    [
      "Jeremy Finds Out Something",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/53%20-%20Jeremy%20Finds%20Out%20Something.mp3",
    ],
    [
      "Mutual Discomfiture",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/54%20-%20Mutual%20Discomfiture.mp3",
    ],
    [
      "Getting Into Chancery",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/55%20-%20Getting%20Into%20Chancery.mp3",
    ],
    [
      "John Becomes Too Popular",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/56%20-%20John%20Becomes%20Too%20Popular.mp3",
    ],
    [
      "Lorna Knows Her Nurse",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/57%20-%20Lorna%20Knows%20Her%20Nurse.mp3",
    ],
    [
      "Master Huckaback's Secret",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/58%20-%20Master%20Huckaback's%20Secret.mp3",
    ],
    [
      "Lorna Gone Away",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/59%20-%20Lorna%20Gone%20Away.mp3",
    ],
    [
      "Annie Luckier Than John",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/60%20-%20Annie%20Luckier%20Than%20John.mp3",
    ],
    [
      "Therefore He Seeks Comfort",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/61%20-%20Therefore%20He%20Seeks%20Comfort.mp3",
    ],
    [
      "The King Must Not Be Prayed For",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/62%20-%20The%20King%20Must%20Not%20Be%20Prayed%20For.mp3",
    ],
    [
      "John Is Worsted By The Women",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/63%20-%20John%20Is%20Worsted%20By%20The%20Women.mp3",
    ],
    [
      "Slaughter In The Marshes",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/64%20-%20Slaughter%20In%20The%20Marshes.mp3",
    ],
    [
      "Falling Among Lambs",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/65%20-%20Falling%20Among%20Lambs.mp3",
    ],
    [
      "Suitable Devotion",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/66%20-%20Suitable%20Devotion.mp3",
    ],
    [
      "Lorna Still Is Lorna",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/67%20-%20Lorna%20Still%20Is%20Lorna.mp3",
    ],
    [
      "John Is John No Longer",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/68%20-%20John%20Is%20John%20No%20Longer.mp3",
    ],
    [
      "Not To Be Put Up With",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/69%20-%20Not%20To%20Be%20Put%20Up%20With.mp3",
    ],
    [
      "Compelled to Volunteer",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/70%20-%20Compelled%20to%20Volunteer.mp3",
    ],
    [
      "A Long Account Settled",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/71%20-%20A%20Long%20Account%20Settled.mp3",
    ],
    [
      "The Counsellor And The Carver",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/72%20-%20The%20Counsellor%20And%20The%20Carver.mp3",
    ],
    [
      "How To Get Out Of Chancery",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/73%20-%20How%20To%20Get%20Out%20Of%20Chancery.mp3",
    ],
    [
      "Driven Beyond Endurance",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/74%20-%20Driven%20Beyond%20Endurance.mp3",
    ],
    [
      "Life And Lorna Come Again",
      "https://audiobooks11.b-cdn.net/3465efae0519a33e15a28273150ebace/75%20-%20Life%20And%20Lorna%20Come%20Again.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function huckleberryFinnChapters(): Chapter[] {
  const bookId = 'huckleberry-finn'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2038.mp3",
    ],
    [
      "Chapter 39",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2039.mp3",
    ],
    [
      "Chapter 40",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2040.mp3",
    ],
    [
      "Chapter 41",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2041.mp3",
    ],
    [
      "Chapter 42",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%2042.mp3",
    ],
    [
      "Chapter the Last",
      "https://audiobooks11.b-cdn.net/36b63f31102f6544dd34c1ede4815319/Chapter%20the%20Last.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function mansfieldParkChapters(): Chapter[] {
  const bookId = 'mansfield-park'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2038.mp3",
    ],
    [
      "Chapter 39",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2039.mp3",
    ],
    [
      "Chapter 40",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2040.mp3",
    ],
    [
      "Chapter 41",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2041.mp3",
    ],
    [
      "Chapter 42",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2042.mp3",
    ],
    [
      "Chapter 43",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2043.mp3",
    ],
    [
      "Chapter 44",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2044.mp3",
    ],
    [
      "Chapter 45",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2045.mp3",
    ],
    [
      "Chapter 46",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2046.mp3",
    ],
    [
      "Chapter 47",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2047.mp3",
    ],
    [
      "Chapter 48",
      "https://audiobooks11.b-cdn.net/3823d27ac8eae8a2c76447294ad9be0b/Chapter%2048.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function horrorStoryCollection001Chapters(): Chapter[] {
  const bookId = 'horror-story-collection-001'
  const items: Array<[string, string]> = [
    [
      "The Beast With Five Fingers",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/1%20The%20Beast%20With%20Five%20Fingers.mp3",
    ],
    [
      "Captain Murder",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/2%20Captain%20Murder.mp3",
    ],
    [
      "The Doom That Came To Sarnath",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/3%20The%20Doom%20That%20Came%20To%20Sarnath.mp3",
    ],
    [
      "A Dreadful Night",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/4%20A%20Dreadful%20Night.mp3",
    ],
    [
      "The Japanned Box",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/5%20The%20Japanned%20Box.mp3",
    ],
    [
      "The Mark of the Beast",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/6%20The%20Mark%20of%20the%20Beast.mp3",
    ],
    [
      "The Mother and the Dead Child",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/7%20The%20Mother%20and%20the%20Dead%20Child.mp3",
    ],
    [
      "Nyarlathotep",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/8%20Nyarlathotep.mp3",
    ],
    [
      "The Terrible Old Man",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/9%20The%20Terrible%20Old%20Man.mp3",
    ],
    [
      "The Tomb",
      "https://audiobooks11.b-cdn.net/39145763244c075a5773fb2879894ec0/10%20The%20Tomb.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function hamletChapters(): Chapter[] {
  const bookId = 'hamlet'
  const items: Array<[string, string]> = [
    [
      "Dramatis Personae",
      "https://audiobooks11.b-cdn.net/39bdb2b4df473aca7c665bf6a9afbbef/Dramatis%20Personae.mp3",
    ],
    [
      "Act 1",
      "https://audiobooks11.b-cdn.net/39bdb2b4df473aca7c665bf6a9afbbef/Act%201.mp3",
    ],
    [
      "Act 2",
      "https://audiobooks11.b-cdn.net/39bdb2b4df473aca7c665bf6a9afbbef/Act%202.mp3",
    ],
    [
      "Act 3",
      "https://audiobooks11.b-cdn.net/39bdb2b4df473aca7c665bf6a9afbbef/Act%203.mp3",
    ],
    [
      "Act 4",
      "https://audiobooks11.b-cdn.net/39bdb2b4df473aca7c665bf6a9afbbef/Act%204.mp3",
    ],
    [
      "Act 5",
      "https://audiobooks11.b-cdn.net/39bdb2b4df473aca7c665bf6a9afbbef/Act%205.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function charlieToTheRescueChapters(): Chapter[] {
  const bookId = 'charlie-to-the-rescue'
  const items: Array<[string, string]> = [
    [
      "Introduces Our Hero",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/1%20Introduces%20Our%20Hero.mp3",
    ],
    [
      "The Shipwreck",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/2%20The%20Shipwreck.mp3",
    ],
    [
      "'It's an Ill Wind that Blaws Naebody Guid.'",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/3%20'It's%20an%20Ill%20Wind%20that%20Blaws%20Naebody%20Guid.'.mp3",
    ],
    [
      "Drifting on the Rocks",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/4%20Drifting%20on%20the%20Rocks.mp3",
    ],
    [
      "All Things to All Men",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/5%20All%20Things%20to%20All%20Men.mp3",
    ],
    [
      "Disaster, Starvation, and Death",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/6%20Disaster,%20Starvation,%20and%20Death.mp3",
    ],
    [
      "Adrift on the Sea",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/7%20Adrift%20on%20the%20Sea.mp3",
    ],
    [
      "Ingratitude",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/8%20Ingratitude.mp3",
    ],
    [
      "Shank Reveals Something More of His Character",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/9%20Shank%20Reveals%20Something%20More%20of%20His%20Character.mp3",
    ],
    [
      "Home-Coming and Unexpected Surprises",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/10%20Home-Coming%20and%20Unexpected%20Surprises.mp3",
    ],
    [
      "Tells of Happy Meetings and Serious Consultations",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/11%20Tells%20of%20Happy%20Meetings%20and%20Serious%20Consultations.mp3",
    ],
    [
      "Changes the Scene Considerably!",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/12%20Changes%20the%20Scene%20Considerably!.mp3",
    ],
    [
      "Hunky Ben is Sorely Perplexed",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/13%20Hunky%20Ben%20is%20Sorely%20Perplexed.mp3",
    ],
    [
      "The Haunt of the Outlaws",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/14%20The%20Haunt%20of%20the%20Outlaws.mp3",
    ],
    [
      "Lost and Found",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/15%20Lost%20and%20Found.mp3",
    ],
    [
      "Friends and Foes—Plots and Counterplots—The Ranch i...",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/16%20Friends%20and%20Foes--Plots%20and%20Counterplots--The%20Ranch%20i....mp3",
    ],
    [
      "The Alarm and Preparation for Defence",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/17%20The%20Alarm%20and%20Preparation%20for%20Defence.mp3",
    ],
    [
      "Defence of the Ranch of Roaring Bull",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/18%20Defence%20of%20the%20Ranch%20of%20Roaring%20Bull.mp3",
    ],
    [
      "The Rescue and Its Consequences",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/19%20The%20Rescue%20and%20Its%20Consequences.mp3",
    ],
    [
      "Jake the Flint in Difficulties",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/20%20Jake%20the%20Flint%20in%20Difficulties.mp3",
    ],
    [
      "Tells of a Cruel Deed, and How Mysteriously Hunky...",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/21%20Tells%20of%20a%20Cruel%20Deed,%20and%20How%20Mysteriously%20Hunky%20....mp3",
    ],
    [
      "The Cave of the Outlaws Invaded by Ghosts and U....",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/22%20The%20Cave%20of%20the%20Outlaws%20Invaded%20by%20Ghosts%20and%20U.%20....mp3",
    ],
    [
      "The Troops Outwitted by the Scout and His Friends",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/23%20The%20Troops%20Outwitted%20by%20the%20Scout%20and%20His%20Friends.mp3",
    ],
    [
      "The Meeting of Old Friends in Curious Circumstances",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/24%20The%20Meeting%20of%20Old%20Friends%20in%20Curious%20Circumstances.mp3",
    ],
    [
      "Shows How the Seaman was Sent on a Delicate Mi...",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/25%20Shows%20How%20the%20Seaman%20was%20Sent%20on%20a%20Delicate%20Mi....mp3",
    ],
    [
      "Treats of Various Interesting Matters, and T...",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/26%20Treats%20of%20Various%20Interesting%20Matters,%20and%20T....mp3",
    ],
    [
      "Hunky Ben and Charlie get Beyond Their Depth, and B...",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/27%20Hunky%20Ben%20and%20Charlie%20get%20Beyond%20Their%20Depth,%20and%20B....mp3",
    ],
    [
      "Chase, Capture, and End of Jake the Flint",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/28%20Chase,%20Capture,%20and%20End%20of%20Jake%20the%20Flint.mp3",
    ],
    [
      "They Return to the Ranch of Roaring Bull, where Somet...",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/29%20They%20Return%20to%20the%20Ranch%20of%20Roaring%20Bull,%20where%20Somet....mp3",
    ],
    [
      "Changes the Scene Somewhat Violently, and...",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/30%20Changes%20the%20Scene%20Somewhat%20Violently,%20and%20....mp3",
    ],
    [
      "Failure and a New Scent",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/31%20Failure%20and%20a%20New%20Scent.mp3",
    ],
    [
      "Success and Future Plans",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/32%20Success%20and%20Future%20Plans.mp3",
    ],
    [
      "Sweetwater Bluff",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/33%20Sweetwater%20Bluff.mp3",
    ],
    [
      "The Last",
      "https://audiobooks11.b-cdn.net/39dbd485622c7b274cd8049994d2dc3f/34%20The%20Last.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function werewolfFivePiecesChapters(): Chapter[] {
  const bookId = 'werewolf-five-pieces'
  const items: Array<[string, string]> = [
    [
      "How To Become A Werwolf by Elliott O'Donnell",
      "https://audiobooks11.b-cdn.net/3a069981a40425f9960abc3783e9c688/1%20How%20To%20Become%20A%20Werwolf%20by%20Elliott%20O'Donnell.mp3",
    ],
    [
      "The Spirits Of Werwolves by Elliott O'Donnell",
      "https://audiobooks11.b-cdn.net/3a069981a40425f9960abc3783e9c688/2%20The%20Spirits%20Of%20Werwolves%20by%20Elliott%20O'Donnell.mp3",
    ],
    [
      "The Were-Wolf by Clemence Housman Part 1",
      "https://audiobooks11.b-cdn.net/3a069981a40425f9960abc3783e9c688/3%20The%20Were-Wolf%20by%20Clemence%20Housman%20Part%201.mp3",
    ],
    [
      "The Were-Wolf by Clemence Housman Part 2",
      "https://audiobooks11.b-cdn.net/3a069981a40425f9960abc3783e9c688/4%20The%20Were-Wolf%20by%20Clemence%20Housman%20Part%202.mp3",
    ],
    [
      "The Origin Of The Werewolf Superstition by Caroline T...",
      "https://audiobooks11.b-cdn.net/3a069981a40425f9960abc3783e9c688/5%20The%20Origin%20Of%20The%20Werewolf%20Superstition%20by%20Caroline%20T....mp3",
    ],
    [
      "The She-Wolf by Saki",
      "https://audiobooks11.b-cdn.net/3a069981a40425f9960abc3783e9c688/6%20The%20She-Wolf%20by%20Saki.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function windInTheWillowsChapters(): Chapter[] {
  const bookId = 'wind-in-the-willows'
  const items: Array<[string, string]> = [
    [
      "The River Bank",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/01%20-%20The%20River%20Bank.mp3",
    ],
    [
      "The Open Road",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/02%20-%20The%20Open%20Road.mp3",
    ],
    [
      "The Wild Wood",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/03%20-%20The%20Wild%20Wood.mp3",
    ],
    [
      "Mr. Badger",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/04%20-%20Mr.%20Badger.mp3",
    ],
    [
      "Dolce Domum",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/05%20-%20Dolce%20Dolmum.mp3",
    ],
    [
      "Mr. Toad",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/06%20-%20Mr.%20Toad.mp3",
    ],
    [
      "The Piper at the Gates of Dawn",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/07%20-%20The%20Piper%20at%20the%20Gates%20of%20Dawn.mp3",
    ],
    [
      "Toad's Adventures",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/08%20-%20Toad's%20Adventures.mp3",
    ],
    [
      "Wayfarers All",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/09%20-%20Wayfarers%20All.mp3",
    ],
    [
      "The Further Adventures of Toad",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/10%20-%20The%20Further%20Adventures%20of%20Toad.mp3",
    ],
    [
      "'Like Summer Tempests Came His Tears'",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/11%20-%20'Like%20Summer%20Tempests%20Came%20His%20Tears'.mp3",
    ],
    [
      "The Return of Ulysses",
      "https://audiobooks11.b-cdn.net/3a17e7a662e5f1bb206b8f1cf8c6db65/12%20-%20The%20Return%20of%20Ulysses.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function kimChapters(): Chapter[] {
  const bookId = 'kim'
  const items: Array<[string, string]> = [
    [
      "Chapter 1 Part 1",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%201%20Part%201.mp3",
    ],
    [
      "Chapter 1 Part 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%201%20Part%202.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%203.mp3",
    ],
    [
      "Chapter 4 Part 1",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%204%20Part%201.mp3",
    ],
    [
      "Chapter 4 Part 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%204%20Part%202.mp3",
    ],
    [
      "Chapter 5 Part 1",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%205%20Part%201.mp3",
    ],
    [
      "Chapter 5 Part 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%205%20Part%202.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%208.mp3",
    ],
    [
      "Chapter 9 Part 1",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%209%20Part%201.mp3",
    ],
    [
      "Chapter 9 Part 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%209%20Part%202.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2010.mp3",
    ],
    [
      "Chapter 11 Part 1",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2011%20Part%201.mp3",
    ],
    [
      "Chapter 11 Part 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2011%20Part%202.mp3",
    ],
    [
      "Chapter 12 Part 1",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2012%20Part%201.mp3",
    ],
    [
      "Chapter 12 Part 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2012%20Part%202.mp3",
    ],
    [
      "Chapter 13 Part 1",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2013%20Part%201.mp3",
    ],
    [
      "Chapter 13 Part 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2013%20Part%202.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2014.mp3",
    ],
    [
      "Chapter 15 Part 1",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2015%20Part%201.mp3",
    ],
    [
      "Chapter 15 Part 2",
      "https://audiobooks11.b-cdn.net/3d4da22b029c4cca91bb9646f23e5204/Chapter%2015%20Part%202.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function carmillaChapters(): Chapter[] {
  const bookId = 'carmilla'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/3fd10633483cc60c80d6e52f198d061b/Chapter%2016.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function wutheringHeightsChapters(): Chapter[] {
  const bookId = 'wuthering-heights'
  const items: Array<[string, string]> = [
    [
      "Chapter I",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20I.mp3",
    ],
    [
      "Chapter II",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20II.mp3",
    ],
    [
      "Chapter III",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20III.mp3",
    ],
    [
      "Chapter IV",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20IV.mp3",
    ],
    [
      "Chapter V",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20V.mp3",
    ],
    [
      "Chapter VI",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20VI.mp3",
    ],
    [
      "Chapter VII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20VII.mp3",
    ],
    [
      "Chapter VIII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20VIII.mp3",
    ],
    [
      "Chapter IX",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20IX.mp3",
    ],
    [
      "Chapter X",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20X.mp3",
    ],
    [
      "Chapter XI",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XI.mp3",
    ],
    [
      "Chapter XII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XII.mp3",
    ],
    [
      "Chapter XIII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XIII.mp3",
    ],
    [
      "Chapter XIV",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XIV.mp3",
    ],
    [
      "Chapter XV",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XV.mp3",
    ],
    [
      "Chapter XVI",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XVI.mp3",
    ],
    [
      "Chapter XVII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XVII.mp3",
    ],
    [
      "Chapter XVIII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XVIII.mp3",
    ],
    [
      "Chapter XIX",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XIX.mp3",
    ],
    [
      "Chapter XX",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XX.mp3",
    ],
    [
      "Chapter XXI",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXI.mp3",
    ],
    [
      "Chapter XXII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXII.mp3",
    ],
    [
      "Chapter XXIII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXIII.mp3",
    ],
    [
      "Chapter XXIV",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXIV.mp3",
    ],
    [
      "Chapter XXV",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXV.mp3",
    ],
    [
      "Chapter XXVI",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXVI.mp3",
    ],
    [
      "Chapter XXVII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXVII.mp3",
    ],
    [
      "Chapter XXVIII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXVIII.mp3",
    ],
    [
      "Chapter XXIX",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXIX.mp3",
    ],
    [
      "Chapter XXX",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXX.mp3",
    ],
    [
      "Chapter XXXI",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXXI.mp3",
    ],
    [
      "Chapter XXXII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXXII.mp3",
    ],
    [
      "Chapter XXXIII",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXXIII.mp3",
    ],
    [
      "Chapter XXXIV",
      "https://audiobooks11.b-cdn.net/3fea473de08da411a9b0afba60538456/Chapter%20XXXIV.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function crimeAndPunishmentChapters(): Chapter[] {
  const bookId = 'crime-and-punishment'
  const items: Array<[string, string]> = [
    [
      "Part 1 Chapter 1",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/01%20-%20Part%201%20Chapter%201.mp3",
    ],
    [
      "Part 1 Chapter 2",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/02%20-%20Part%201%20Chapter%202.mp3",
    ],
    [
      "Part 1 Chapter 3",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/03%20-%20Part%201%20Chapter%203.mp3",
    ],
    [
      "Part 1 Chapter 4",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/04%20-%20Part%201%20Chapter%204.mp3",
    ],
    [
      "Part 1 Chapter 5",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/05%20-%20Part%201%20Chapter%205.mp3",
    ],
    [
      "Part 1 Chapter 6",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/06%20-%20Part%201%20Chapter%206.mp3",
    ],
    [
      "Part 1 Chapter 7",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/07%20-%20Part%201%20Chapter%207.mp3",
    ],
    [
      "Part 2 Chapter 1",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/08%20-%20Part%202%20Chapter%201.mp3",
    ],
    [
      "Part 2 Chapter 2",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/09%20-%20Part%202%20Chapter%202.mp3",
    ],
    [
      "Part 2 Chapter 3",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/10%20-%20Part%202%20Chapter%203.mp3",
    ],
    [
      "Part 2 Chapter 4",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/11%20-%20Part%202%20Chapter%204.mp3",
    ],
    [
      "Part 2 Chapter 5",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/12%20-%20Part%202%20Chapter%205.mp3",
    ],
    [
      "Part 2 Chapter 6",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/13%20-%20Part%202%20Chapter%206.mp3",
    ],
    [
      "Part 2 Chapter 7",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/14%20-%20Part%202%20Chapter%207.mp3",
    ],
    [
      "Part 3 Chapter 1",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/15%20-%20Part%203%20Chapter%201.mp3",
    ],
    [
      "Part 3 Chapter 2",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/16%20-%20Part%203%20Chapter%202.mp3",
    ],
    [
      "Part 3 Chapter 3",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/17%20-%20Part%203%20Chapter%203.mp3",
    ],
    [
      "Part 3 Chapter 4",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/18%20-%20Part%203%20Chapter%204.mp3",
    ],
    [
      "Part 3 Chapter 5",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/19%20-%20Part%203%20Chapter%205.mp3",
    ],
    [
      "Part 3 Chapter 6",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/20%20-%20Part%203%20Chapter%206.mp3",
    ],
    [
      "Part 4 Chapter 1",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/21%20-%20Part%204%20Chapter%201.mp3",
    ],
    [
      "Part 4 Chapter 2",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/22%20-%20Part%204%20Chapter%202.mp3",
    ],
    [
      "Part 4 Chapter 3",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/23%20-%20Part%204%20Chapter%203.mp3",
    ],
    [
      "Part 4 Chapter 4",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/24%20-%20Part%204%20Chapter%204.mp3",
    ],
    [
      "Part 4 Chapter 5",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/25%20-%20Part%204%20Chapter%205.mp3",
    ],
    [
      "Part 4 Chapter 6",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/26%20-%20Part%204%20Chapter%206.mp3",
    ],
    [
      "Part 5 Chapter 1",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/27%20-%20Part%205%20Chapter%201.mp3",
    ],
    [
      "Part 5 Chapter 2",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/28%20-%20Part%205%20Chapter%202.mp3",
    ],
    [
      "Part 5 Chapter 3",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/29%20-%20Part%205%20Chapter%203.mp3",
    ],
    [
      "Part 5 Chapter 4",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/30%20-%20Part%205%20Chapter%204.mp3",
    ],
    [
      "Part 5 Chapter 5",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/31%20-%20Part%205%20Chapter%205.mp3",
    ],
    [
      "Part 6 Chapter 1",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/32%20-%20Part%206%20Chapter%201.mp3",
    ],
    [
      "Part 6 Chapter 2",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/33%20-%20Part%206%20Chapter%202.mp3",
    ],
    [
      "Part 6 Chapter 3",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/34%20-%20Part%206%20Chapter%203.mp3",
    ],
    [
      "Part 6 Chapter 4",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/35%20-%20Part%206%20Chapter%204.mp3",
    ],
    [
      "Part 6 Chapter 5",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/36%20-%20Part%206%20Chapter%205.mp3",
    ],
    [
      "Part 6 Chapter 6",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/37%20-%20Part%206%20Chapter%206.mp3",
    ],
    [
      "Part 6 Chapter 7",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/38%20-%20Part%206%20Chapter%207.mp3",
    ],
    [
      "Part 6 Chapter 8",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/39%20-%20Part%206%20Chapter%208.mp3",
    ],
    [
      "Epilogue",
      "https://audiobooks11.b-cdn.net/40ef7a4f7524e743252e208f2bece293/40%20-%20Epilogue.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function shortPoetryCollection002Chapters(): Chapter[] {
  const bookId = 'short-poetry-collection-002'
  const items: Array<[string, string]> = [
    [
      "Annabel Lee",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/1%20Annabel%20Lee.mp3",
    ],
    [
      "A Child's Nightmare",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/2%20A%20Child's%20Nightmare.mp3",
    ],
    [
      "The Dawn Patrol",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/3%20The%20Dawn%20Patrol.mp3",
    ],
    [
      "Dora",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/4%20Dora.mp3",
    ],
    [
      "From Lines Composed a Few Miles Above Tintern...",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/5%20From%20Lines%20Composed%20a%20Few%20Miles%20Above%20Tintern%20....mp3",
    ],
    [
      "The Highwayman",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/6%20The%20Highwayman.mp3",
    ],
    [
      "I'm Nobody",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/7%20I'm%20Nobody.mp3",
    ],
    [
      "Jabberwocky",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/8%20Jabberwocky.mp3",
    ],
    [
      "The Lady of Shalott",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/9%20The%20Lady%20of%20Shalott.mp3",
    ],
    [
      "The Lake Isle of Innisfree",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/10%20The%20Lake%20Isle%20of%20Innisfree.mp3",
    ],
    [
      "The Lamb",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/11%20The%20Lamb.mp3",
    ],
    [
      "The Love Song of J. Alfred Prufrock",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/12%20The%20Love%20Song%20of%20J.%20Alfred%20Prufrock.mp3",
    ],
    [
      "Loveliest of Trees, the Cherry Now",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/13%20Loveliest%20of%20Trees,%20the%20Cherry%20Now.mp3",
    ],
    [
      "The Matrix",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/14%20The%20Matrix.mp3",
    ],
    [
      "Ode to Spring",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/15%20Ode%20to%20Spring.mp3",
    ],
    [
      "A Poison Tree",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/16%20A%20Poison%20Tree.mp3",
    ],
    [
      "The Red Cross Nurses",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/17%20The%20Red%20Cross%20Nurses.mp3",
    ],
    [
      "The Red Cross Spirit Speaks",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/18%20The%20Red%20Cross%20Spirit%20Speaks.mp3",
    ],
    [
      "The Shivering Beggar",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/19%20The%20Shivering%20Beggar.mp3",
    ],
    [
      "The Tiger",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/20%20The%20Tiger.mp3",
    ],
    [
      "The Walrus and the Carpenter",
      "https://audiobooks11.b-cdn.net/413189f9db7bbd6f5a53e424eabf5e0c/21%20The%20Walrus%20and%20the%20Carpenter.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function robinsonCrusoeChapters(): Chapter[] {
  const bookId = 'robinson-crusoe'
  const items: Array<[string, string]> = [
    [
      "Chapter 1 – Start in Life",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%201%20%E2%80%93%20Start%20in%20Life.mp3",
    ],
    [
      "Chapter 2 – Slavery and Escape",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%202%20%E2%80%93%20Slavery%20and%20Escape.mp3",
    ],
    [
      "Chapter 3 – Wrecked on a Desert Island",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%203%20%E2%80%93%20Wrecked%20on%20a%20Desert%20Island.mp3",
    ],
    [
      "Chapter 4 – First Weeks on the Island",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%204%20%E2%80%93%20First%20Weeks%20on%20the%20Island.mp3",
    ],
    [
      "Chapter 5 – Builds a House",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%205%20%E2%80%93%20Builds%20a%20House.mp3",
    ],
    [
      "Chapter 6 – Ill and Conscience Stricken",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%206%20%E2%80%93%20Ill%20and%20Conscience%20Stricken.mp3",
    ],
    [
      "Chapter 7 – Agricultural Experience",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%207%20%E2%80%93%20Agricultural%20Experience.mp3",
    ],
    [
      "Chapter 8 – Surveys his Position",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%208%20%E2%80%93%20Surveys%20his%20Position.mp3",
    ],
    [
      "Chapter 9 – A Boat",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%209%20%E2%80%93%20A%20Boat.mp3",
    ],
    [
      "Chapter 10 – Tames Goats",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2010%20%E2%80%93%20Tames%20Goats.mp3",
    ],
    [
      "Chapter 11 – Finds Print of Mans Foot on the Sand",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2011%20%E2%80%93%20Finds%20Print%20of%20Mans%20Foot%20on%20the%20Sand.mp3",
    ],
    [
      "Chapter 12 – The Cave Retreat",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2012%20%E2%80%93%20The%20Cave%20Retreat.mp3",
    ],
    [
      "Chapter 13 – Wreck of a Spanish Ship",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2013%20%E2%80%93%20Wreck%20of%20a%20Spanish%20Ship.mp3",
    ],
    [
      "Chapter 14 – A Dream Realised",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2014%20%E2%80%93%20A%20Dream%20Realised.mp3",
    ],
    [
      "Chapter 15 – Friday's Education",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2015%20%E2%80%93%20Friday’s%20Education.mp3",
    ],
    [
      "Chapter 16 – Rescue of Prisoners from Cannibals",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2016%20%E2%80%93%20Rescue%20of%20Prisoners%20from%20Cannibals.mp3",
    ],
    [
      "Chapter 17 – Visit of Mutineers",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2017%20%E2%80%93%20Visit%20of%20Mutineers.mp3",
    ],
    [
      "Chapter 18 – The Ship Recovered",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2018%20%E2%80%93%20The%20Ship%20Recovered.mp3",
    ],
    [
      "Chapter 19 – Return to England",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2019%20%E2%80%93%20Return%20to%20England.mp3",
    ],
    [
      "Chapter 20 – Fight Between Friday and a Bear",
      "https://audiobooks11.b-cdn.net/41a124e9f0d4aef119e97551b4bc5ac4/Chapter%2020%20%E2%80%93%20Fight%20Between%20Friday%20and%20a%20Bear.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function journeyToTheInteriorChapters(): Chapter[] {
  const bookId = 'journey-to-the-interior'
  const items: Array<[string, string]> = [
    [
      "Chapters 01 to 03",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapters%2001%20to%2003.mp3",
    ],
    [
      "Chapters 04 to 06",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapters%2004%20to%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2038.mp3",
    ],
    [
      "Chapter 39",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2039.mp3",
    ],
    [
      "Chapter 40",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2040.mp3",
    ],
    [
      "Chapter 41",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2041.mp3",
    ],
    [
      "Chapter 42",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2042.mp3",
    ],
    [
      "Chapter 43",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2043.mp3",
    ],
    [
      "Chapter 44",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2044.mp3",
    ],
    [
      "Chapter 45",
      "https://audiobooks11.b-cdn.net/422fb4ad298714a75925de0130fe8f78/Chapter%2045.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function twentyYearsAfterChapters(): Chapter[] {
  const bookId = 'twenty-years-after'
  const items: Array<[string, string]> = [
    [
      "The Shade of Cardinal Richelieu",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/01%20-%20The%20Shade%20of%20Cardinal%20Richelieu.mp3",
    ],
    [
      "A Nightly Patrol",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/02%20-%20A%20Nightly%20Patrol.mp3",
    ],
    [
      "Dead Animosities",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/03%20-%20Dead%20Animosities.mp3",
    ],
    [
      "Anne of Austria at the Age of Forty-six",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/04%20-%20Anne%20of%20Austria%20at%20the%20Age%20of%20Forty-six.mp3",
    ],
    [
      "The Gascon and the Italian",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/05%20-%20The%20Gascon%20and%20the%20Italian.mp3",
    ],
    [
      "D'Artagnan in his Fortieth Year",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/06%20-%20D'Artagnan%20in%20his%20Fortieth%20Year.mp3",
    ],
    [
      "Touches upon the Strange Effects a Half-pist...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/07%20-%20Touches%20upon%20the%20Strange%20Effects%20a%20Half-pist....mp3",
    ],
    [
      "How D'Artagnan, on going to a Distance to dis...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/08%20-%20How%20D'Artagnan,%20on%20going%20to%20a%20Distance%20to%20dis....mp3",
    ],
    [
      "The Abbe D'Herblay",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/09%20-%20The%20Abbe%20D'Herblay.mp3",
    ],
    [
      "Monsieur Porthos du Vallon de Bracieux de Pier...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/10%20-%20Monsieur%20Porthos%20du%20Vallon%20de%20Bracieux%20de%20Pier....mp3",
    ],
    [
      "How D'Artagnan, in discovering the Retreat of...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/11%20-%20How%20D'Artagnan,%20in%20discovering%20the%20Retreat%20of%20....mp3",
    ],
    [
      "In which it is shown that if Porthos was discon...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/12%20-%20In%20which%20it%20is%20shown%20that%20if%20Porthos%20was%20discon....mp3",
    ],
    [
      "Two Angelic Faces",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/13%20-%20Two%20Angelic%20Faces.mp3",
    ],
    [
      "The Castle of Bragelonne",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/14%20-%20The%20Castle%20of%20Bragelonne.mp3",
    ],
    [
      "Athos as a Diplomatist",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/15%20-%20Athos%20as%20a%20Diplomatist.mp3",
    ],
    [
      "The Duc de Beaufort",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/16%20-%20The%20Duc%20de%20Beaufort.mp3",
    ],
    [
      "Describes how the Duc de Beaufort amused his L...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/17%20-%20Describes%20how%20the%20Duc%20de%20Beaufort%20amused%20his%20L....mp3",
    ],
    [
      "Grimaud begins his Functions",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/18%20-%20Grimaud%20begins%20his%20Functions.mp3",
    ],
    [
      "In which the Contents of the Pates made by the...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/19%20-%20In%20which%20the%20Contents%20of%20the%20Pates%20made%20by%20the%20....mp3",
    ],
    [
      "One of Marie Michon's Adventures",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/20%20-%20One%20of%20Marie%20Michon's%20Adventures.mp3",
    ],
    [
      "The Abbe Scarron",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/21%20-%20The%20Abbe%20Scarron.mp3",
    ],
    [
      "Saint Denis",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/22%20-%20Saint%20Denis.mp3",
    ],
    [
      "One of the Forty Methods of Escape of the...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/23%20-%20One%20of%20the%20Forty%20Methods%20of%20Escape%20of%20the%20....mp3",
    ],
    [
      "The timely Arrival of D'Artagnan in Paris",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/24%20-%20The%20timely%20Arrival%20of%20D'Artagnan%20in%20Paris.mp3",
    ],
    [
      "An Adventure on the High Road",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/25%20-%20An%20Adventure%20on%20the%20High%20Road.mp3",
    ],
    [
      "The Rencontre",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/26%20-%20The%20Rencontre.mp3",
    ],
    [
      "The four old Friends prepare to meet again",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/27%20-%20The%20four%20old%20Friends%20prepare%20to%20meet%20again.mp3",
    ],
    [
      "The Place Royale",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/28%20-%20The%20Place%20Royale.mp3",
    ],
    [
      "The Ferry across the Oise",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/29%20-%20The%20Ferry%20across%20the%20Oise.mp3",
    ],
    [
      "Skirmishing",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/30%20-%20Skirmishing.mp3",
    ],
    [
      "The Monk",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/31%20-%20The%20Monk.mp3",
    ],
    [
      "The Absolution",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/32%20-%20The%20Absolution.mp3",
    ],
    [
      "Grimaud Speaks",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/33%20-%20Grimaud%20Speaks.mp3",
    ],
    [
      "On the Eve of Battle",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/34%20-%20On%20the%20Eve%20of%20Battle.mp3",
    ],
    [
      "A Dinner in the Old Style",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/35%20-%20A%20Dinner%20in%20the%20Old%20Style.mp3",
    ],
    [
      "A Letter from Charles the First",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/36%20-%20A%20Letter%20from%20Charles%20the%20First.mp3",
    ],
    [
      "Cromwell's Letter",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/37%20-%20Cromwell's%20Letter.mp3",
    ],
    [
      "Henrietta Maria and Mazarin",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/38%20-%20Henrietta%20Maria%20and%20Mazarin.mp3",
    ],
    [
      "How, sometimes, the Unhappy mistake Chance...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/39%20-%20How,%20sometimes,%20the%20Unhappy%20mistake%20Chance%20....mp3",
    ],
    [
      "Uncle and Nephew",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/40%20-%20Uncle%20and%20Nephew.mp3",
    ],
    [
      "Paternal Affection",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/41%20-%20Paternal%20Affection.mp3",
    ],
    [
      "Another Queen in Want of Help",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/42%20-%20Another%20Queen%20in%20Want%20of%20Help.mp3",
    ],
    [
      "In which it is proved that first Impulses are oft...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/43%20-%20In%20which%20it%20is%20proved%20that%20first%20Impulses%20are%20oft....mp3",
    ],
    [
      "Te Deum for the Victory of Lens",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/44%20-%20Te%20Deum%20for%20the%20Victory%20of%20Lens.mp3",
    ],
    [
      "The Beggar of St. Eustache",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/45%20-%20The%20Beggar%20of%20St.%20Eustache.mp3",
    ],
    [
      "The Tower of St. Jacques de la Boucherie",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/46%20-%20The%20Tower%20of%20St.%20Jacques%20de%20la%20Boucherie.mp3",
    ],
    [
      "The Riot",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/47%20-%20The%20Riot.mp3",
    ],
    [
      "The Riot becomes a Revolution",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/48%20-%20The%20Riot%20becomes%20a%20Revolution.mp3",
    ],
    [
      "Misfortune refreshes the Memory",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/49%20-%20Misfortune%20refreshes%20the%20Memory.mp3",
    ],
    [
      "The Interview",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/50%20-%20The%20Interview.mp3",
    ],
    [
      "The Flight",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/5%20-%20The%20Flight.mp3",
    ],
    [
      "The Carriage of Monsieur le Coadjuteur",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/52%20-%20The%20Carriage%20of%20Monsieur%20le%20Coadjuteur.mp3",
    ],
    [
      "How D'Artagnan and Porthos earned by selling...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/53%20-%20How%20D'Artagnan%20and%20Porthos%20earned%20by%20selling%20....mp3",
    ],
    [
      "In which we hear Tidings of Aramis",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/54%20-%20In%20which%20we%20hear%20Tidings%20of%20Aramis.mp3",
    ],
    [
      "The Scotchman",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/55%20-%20The%20Scotchman.mp3",
    ],
    [
      "The Avenger",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/56%20-%20The%20Avenger.mp3",
    ],
    [
      "Oliver Cromwell",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/57%20-%20Oliver%20Cromwell.mp3",
    ],
    [
      "Jesus Seigneur",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/58%20-%20Jesus%20Seigneur.mp3",
    ],
    [
      "In which it is shown that under the most trying",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/59%20-%20In%20which%20it%20is%20shown%20that%20under%20the%20most%20trying.mp3",
    ],
    [
      "Respect to Fallen Majesty",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/60%20-%20Respect%20to%20Fallen%20Majesty.mp3",
    ],
    [
      "D'Artagnan hits on a Plan",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/61%20-%20D'Artagnan%20hits%20on%20a%20Plan.mp3",
    ],
    [
      "London",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/62%20-%20London.mp3",
    ],
    [
      "The Trial",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/63%20-%20The%20Trial.mp3",
    ],
    [
      "Whitehall",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/64%20-%20Whitehall.mp3",
    ],
    [
      "The Workmen",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/65%20-%20The%20Workmen.mp3",
    ],
    [
      "Remember!",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/66%20-%20Remember!.mp3",
    ],
    [
      "The Man in the Mask",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/67%20-%20The%20Man%20in%20the%20Mask.mp3",
    ],
    [
      "Cromwell's House",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/68%20-%20Cromwell's%20House.mp3",
    ],
    [
      "Conversational",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/69%20-%20Conversational.mp3",
    ],
    [
      "The Skiff Lightning.",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/70%20-%20The%20Skiff%20_Lightning._.mp3",
    ],
    [
      "Port Wine",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/71%20-%20Port%20Wine.mp3",
    ],
    [
      "End of the Port Wine Mystery",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/72%20-%20End%20of%20the%20Port%20Wine%20Mystery.mp3",
    ],
    [
      "Fatality",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/73%20-%20Fatality.mp3",
    ],
    [
      "How Mousqueton, after being very nearly roasted...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/74%20-%20How%20Mousqueton,%20after%20being%20very%20nearly%20roasted,%20....mp3",
    ],
    [
      "The Return",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/75%20-%20The%20Return.mp3",
    ],
    [
      "The Ambassadors",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/76%20-%20The%20Ambassadors.mp3",
    ],
    [
      "The three Lieutenants of the Generalissimo",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/77%20-%20The%20three%20Lieutenants%20of%20the%20Generalissimo.mp3",
    ],
    [
      "The Battle of Charenton",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/78%20-%20The%20Battle%20of%20Charenton.mp3",
    ],
    [
      "The Road to Picardy",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/79%20-%20The%20Road%20to%20Picardy.mp3",
    ],
    [
      "The Gratitude of Anne of Austria",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/80%20-%20The%20Gratitude%20of%20Anne%20of%20Austria.mp3",
    ],
    [
      "Cardinal Mazarin as King",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/81%20-%20Cardinal%20Mazarin%20as%20King.mp3",
    ],
    [
      "Precautions",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/82%20-%20Precautions.mp3",
    ],
    [
      "Strength and Sagacity",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/83%20-%20Strength%20and%20Sagacity.mp3",
    ],
    [
      "Strength and Sagacity -- Continued",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/84%20-%20Strength%20and%20Sagacity%20--%20Continued.mp3",
    ],
    [
      "The Oubliettes of Cardinal Mazarin",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/85%20-%20The%20Oubliettes%20of%20Cardinal%20Mazarin.mp3",
    ],
    [
      "Conferences",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/86%20-%20Conferences.mp3",
    ],
    [
      "In which we begin to think that Porthos will be...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/87%20-%20In%20which%20we%20begin%20to%20think%20that%20Porthos%20will%20be%20....mp3",
    ],
    [
      "Shows how with Threat and Pen more is effected t...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/88%20-%20Shows%20how%20with%20Threat%20and%20Pen%20more%20is%20effected%20t....mp3",
    ],
    [
      "In which it is shown that it is sometimes more...",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/89%20-%20In%20which%20it%20is%20shown%20that%20it%20is%20sometimes%20more%20....mp3",
    ],
    [
      "Conclusion",
      "https://audiobooks11.b-cdn.net/445554e4c9b665752e3a577303dcfcc/90%20-%20Conclusion.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function odysseyChapters(): Chapter[] {
  const bookId = 'the-odyssey'
  const items: Array<[string, string]> = [
    [
      "Prefaces to First and Second Editions",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Prefaces%20to%20First%20and%20Second%20Editions.mp3",
    ],
    [
      "Book 1",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%201.mp3",
    ],
    [
      "Book 2",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%202.mp3",
    ],
    [
      "Book 3",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%203.mp3",
    ],
    [
      "Book 4",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%204.mp3",
    ],
    [
      "Book 5",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%205.mp3",
    ],
    [
      "Book 6",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%206.mp3",
    ],
    [
      "Book 7",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%207.mp3",
    ],
    [
      "Book 8",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%208.mp3",
    ],
    [
      "Book 9",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%209.mp3",
    ],
    [
      "Book 10",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2010.mp3",
    ],
    [
      "Book 11",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2011.mp3",
    ],
    [
      "Book 12",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2012.mp3",
    ],
    [
      "Book 13",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2013.mp3",
    ],
    [
      "Book 14",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2014.mp3",
    ],
    [
      "Book 15",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2015.mp3",
    ],
    [
      "Book 16",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2016.mp3",
    ],
    [
      "Book 17",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2017.mp3",
    ],
    [
      "Book 18",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2018.mp3",
    ],
    [
      "Book 19",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2019.mp3",
    ],
    [
      "Book 20",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2020.mp3",
    ],
    [
      "Book 21",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2021.mp3",
    ],
    [
      "Book 22",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2022.mp3",
    ],
    [
      "Book 23",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2023.mp3",
    ],
    [
      "Book 24",
      "https://audiobooks11.b-cdn.net/45c5a71e7077e176050dd4e3f4b25d99/Book%2024.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function adventuresOfSherlockHolmesChapters(): Chapter[] {
  const bookId = 'adventures-of-sherlock-holmes'
  const items: Array<[string, string]> = [
    [
      "A Scandal in Bohemia",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/01%20-%20A%20Scandal%20in%20Bohemia.mp3",
    ],
    [
      "The Red-Headed League",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/02%20-%20The%20Red-Headed%20League.mp3",
    ],
    [
      "A Case of Identity",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/03%20-%20A%20Case%20of%20Identity.mp3",
    ],
    [
      "The Bascombe Valley Mystery",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/04%20-%20The%20Bascombe%20Valley%20Mystery.mp3",
    ],
    [
      "The Five Orange Pips",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/05%20-%20The%20Five%20Orange%20Pips.mp3",
    ],
    [
      "The Man With the Twisted Lip",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/06%20-%20The%20Man%20With%20the%20Twisted%20Lip.mp3",
    ],
    [
      "The Adventure of the Blue Carbuncle",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/07%20-%20The%20Adventure%20of%20the%20Blue%20Carbuncle.mp3",
    ],
    [
      "The Adventure of the Speckled Band",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/08%20-%20The%20Adventure%20of%20the%20Speckled%20Band.mp3",
    ],
    [
      "The Adventure of the Engineer's Thumb",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/09%20-%20The%20Adventure%20of%20the%20Engineer's%20Thumb.mp3",
    ],
    [
      "The Adventure of the Noble Bachelor",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/10%20-%20The%20Adventure%20of%20the%20Noble%20Bachelor.mp3",
    ],
    [
      "The Adventure of the Beryl Coronet",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/11%20-%20The%20Adventure%20of%20the%20Beryl%20Coronet.mp3",
    ],
    [
      "The Adventure of the Copper Beeches",
      "https://audiobooks11.b-cdn.net/45ddf3869bb421c951a2018bd4e9d328/12%20-%20The%20Adventure%20of%20the%20Copper%20Beeches.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function mahabharataChapters(): Chapter[] {
  const bookId = 'mahabharata'
  const items: Array<[string, string]> = [
    [
      "Book I. Astra Darsana (The Tournament)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/01%20Book%20I.%20Astra%20Darsana%20(The%20Tournament).mp3",
    ],
    [
      "Book II. Swayamvara (The Bride's Choice)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/02%20Book%20II.%20Swayamvara%20(The%20Bride's%20Choice).mp3",
    ],
    [
      "Book III. Rajasuya (The Imperial Sacrifice)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/03%20Book%20III.%20Rajasuya%20(The%20Imperial%20Sacrifice).mp3",
    ],
    [
      "Book IV. Dyuta (The Fatal Dice)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/04%20Book%20IV.%20Dyuta%20(The%20Fatal%20Dice).mp3",
    ],
    [
      "Book V. Pativrata-Mahatmya (Woman's Love)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/05%20Book%20V.%20Pativrata-Mahatmya%20(Woman's%20Love).mp3",
    ],
    [
      "Book VI. Go-Harana (Cattle-Lifting)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/06%20Book%20VI.%20Go-Harana%20(Cattle-Lifting).mp3",
    ],
    [
      "Book VII. Udyoga (The Preparation)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/07%20Book%20VII.%20Udyoga%20(The%20Preparation).mp3",
    ],
    [
      "Book VIII. Bhishma-Badha (Fall of Bhishma)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/08%20Book%20VIII.%20Bhishma-Badha%20(Fall%20of%20Bhishma).mp3",
    ],
    [
      "Book IX. Drona-Badha (Fall of Drona)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/09%20Book%20IX.%20Drona-Badha%20(Fall%20of%20Drona).mp3",
    ],
    [
      "Book X. Karna-Badha (Fall of Karna)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/10%20Book%20X.%20Karna-Badha%20(Fall%20of%20Karna).mp3",
    ],
    [
      "Book XI. Sraddha (Funeral Rites)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/11%20Book%20XI.%20Sraddha%20(Funeral%20Rites).mp3",
    ],
    [
      "Book XII. Aswa-Medha (Sacrifice of the Horse)",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/12%20Book%20XII.%20Aswa-Medha%20(Sacrifice%20of%20the%20Horse).mp3",
    ],
    [
      "Conclusion",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/13%20Conclusion.mp3",
    ],
    [
      "Translator's epilogue",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/14%20Translator's%20epilogue.mp3",
    ],
    [
      "Glossary of Sanscrit words",
      "https://audiobooks11.b-cdn.net/471e72ebc11d95e59b52ba8f61277163/15%20Glossary%20of%20Sanscrit%20words.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function othelloChapters(): Chapter[] {
  const bookId = 'othello'
  const items: Array<[string, string]> = [
    [
      "Dramatis Personae",
      "https://audiobooks11.b-cdn.net/486e76326ad45a5d62f4644fc9a16ecc/0%20-%20Dramatis%20Personae.mp3",
    ],
    [
      "Act 1",
      "https://audiobooks11.b-cdn.net/486e76326ad45a5d62f4644fc9a16ecc/1%20-%20Act%201.mp3",
    ],
    [
      "Act 2",
      "https://audiobooks11.b-cdn.net/486e76326ad45a5d62f4644fc9a16ecc/2%20-%20Act%202.mp3",
    ],
    [
      "Act 3",
      "https://audiobooks11.b-cdn.net/486e76326ad45a5d62f4644fc9a16ecc/3%20-%20Act%203.mp3",
    ],
    [
      "Act 4",
      "https://audiobooks11.b-cdn.net/486e76326ad45a5d62f4644fc9a16ecc/4%20-%20Act%204.mp3",
    ],
    [
      "Act 5",
      "https://audiobooks11.b-cdn.net/486e76326ad45a5d62f4644fc9a16ecc/5%20-%20Act%205.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function oddWomenChapters(): Chapter[] {
  const bookId = 'the-odd-women'
  const items: Array<[string, string]> = [
    [
      "The Fold and the Shepherd",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/01%20-%20The%20Fold%20and%20the%20Shepherd.mp3",
    ],
    [
      "Adrift",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/02%20-%20Adrift.mp3",
    ],
    [
      "An Independent Woman",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/03%20-%20An%20Independent%20Woman.mp3",
    ],
    [
      "Monica's Majority",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/04%20-%20Monica's%20Majority.mp3",
    ],
    [
      "The Casual Acquaintance",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/05%20-%20The%20Casual%20Acquaintance.mp3",
    ],
    [
      "A Camp of the Reserve",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/06%20-%20A%20Camp%20of%20the%20Reserve.mp3",
    ],
    [
      "A Social Advance",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/07%20-%20A%20Social%20Advance.mp3",
    ],
    [
      "Cousin Everard",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/08%20-%20Cousin%20Everard.mp3",
    ],
    [
      "The Simple Faith",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/09%20-%20The%20Simple%20Faith.mp3",
    ],
    [
      "First Principles",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/10%20-%20First%20Principles.mp3",
    ],
    [
      "At Nature's Bidding",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/11%20-%20At%20Nature's%20Bidding.mp3",
    ],
    [
      "Weddings",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/12%20-%20Weddings.mp3",
    ],
    [
      "Discord of Leaders",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/13%20-%20Discord%20of%20Leaders.mp3",
    ],
    [
      "Motives Meeting",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/14%20-%20Motives%20Meeting.mp3",
    ],
    [
      "The Joys of Home",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/15%20-%20The%20Joys%20of%20Home.mp3",
    ],
    [
      "Health From the Sea",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/16%20-%20Health%20From%20the%20Sea.mp3",
    ],
    [
      "The Triumph",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/17%20-%20The%20Triumph.mp3",
    ],
    [
      "A Reinforcement",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/18%20-%20A%20Reinforcement.mp3",
    ],
    [
      "The Clank of the Chains",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/19%20-%20The%20Clank%20of%20the%20Chains.mp3",
    ],
    [
      "The First Lie",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/20%20-%20The%20First%20Lie.mp3",
    ],
    [
      "Towards the Decisive",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/21%20-%20Towards%20the%20Decisive.mp3",
    ],
    [
      "Honour in Difficulties",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/22%20-%20Honour%20in%20Difficulties.mp3",
    ],
    [
      "In Ambush",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/23%20-%20In%20Ambush.mp3",
    ],
    [
      "Tracked",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/24%20-%20Tracked.mp3",
    ],
    [
      "The Fate of the Ideal",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/25%20-%20The%20Fate%20of%20the%20Ideal.mp3",
    ],
    [
      "The Unideal Tested",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/26%20-%20The%20Unideal%20Tested.mp3",
    ],
    [
      "The Reascent",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/27%20-%20The%20Reascent.mp3",
    ],
    [
      "The Burden of Futile Souls",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/28%20-%20The%20Burden%20of%20Futile%20Souls.mp3",
    ],
    [
      "Confession and Counsel",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/29%20-%20Confession%20and%20Counsel.mp3",
    ],
    [
      "Retreat With Honor",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/30%20-%20Retreat%20With%20Honor.mp3",
    ],
    [
      "A New Beginning",
      "https://audiobooks11.b-cdn.net/4907a5e9db2fce58a51883e5b9244231/31%20-%20A%20New%20Beginning.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function midsummerNightsDreamChapters(): Chapter[] {
  const bookId = 'midsummer-nights-dream'
  const items: Array<[string, string]> = [
    [
      "Dramatis Personae",
      "https://audiobooks11.b-cdn.net/4b292c59e975f516447861ac4c4e3dfb/Dramatis%20Personae.mp3",
    ],
    [
      "Act I",
      "https://audiobooks11.b-cdn.net/4b292c59e975f516447861ac4c4e3dfb/Act%20I.mp3",
    ],
    [
      "Act II",
      "https://audiobooks11.b-cdn.net/4b292c59e975f516447861ac4c4e3dfb/Act%20II.mp3",
    ],
    [
      "Act III",
      "https://audiobooks11.b-cdn.net/4b292c59e975f516447861ac4c4e3dfb/Act%20III.mp3",
    ],
    [
      "Act IV",
      "https://audiobooks11.b-cdn.net/4b292c59e975f516447861ac4c4e3dfb/Act%20IV.mp3",
    ],
    [
      "Act V",
      "https://audiobooks11.b-cdn.net/4b292c59e975f516447861ac4c4e3dfb/Act%20V.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function bhagavadGitaChapters(): Chapter[] {
  const bookId = 'bhagavad-gita'
  const items: Array<[string, string]> = [
    [
      "Introduction",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Introduction.mp3",
    ],
    [
      "Chapter 1 — Of the Distress of Arjuna",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%201_%20Of%20the%20Distress%20of%20Arjuna.mp3",
    ],
    [
      "Chapter 2 — Of Doctrines",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%202_%20Of%20Doctrines.mp3",
    ],
    [
      "Chapter 3 — Virtue in Work",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%203_%20Virtue%20in%20Work.mp3",
    ],
    [
      "Chapter 4 — Of the Religion of Knowledge",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%204_%20Of%20the%20Religion%20of%20Knowledge.mp3",
    ],
    [
      "Chapter 5 — Of Religion by Renouncing Fruit of Works",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%205_%20Of%20Religion%20by%20Renouncing%20Fruit%20of%20Works.mp3",
    ],
    [
      "Chapter 6 — Of Religion of Self-Restraint",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%206_%20Of%20Religion%20of%20Self-Restraint.mp3",
    ],
    [
      "Chapter 7 — Of Religion by Discernment",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%207_%20Of%20Religion%20by%20Discernment.mp3",
    ],
    [
      "Chapter 8 — Of Religion by Devotion to the One Supreme...",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%208_%20Of%20Religion%20by%20Devotion%20to%20the%20One%20Supre....mp3",
    ],
    [
      "Chapter 9 — Of Religion by the Kingly Knowledge and...",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%209_%20Of%20Religion%20by%20the%20Kingly%20Knowledge%20and%20....mp3",
    ],
    [
      "Chapter 10 — Of Religion by the Heavenly Perfections",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2010_%20Of%20Religion%20by%20the%20Heavenly%20Perfections.mp3",
    ],
    [
      "Chapter 11 — Of the Manifesting of the One and...",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2011_%20Of%20the%20Manifesting%20of%20the%20One%20an....mp3",
    ],
    [
      "Chapter 12 — Of the Religion of Faith",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2012_%20Of%20the%20Religion%20of%20Faith.mp3",
    ],
    [
      "Chapter 13 — Of Religion by Separation of Matter and...",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2013_%20Of%20Religion%20by%20Separation%20of%20Matter%20and%20....mp3",
    ],
    [
      "Chapter 14 — Of Religion by Separation from the Qualities...",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2014_%20Of%20Religion%20by%20Separation%20from%20the%20Qualit....mp3",
    ],
    [
      "Chapter 15 — Of Religion by Attaining the Supreme",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2015_%20Of%20Religion%20by%20Attaining%20the%20Supreme.mp3",
    ],
    [
      "Chapter 16 — Of the Separateness of the Divine...",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2016_%20Of%20the%20Separateness%20of%20the%20Divin....mp3",
    ],
    [
      "Chapter 17 — Of Religion by the Threefold Kinds of Faith",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2017_%20Of%20Religion%20by%20the%20Threefold%20Kinds%20of%20Faith.mp3",
    ],
    [
      "Chapter 18 — Of Religion by Deliverance and Renunciation...",
      "https://audiobooks11.b-cdn.net/4ce8d082b484700855caaafb5205b06a/Chapter%2018_%20Of%20Religion%20by%20Deliverance%20and%20Renuncia....mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function widdershinsChapters(): Chapter[] {
  const bookId = 'widdershins'
  const items: Array<[string, string]> = [
    [
      "Section 01 — The Beckoning Fair One, Parts...",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/01%20--%20Section%2001,%20The%20Beckoning%20Fair%20One,%20Parts....mp3",
    ],
    [
      "Section 02 — The Beckoning Fair One, Parts...",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/02%20--%20Section%2002,%20The%20Beckoning%20Fair%20One,%20Parts....mp3",
    ],
    [
      "Section 03 — The Beckoning Fair One, Parts...",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/03%20--%20Section%2003,%20The%20Beckoning%20Fair%20One,%20Parts....mp3",
    ],
    [
      "Section 04 — Phantas",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/04%20--%20Section%2004,%20Phantas.mp3",
    ],
    [
      "Section 05 — Rooum",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/05%20--%20Section%2005,%20Rooum.mp3",
    ],
    [
      "Section 06 — Benlian",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/06%20--%20Section%2006,%20Benlian.mp3",
    ],
    [
      "Section 07 — Io",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/07%20--%20Section%2007,%20Io.mp3",
    ],
    [
      "Section 08 — The Accident",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/08%20--%20Section%2008,%20The%20Accident.mp3",
    ],
    [
      "Section 09 — The Cigarette Case",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/09%20--%20Section%2009,%20The%20Cigarette%20Case.mp3",
    ],
    [
      "Section 10 — The Rocker",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/10%20--%20Section%2010,%20The%20Rocker.mp3",
    ],
    [
      "Section 11 — Hic Jacet, Introduction–Part III",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/11%20--%20Section%2011,%20Hic%20Jacet,%20Introduction-Part%20III.mp3",
    ],
    [
      "Section 12 — Hic Jacet, Parts IV–VI",
      "https://audiobooks11.b-cdn.net/4e994ea4d4c565efed733cacf740df3/12%20--%20Section%2012,%20Hic%20Jacet,%20Parts%20IV-VI.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function gameOfLifeChapters(): Chapter[] {
  const bookId = 'game-of-life'
  const items: Array<[string, string]> = [
    [
      "The Game",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/01%20-%20The%20Game.mp3",
    ],
    [
      "The Law of Prosperity",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/02%20-%20The%20Law%20of%20Prosperity.mp3",
    ],
    [
      "The Power of the Word",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/03%20-%20The%20Power%20of%20the%20Word.mp3",
    ],
    [
      "The Law of Nonresistance",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/04%20-%20The%20Law%20of%20Nonresistance.mp3",
    ],
    [
      "The Law of Karma and the Law of Forgiveness",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/05%20-%20The%20Law%20of%20Karma%20and%20the%20Law%20of%20Forgiveness.mp3",
    ],
    [
      "Casting the Burden",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/06%20-%20Casting%20the%20Burden.mp3",
    ],
    [
      "Love",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/07%20-%20Love.mp3",
    ],
    [
      "Intuition Or Guidance",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/08%20-%20Intuition%20Or%20Guidance.mp3",
    ],
    [
      "Perfect Self-Expression or the Divine Design",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/09%20-%20Perfect%20Self-Expression%20or%20the%20Divine%20Design.mp3",
    ],
    [
      "Denials and Affirmations",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/10%20-%20Denials%20and%20Affirmations.mp3",
    ],
    [
      "Denials and Affirmations (continued)",
      "https://audiobooks11.b-cdn.net/529daa4c7d0597950231a94693b9d578/11%20-%20Denials%20and%20Affirmations.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function whiteNightsChapters(): Chapter[] {
  const bookId = 'white-nights'
  const items: Array<[string, string]> = [
    [
      "White Nights — Part 1",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/01%20-%20White%20Nights,%20A%20Sentimental%20Story%20from%20th....mp3",
    ],
    [
      "White Nights — Part 2",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/02%20-%20White%20Nights,%20A%20Sentimental%20Story%20from%20th....mp3",
    ],
    [
      "White Nights — Part 3",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/03%20-%20White%20Nights,%20A%20Sentimental%20Story%20from%20th....mp3",
    ],
    [
      "White Nights — Part 4",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/04%20-%20White%20Nights,%20A%20Sentimental%20Story%20from%20th....mp3",
    ],
    [
      "White Nights — Part 5",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/05%20-%20White%20Nights,%20A%20Sentimental%20Story%20from%20th....mp3",
    ],
    [
      "Notes from Underground, Part I — 1",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/06%20-%20Notes%20from%20Underground,%20Part%20I.%20Unde....mp3",
    ],
    [
      "Notes from Underground, Part I — 2",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/07%20-%20Notes%20from%20Underground,%20Part%20I.%20Unde....mp3",
    ],
    [
      "Notes from Underground, Part I — 3",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/08%20-%20Notes%20from%20Underground,%20Part%20I.%20Unde....mp3",
    ],
    [
      "Notes from Underground, Part I — 4",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/09%20-%20Notes%20from%20Underground,%20Part%20I.%20Unde....mp3",
    ],
    [
      "Notes from Underground, Part II — 1",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/10%20-%20Notes%20from%20Underground,%20Part%20II.%20A%20Pr....mp3",
    ],
    [
      "Notes from Underground, Part II — 2",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/11%20-%20Notes%20from%20Underground,%20Part%20II.%20A%20Pr....mp3",
    ],
    [
      "Notes from Underground, Part II — 3",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/12%20-%20Notes%20from%20Underground,%20Part%20II.%20A%20Pr....mp3",
    ],
    [
      "Notes from Underground, Part II — 4",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/13%20-%20Notes%20from%20Underground,%20Part%20II.%20A%20Pr....mp3",
    ],
    [
      "Notes from Underground, Part II — 5",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/14%20-%20Notes%20from%20Underground,%20Part%20II.%20A%20Pr....mp3",
    ],
    [
      "Notes from Underground, Part II — 6",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/15%20-%20Notes%20from%20Underground,%20Part%20II.%20A%20Pr....mp3",
    ],
    [
      "Notes from Underground, Part II — 7",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/16%20-%20Notes%20from%20Underground,%20Part%20II.%20A%20Pr....mp3",
    ],
    [
      "A Faint Heart, Part 1",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/17%20-%20A%20Faint%20Heart,%20Part%201.mp3",
    ],
    [
      "A Faint Heart, Part 2",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/18%20-%20A%20Faint%20Heart,%20Part%202.mp3",
    ],
    [
      "A Faint Heart, Part 3",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/19%20-%20A%20Faint%20Heart,%20Part%203.mp3",
    ],
    [
      "A Faint Heart, Part 4",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/20%20-%20A%20Faint%20Heart,%20Part%204.mp3",
    ],
    [
      "A Christmas Tree and a Wedding",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/21%20-%20A%20Christmas%20Tree%20and%20a%20Wedding.mp3",
    ],
    [
      "Polzunkov, Part 1",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/22%20-%20Polzunkov,%20Part%201.mp3",
    ],
    [
      "Polzunkov, Part 2",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/23%20-%20Polzunkov,%20Part%202.mp3",
    ],
    [
      "A Little Hero, Part 1",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/24%20-%20A%20Little%20Hero,%20Part%201.mp3",
    ],
    [
      "A Little Hero, Part 2",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/25%20-%20A%20Little%20Hero,%20Part%202.mp3",
    ],
    [
      "A Little Hero, Part 3",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/26%20-%20A%20Little%20Hero,%20Part%203.mp3",
    ],
    [
      "Mr. Prohartchin, Part 1",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/27%20-%20Mr.%20Prohartchin,%20Part%201.mp3",
    ],
    [
      "Mr. Prohartchin, Part 2",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/28%20-%20Mr.%20Prohartchin,%20Part%202.mp3",
    ],
    [
      "Mr. Prohartchin, Part 3",
      "https://audiobooks11.b-cdn.net/54272bb2b2839a3e2c1c4328af4b0871/29%20-%20Mr.%20Prohartchin,%20Part%203.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function phantomOfTheOperaChapters(): Chapter[] {
  const bookId = 'phantom-of-the-opera'
  const items: Array<[string, string]> = [
    [
      "Prologue",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/1%20Prologue.mp3",
    ],
    [
      "Is It a Ghost?",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/2%20Is%20It%20a%20Ghost_.mp3",
    ],
    [
      "The New Margarita",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/3%20The%20New%20Margarita.mp3",
    ],
    [
      "The Mysterious Reason",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/4%20The%20Mysterious%20Reason.mp3",
    ],
    [
      "Box Five",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/5%20Box%20Five.mp3",
    ],
    [
      "The Enchanted Violin",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/6%20The%20Enchanted%20Violin.mp3",
    ],
    [
      "A Visit to Box Five",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/7%20A%20Visit%20to%20Box%20Five.mp3",
    ],
    [
      "Faust and What Followed",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/8%20Faust%20and%20What%20Followed.mp3",
    ],
    [
      "The Mysterious Brougham",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/9%20The%20Mysterious%20Brougham.mp3",
    ],
    [
      "At the Masked Ball",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/10%20At%20the%20Masked%20Ball.mp3",
    ],
    [
      "Forget the Name of the Man's Voice",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/11%20Forget%20the%20Name%20of%20the%20Man's%20Voice.mp3",
    ],
    [
      "Above the Trap-Doors",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/12%20Above%20the%20Trap-Doors.mp3",
    ],
    [
      "Apollo's Lyre",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/13%20Apollo's%20Lyre.mp3",
    ],
    [
      "A Master-stroke of the Trap-Door Lover",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/14%20A%20Master-stroke%20of%20the%20Trap-Door%20Lover.mp3",
    ],
    [
      "The Singular Attitude of a Safety-Pin",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/15%20The%20Singular%20Attitude%20of%20a%20Safety-Pin.mp3",
    ],
    [
      "Christine! Christine!",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/16%20Christine!%20Christine!.mp3",
    ],
    [
      "Mme. Giry's Revelations",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/17%20Mme.%20Giry's%20Revelations.mp3",
    ],
    [
      "The Safety-Pin Again",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/18%20The%20Safety-Pin%20Again.mp3",
    ],
    [
      "The Commissary, the Viscount and the Persian",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/19%20The%20Commissary,%20the%20Viscount%20and%20the%20Persian.mp3",
    ],
    [
      "The Viscount and the Persian",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/20%20The%20Viscount%20and%20the%20Persian.mp3",
    ],
    [
      "In the Cellars of the Opera",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/21%20In%20the%20Cellars%20of%20the%20Opera.mp3",
    ],
    [
      "Interesting Vicissitudes",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/22%20Interesting%20Vicissitudes.mp3",
    ],
    [
      "In the Torture Chamber",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/23%20In%20the%20Torture%20Chamber.mp3",
    ],
    [
      "The Tortures Begin",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/24%20The%20Tortures%20Begin.mp3",
    ],
    [
      "Barrels! Barrels!",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/25%20Barrels!%20Barrels!.mp3",
    ],
    [
      "The Scorpion or the Grasshopper: Which?",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/26%20The%20Scorpion%20or%20the%20Grasshopper_%20Which_.mp3",
    ],
    [
      "The End of the Ghost's Love Story",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/27%20The%20End%20of%20the%20Ghost's%20Love%20Story.mp3",
    ],
    [
      "Epilogue and the Paris Opera House",
      "https://audiobooks11.b-cdn.net/5504402dd216fbaf30c29615537d3060/28%20Epilogue%20and%20the%20Paris%20Opera%20House.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function worldEnglishBibleChapters(): Chapter[] {
  const bookId = 'world-english-bible'
  const items: Array<[string, string]> = [
    [
      "Psalm 005",
      "https://audiobooks11.b-cdn.net/561c80d89721488df85f1710688f3c42/Psalm%20005.mp3",
    ],
    [
      "Psalm 023",
      "https://audiobooks11.b-cdn.net/561c80d89721488df85f1710688f3c42/Psalm%20023.mp3",
    ],
    [
      "Psalm 027",
      "https://audiobooks11.b-cdn.net/561c80d89721488df85f1710688f3c42/Psalm%20027.mp3",
    ],
    [
      "Psalm 088",
      "https://audiobooks11.b-cdn.net/561c80d89721488df85f1710688f3c42/Psalm%20088.mp3",
    ],
    [
      "Psalm 096",
      "https://audiobooks11.b-cdn.net/561c80d89721488df85f1710688f3c42/Psalm%20096.mp3",
    ],
    [
      "Psalm 098",
      "https://audiobooks11.b-cdn.net/561c80d89721488df85f1710688f3c42/Psalm%20098.mp3",
    ],
    [
      "Psalm 123",
      "https://audiobooks11.b-cdn.net/561c80d89721488df85f1710688f3c42/Psalm%20123.mp3",
    ],
    [
      "Psalm 131",
      "https://audiobooks11.b-cdn.net/561c80d89721488df85f1710688f3c42/Psalm%20131.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function adventuresOfSherlockHolmesV2Chapters(): Chapter[] {
  const bookId = 'adventures-of-sherlock-holmes-v2'
  const items: Array<[string, string]> = [
    [
      "A Scandal in Bohemia",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/1%20A%20Scandal%20in%20Bohemia.mp3",
    ],
    [
      "The Red-Headed League",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/2%20The%20Red-Headed%20League.mp3",
    ],
    [
      "A Case of Identity",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/3%20A%20Case%20of%20Identity.mp3",
    ],
    [
      "The Boscombe Valley Mystery",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/4%20The%20Boscombe%20Valley%20Mystery.mp3",
    ],
    [
      "The Five Orange Pips",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/5%20The%20Five%20Orange%20Pips.mp3",
    ],
    [
      "The Man with the Twisted Lip",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/6%20The%20Man%20with%20the%20Twisted%20Lip.mp3",
    ],
    [
      "The Adventure of the Blue Carbuncle",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/7%20The%20Adventure%20of%20the%20Blue%20Carbuncle.mp3",
    ],
    [
      "The Adventure of the Speckled Band",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/8%20The%20Adventure%20of%20the%20Speckled%20Band.mp3",
    ],
    [
      "The Adventure of the Engineer's Thumb",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/9%20The%20Adventure%20of%20the%20Engineer's%20Thumb.mp3",
    ],
    [
      "The Adventure of the Noble Bachelor",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/10%20The%20Adventure%20of%20the%20Noble%20Bachelor.mp3",
    ],
    [
      "The Adventure of the Beryl Coronet",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/11%20The%20Adventure%20of%20the%20Beryl%20Coronet.mp3",
    ],
    [
      "The Adventure of the Copper Beeches",
      "https://audiobooks11.b-cdn.net/57e3ff81e7350a5135de3a3ba60779af/12%20The%20Adventure%20of%20the%20Copper%20Beeches.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function homericHymnsChapters(): Chapter[] {
  const bookId = 'homeric-hymns'
  const items: Array<[string, string]> = [
    [
      "Section 1",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%201.mp3",
    ],
    [
      "Section 2",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%202.mp3",
    ],
    [
      "Section 3",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%203.mp3",
    ],
    [
      "Section 4",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%204.mp3",
    ],
    [
      "Section 5",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%205.mp3",
    ],
    [
      "Section 6",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%206.mp3",
    ],
    [
      "Section 7",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%207.mp3",
    ],
    [
      "Section 8",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%208.mp3",
    ],
    [
      "Section 9",
      "https://audiobooks11.b-cdn.net/590c30a4fe0ea1efcd8a022d1cecb18d/Section%209.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function diaryOfANobodyChapters(): Chapter[] {
  const bookId = 'diary-of-a-nobody'
  const items: Array<[string, string]> = [
    [
      "Chapter 00",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2000.mp3",
    ],
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/59900c2176f2ca5146743dc16cdd61f8/Chapter%2023.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function sonnetsFromThePortugueseChapters(): Chapter[] {
  const bookId = 'sonnets-from-the-portuguese'
  const items: Array<[string, string]> = [
    [
      "I thought once how Theocritus had sung",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/1%20I%20thought%20once%20how%20Theocritus%20had%20sung.mp3",
    ],
    [
      "But only three in all God's universe",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/2%20But%20only%20three%20in%20all%20God’s%20universe.mp3",
    ],
    [
      "Unlike are we, unlike, o princely heart",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/3%20Unlike%20are%20we,%20unlike,%20o%20princely%20heart.mp3",
    ],
    [
      "Thou hast thy calling to some palace floor",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/4%20Thou%20hast%20thy%20calling%20to%20some%20palace%20floor.mp3",
    ],
    [
      "I lift my heavy heart up solemnly",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/5%20I%20lift%20my%20heavy%20heart%20up%20solemnly.mp3",
    ],
    [
      "Go from me. Yet I feel that I shall stand",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/6%20Go%20from%20me.%20Yet%20I%20feel%20that%20I%20shall%20stand.mp3",
    ],
    [
      "The face of all the world is changed, I think",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/7%20The%20face%20of%20all%20the%20world%20is%20changed,%20I%20think.mp3",
    ],
    [
      "What can I give thee back, O liberal",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/8%20What%20can%20I%20give%20thee%20back,%20O%20liberal.mp3",
    ],
    [
      "Can it be right to give what I can give?",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/9%20Can%20it%20be%20right%20to%20give%20what%20I%20can%20give_.mp3",
    ],
    [
      "Yet, love, mere love, is beautiful enough",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/10%20Yet,%20love,%20mere%20love,%20is%20beautiful%20enough.mp3",
    ],
    [
      "And therefore if to love can be desert",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/11%20And%20therefore%20if%20to%20love%20can%20be%20desert.mp3",
    ],
    [
      "Indeed this very love which is my boast",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/12%20Indeed%20this%20very%20love%20which%20is%20my%20boast.mp3",
    ],
    [
      "And wilt thou have me fashion into speech",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/13%20And%20wilt%20thou%20have%20me%20fashion%20into%20speech.mp3",
    ],
    [
      "If thou must love me, let it be for nought",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/14%20If%20thou%20must%20love%20me,%20let%20it%20be%20for%20nought.mp3",
    ],
    [
      "Accuse me not, beseech thee, that I wear",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/15%20Accuse%20me%20not,%20beseech%20thee,%20that%20I%20wear.mp3",
    ],
    [
      "And yet, because thou overcomest so",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/16%20And%20yet,%20because%20thou%20overcomest%20so.mp3",
    ],
    [
      "My poet, thou canst touch on all the notes",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/17%20My%20poet,%20thou%20canst%20touch%20on%20all%20the%20notes.mp3",
    ],
    [
      "I never gave a lock of hair away",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/18%20I%20never%20gave%20a%20lock%20of%20hair%20away.mp3",
    ],
    [
      "The soul's Rialto hath its merchandise",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/19%20The%20soul’s%20Rialto%20hath%20its%20merchandise.mp3",
    ],
    [
      "Beloved, my beloved, when I think",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/20%20Beloved,%20my%20beloved,%20when%20I%20think.mp3",
    ],
    [
      "Say over again, and yet once over again",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/21%20Say%20over%20again,%20and%20yet%20once%20over%20again.mp3",
    ],
    [
      "When our two souls stand up erect and strong",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/22%20When%20our%20two%20souls%20stand%20up%20erect%20and%20strong.mp3",
    ],
    [
      "Is it indeed so? If I lay here dead",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/23%20Is%20it%20indeed%20so_%20If%20I%20lay%20here%20dead.mp3",
    ],
    [
      "Let the world's sharpness, like a clasping knife",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/24%20Let%20the%20world’s%20sharpness,%20like%20a%20clasping%20knife.mp3",
    ],
    [
      "A heavy heart, Beloved, have I borne",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/25%20A%20heavy%20heart,%20Beloved,%20have%20I%20borne.mp3",
    ],
    [
      "I lived with visions for my company",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/26%20I%20lived%20with%20visions%20for%20my%20company.mp3",
    ],
    [
      "My own Beloved, who has lifted me",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/27%20My%20own%20Beloved,%20who%20has%20lifted%20me.mp3",
    ],
    [
      "My letters! all dead paper, mute and white!",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/28%20My%20letters!%20all%20dead%20paper,%20mute%20and%20white!.mp3",
    ],
    [
      "I think of thee!—my thoughts do twine and bud",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/29%20I%20think%20of%20thee!–my%20thoughts%20do%20twine%20and%20bud.mp3",
    ],
    [
      "I see thine image through my tears tonight",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/30%20I%20see%20thine%20image%20through%20my%20tears%20tonight.mp3",
    ],
    [
      "Thou comest! All is said without a word",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/31%20Thou%20comest!%20All%20is%20said%20without%20a%20word.mp3",
    ],
    [
      "The first time that the sun rose on thine oath",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/32%20The%20first%20time%20that%20the%20sun%20rose%20on%20thine%20oath.mp3",
    ],
    [
      "Yes, call me by my pet-name! Let me hear",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/33%20Yes,%20call%20me%20by%20my%20pet-name!%20Let%20me%20hear.mp3",
    ],
    [
      "With the same heart, I said, I'll answer thee",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/34%20With%20the%20same%20heart,%20I%20said,%20I’ll%20answer%20thee.mp3",
    ],
    [
      "If I leave all for thee, wilt thou exchange",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/35%20If%20I%20leave%20all%20for%20thee,%20wilt%20thou%20exchange.mp3",
    ],
    [
      "When we first met and loved, I did not build",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/36%20When%20we%20first%20met%20and%20loved,%20I%20did%20not%20build.mp3",
    ],
    [
      "Pardon, oh, pardon that my soul should make",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/37%20Pardon,%20oh,%20pardon%20that%20my%20soul%20should%20make.mp3",
    ],
    [
      "First time he kissed me, he but only kissed",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/38%20First%20time%20he%20kissed%20me,%20he%20but%20only%20kissed.mp3",
    ],
    [
      "Because thou hast the power and own'st the grace",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/39%20Because%20thou%20hast%20the%20power%20and%20own’st%20the%20grace.mp3",
    ],
    [
      "Oh yes! they love all through this world of ours!",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/40%20Oh%20yes!%20they%20love%20all%20through%20this%20world%20of%20ours!.mp3",
    ],
    [
      "I thank all who have loved me in their hearts",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/41%20I%20thank%20all%20who%20have%20loved%20me%20in%20their%20hearts.mp3",
    ],
    [
      "My future will not copy fair my past",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/42%20My%20future%20will%20not%20copy%20fair%20my%20past.mp3",
    ],
    [
      "How do I love thee? Let me count the ways",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/43%20How%20do%20I%20love%20thee_%20Let%20me%20count%20the%20ways.mp3",
    ],
    [
      "Beloved, thou hast brought me many flowers",
      "https://audiobooks11.b-cdn.net/5b81fc17395c843511404e0b74547826/44%20Beloved,%20thou%20hast%20brought%20me%20many%20flowers.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function countryBeyondChapters(): Chapter[] {
  const bookId = 'country-beyond'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/5b856ac98a5025f7daa6aa9ddc856693/Chapter%2023.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function madameBovaryChapters(): Chapter[] {
  const bookId = 'madame-bovary'
  const items: Array<[string, string]> = [
    [
      "Part I, Chapter One",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20One.mp3",
    ],
    [
      "Part I, Chapter Two",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20Two.mp3",
    ],
    [
      "Part I, Chapter Three",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20Three.mp3",
    ],
    [
      "Part I, Chapter Four",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20Four.mp3",
    ],
    [
      "Part I, Chapter Five",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20Five.mp3",
    ],
    [
      "Part I, Chapter Six",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20Six.mp3",
    ],
    [
      "Part I, Chapter Seven",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20Seven.mp3",
    ],
    [
      "Part I, Chapter Eight",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20Eight.mp3",
    ],
    [
      "Part I, Chapter Nine",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20I%2C%20Chapter%20Nine.mp3",
    ],
    [
      "Part II, Chapter One",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20One.mp3",
    ],
    [
      "Part II, Chapter Two",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Two.mp3",
    ],
    [
      "Part II, Chapter Three",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Three.mp3",
    ],
    [
      "Part II, Chapter Four",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Four.mp3",
    ],
    [
      "Part II, Chapter Five",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Five.mp3",
    ],
    [
      "Part II, Chapter Six",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Six.mp3",
    ],
    [
      "Part II, Chapter Seven",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Seven.mp3",
    ],
    [
      "Part II, Chapter Eight",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Eight.mp3",
    ],
    [
      "Part II, Chapter Nine",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Nine.mp3",
    ],
    [
      "Part II, Chapter Ten",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Ten.mp3",
    ],
    [
      "Part II, Chapter Eleven",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Eleven.mp3",
    ],
    [
      "Part II, Chapter Twelve",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Twelve.mp3",
    ],
    [
      "Part II, Chapter Thirteen",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Thirteen.mp3",
    ],
    [
      "Part II, Chapter Fourteen",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Fourteen.mp3",
    ],
    [
      "Part II, Chapter Fifteen",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20II%2C%20Chapter%20Fifteen.mp3",
    ],
    [
      "Part III, Chapter One",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20One.mp3",
    ],
    [
      "Part III, Chapter Two",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Two.mp3",
    ],
    [
      "Part III, Chapter Three",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Three.mp3",
    ],
    [
      "Part III, Chapter Four",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Four.mp3",
    ],
    [
      "Part III, Chapter Five",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Five.mp3",
    ],
    [
      "Part III, Chapter Six",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Six.mp3",
    ],
    [
      "Part III, Chapter Seven",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Seven.mp3",
    ],
    [
      "Part III, Chapter Eight",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Eight.mp3",
    ],
    [
      "Part III, Chapter Nine",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Nine.mp3",
    ],
    [
      "Part III, Chapter Ten",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Ten.mp3",
    ],
    [
      "Part III, Chapter Eleven",
      "https://audiobooks11.b-cdn.net/5e04ed7f262823db051ca737b52e584d/Part%20III%2C%20Chapter%20Eleven.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function brothersKaramazovChapters(): Chapter[] {
  const bookId = 'brothers-karamazov'
  const items: Array<[string, string]> = [
    [
      "Book 1 Chapter 1 - Fyodor Pavlovitch Karama",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/01%20-%20Book%201%20Chapter%201%20-%20Fyodor%20Pavlovitch%20Karama....mp3",
    ],
    [
      "Book 1 Chapter 2 - He Gets Rid of His Oldest Son",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/02%20-%20Book%201%20Chapter%202%20-%20He%20Gets%20Rid%20of%20His%20Oldest%20Son.mp3",
    ],
    [
      "Book 1 Chapter 3 - The Second Marrage And The",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/03%20-%20Book%201%20Chapter%203%20-%20The%20Second%20Marrage%20And%20The%20....mp3",
    ],
    [
      "Book 1 Chapter 4 - The Third Son, Alyosha",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/04%20-%20Book%201%20Chapter%204%20-%20The%20Third%20Son,%20Alyosha.mp3",
    ],
    [
      "Book 1 Chapter 5 - Elders",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/05%20-%20Book%201%20Chapter%205%20-%20Elders.mp3",
    ],
    [
      "Book 2 Chapter 1 - They Arrive at the Monast",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/06%20-%20Book%202%20Chapter%201%20-%20They%20Arrive%20at%20the%20Monast....mp3",
    ],
    [
      "Book 2 Chapter 2 - The Old Buffoon",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/07%20-%20Book%202%20Chapter%202%20-%20The%20Old%20Buffoon.mp3",
    ],
    [
      "Book 2 Chapter 3 - Peasant Women Who Hav",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/08%20-%20Book%202%20Chapter%203%20-%20Peasant%20Women%20Who%20Hav....mp3",
    ],
    [
      "Book 2 Chapter 4 - A Lady of Little Faith",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/09%20-%20Book%202%20Chapter%204%20-%20A%20Lady%20of%20Little%20Faith.mp3",
    ],
    [
      "Book 2 Chapter 5 - So Be it! So Be It!",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/10%20-%20Book%202%20Chapter%205%20-%20So%20Be%20it!%20So%20Be%20It!.mp3",
    ],
    [
      "Book 2 Chapter 6 - Why Is Such a Man Alive?",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/11%20-%20Book%202%20Chapter%206%20-%20Why%20Is%20Such%20a%20Man%20Alive_.mp3",
    ],
    [
      "Book 2 Chapter 7 - A Young Man Bent on a Car",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/12%20-%20Book%202%20Chapter%207%20-%20A%20Young%20Man%20Bent%20on%20a%20Car....mp3",
    ],
    [
      "Book 2 Chapter 8 - The Scandalous Scene",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/13%20-%20Book%202%20Chapter%208%20-%20The%20Scandalous%20Scene.mp3",
    ],
    [
      "Book 3 Chapter 1 - In the Servants' Quarters",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/14%20-%20Book%203%20Chapter%201%20-%20In%20the%20Servants'%20Quarters.mp3",
    ],
    [
      "Book 3 Chapter 2 - Lizaveta",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/15%20-%20Book%203%20Chapter%202%20-%20Lizaveta.mp3",
    ],
    [
      "Book 3 Chapter 3 - Confession of an Ardent H",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/16%20-%20Book%203%20Chapter%203%20-%20Confession%20of%20an%20Ardent%20H....mp3",
    ],
    [
      "Book 3 Chapter 4 - Confession of an Ardent H",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/17%20-%20Book%203%20Chapter%204%20-%20Confession%20of%20an%20Ardent%20H....mp3",
    ],
    [
      "Book 3 Chapter 5 - The Confession of a Passionat",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/18%20-%20Book%203%20Chapter%205%20-%20The%20Confession%20of%20a%20Passionat....mp3",
    ],
    [
      "Book 3 Chapter 6 - Smerdyakov",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/19%20-%20Book%203%20Chapter%206%20-%20Smerdyakov.mp3",
    ],
    [
      "Book 3 Chapter 7 - The Controversy",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/20%20-%20Book%203%20Chapter%207%20-%20The%20Controversy.mp3",
    ],
    [
      "Book 3 Chapter 8 - Over the Brandy",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/21%20-%20Book%203%20Chapter%208%20-%20Over%20the%20Brandy.mp3",
    ],
    [
      "Book 3 Chapter 9 - The Sensualists",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/22%20-%20Book%203%20Chapter%209%20-%20The%20Sensualists.mp3",
    ],
    [
      "Book 3 Chapter 10 - Both Together",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/23%20-%20Book%203%20Chapter%2010%20-%20Both%20Together.mp3",
    ],
    [
      "Book 3 Chapter 11 - Another Reputation Ruined",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/24%20-%20Book%203%20Chapter%2011%20-%20Another%20Reputation%20Ruined.mp3",
    ],
    [
      "Book 4 Chapter 1 - Father Ferapont",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/25%20-%20Book%204%20Chapter%201%20-%20Father%20Ferapont.mp3",
    ],
    [
      "Book 4 Chapter 2 - At His Father's",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/26%20-%20Book%204%20Chapter%202%20-%20At%20His%20Father's.mp3",
    ],
    [
      "Book 4 Chapter 3 - A Meeting with the Schoolb",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/27%20-%20Book%204%20Chapter%203%20-%20A%20Meeting%20with%20the%20Schoolb....mp3",
    ],
    [
      "Book 4 Chapter 4 - At the Hohlakovs'",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/28%20-%20Book%204%20Chapter%204%20-%20At%20the%20Hohlakovs'.mp3",
    ],
    [
      "Book 4 Chapter 5 - A Laceration in the Drawing-",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/29%20-%20Book%204%20Chapter%205%20-%20A%20Laceration%20in%20the%20Drawing-....mp3",
    ],
    [
      "Book 4 Chapter 6 - A Laceration in the Cottage",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/30%20-%20Book%204%20Chapter%206%20-%20A%20Laceration%20in%20the%20Cottage.mp3",
    ],
    [
      "Book 4 Chapter 7 - And in the Open Air",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/31%20-%20Book%204%20Chapter%207%20-%20And%20in%20the%20Open%20Air.mp3",
    ],
    [
      "Book 5 Chapter 1 - The Engagement",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/32%20-%20Book%205%20Chapter%201%20-%20The%20Engagement.mp3",
    ],
    [
      "Book 5 Chapter 2 - Smerdyakov with a Guitar",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/33%20-%20Book%205%20Chapter%202%20-%20Smerdyakov%20with%20a%20Guitar.mp3",
    ],
    [
      "Book 5 Chapter 3 - The Brothers Make Friends",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/34%20-%20Book%205%20Chapter%203%20-%20The%20Brothers%20Make%20Friends.mp3",
    ],
    [
      "Book 5 Chapter 4 - Rebellion",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/35%20-%20Book%205%20Chapter%204%20-%20Rebellion.mp3",
    ],
    [
      "Book 5 Chapter 5 - The Grand Inquisitor",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/36%20-%20Book%205%20Chapter%205%20-%20The%20Grand%20Inquisitor.mp3",
    ],
    [
      "Book 5 Chapter 6 - For Awhile a Very Obscure One",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/37%20-%20Book%205%20Chapter%206%20-%20For%20Awhile%20a%20Very%20Obscure%20One.mp3",
    ],
    [
      "Book 5 Chapter 7 - 'It's Always Worth While Spea",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/38%20-%20Book%205%20Chapter%207%20-%20'It's%20Always%20Worth%20While%20Spea....mp3",
    ],
    [
      "Book 6, Chapter 1 - Father Zossima and His Vi",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/39%20-%20Book%206,%20Chapter%201%20-%20Father%20Zossima%20and%20His%20Vi....mp3",
    ],
    [
      "Book 6 Chapter 2 - The Duel",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/40%20-%20Book%206%20Chapter%202%20-%20The%20Duel.mp3",
    ],
    [
      "Book 6 Chapter 3 - Conversations and Exhort",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/41%20-%20Book%206%20Chapter%203%20-%20Conversations%20and%20Exhort....mp3",
    ],
    [
      "Book 7 Chapter 1 - The Breath of Corruption",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/42%20-%20Book%207%20Chapter%201%20-%20The%20Breath%20of%20Corruption.mp3",
    ],
    [
      "Book 7 Chapter 2 - A Critical Moment",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/43%20-%20Book%207%20Chapter%202%20-%20A%20Critical%20Moment.mp3",
    ],
    [
      "Book 7 Chapter 3 - An Onion",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/44%20-%20Book%207%20Chapter%203%20-%20An%20Onion.mp3",
    ],
    [
      "Book 7 Chapter 4 - Cana of Galilee",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/45%20-%20Book%207%20Chapter%204%20-%20Cana%20of%20Galilee.mp3",
    ],
    [
      "Book 8 Chapter 1 - Kuzma Samsonov",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/46%20-%20Book%208%20Chapter%201%20-%20Kuzma%20Samsonov.mp3",
    ],
    [
      "Book 8 Chapter 2 - Lyagavy",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/47%20-%20Book%208%20Chapter%202%20-%20Lyagavy.mp3",
    ],
    [
      "Book 8 Chapter 3 - Gold-Mines",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/48%20-%20Book%208%20Chapter%203%20-%20Gold-Mines.mp3",
    ],
    [
      "Book 8 Chapter 4 - In the Dark",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/49%20-%20Book%208%20Chapter%204%20-%20In%20the%20Dark.mp3",
    ],
    [
      "Book 8 Chapter 5 - A Sudden Resolution",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/50%20-%20Book%208%20Chapter%205%20-%20A%20Sudden%20Resolution.mp3",
    ],
    [
      "Book 8 Chapter 6 - 'I Am Coming, too!'",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/51%20-%20Book%208%20Chapter%206%20-%20'I%20Am%20Coming,%20too!'.mp3",
    ],
    [
      "Book 8 Chapter 7 - The First and Rightful Lover",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/52%20-%20Book%208%20Chapter%207%20-%20The%20First%20and%20Rightful%20Lover.mp3",
    ],
    [
      "Book 8 Chapter 8 - Delirium",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/53%20-%20Book%208%20Chapter%208%20-%20Delirium.mp3",
    ],
    [
      "Book 9 Chapter 1 - The Beginning of Perhotin's Of",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/54%20-%20Book%209%20Chapter%201%20-%20The%20Beginning%20of%20Perhotin's%20Of....mp3",
    ],
    [
      "Book 9 Chapter 2 - The Alarm",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/55%20-%20Book%209%20Chapter%202%20-%20The%20Alarm.mp3",
    ],
    [
      "Book 9 Chapter 3 - The Sufferings of a Soul, the Fi",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/56%20-%20Book%209%20Chapter%203%20-%20The%20Sufferings%20of%20a%20Soul,%20the%20Fi....mp3",
    ],
    [
      "Book 9 Chapter 4 - The Second Ordeal",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/57%20-%20Book%209%20Chapter%204%20-%20The%20Second%20Ordeal.mp3",
    ],
    [
      "Book 9 Chapter 5 - The Third Ordeal",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/58%20-%20Book%209%20Chapter%205%20-%20The%20Third%20Ordeal.mp3",
    ],
    [
      "Book 9 Chapter 6 - The Prosecutor Catches Mitya",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/59%20-%20Book%209%20Chapter%206%20-%20The%20Prosecutor%20Catches%20Mitya.mp3",
    ],
    [
      "Book 9 Chapter 7 - Mitya's Great Secret. Rece",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/60%20-%20Book%209%20Chapter%207%20-%20Mitya's%20Great%20Secret.%20Rece....mp3",
    ],
    [
      "Book 9 Chapter 8 - The Evidences of the Witnesse",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/61%20-%20Book%209%20Chapter%208%20-%20The%20Evidences%20of%20the%20Witnesse....mp3",
    ],
    [
      "Book 9 Chapter 9 - They Carry Mitya Away",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/62%20-%20Book%209%20Chapter%209%20-%20They%20Carry%20Mitya%20Away.mp3",
    ],
    [
      "Book 10 Chapter 1 - Kolya Krassotkin",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/63%20-%20Book%2010%20Chapter%201%20-%20Kolya%20Krassotkin.mp3",
    ],
    [
      "Book 10 Chapter 2 - Children",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/64%20-%20Book%2010%20Chapter%202%20-%20Children.mp3",
    ],
    [
      "Book 10 Chapter 3 - The Schoolboy",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/65%20-%20Book%2010%20Chapter%203%20-%20The%20Schoolboy.mp3",
    ],
    [
      "Book 10 Chapter 4 - The Lost Dog",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/66%20-%20Book%2010%20Chapter%204%20-%20The%20Lost%20Dog.mp3",
    ],
    [
      "Book 10 Chapter 5 - By Ilusha's Bedside",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/67%20-%20Book%2010%20Chapter%205%20-%20By%20Ilusha's%20Bedside.mp3",
    ],
    [
      "Book 10 Chapter 6 - Precocity",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/68%20-%20Book%2010%20Chapter%206%20-%20Precocity.mp3",
    ],
    [
      "Book 10 Chapter 7 - Ilusha",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/69%20-%20Book%2010%20Chapter%207%20-%20Ilusha.mp3",
    ],
    [
      "Book 11 Chapter 1 - At Grushenka's",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/70%20-%20Book%2011%20Chapter%201%20-%20At%20Grushenka's.mp3",
    ],
    [
      "Book 11 Chapter 2 - The Injured Foot",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/71%20-%20Book%2011%20Chapter%202%20-%20The%20Injured%20Foot.mp3",
    ],
    [
      "Book 11 Chapter 3 - A Little Demon",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/72%20-%20Book%2011%20Chapter%203%20-%20A%20Little%20Demon.mp3",
    ],
    [
      "Book 11 Chapter 4 - A Hymn and a Secret",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/73%20-%20Book%2011%20Chapter%204%20-%20A%20Hymn%20and%20a%20Secret.mp3",
    ],
    [
      "Book 11 Chapter 5 - Not You, Not You!",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/74%20-%20Book%2011%20Chapter%205%20-%20Not%20You,%20Not%20You!.mp3",
    ],
    [
      "Book 11 Chapter 6 - The First Interview with S",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/75%20-%20Book%2011%20Chapter%206%20-%20The%20First%20Interview%20with%20S....mp3",
    ],
    [
      "Book 11 Chapter 7 - The Second Visit to Smer",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/76%20-%20Book%2011%20Chapter%207%20-%20The%20Second%20Visit%20to%20Smer....mp3",
    ],
    [
      "Book 11 Chapter 8 - The Third and Last Intervi",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/77%20-%20Book%2011%20Chapter%208%20-%20The%20Third%20and%20Last%20Intervi....mp3",
    ],
    [
      "Book 11 Chapter 9 - The Devil. Ivan's Nightmare",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/78%20-%20Book%2011%20Chapter%209%20-%20The%20Devil.%20Ivan's%20Nightmare.mp3",
    ],
    [
      "Book 11 Chapter 10 - 'It Was He Who Said That'",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/79%20-%20Book%2011%20Chapter%2010%20-%20'It%20Was%20He%20Who%20Said%20That'.mp3",
    ],
    [
      "Book 12 Chapter 1 - The Fatal Day",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/80%20-%20Book%2012%20Chapter%201%20-%20The%20Fatal%20Day.mp3",
    ],
    [
      "Book 12 Chapter 2 - Dangerous Witnesses",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/81%20-%20Book%2012%20Chapter%202%20-%20Dangerous%20Witnesses.mp3",
    ],
    [
      "Book 12 Chapter 3 - The Medical Experts and",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/82%20-%20Book%2012%20Chapter%203%20-%20The%20Medical%20Experts%20and%20....mp3",
    ],
    [
      "Book 12 Chapter 4 - Fortune Smiles on Mitya",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/83%20-%20Book%2012%20Chapter%204%20-%20Fortune%20Smiles%20on%20Mitya.mp3",
    ],
    [
      "Book 12 Chapter 5 - A Sudden Catastrophe",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/84%20-%20Book%2012%20Chapter%205%20-%20A%20Sudden%20Catastrophe.mp3",
    ],
    [
      "Book 12 Chapter 6 - The Prosecutor's Speech.",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/85%20-%20Book%2012%20Chapter%206%20-%20The%20Prosecutor's%20Speech.%20....mp3",
    ],
    [
      "Book 12 Chapter 7 - An Historical Survey",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/86%20-%20Book%2012%20Chapter%207%20-%20An%20Historical%20Survey.mp3",
    ],
    [
      "Book 12 Chapter 8 - A Treatise on Smerdyakov",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/87%20-%20Book%2012%20Chapter%208%20-%20A%20Treatise%20on%20Smerdyakov.mp3",
    ],
    [
      "Book 12 Chapter 9 - The Galloping Troika. The",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/88%20-%20Book%2012%20Chapter%209%20-%20The%20Galloping%20Troika.%20The%20....mp3",
    ],
    [
      "Book 12 Chapter 10 - The Speech for the Defen",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/89%20-%20Book%2012%20Chapter%2010%20-%20The%20Speech%20for%20the%20Defen....mp3",
    ],
    [
      "Book 12 Chapter 11 - There Was No Money. The",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/90%20-%20Book%2012%20Chapter%2011%20-%20There%20Was%20No%20Money.%20The....mp3",
    ],
    [
      "Book 12 Chapter 12 - And There Was No Murder",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/91%20-%20Book%2012%20Chapter%2012%20-%20And%20There%20Was%20No%20Murder....mp3",
    ],
    [
      "Book 12 Chapter 13 - A Corrupter of Thought",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/92%20-%20Book%2012%20Chapter%2013%20-%20A%20Corrupter%20of%20Thought.mp3",
    ],
    [
      "Book 12 Chapter 14 - The Peasants Stand Firm",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/93%20-%20Book%2012%20Chapter%2014%20-%20The%20Peasants%20Stand%20Firm.mp3",
    ],
    [
      "Epilogue Chapter 1 - Plans for Mitya's Escape",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/94%20-%20Epilogue%20Chapter%201%20-%20Plans%20for%20Mitya's%20Escape.mp3",
    ],
    [
      "Epilogue Chapter 2 - For a Moment the Lie Bec",
      "https://audiobooks11.b-cdn.net/5f391ad83a9f2c8c62900d15bce8da15/95%20-%20Epilogue%20Chapter%202%20-%20For%20a%20Moment%20the%20Lie%20Bec....mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function draculaChapters(): Chapter[] {
  const bookId = 'dracula'
  const items: Array<[string, string]> = [
    [
      "Jonathan Harker's Journal",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/1%20Jonathan%20Harker’s%20Journal.mp3",
    ],
    [
      "Letters—Lucy and Mina",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/2%20Letters—Lucy%20and%20Mina.mp3",
    ],
    [
      "Mina Murray's Journal",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/3%20Mina%20Murray’s%20Journal.mp3",
    ],
    [
      "Cutting from \"The Dailygraph,\" 8 August",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/4%20Cutting%20from%20“The%20Dailygraph,”%208%20August.mp3",
    ],
    [
      "Letter, Dr. Seward to Hon. Arthur Holmwood",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/5%20Letter,%20Dr.%20Seward%20to%20Hon.%20Arthur%20Holmwood.mp3",
    ],
    [
      "Lucy Westenra's Diary",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/6%20Lucy%20Westenra’s%20Diary.mp3",
    ],
    [
      "Dr. Seward's Diary",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/7%20Dr.%20Seward’s%20Diary.mp3",
    ],
    [
      "Mina Harker's Journal",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/8%20Mina%20Harker’s%20Journal.mp3",
    ],
    [
      "Dr. Seward's Phonograph Diary, spoken by Van Helsi",
      "https://audiobooks11.b-cdn.net/62dbc88f9407b9799b668e8727f40eae/9%20Dr.%20Seward’s%20Phonograph%20Diary,%20spoken%20by%20Van%20Helsi....mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function ghostBreakerChapters(): Chapter[] {
  const bookId = 'ghost-breaker'
  const items: Array<[string, string]> = [
    [
      "Cast Credit and Chapter 1 - Jarvis of Kent",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/01%20-%20Cast%20Credit%20and%20Chapter%201%20-%20Jarvis%20of%20Kent....mp3",
    ],
    [
      "The Blind Pursuit",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/02%20-%20The%20Blind%20Pursuit.mp3",
    ],
    [
      "In The Royal Suite",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/03%20-%20In%20The%20Royal%20Suite.mp3",
    ],
    [
      "An Oath of Allegiance",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/04%20-%20An%20Oath%20of%20Allegiance.mp3",
    ],
    [
      "Exit Jarvis, Laughing",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/05%20-%20Exit%20Jarvis,%20Laughing.mp3",
    ],
    [
      "Over the Sea and Far Away",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/06%20-%20Over%20the%20Sea%20and%20Far%20Away.mp3",
    ],
    [
      "The Ramance of the Castle",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/07%20-%20The%20Ramance%20of%20the%20Castle.mp3",
    ],
    [
      "The New Profession",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/08%20-%20The%20New%20Profession.mp3",
    ],
    [
      "Checkmate the First",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/09%20-%20Checkmate%20the%20First.mp3",
    ],
    [
      "A Wager with the Duke",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/10%20-%20A%20Wager%20with%20the%20Duke.mp3",
    ],
    [
      "When the Ship Comes In",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/11%20-%20When%20the%20Ship%20Comes%20In.mp3",
    ],
    [
      "Welcome to Seguro!",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/12%20-%20Welcome%20to%20Seguro!.mp3",
    ],
    [
      "Gentlemen, A Man!",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/13%20-%20Gentlemen,%20A%20Man!.mp3",
    ],
    [
      "More Obstacles",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/14%20-%20More%20Obstacles.mp3",
    ],
    [
      "Mysterious Influences",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/15%20-%20Mysterious%20Influences.mp3",
    ],
    [
      "As in Days of Old",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/16%20-%20As%20in%20Days%20of%20Old.mp3",
    ],
    [
      "Conclusion",
      "https://audiobooks11.b-cdn.net/64457e93bced1e38233e3fdaf9c4d71b/17%20-%20Conclusion.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function psychologyOfReligionChapters(): Chapter[] {
  const bookId = 'psychology-of-religion'
  const items: Array<[string, string]> = [
    [
      "Prefaces",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/Prefaces.mp3",
    ],
    [
      "I. - Introduction",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/I.%20-%20Introduction.mp3",
    ],
    [
      "II. - Sources for the Study of Conversion",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/II.%20-%20Sources%20for%20the%20Study%20of%20Conversion.mp3",
    ],
    [
      "III. - The Age of Conversion",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/III.%20-%20The%20Age%20of%20Conversion.mp3",
    ],
    [
      "IV. - The Motives and Forces Leading to Conversion",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/IV.%20-%20The%20Motives%20and%20Forces%20Leading%20to%20Conversion.mp3",
    ],
    [
      "V. - Experiences Preceeding Conversion",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/V.%20-%20Experiences%20Preceeding%20Conversion.mp3",
    ],
    [
      "VI. - The Mental and Bodily Affections immediately ac",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/VI.%20-%20The%20Mental%20and%20Bodily%20Affections%20immediately%20ac....mp3",
    ],
    [
      "VII. - In what Conversion Consists",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/VII.%20-%20In%20what%20Conversion%20Consists.mp3",
    ],
    [
      "VIII. - The Conscious and Sub-Conscious Elements i",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/VIII.%20-%20The%20Conscious%20and%20Sub-Conscious%20Elements%20i....mp3",
    ],
    [
      "IX. - The Quality of Feeling following Conversion",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/IX.%20-%20The%20Quality%20of%20Feeling%20following%20Conversion.mp3",
    ],
    [
      "X. - The Character of the New Life",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/X.%20-%20The%20Character%20of%20the%20New%20Life.mp3",
    ],
    [
      "XI. - Conversion as a Normal Human Experience",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XI.%20-%20Conversion%20as%20a%20Normal%20Human%20Experience.mp3",
    ],
    [
      "XII. - A General View of Conversion",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XII.%20-%20A%20General%20View%20of%20Conversion.mp3",
    ],
    [
      "XIII. - The Abnormal Aspect of Conversion",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XIII.%20-%20The%20Abnormal%20Aspect%20of%20Conversion.mp3",
    ],
    [
      "XIV. - Sources of Data",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XIV.%20-%20Sources%20of%20Data.mp3",
    ],
    [
      "XV. - The Religion of Childhood",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XV.%20-%20The%20Religion%20of%20Childhood.mp3",
    ],
    [
      "XVI. - Adolescence - Spontaneous Religious A",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XVI.%20-%20Adolescence%20-%20Spontaneous%20Religious%20A....mp3",
    ],
    [
      "XVII. - Adolescence - Storm and Stress",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XVII.%20-%20Adolescence%20-%20Storm%20and%20Stress.mp3",
    ],
    [
      "XVIII. - Adolescence - Doubt",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XVIII.%20-%20Adolescence%20-%20Doubt.mp3",
    ],
    [
      "XIX. - Adolescence - Alienation",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XIX.%20-%20Adolescence%20-%20Alienation.mp3",
    ],
    [
      "XX. - Adolescence - The Birth of a Larger Self",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XX.%20-%20Adolescence%20-%20The%20Birth%20of%20a%20Larger%20Self.mp3",
    ],
    [
      "XXI. - Adolescence - Substitutes for Religious F",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXI.%20-%20Adolescence%20-%20Substitutes%20for%20Religious%20F....mp3",
    ],
    [
      "XXII. - Adult Life - The Period of Reconstruction",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXII.%20-%20Adult%20Life%20-%20The%20Period%20of%20Reconstruction.mp3",
    ],
    [
      "XXIII. - External Influences",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXIII.%20-%20External%20Influences.mp3",
    ],
    [
      "XXIV - Growth without Definite Transitions",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXIV%20-%20Growth%20without%20Definite%20Transitions.mp3",
    ],
    [
      "XXV. - Adult Life - Beliefs",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXV.%20-%20Adult%20Life%20-%20Beliefs.mp3",
    ],
    [
      "XXVI. - Adult Life - Religious Feelings",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXVI.%20-%20Adult%20Life%20-%20Religious%20Feelings.mp3",
    ],
    [
      "XXVII. - Adult Life - Motives and Purposes",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXVII.%20-%20Adult%20Life%20-%20Motives%20and%20Purposes.mp3",
    ],
    [
      "XXVIII. - The Line of Growth Following Conversion",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXVIII.%20-%20The%20Line%20of%20Growth%20Following%20Conversion.mp3",
    ],
    [
      "XXIX. - Sanctification",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXIX.%20-%20Sanctification.mp3",
    ],
    [
      "XXX. - A General View of the Line of Religious Growth",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXX.%20-%20A%20General%20View%20of%20the%20Line%20of%20Religious%20Growth.mp3",
    ],
    [
      "XXXI. - Some Educational Inferences",
      "https://audiobooks11.b-cdn.net/652d0d1a477a574ccf07520ff1e2ac1b/XXXI.%20-%20Some%20Educational%20Inferences.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function kybalionChapters(): Chapter[] {
  const bookId = 'kybalion'
  const items: Array<[string, string]> = [
    [
      "Introduction",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Introduction.mp3",
    ],
    [
      "Chapter 1: Hermetic Philosophy",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%201_%20Hermetic%20Philosophy.mp3",
    ],
    [
      "Chapter 2: Seven Hermetic Principles",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%202_%20Seven%20Hermetic%20Principles.mp3",
    ],
    [
      "Chapter 3: Mental Transmutation",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%203_%20Mental%20Transmutation.mp3",
    ],
    [
      "Chapter 4: The All",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%204_%20The%20All.mp3",
    ],
    [
      "Chapter 5: The Mental Universe",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%205_%20The%20Mental%20Universe.mp3",
    ],
    [
      "Chapter 6: The Divine Paradox",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%206_%20The%20Divine%20Paradox.mp3",
    ],
    [
      "Chapter 7: \"The All\" in All",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%207_%20_The%20All_%20in%20All.mp3",
    ],
    [
      "Chapter 8: Planes of Correspondence",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%208_%20Planes%20of%20Correspondence.mp3",
    ],
    [
      "Chapter 9: Vibration",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%209_%20Vibration.mp3",
    ],
    [
      "Chapter 10: Polarity",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%2010_%20Polarity.mp3",
    ],
    [
      "Chapter 11: Rhythm",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%2011_%20Rhythm.mp3",
    ],
    [
      "Chapter 12: Causation",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%2012_%20Causation.mp3",
    ],
    [
      "Chapter 13: Gender",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%2013_%20Gender.mp3",
    ],
    [
      "Chapter 14: Mental Gender",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%2014_%20Mental%20Gender.mp3",
    ],
    [
      "Chapter 15: Hermetic Axioms",
      "https://audiobooks11.b-cdn.net/65482eaa8553bb0a527f886b077dea3c/Chapter%2015_%20Hermetic%20Axioms.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function threeGhostStoriesChapters(): Chapter[] {
  const bookId = 'three-ghost-stories'
  const items: Array<[string, string]> = [
    [
      "The Signal-Man",
      "https://audiobooks11.b-cdn.net/66e430ac4977add67d22a183a6e899a/01%20-%20The%20Signal-Man.mp3",
    ],
    [
      "The Haunted-House (Part A)",
      "https://audiobooks11.b-cdn.net/66e430ac4977add67d22a183a6e899a/02a%20-%20The%20Haunted-House.mp3",
    ],
    [
      "The Haunted-House (Part B)",
      "https://audiobooks11.b-cdn.net/66e430ac4977add67d22a183a6e899a/02b%20-%20The%20Haunted-House.mp3",
    ],
    [
      "The Trial For Murder",
      "https://audiobooks11.b-cdn.net/66e430ac4977add67d22a183a6e899a/03%20-%20The%20Trial%20For%20Murder.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function yogaSutrasOfPatanjaliChapters(): Chapter[] {
  const bookId = 'yoga-sutras-of-patanjali'
  const items: Array<[string, string]> = [
    [
      "Introduction to Book 1",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/01%20-%20Introduction%20to%20Book%201.mp3",
    ],
    [
      "Book 1",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/02%20-%20Book%201.mp3",
    ],
    [
      "Introduction to Book 2",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/03%20-%20Introduction%20to%20Book%202.mp3",
    ],
    [
      "Book 2 from 1 to 28",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/04%20-%20Book%202%20from%201%20to%2028.mp3",
    ],
    [
      "Book 2 from 29th to the end",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/05%20-%20Book%202%20from%2029th%20to%20the%20end.mp3",
    ],
    [
      "Introduction to Book 3",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/06%20-%20Introduction%20to%20Book%203.mp3",
    ],
    [
      "Book 3 from 1 to 28",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/07%20-%20Book%203%20from%201%20to%2028.mp3",
    ],
    [
      "Book 3 from 29th to the end",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/08%20-%20Book%203%20from%2029th%20to%20the%20end.mp3",
    ],
    [
      "Introduction to Book 4",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/09%20-%20Introduction%20to%20Book%204.mp3",
    ],
    [
      "Book 4",
      "https://audiobooks11.b-cdn.net/6789a52c9754f2d80c9a35cad46b1354/10%20-%20Book%204.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function anatomyOfTheHumanBodyPart1Chapters(): Chapter[] {
  const bookId = 'anatomy-of-the-human-body-part-1'
  const items: Array<[string, string]> = [
    [
      "Preface and Introduction",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/00%20-%20Preface%20and%20Introduction.mp3",
    ],
    [
      "Embryology; The Animal Cell",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/01%20-%20Embryology%3B%20The%20Animal%20Cell.mp3",
    ],
    [
      "The Ovum",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/02%20-%20The%20Ovum.mp3",
    ],
    [
      "The Spermatozoon; Fertilization of the Ovum",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/03%20-%20The%20Spermatozoon%3B%20Fertilization%20of%20the%20Ovum.mp3",
    ],
    [
      "Segmentation of the Fertilized Ovum",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/04%20-%20Segmentation%20of%20the%20Fertilized%20Ovum.mp3",
    ],
    [
      "The Neural Groove and Tube through The Yolk-sac",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/05%20-%20The%20Neural%20Groove%20and%20Tube%20through%20The%20Yolk-sac.mp3",
    ],
    [
      "Development of the Fetal Membranes and Pla",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/06%20-%20Development%20of%20the%20Fetal%20Membranes%20and%20Pla....mp3",
    ],
    [
      "The Branchial Region",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/07%20-%20The%20Branchial%20Region.mp3",
    ],
    [
      "Development of Body Cavities; Form of the Embr",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/08%20-%20Development%20of%20Body%20Cavities%3B%20Form%20of%20the%20Embr....mp3",
    ],
    [
      "Osteology: Introduction; Developmen",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/09%20-%20Osteology_%20Introduction%3B%20Developmen....mp3",
    ],
    [
      "Bone, Part 1",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/10%20-%20Bone%2C%20Part%201.mp3",
    ],
    [
      "Bone, Part 2",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/11%20-%20Bone%2C%20Part%202.mp3",
    ],
    [
      "The Vertebral Column; General Characteristics of",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/12%20-%20The%20Vertebral%20Column%3B%20General%20Characteristics%20of....mp3",
    ],
    [
      "The Cervical Vertebrae",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/13%20-%20The%20Cervical%20Vertebrae.mp3",
    ],
    [
      "The Thoracic Vertebrae; The Lumbar Ve",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/14%20-%20The%20Thoracic%20Vertebrae%3B%20The%20Lumbar%20Ve....mp3",
    ],
    [
      "The Sacral and Coccygeal Vertebrae",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/15%20-%20The%20Sacral%20and%20Coccygeal%20Vertebrae.mp3",
    ],
    [
      "The Vertebral Column as a Whole",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/16%20-%20The%20Vertebral%20Column%20as%20a%20Whole.mp3",
    ],
    [
      "The Thorax; The Sternum",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/17%20-%20The%20Thorax%3B%20The%20Sternum.mp3",
    ],
    [
      "The Ribs",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/18%20-%20The%20Ribs.mp3",
    ],
    [
      "The Costal Cartilages",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/19%20-%20The%20Costal%20Cartilages.mp3",
    ],
    [
      "The Skull; The Occipital Bone",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/20%20-%20The%20Skull%3B%20The%20Occipital%20Bone.mp3",
    ],
    [
      "The Parietal Bone; The Frontal Bone",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/21%20-%20The%20Parietal%20Bone%3B%20The%20Frontal%20Bone.mp3",
    ],
    [
      "The Temporal Bone, Part 1",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/22%20-%20The%20Temporal%20Bone%2C%20Part%201.mp3",
    ],
    [
      "The Temporal Bone, Part 2",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/23%20-%20The%20Temporal%20Bone%2C%20Part%202.mp3",
    ],
    [
      "The Sphenoid Bone",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/24%20-%20The%20Sphenoid%20Bone.mp3",
    ],
    [
      "The Ethmoid Bone",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/25%20-%20The%20Ethmoid%20Bone.mp3",
    ],
    [
      "The Facial Bones: The Nasal Bone; The Maxillae",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/26%20-%20The%20Facial%20Bones_%20The%20Nasal%20Bone%3B%20The%20Maxillae.mp3",
    ],
    [
      "The Lacrimal Bone; The Zygomatic Bone",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/27%20-%20The%20Lacrimal%20Bone%3B%20The%20Zygomatic%20Bone.mp3",
    ],
    [
      "The Palatine Bone",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/28%20-%20The%20Palatine%20Bone.mp3",
    ],
    [
      "The Inferior Nasal Concha; The Vomer",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/29%20-%20The%20Inferior%20Nasal%20Concha%3B%20The%20Vomer.mp3",
    ],
    [
      "The Mandible; The Hyoid Bone",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/30%20-%20The%20Mandible%3B%20The%20Hyoid%20Bone.mp3",
    ],
    [
      "The Exterior of the Skull, Part 1",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/31%20-%20The%20Exterior%20of%20the%20Skull%2C%20Part%201.mp3",
    ],
    [
      "The Exterior of the Skull, Part 2",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/32%20-%20The%20Exterior%20of%20the%20Skull%2C%20Part%202.mp3",
    ],
    [
      "The Interior of the Skull, Part 1",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/33%20-%20The%20Interior%20of%20the%20Skull%2C%20Part%201.mp3",
    ],
    [
      "The Interior of the Skull, Part 2",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/34%20-%20The%20Interior%20of%20the%20Skull%2C%20Part%202.mp3",
    ],
    [
      "The Extremities; The Clavicle",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/35%20-%20The%20Extremities%3B%20The%20Clavicle.mp3",
    ],
    [
      "The Scapula",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/36%20-%20The%20Scapula.mp3",
    ],
    [
      "The Humerus",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/37%20-%20The%20Humerus.mp3",
    ],
    [
      "The Ulna",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/38%20-%20The%20Ulna.mp3",
    ],
    [
      "The Radius",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/39%20-%20The%20Radius.mp3",
    ],
    [
      "The Carpus",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/40%20-%20The%20Carpus.mp3",
    ],
    [
      "The Metacarpus",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/41%20-%20The%20Metacarpus.mp3",
    ],
    [
      "The Phalanges of the Hand",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/42%20-%20The%20Phalanges%20of%20the%20Hand.mp3",
    ],
    [
      "The Hip Bone",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/43%20-%20The%20Hip%20Bone.mp3",
    ],
    [
      "The Pelvis",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/44%20-%20The%20Pelvis.mp3",
    ],
    [
      "The Femur, Part 1",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/45%20-%20The%20Femur%2C%20Part%201.mp3",
    ],
    [
      "The Femur, Part 2",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/46%20-%20The%20Femur%2C%20Part%202.mp3",
    ],
    [
      "The Patella; The Tibia",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/47%20-%20The%20Patella%3B%20The%20Tibia.mp3",
    ],
    [
      "The Fibula",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/48%20-%20The%20Fibula.mp3",
    ],
    [
      "The Tarsus",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/49%20-%20The%20Tarsus.mp3",
    ],
    [
      "The Metatarsus; The Phalanges of the Foot",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/50%20-%20The%20Metatarsus%3B%20The%20Phalanges%20of%20the%20Foot.mp3",
    ],
    [
      "Comparison of Bones of Hand and Foot; The Ses",
      "https://audiobooks11.b-cdn.net/67ea9496fe055f7bb798b698ae05678c/51%20-%20Comparison%20of%20Bones%20of%20Hand%20and%20Foot%3B%20The%20Ses....mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function metamorphosisChapters(): Chapter[] {
  const bookId = 'metamorphosis'
  const items: Array<[string, string]> = [
    [
      "I",
      "https://audiobooks11.b-cdn.net/6a6717e342bdf48c46d98d8bfe10d76f/I.mp3",
    ],
    [
      "II",
      "https://audiobooks11.b-cdn.net/6a6717e342bdf48c46d98d8bfe10d76f/II.mp3",
    ],
    [
      "III",
      "https://audiobooks11.b-cdn.net/6a6717e342bdf48c46d98d8bfe10d76f/III.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function odysseyVersion3Chapters(): Chapter[] {
  const bookId = 'odyssey-version-3'
  const items: Array<[string, string]> = [
    [
      "Book I",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20I.mp3",
    ],
    [
      "Book II",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20II.mp3",
    ],
    [
      "Book III",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20III.mp3",
    ],
    [
      "Book IV",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20IV.mp3",
    ],
    [
      "Book V",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20V.mp3",
    ],
    [
      "Book VI",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20VI.mp3",
    ],
    [
      "Book VII",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20VII.mp3",
    ],
    [
      "Book VIII",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20VIII.mp3",
    ],
    [
      "Book IX",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20IX.mp3",
    ],
    [
      "Book X",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20X.mp3",
    ],
    [
      "Book XI",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XI.mp3",
    ],
    [
      "Book XII",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XII.mp3",
    ],
    [
      "Book XIII",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XIII.mp3",
    ],
    [
      "Book XIV",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XIV.mp3",
    ],
    [
      "Book XV",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XV.mp3",
    ],
    [
      "Book XVI",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XVI.mp3",
    ],
    [
      "Book XVII",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XVII.mp3",
    ],
    [
      "Book XVIII",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XVIII.mp3",
    ],
    [
      "Book XIX",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XIX.mp3",
    ],
    [
      "Book XX",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XX.mp3",
    ],
    [
      "Book XXI",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XXI.mp3",
    ],
    [
      "Book XXII",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XXII.mp3",
    ],
    [
      "Book XXIII",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XXIII.mp3",
    ],
    [
      "Book XXIV",
      "https://audiobooks11.b-cdn.net/6c2479b095f3f6aafeee3ae8cf2e0d92/Book%20XXIV.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function blackBeautyVersion2Chapters(): Chapter[] {
  const bookId = 'black-beauty-version-2'
  const items: Array<[string, string]> = [
    [
      "My Early Home",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/01%20-%20My%20Early%20Home.mp3",
    ],
    [
      "The Hunt",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/02%20-%20The%20Hunt.mp3",
    ],
    [
      "My Breaking In",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/03%20-%20My%20Breaking%20In.mp3",
    ],
    [
      "Birtwick Park",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/04%20-%20Birtwick%20Park.mp3",
    ],
    [
      "A Fair Start",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/05%20-%20A%20Fair%20Start.mp3",
    ],
    [
      "Liberty",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/06%20-%20Liberty.mp3",
    ],
    [
      "Ginger",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/07%20-%20Ginger.mp3",
    ],
    [
      "Ginger's Story Continued",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/08%20-%20Ginger%27s%20Story%20Continued.mp3",
    ],
    [
      "Merrylegs",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/09%20-%20Merrylegs.mp3",
    ],
    [
      "A Talk in the Orchard",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/10%20-%20A%20Talk%20in%20the%20Orchard.mp3",
    ],
    [
      "Plain Speaking",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/11%20-%20Plain%20Speaking.mp3",
    ],
    [
      "A Stormy Day",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/12%20-%20A%20Stormy%20Day.mp3",
    ],
    [
      "The Devil's Trade Mark",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/13%20-%20The%20Devil%27s%20Trade%20Mark.mp3",
    ],
    [
      "James Howard",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/14%20-%20James%20Howard.mp3",
    ],
    [
      "The Old Ostler",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/15%20-%20The%20Old%20Ostler.mp3",
    ],
    [
      "The Fire",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/16%20-%20The%20Fire.mp3",
    ],
    [
      "John Manly's Talk",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/17%20-%20John%20Manly%27s%20Talk.mp3",
    ],
    [
      "Going for the Doctor",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/18%20-%20Going%20for%20the%20Doctor.mp3",
    ],
    [
      "Only Ignorance",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/19%20-%20Only%20Ignorance.mp3",
    ],
    [
      "Joe Green",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/20%20-%20Joe%20Green.mp3",
    ],
    [
      "The Parting",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/21%20-%20The%20Parting.mp3",
    ],
    [
      "Earlshall",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/22%20-%20Earlshall.mp3",
    ],
    [
      "A Strike for Liberty",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/23%20-%20A%20Strike%20for%20Liberty.mp3",
    ],
    [
      "The Lady Anne, or a Runaway Horse",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/24%20-%20The%20Lady%20Anne%2C%20or%20a%20Runaway%20Horse.mp3",
    ],
    [
      "Reuben Smith",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/25%20-%20Reuben%20Smith.mp3",
    ],
    [
      "How it Ended",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/26%20-%20How%20it%20Ended.mp3",
    ],
    [
      "Ruined and Going Downhill",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/27%20-%20Ruined%20and%20Going%20Downhill.mp3",
    ],
    [
      "A Job Horse and His Drivers",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/28%20-%20A%20Job%20Horse%20and%20His%20Drivers.mp3",
    ],
    [
      "Cockneys",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/29%20-%20Cockneys.mp3",
    ],
    [
      "A Thief",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/30%20-%20A%20Thief.mp3",
    ],
    [
      "A Humbug",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/31%20-%20A%20Humbug.mp3",
    ],
    [
      "A Horse Fair",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/32%20-%20A%20Horse%20Fair.mp3",
    ],
    [
      "A London Cab Horse",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/33%20-%20A%20London%20Cab%20Horse.mp3",
    ],
    [
      "An Old War Horse",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/34%20-%20An%20Old%20War%20Horse.mp3",
    ],
    [
      "Jerry Barker",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/35%20-%20Jerry%20Barker.mp3",
    ],
    [
      "The Sunday Cab",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/36%20-%20The%20Sunday%20Cab.mp3",
    ],
    [
      "The Golden Rule",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/37%20-%20The%20Golden%20Rule.mp3",
    ],
    [
      "Dolly and a Real Gentleman",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/38%20-%20Dolly%20and%20a%20Real%20Gentleman.mp3",
    ],
    [
      "Seedy Sam",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/39%20-%20Seedy%20Sam.mp3",
    ],
    [
      "Poor Ginger",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/40%20-%20Poor%20Ginger.mp3",
    ],
    [
      "The Butcher",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/41%20-%20The%20Butcher.mp3",
    ],
    [
      "The Election",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/42%20-%20The%20Election.mp3",
    ],
    [
      "A Friend in Need",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/43%20-%20A%20Friend%20in%20Need.mp3",
    ],
    [
      "Old Captain and His Successor",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/44%20-%20Old%20Captain%20and%20His%20Successor.mp3",
    ],
    [
      "Jerry's New Year",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/45%20-%20Jerry%27s%20New%20Year.mp3",
    ],
    [
      "Jakes and the Lady",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/46%20-%20Jakes%20and%20the%20Lady.mp3",
    ],
    [
      "Hard Times",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/47%20-%20Hard%20Times.mp3",
    ],
    [
      "Farmer Thoroughgood and His Grandson Willie",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/48%20-%20Farmer%20Thoroughgood%20and%20His%20Grandson%20Willie.mp3",
    ],
    [
      "My Last Home",
      "https://audiobooks11.b-cdn.net/6c82931c4886bb27c59b16c39eb1769b/49%20-%20My%20Last%20Home.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function frankensteinChapters(): Chapter[] {
  const bookId = 'frankenstein'
  const items: Array<[string, string]> = [
    [
      "Dedication and Preface",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/01%20-%20Dedication%20and%20Preface.mp3",
    ],
    [
      "Vol. I, Letter I",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/02%20-%20Vol.%20I%2C%20Letter%20I.mp3",
    ],
    [
      "Vol. I, Letter II",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/03%20-%20Vol.%20I%2C%20Letter%20II.mp3",
    ],
    [
      "Vol. I, Letter III",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/04%20-%20Vol.%20I%2C%20Letter%20III.mp3",
    ],
    [
      "Vol. I, Letter IV",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/05%20-%20Vol.%20I%2C%20Letter%20IV.mp3",
    ],
    [
      "Vol. I, Chapter I",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/06%20-%20Vol.%20I%2C%20Chapter%20I.mp3",
    ],
    [
      "Vol. I, Chapter II",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/07%20-%20Vol.%20I%2C%20Chapter%20II.mp3",
    ],
    [
      "Vol. I, Chapter III",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/08%20-%20Vol.%20I%2C%20Chapter%20III.mp3",
    ],
    [
      "Vol. I, Chapter IV",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/09%20-%20Vol.%20I%2C%20Chapter%20IV.mp3",
    ],
    [
      "Vol. I, Chapter V",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/10%20-%20Vol.%20I%2C%20Chapter%20V.mp3",
    ],
    [
      "Vol. I, Chapter VI",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/11%20-%20Vol.%20I%2C%20Chapter%20VI.mp3",
    ],
    [
      "Vol. I, Chapter VII",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/12%20-%20Vol.%20I%2C%20Chapter%20VII.mp3",
    ],
    [
      "Vol. II, Chapter I",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/13%20-%20Vol.%20II%2C%20Chapter%20I.mp3",
    ],
    [
      "Vol. II, Chapter II",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/14%20-%20Vol.%20II%2C%20Chapter%20II.mp3",
    ],
    [
      "Vol. II, Chapter III",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/15%20-%20Vol.%20II%2C%20Chapter%20III.mp3",
    ],
    [
      "Vol. II, Chapter IV",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/16%20-%20Vol.%20II%2C%20Chapter%20IV.mp3",
    ],
    [
      "Vol. II, Chapter V",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/17%20-%20Vol.%20II%2C%20Chapter%20V.mp3",
    ],
    [
      "Vol. II, Chapter VI",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/18%20-%20Vol.%20II%2C%20Chapter%20VI.mp3",
    ],
    [
      "Vol. II, Chapter VII",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/19%20-%20Vol.%20II%2C%20Chapter%20VII.mp3",
    ],
    [
      "Vol. II, Chapter VIII",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/20%20-%20Vol.%20II%2C%20Chapter%20VIII.mp3",
    ],
    [
      "Vol. II, Chapter IX",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/21%20-%20Vol.%20II%2C%20Chapter%20IX.mp3",
    ],
    [
      "Vol. III, Chapter I",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/22%20-%20Vol.%20III%2C%20Chapter%20I.mp3",
    ],
    [
      "Vol. III, Chapter II",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/23%20-%20Vol.%20III%2C%20Chapter%20II.mp3",
    ],
    [
      "Vol. III, Chapter III",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/24%20-%20Vol.%20III%2C%20Chapter%20III.mp3",
    ],
    [
      "Vol. III, Chapter IV",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/25%20-%20Vol.%20III%2C%20Chapter%20IV.mp3",
    ],
    [
      "Vol. III, Chapter V",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/26%20-%20Vol.%20III%2C%20Chapter%20V.mp3",
    ],
    [
      "Vol. III, Chapter VI",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/27%20-%20Vol.%20III%2C%20Chapter%20VI.mp3",
    ],
    [
      "Vol. III, Chapter VII",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/28%20-%20Vol.%20III%2C%20Chapter%20VII.mp3",
    ],
    [
      "Vol. III, Letters",
      "https://audiobooks11.b-cdn.net/6d8d9a7c37c8bfb524ff4c3cade089e7/29%20-%20Vol.%20III%2C%20Letters.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function henryVChapters(): Chapter[] {
  const bookId = 'henry-v'
  const items: Array<[string, string]> = [
    [
      "Act 1",
      "https://audiobooks11.b-cdn.net/6e04d616db75401ea03ce763bed25bab/1%20-%20Act%201.mp3",
    ],
    [
      "Act 2",
      "https://audiobooks11.b-cdn.net/6e04d616db75401ea03ce763bed25bab/2%20-%20Act%202.mp3",
    ],
    [
      "Act 3",
      "https://audiobooks11.b-cdn.net/6e04d616db75401ea03ce763bed25bab/3%20-%20Act%203.mp3",
    ],
    [
      "Act 4",
      "https://audiobooks11.b-cdn.net/6e04d616db75401ea03ce763bed25bab/4%20-%20Act%204.mp3",
    ],
    [
      "Act 5",
      "https://audiobooks11.b-cdn.net/6e04d616db75401ea03ce763bed25bab/5%20-%20Act%205.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function mertonOfTheMoviesChapters(): Chapter[] {
  const bookId = 'merton-of-the-movies'
  const items: Array<[string, string]> = [
    [
      "Dirty Work at the Border",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/01%20-%20Dirty%20Work%20at%20the%20Border.mp3",
    ],
    [
      "That Night - The Apartments of Cliffor Arm",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/02%20-%20That%20Night%20-%20The%20Apartments%20of%20Cliffor%20Arm....mp3",
    ],
    [
      "Western Stuff",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/03%20-%20Western%20Stuff.mp3",
    ],
    [
      "The Watcher at the Gate",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/04%20-%20The%20Watcher%20at%20the%20Gate.mp3",
    ],
    [
      "A Breach in the City Walls",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/05%20-%20A%20Breach%20in%20the%20City%20Walls.mp3",
    ],
    [
      "Under the Glass Tops, part 1",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/06a%20-%20Under%20the%20Glass%20Tops%2C%20part%201.mp3",
    ],
    [
      "Under the Glass Tops, part 2",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/06b%20-%20Under%20the%20Glass%20Tops%2C%20part%202.mp3",
    ],
    [
      "'Nothing To-Day, Dear!'",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/07%20-%20%27Nothing%20To-Day%2C%20Dear!%27.mp3",
    ],
    [
      "Clifford Armytage, the Outlaw",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/08%20-%20Clifford%20Armytage%2C%20the%20Outlaw.mp3",
    ],
    [
      "More Ways than One",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/09%20-%20More%20Ways%20than%20One.mp3",
    ],
    [
      "Of Shattered Illusions",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/10%20-%20Of%20Shattered%20Illusions.mp3",
    ],
    [
      "The Montague Girl Intervenes",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/11%20-%20The%20Montague%20Girl%20Intervenes.mp3",
    ],
    [
      "Alias Harold Parmalee",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/12%20-%20Alias%20Harold%20Parmalee.mp3",
    ],
    [
      "Genius Comes into Its Own",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/13%20-%20Genius%20Comes%20into%20Its%20Own.mp3",
    ],
    [
      "Out There Where Men Are Men",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/14%20-%20Out%20There%20Where%20Men%20Are%20Men.mp3",
    ],
    [
      "A New Trail",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/15%20-%20A%20New%20Trail.mp3",
    ],
    [
      "Of Sarah Nevada Montague",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/16%20-%20Of%20Sarah%20Nevada%20Montague.mp3",
    ],
    [
      "Miss Montague Uses Her Own Face",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/17%20-%20Miss%20Montague%20Uses%20Her%20Own%20Face.mp3",
    ],
    [
      "'Five Reels - 500 Laughs'",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/18%20-%20%27Five%20Reels%20-%20500%20Laughs%27.mp3",
    ],
    [
      "The Tragic Comedian",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/19%20-%20The%20Tragic%20Comedian.mp3",
    ],
    [
      "Onward and Upward",
      "https://audiobooks11.b-cdn.net/6e2dbca53b3763d2e1eeaec67c8d1888/20%20-%20Onward%20and%20Upward.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function littlePrincessVersion3Chapters(): Chapter[] {
  const bookId = 'little-princess-version-3'
  const items: Array<[string, string]> = [
    [
      "Sara",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%201%20-%20Sara.mp3",
    ],
    [
      "A French Lesson",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%202%20-%20A%20French%20Lesson.mp3",
    ],
    [
      "Ermengarde",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%203%20-%20Ermengarde.mp3",
    ],
    [
      "Lottie",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%204%20-%20Lottie.mp3",
    ],
    [
      "Becky",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%205%20-%20Becky.mp3",
    ],
    [
      "The Diamond Mines",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%206%20-%20The%20Diamond%20Mines.mp3",
    ],
    [
      "The Diamond Mines Again",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%207%20-%20The%20Diamond%20Mines%20Again.mp3",
    ],
    [
      "In the Attic",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%208%20-%20In%20the%20Attic.mp3",
    ],
    [
      "Melchisedec",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%209%20-%20Melchisedec.mp3",
    ],
    [
      "The Indian Gentleman",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2010%20-%20The%20Indian%20Gentleman.mp3",
    ],
    [
      "Ram Dass",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2011%20-%20Ram%20Dass.mp3",
    ],
    [
      "The Other Side of the Wall",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2012%20-%20The%20Other%20Side%20of%20the%20Wall.mp3",
    ],
    [
      "One of the Populace",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2013%20-%20One%20of%20the%20Populace.mp3",
    ],
    [
      "What Melchisedec Heard and S",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2014%20-%20What%20Melchisedec%20Heard%20and%20S....mp3",
    ],
    [
      "The Magic",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2015%20-%20The%20Magic.mp3",
    ],
    [
      "The Visitor",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2016%20-%20The%20Visitor.mp3",
    ],
    [
      "\"It is the Child!\"",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2017%20-%20_It%20is%20the%20Child!_.mp3",
    ],
    [
      "\"I Tried Not to Be\"",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2018%20-%20_I%20Tried%20Not%20to%20Be_.mp3",
    ],
    [
      "Anne",
      "https://audiobooks11.b-cdn.net/6e6f391edf869f25a0feab0850676b22/Chapter%2019%20-%20Anne.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function trueToTheOldFlagChapters(): Chapter[] {
  const bookId = 'true-to-the-old-flag'
  const items: Array<[string, string]> = [
    [
      "Preface",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/00%20-%20Preface.mp3",
    ],
    [
      "Chapter 01 A Frontier Farm",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/01%20-%20Chapter%2001%20A%20Frontier%20Farm.mp3",
    ],
    [
      "An Indian Raid",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/02%20-%20An%20Indian%20Raid.mp3",
    ],
    [
      "The Redskin Attack",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/03%20-%20The%20Redskin%20Attack.mp3",
    ],
    [
      "The Fight at Lexington",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/04%20-%20The%20Fight%20at%20Lexington.mp3",
    ],
    [
      "Bunker's Hill",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/05%20-%20Bunker%27s%20Hill.mp3",
    ],
    [
      "Scouting",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/06%20-%20Scouting.mp3",
    ],
    [
      "In the Forest",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/07%20-%20In%20the%20Forest.mp3",
    ],
    [
      "Quebec",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/08%20-%20Quebec.mp3",
    ],
    [
      "The Surprise of Trenton",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/09%20-%20The%20Surprise%20of%20Trenton.mp3",
    ],
    [
      "A Treacherous Planter",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/10%20-%20A%20Treacherous%20Planter.mp3",
    ],
    [
      "The Capture of Philadelphia",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/11%20-%20The%20Capture%20of%20Philadelphia.mp3",
    ],
    [
      "The Settler's Hut",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/12%20-%20The%20Settler%27s%20Hut.mp3",
    ],
    [
      "Saratoga",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/13%20-%20Saratoga.mp3",
    ],
    [
      "Rescued!",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/14%20-%20Rescued!.mp3",
    ],
    [
      "The Island Refuge",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/15%20-%20The%20Island%20Refuge.mp3",
    ],
    [
      "The Great Storm",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/16%20-%20The%20Great%20Storm.mp3",
    ],
    [
      "The Scout's Story",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/17%20-%20The%20Scout%27s%20Story.mp3",
    ],
    [
      "The Siege of Savannah",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/18%20-%20The%20Siege%20of%20Savannah.mp3",
    ],
    [
      "In an American Prison",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/19%20-%20In%20an%20American%20Prison.mp3",
    ],
    [
      "The War in South Carolina",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/20%20-%20The%20War%20in%20South%20Carolina.mp3",
    ],
    [
      "The End of the Struggle",
      "https://audiobooks11.b-cdn.net/6fb157a9105cf67d3fde981351b31a1f/21%20-%20The%20End%20of%20the%20Struggle.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function emmaAlternateChapters(): Chapter[] {
  const bookId = 'emma-alternate'
  const items: Array<[string, string]> = [
    [
      "Vol. 1 Ch. 01",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2001.mp3",
    ],
    [
      "Vol. 1 Ch. 02",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2002.mp3",
    ],
    [
      "Vol. 1 Ch. 03",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2003.mp3",
    ],
    [
      "Vol. 1 Ch. 04",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2004.mp3",
    ],
    [
      "Vol. 1 Ch. 05",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2005.mp3",
    ],
    [
      "Vol. 1 Ch. 06",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2006.mp3",
    ],
    [
      "Vol. 1 Ch. 07",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2007.mp3",
    ],
    [
      "Vol. 1 Ch. 08",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2008.mp3",
    ],
    [
      "Vol. 1 Ch. 09",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2009.mp3",
    ],
    [
      "Vol. 1 Ch. 10",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2010.mp3",
    ],
    [
      "Vol. 1 Ch. 11",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2011.mp3",
    ],
    [
      "Vol. 1 Ch. 12",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2012.mp3",
    ],
    [
      "Vol. 1 Ch. 13",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2013.mp3",
    ],
    [
      "Vol. 1 Ch. 14",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2014.mp3",
    ],
    [
      "Vol. 1 Ch. 15",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2015.mp3",
    ],
    [
      "Vol. 1 Ch. 16",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2016.mp3",
    ],
    [
      "Vol. 1 Ch. 17",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2017.mp3",
    ],
    [
      "Vol. 1 Ch. 18",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%201%20Ch.%2018.mp3",
    ],
    [
      "Vol. 2 Ch. 01",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2001.mp3",
    ],
    [
      "Vol. 2 Ch. 02",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2002.mp3",
    ],
    [
      "Vol. 2 Ch. 03",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2003.mp3",
    ],
    [
      "Vol. 2 Ch. 04",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2004.mp3",
    ],
    [
      "Vol. 2 Ch. 05",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2005.mp3",
    ],
    [
      "Vol. 2 Ch. 06",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2006.mp3",
    ],
    [
      "Vol. 2 Ch. 07",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2007.mp3",
    ],
    [
      "Vol. 2 Ch. 08",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2008.mp3",
    ],
    [
      "Vol. 2 Ch. 09",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2009.mp3",
    ],
    [
      "Vol. 2 Ch. 10",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2010.mp3",
    ],
    [
      "Vol. 2 Ch. 11",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2011.mp3",
    ],
    [
      "Vol. 2 Ch. 12",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2012.mp3",
    ],
    [
      "Vol. 2 Ch. 13",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2013.mp3",
    ],
    [
      "Vol. 2 Ch. 14",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2014.mp3",
    ],
    [
      "Vol. 2 Ch. 15",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2015.mp3",
    ],
    [
      "Vol. 2 Ch. 16",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2016.mp3",
    ],
    [
      "Vol. 2 Ch. 17",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2017.mp3",
    ],
    [
      "Vol. 2 Ch. 18",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%202%20Ch.%2018.mp3",
    ],
    [
      "Vol. 3 Ch. 01",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2001.mp3",
    ],
    [
      "Vol. 3 Ch. 02",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2002.mp3",
    ],
    [
      "Vol. 3 Ch. 03",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2003.mp3",
    ],
    [
      "Vol. 3 Ch. 04",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2004.mp3",
    ],
    [
      "Vol. 3 Ch. 05",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2005.mp3",
    ],
    [
      "Vol. 3 Ch. 06",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2006.mp3",
    ],
    [
      "Vol. 3 Ch. 07",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2007.mp3",
    ],
    [
      "Vol. 3 Ch. 08",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2008.mp3",
    ],
    [
      "Vol. 3 Ch. 09",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2009.mp3",
    ],
    [
      "Vol. 3 Ch. 10",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2010.mp3",
    ],
    [
      "Vol. 3 Ch. 11",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2011.mp3",
    ],
    [
      "Vol. 3 Ch. 12",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2012.mp3",
    ],
    [
      "Vol. 3 Ch. 13",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2013.mp3",
    ],
    [
      "Vol. 3 Ch. 14",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2014.mp3",
    ],
    [
      "Vol. 3 Ch. 15",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2015.mp3",
    ],
    [
      "Vol. 3 Ch. 16",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2016.mp3",
    ],
    [
      "Vol. 3 Ch. 17",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2017.mp3",
    ],
    [
      "Vol. 3 Ch. 18",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2018.mp3",
    ],
    [
      "Vol. 3 Ch. 19",
      "https://audiobooks11.b-cdn.net/704706d437845718efd56636a0ba4eca/Vol.%203%20Ch.%2019.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function lostGirlChapters(): Chapter[] {
  const bookId = 'lost-girl'
  const items: Array<[string, string]> = [
    [
      "Chapter I - THE DECLINE OF MANCHESTER HOUSE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20I%20-%20THE%20DECLINE%20OF%20MANCHESTER%20HOUSE.mp3",
    ],
    [
      "Chapter II - THE RISE OF ALVINA HOUGHTON",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20II%20-%20THE%20RISE%20OF%20ALVINA%20HOUGHTON.mp3",
    ],
    [
      "Chapter III - THE MATERNITY NURSE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20III%20-%20THE%20MATERNITY%20NURSE.mp3",
    ],
    [
      "Chapter IV - TWO WOMEN DIE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20IV%20-%20TWO%20WOMEN%20DIE.mp3",
    ],
    [
      "Chapter V (Part 1) - THE BEAU",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20V%20(Part%201)%20-%20THE%20BEAU.mp3",
    ],
    [
      "Chapter V (Part 2) - THE BEAU",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20V%20(Part%202)%20-%20THE%20BEAU.mp3",
    ],
    [
      "Chapter VI (Part 1) - HOUGHTON'S LAST ENDE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20VI%20(Part%201)%20-%20HOUGHTON'S%20LAST%20ENDE....mp3",
    ],
    [
      "Chapter VI (Part 2) - HOUGHTON'S LAST ENDE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20VI%20(Part%202)%20-%20HOUGHTON'S%20LAST%20ENDE....mp3",
    ],
    [
      "Chapter VII (Part 1) - NATCHA-KEE-TAWARA",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20VII%20(Part%201)%20-%20NATCHA-KEE-TAWARA.mp3",
    ],
    [
      "Chapter VII (Part 2) - NATCHA-KEE-TAWARA",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20VII%20(Part%202)%20-%20NATCHA-KEE-TAWARA.mp3",
    ],
    [
      "Chapter VIII (Part 1) - CICCIO",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20VIII%20(Part%201)%20-%20CICCIO.mp3",
    ],
    [
      "Chapter VIII (Part 2) - CICCIO",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20VIII%20(Part%202)%20-%20CICCIO.mp3",
    ],
    [
      "Chapter IX (Part 1) - ALVINA BECOMES ALLAYE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20IX%20(Part%201)%20-%20ALVINA%20BECOMES%20ALLAYE.mp3",
    ],
    [
      "Chapter IX (Part 2) - ALVINA BECOMES ALLAYE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20IX%20(Part%202)%20-%20ALVINA%20BECOMES%20ALLAYE.mp3",
    ],
    [
      "Chapter X - (Part 1) - THE FALL OF MANCHESTER H",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20X%20-%20(Part%201)%20-%20THE%20FALL%20OF%20MANCHESTER%20H....mp3",
    ],
    [
      "Chapter X - (Part 2) - THE FALL OF MANCHESTER H",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20X%20-%20(Part%202)%20-%20THE%20FALL%20OF%20MANCHESTER%20H....mp3",
    ],
    [
      "Chapter XI (Part 1) - HONOURABLE ENGAGEM",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20XI%20(Part%201)%20-%20HONOURABLE%20ENGAGEM....mp3",
    ],
    [
      "Chapter XI (Part 2) - HONOURABLE ENGAGEM",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20XI%20(Part%202)%20-%20HONOURABLE%20ENGAGEM....mp3",
    ],
    [
      "Chapter XII - ALLAYE ALSO IS ENGAGED",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20XII%20-%20ALLAYE%20ALSO%20IS%20ENGAGED.mp3",
    ],
    [
      "Chapter XIII - THE WEDDED WIFE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20XIII%20-%20THE%20WEDDED%20WIFE.mp3",
    ],
    [
      "Chapter XIV - THE JOURNEY ACROSS",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20XIV%20-%20THE%20JOURNEY%20ACROSS.mp3",
    ],
    [
      "Chapter XV - THE PLACE CALLED CALIFANO",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20XV%20-%20THE%20PLACE%20CALLED%20CALIFANO.mp3",
    ],
    [
      "Chapter XVI - SUSPENSE",
      "https://audiobooks11.b-cdn.net/71398ace82e01996df4d2f8affed2f33/Chapter%20XVI%20-%20SUSPENSE.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function snowWhiteAndTheSevenDwarfsChapters(): Chapter[] {
  const bookId = 'snow-white-and-the-seven-dwarfs'
  const items: Array<[string, string]> = [
    [
      "Dramatis Personae",
      "https://audiobooks11.b-cdn.net/73540dd94fb27397c8bd66783bcc4270/Dramatis%20Personae.mp3",
    ],
    [
      "Scene I: The Throne Room in Queen Brangomar's Pal",
      "https://audiobooks11.b-cdn.net/73540dd94fb27397c8bd66783bcc4270/Scene%20I_%20The%20Throne%20Room%20in%20Queen%20Brangomar's%20Pal....mp3",
    ],
    [
      "Scene II: In the Forest",
      "https://audiobooks11.b-cdn.net/73540dd94fb27397c8bd66783bcc4270/Scene%20II_%20In%20the%20Forest.mp3",
    ],
    [
      "Scene III: The House of the Seven Dwarfs",
      "https://audiobooks11.b-cdn.net/73540dd94fb27397c8bd66783bcc4270/Scene%20III_%20The%20House%20of%20the%20Seven%20Dwarfs.mp3",
    ],
    [
      "Scene IV: Where the Witch Lives",
      "https://audiobooks11.b-cdn.net/73540dd94fb27397c8bd66783bcc4270/Scene%20IV_%20Where%20the%20Witch%20Lives.mp3",
    ],
    [
      "Scene V: The House of the Seven Dwarfs",
      "https://audiobooks11.b-cdn.net/73540dd94fb27397c8bd66783bcc4270/Scene%20V_%20The%20House%20of%20the%20Seven%20Dwarfs.mp3",
    ],
    [
      "Scene VI: A Glade in the Deep Wood",
      "https://audiobooks11.b-cdn.net/73540dd94fb27397c8bd66783bcc4270/Scene%20VI_%20A%20Glade%20in%20the%20Deep%20Wood.mp3",
    ],
    [
      "Scene VII: The Throne Room of the Palace",
      "https://audiobooks11.b-cdn.net/73540dd94fb27397c8bd66783bcc4270/Scene%20VII_%20The%20Throne%20Room%20of%20the%20Palace.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function dreamPsychologyChapters(): Chapter[] {
  const bookId = 'dream-psychology'
  const items: Array<[string, string]> = [
    [
      "Introduction",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/1%20Introduction.mp3",
    ],
    [
      "Dreams Have a Meaning",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/2%20Dreams%20Have%20a%20Meaning.mp3",
    ],
    [
      "The Dream Mechanism",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/3%20The%20Dream%20Mechanism.mp3",
    ],
    [
      "Why the Dream Disguises the Desires",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/4%20Why%20the%20Dream%20Disguises%20the%20Desires.mp3",
    ],
    [
      "Dream Analysis",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/5%20Dream%20Analysis.mp3",
    ],
    [
      "Sex in Dreams",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/6%20Sex%20in%20Dreams.mp3",
    ],
    [
      "The Wish in Dreams",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/7%20The%20Wish%20in%20Dreams.mp3",
    ],
    [
      "The Function of the Dream",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/8%20The%20Function%20of%20the%20Dream.mp3",
    ],
    [
      "The Primary and Secondary Process - Regression",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/9%20The%20Primary%20and%20Secondary%20Process%20-%20Regression.mp3",
    ],
    [
      "The Unconscious and Consiousness - Reality",
      "https://audiobooks11.b-cdn.net/73629318ff7ed4e3859808bc0c319751/10%20The%20Unconscious%20and%20Consiousness%20-%20Reality.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function aroundTheWorldInEightyDaysChapters(): Chapter[] {
  const bookId = 'around-the-world-in-eighty-days'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/78bccd1bb6ebba593366d70d7da739e4/Chapter%2037.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function crimeAndPunishmentVersion2Chapters(): Chapter[] {
  const bookId = 'crime-and-punishment-version-2'
  const items: Array<[string, string]> = [
    [
      "Preface",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Preface.mp3",
    ],
    [
      "Part I, Chapter 01",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20I%2C%20Chapter%2001.mp3",
    ],
    [
      "Part I, Chapter 02a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20I%2C%20Chapter%2002a.mp3",
    ],
    [
      "Part I, Chapter 02b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20I%2C%20Chapter%2002b.mp3",
    ],
    [
      "Part I, Chapter 03",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20I%2C%20Chapter%2003.mp3",
    ],
    [
      "Part I, Chapter 04",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20I%2C%20Chapter%2004.mp3",
    ],
    [
      "Part I, Chapter 05",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20I%2C%20Chapter%2005.mp3",
    ],
    [
      "Part I, Chapter 06",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20I%2C%20Chapter%2006.mp3",
    ],
    [
      "Part I, Chapter 07",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20I%2C%20Chapter%2007.mp3",
    ],
    [
      "Part II, Chapter 01a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2001a.mp3",
    ],
    [
      "Part II, Chapter 01b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2001b.mp3",
    ],
    [
      "Part II, Chapter 02",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2002.mp3",
    ],
    [
      "Part II, Chapter 03",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2003.mp3",
    ],
    [
      "Part II, Chapter 04",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2004.mp3",
    ],
    [
      "Part II, Chapter 05",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2005.mp3",
    ],
    [
      "Part II, Chapter 06a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2006a.mp3",
    ],
    [
      "Part II, Chapter 06b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2006b.mp3",
    ],
    [
      "Part II, Chapter 07a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2007a.mp3",
    ],
    [
      "Part II, Chapter 07b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20II%2C%20Chapter%2007b.mp3",
    ],
    [
      "Part III, Chapter 01",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20III%2C%20Chapter%2001.mp3",
    ],
    [
      "Part III, Chapter 02",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20III%2C%20Chapter%2002.mp3",
    ],
    [
      "Part III, Chapter 03",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20III%2C%20Chapter%2003.mp3",
    ],
    [
      "Part III, Chapter 04",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20III%2C%20Chapter%2004.mp3",
    ],
    [
      "Part III, Chapter 05a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20III%2C%20Chapter%2005a.mp3",
    ],
    [
      "Part III, Chapter 05b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20III%2C%20Chapter%2005b.mp3",
    ],
    [
      "Part III, Chapter 06",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20III%2C%20Chapter%2006.mp3",
    ],
    [
      "Part IV, Chapter 01",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20IV%2C%20Chapter%2001.mp3",
    ],
    [
      "Part IV, Chapter 02",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20IV%2C%20Chapter%2002.mp3",
    ],
    [
      "Part IV, Chapter 03",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20IV%2C%20Chapter%2003.mp3",
    ],
    [
      "Part IV, Chapter 04a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20IV%2C%20Chapter%2004a.mp3",
    ],
    [
      "Part IV, Chapter 04b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20IV%2C%20Chapter%2004b.mp3",
    ],
    [
      "Part IV, Chapter 05a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20IV%2C%20Chapter%2005a.mp3",
    ],
    [
      "Part IV, Chapter 05b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20IV%2C%20Chapter%2005b.mp3",
    ],
    [
      "Part IV, Chapter 06",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20IV%2C%20Chapter%2006.mp3",
    ],
    [
      "Part V, Chapter 01a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20V%2C%20Chapter%2001a.mp3",
    ],
    [
      "Part V, Chapter 01b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20V%2C%20Chapter%2001b.mp3",
    ],
    [
      "Part V, Chapter 02",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20V%2C%20Chapter%2002.mp3",
    ],
    [
      "Part V, Chapter 03",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20V%2C%20Chapter%2003.mp3",
    ],
    [
      "Part V, Chapter 04a",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20V%2C%20Chapter%2004a.mp3",
    ],
    [
      "Part V, Chapter 04b",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20V%2C%20Chapter%2004b.mp3",
    ],
    [
      "Part V, Chapter 05",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20V%2C%20Chapter%2005.mp3",
    ],
    [
      "Part VI, Chapter 01",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20VI%2C%20Chapter%2001.mp3",
    ],
    [
      "Part VI, Chapter 02",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20VI%2C%20Chapter%2002.mp3",
    ],
    [
      "Part VI, Chapter 03",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20VI%2C%20Chapter%2003.mp3",
    ],
    [
      "Part VI, Chapter 04",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20VI%2C%20Chapter%2004.mp3",
    ],
    [
      "Part VI, Chapter 05",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20VI%2C%20Chapter%2005.mp3",
    ],
    [
      "Part VI, Chapter 06",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20VI%2C%20Chapter%2006.mp3",
    ],
    [
      "Part VI, Chapter 07",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20VI%2C%20Chapter%2007.mp3",
    ],
    [
      "Part VI, Chapter 08",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Part%20VI%2C%20Chapter%2008.mp3",
    ],
    [
      "Epilogue, Chapter 01",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Epilogue%2C%20Chapter%2001.mp3",
    ],
    [
      "Epilogue, Chapter 02",
      "https://audiobooks11.b-cdn.net/7a198c7becf1b92574d58b3017a4d954/Epilogue%2C%20Chapter%2002.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function janeEyreVersion2Chapters(): Chapter[] {
  const bookId = 'jane-eyre-version-2'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/7ab5758e3b1ac0a712648b44dd72b28f/Chapter%2038.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function greatGatsbyVersion3Chapters(): Chapter[] {
  const bookId = 'great-gatsby-version-3'
  const items: Array<[string, string]> = [
    [
      "Chapter I",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/I.mp3",
    ],
    [
      "Chapter II",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/II.mp3",
    ],
    [
      "Chapter III",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/III.mp3",
    ],
    [
      "Chapter IV",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/IV.mp3",
    ],
    [
      "Chapter V",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/V.mp3",
    ],
    [
      "Chapter VI",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/VI.mp3",
    ],
    [
      "Chapter VII",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/VII.mp3",
    ],
    [
      "Chapter VIII",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/VIII.mp3",
    ],
    [
      "Chapter IX",
      "https://audiobooks11.b-cdn.net/7b8a9879e76f011c4b9cf5e2ad4c7535/IX.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function taleOfTwoCitiesChapters(): Chapter[] {
  const bookId = 'tale-of-two-cities'
  const items: Array<[string, string]> = [
    [
      "I.I: The Period",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/I.I_%20The%20Period.mp3",
    ],
    [
      "I.II: The Mail",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/I.II_%20The%20Mail.mp3",
    ],
    [
      "I.III: The Night Shadows",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/I.III_%20The%20Night%20Shadows.mp3",
    ],
    [
      "I.IV: The Preparation",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/I.IV_%20The%20Preparation.mp3",
    ],
    [
      "I.V: The Wineshop",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/I.V_%20The%20Wineshop.mp3",
    ],
    [
      "I.VI: The Shoemaker",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/I.VI_%20The%20Shoemaker.mp3",
    ],
    [
      "II.I: Five Years Later",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.I_%20Five%20Years%20Later.mp3",
    ],
    [
      "II.II: A Sight",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.II_%20A%20Sight.mp3",
    ],
    [
      "II.III: A Disappointment",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.III_%20A%20Disappointment.mp3",
    ],
    [
      "II.IV: Congratulatory",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.IV_%20Congratulatory.mp3",
    ],
    [
      "II.V: The Jackal",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.V_%20The%20Jackal.mp3",
    ],
    [
      "II.VI: Hundreds of People",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.VI_%20Hundreds%20of%20People.mp3",
    ],
    [
      "II.VII: Monseigneur in Town",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.VII_%20Monseigneur%20in%20Town.mp3",
    ],
    [
      "II.VIII: Monseigneur in the Country",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.VIII_%20Monseigneur%20in%20the%20Country.mp3",
    ],
    [
      "II.IX: The Gorgon's Head",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.IX_%20The%20Gorgon's%20Head.mp3",
    ],
    [
      "II.X: Two Promises",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.X_%20Two%20Promises.mp3",
    ],
    [
      "II.XI: A Companion Picture",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XI_%20A%20Companion%20Picture.mp3",
    ],
    [
      "II.XII: The Fellow of Delicacy",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XII_%20The%20Fellow%20of%20Delicacy.mp3",
    ],
    [
      "II.XIII: The Fellow of no Delicacy",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XIII_%20The%20Fellow%20of%20no%20Delicacy.mp3",
    ],
    [
      "II.XIV: The Honest Tradesman",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XIV_%20The%20Honest%20Tradesman.mp3",
    ],
    [
      "II.XV: Knitting",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XV_%20Knitting.mp3",
    ],
    [
      "II.XVI: Still Knitting",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XVI_%20Still%20Knitting.mp3",
    ],
    [
      "II.XVII: One Night",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XVII_%20One%20Night.mp3",
    ],
    [
      "II.XVIII: Nine Days",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XVIII_%20Nine%20Days.mp3",
    ],
    [
      "II.XIX: An Opinion",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XIX_%20An%20Opinion.mp3",
    ],
    [
      "II.XX: A Plea",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XX_%20A%20Plea.mp3",
    ],
    [
      "II.XXI: Echoing Footsteps",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XXI_%20Echoing%20Footsteps.mp3",
    ],
    [
      "II.XXII: The Sea Still Rises",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XXII_%20The%20Sea%20Still%20Rises.mp3",
    ],
    [
      "II.XXIII: Fire Rises",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XXIII_%20Fire%20Rises.mp3",
    ],
    [
      "II.XXIV: Drawn to the Loadstone Rock",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/II.XXIV_%20Drawn%20to%20the%20Loadstone%20Rock.mp3",
    ],
    [
      "III.I: In Secret",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.I_%20In%20Secret.mp3",
    ],
    [
      "III.II: The Grindstone",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.II_%20The%20Grindstone.mp3",
    ],
    [
      "III.III: The Shadow",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.III_%20The%20Shadow.mp3",
    ],
    [
      "III.IV: Calm in Storm",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.IV_%20Calm%20in%20Storm.mp3",
    ],
    [
      "III.V: The Woodsawyer",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.V_%20The%20Woodsawyer.mp3",
    ],
    [
      "III.VI: Triumph",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.VI_%20Triumph.mp3",
    ],
    [
      "III.VII: A Knock at the Door",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.VII_%20A%20Knock%20at%20the%20Door.mp3",
    ],
    [
      "III.VIII: A Hand at Cards",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.VIII_%20A%20Hand%20at%20Cards.mp3",
    ],
    [
      "III.IX: The Game Made",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.IX_%20The%20Game%20Made.mp3",
    ],
    [
      "III.X: The Substance of the Shadow",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.X_%20The%20Substance%20of%20the%20Shadow.mp3",
    ],
    [
      "III.XI: Dusk",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.XI_%20Dusk.mp3",
    ],
    [
      "III.XII: Darkness",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.XII_%20Darkness.mp3",
    ],
    [
      "III.XIII: Fiftytwo",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.XIII_%20Fiftytwo.mp3",
    ],
    [
      "III.XIV: The Knitting Done",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.XIV_%20The%20Knitting%20Done.mp3",
    ],
    [
      "III.XV: The Footsteps Die Out For Ever",
      "https://audiobooks11.b-cdn.net/7e00728ef1d346b497970b7541b64675/III.XV_%20The%20Footsteps%20Die%20Out%20For%20Ever.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function holyKoranChapters(): Chapter[] {
  const bookId = 'holy-koran'
  const items: Array<[string, string]> = [
    [
      "Surah 001: The Opening (Al-Fatiha)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20001_%20The%20Opening%20(Al-Fatiha).mp3",
    ],
    [
      "Surah 002: The cow (Al-Baqara) Part 1",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20002_%20The%20cow%20(Al-Baqara)%20Part%201.mp3",
    ],
    [
      "Surah 002: The cow (Al-Baqara) Part 2",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20002_%20The%20cow%20(Al-Baqara)%20Part%202.mp3",
    ],
    [
      "Surah 003: The Family Of 'Imran (Al-E-Imran)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20003_%20The%20Family%20Of%20'Imran%20(Al-E-Imran).mp3",
    ],
    [
      "Surah 004: Women (An-Nisa)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20004_%20Women%20(An-Nisa).mp3",
    ],
    [
      "Surah 005: The Table (Al-Maeda)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20005_%20The%20Table%20(Al-Maeda).mp3",
    ],
    [
      "Surah 006: Cattle (Al-Anaam)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20006_%20Cattle%20(Al-Anaam).mp3",
    ],
    [
      "Surah 007: The Heights (Al-Araf)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20007_%20The%20Heights%20(Al-Araf).mp3",
    ],
    [
      "Surah 008: Spoils Of War (Al-Anfal)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20008_%20Spoils%20Of%20War%20(Al-Anfal).mp3",
    ],
    [
      "Surah 009: Repentance (Al-Tawba)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20009_%20Repentance%20(Al-Tawba).mp3",
    ],
    [
      "Surah 010: Jonah (Yunus)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20010_%20Jonah%20(Yunus).mp3",
    ],
    [
      "Surah 011: Hud",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20011_%20Hud.mp3",
    ],
    [
      "Surah 012: Joseph (Yusuf)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20012_%20Joseph%20(Yusuf).mp3",
    ],
    [
      "Surah 013: The Thunder (Al-Rad)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20013_%20The%20Thunder%20(Al-Rad).mp3",
    ],
    [
      "Surah 014: Abraham (Ibrahim)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20014_%20Abraham%20(Ibrahim).mp3",
    ],
    [
      "Surah 015: Stoneland (Al-Hijr)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20015_%20Stoneland%20(Al-Hijr).mp3",
    ],
    [
      "Surah 016: The Bee (An-Nahl)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20016_%20The%20Bee%20(An-Nahl).mp3",
    ],
    [
      "Surah 017: The Night Journey (Al-Isra)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20017_%20The%20Night%20Journey%20(Al-Isra).mp3",
    ],
    [
      "Surah 018: The Cave (Al-Kahf)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20018_%20The%20Cave%20(Al-Kahf).mp3",
    ],
    [
      "Surah 019: Mary (Maryam)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20019_%20Mary%20(Maryam).mp3",
    ],
    [
      "Surah 020: Ta-Ha",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20020_%20Ta-Ha.mp3",
    ],
    [
      "Surah 021: The Prophets (Al-Anbiya)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20021_%20The%20Prophets%20(Al-Anbiya).mp3",
    ],
    [
      "Surah 022: The Pilgrimage (Al-Hajj)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20022_%20The%20Pilgrimage%20(Al-Hajj).mp3",
    ],
    [
      "Surah 023: The Believers (Al-Mumenoon)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20023_%20The%20Believers%20(Al-Mumenoon).mp3",
    ],
    [
      "Surah 024: The Light (Al-Noor)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20024_%20The%20Light%20(Al-Noor).mp3",
    ],
    [
      "Surah 025: The Standard (Al-Furqan)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20025_%20The%20Standard%20(Al-Furqan).mp3",
    ],
    [
      "Surah 026: The Poets (Al-Shuara)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20026_%20The%20Poets%20(Al-Shuara).mp3",
    ],
    [
      "Surah 027: The Ants (Al-Naml)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20027_%20The%20Ants%20(Al-Naml).mp3",
    ],
    [
      "Surah 028: The Stories (Al-Qasas)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20028_%20The%20Stories%20(Al-Qasas).mp3",
    ],
    [
      "Surah 029: The Spider (Al-Ankaboot)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20029_%20The%20Spider%20(Al-Ankaboot).mp3",
    ],
    [
      "Surah 030: The Romans (Al-Room)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20030_%20The%20Romans%20(Al-Room).mp3",
    ],
    [
      "Surah 031: Luqman",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20031_%20Luqman.mp3",
    ],
    [
      "Surah 032: The Worship (As-Sajda)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20032_%20The%20Worship%20(As-Sajda).mp3",
    ],
    [
      "Surah 033: The Clans (Al-Ahzab)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20033_%20The%20Clans%20(Al-Ahzab).mp3",
    ],
    [
      "Surah 034: Saba",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20034_%20Saba.mp3",
    ],
    [
      "Surah 035: The Originator (Fatir)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20035_%20The%20Originator%20(Fatir).mp3",
    ],
    [
      "Surah 036: Ya-seen",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20036_%20Ya-seen.mp3",
    ],
    [
      "Surah 037: Those Who Set The Ranks (As-Saaffat)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20037_%20Those%20Who%20Set%20The%20Ranks%20(As-Saaffat).mp3",
    ],
    [
      "Surah 038: The Letter Sad",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20038_%20The%20Letter%20Sad.mp3",
    ],
    [
      "Surah 039: The Troops (Az-Zumar)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20039_%20The%20Troops%20(Az-Zumar).mp3",
    ],
    [
      "Surah 040: The Forgiver (God) (Al-Ghafir)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20040_%20The%20Forgiver%20(God)%20(Al-Ghafir).mp3",
    ],
    [
      "Surah 041: Explained In Detail (Fussilat)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20041_%20Explained%20In%20Detail%20(Fussilat).mp3",
    ],
    [
      "Surah 042: Council (Ash-Shura)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20042_%20Council%20(Ash-Shura).mp3",
    ],
    [
      "Surah 043: Ornaments Of Gold (Az-Zukhruf)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20043_%20Ornaments%20Of%20Gold%20(Az-Zukhruf).mp3",
    ],
    [
      "Surah 044: Smoke (Ad-Dukhan)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20044_%20Smoke%20(Ad-Dukhan).mp3",
    ],
    [
      "Surah 045: Crouching (Al-Jathiya)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20045_%20Crouching%20(Al-Jathiya).mp3",
    ],
    [
      "Surah 046: The Wind-Curved Sandhills (Al-Ahqaf)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20046_%20The%20Wind-Curved%20Sandhills%20(Al-Ahqaf).mp3",
    ],
    [
      "Surah 047: Muhammad",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20047_%20Muhammad.mp3",
    ],
    [
      "Surah 048: Victory (Al-Fath)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20048_%20Victory%20(Al-Fath).mp3",
    ],
    [
      "Surah 049: The Private Apartments (Al-Hujraat)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20049_%20The%20Private%20Apartments%20(Al-Hujraat).mp3",
    ],
    [
      "Surah 050: The Letter Qaf",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20050_%20The%20Letter%20Qaf.mp3",
    ],
    [
      "Surah 051: The Winnowing Winds (Adh-Dhariyat)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20051_%20The%20Winnowing%20Winds%20(Adh-Dhariyat).mp3",
    ],
    [
      "Surah 052: The Mount (At-Tur)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20052_%20The%20Mount%20(At-Tur).mp3",
    ],
    [
      "Surah 053: The Star (An-Najm)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20053_%20The%20Star%20(An-Najm).mp3",
    ],
    [
      "Surah 054: The Moon (Al-Qamar)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20054_%20The%20Moon%20(Al-Qamar).mp3",
    ],
    [
      "Surah 055: The Beneficent (Ar-Rahman)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20055_%20The%20Beneficent%20(Ar-Rahman).mp3",
    ],
    [
      "Surah 056: The Event (Al-Waqia)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20056_%20The%20Event%20(Al-Waqia).mp3",
    ],
    [
      "Surah 057: The Iron (Al-Hadid)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20057_%20The%20Iron%20(Al-Hadid).mp3",
    ],
    [
      "Surah 058: The Pleading Woman (Al-Mujadila)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20058_%20The%20Pleading%20Woman%20(Al-Mujadila).mp3",
    ],
    [
      "Surah 059: Exile (Al-Hashr)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20059_%20Exile%20(Al-Hashr).mp3",
    ],
    [
      "Surah 060: She that is to be Examined (Al-Mumtahina)",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surah%20060_%20She%20that%20is%20to%20be%20Examined%20(Al-Mumtahina).mp3",
    ],
    [
      "Surahs 061-065",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20061-065.mp3",
    ],
    [
      "Surahs 066-070",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20066-070.mp3",
    ],
    [
      "Surahs 071-075",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20071-075.mp3",
    ],
    [
      "Surahs 076-080",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20076-080.mp3",
    ],
    [
      "Surahs 081-085",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20081-085.mp3",
    ],
    [
      "Surahs 086-090",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20086-090.mp3",
    ],
    [
      "Surahs 091-095",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20091-095.mp3",
    ],
    [
      "Surahs 096-100",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20096-100.mp3",
    ],
    [
      "Surahs 101-114",
      "https://audiobooks11.b-cdn.net/7e7df5a786ca2a98535488593f03d1d8/Surahs%20101-114.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function adventuresOfPinocchioChapters(): Chapter[] {
  const bookId = 'adventures-of-pinocchio'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapte%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/7f016aedd590110b8478d59b1ab26dc3/Chapter%2036.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function candideChapters(): Chapter[] {
  const bookId = 'candide'
  const items: Array<[string, string]> = [
    [
      "Chapter 00",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2000.mp3",
    ],
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/7f2950e1568b18e31842add54965ac82/Chapter%2030.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function memoirsOfSherlockHolmesChapters(): Chapter[] {
  const bookId = 'memoirs-of-sherlock-holmes'
  const items: Array<[string, string]> = [
    [
      "Silver Blaze",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/Silver%20Blaze.mp3",
    ],
    [
      "The Yellow Face",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20yellow%20face.mp3",
    ],
    [
      "The Stock-Broker's Clerk",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20stock-broker's%20clerk.mp3",
    ],
    [
      "The \"Gloria Scott\"",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20_Gloria%20Scott_.mp3",
    ],
    [
      "The Musgrave Ritual",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20Musgrave%20ritual.mp3",
    ],
    [
      "The Reigate Puzzle",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20Reigate%20puzzle.mp3",
    ],
    [
      "The Crooked Man",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20crooked%20man.mp3",
    ],
    [
      "The Resident Patient",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20resident%20patient.mp3",
    ],
    [
      "The Greek Interpreter",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20Greek%20interpreter.mp3",
    ],
    [
      "The Naval Treaty",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20naval%20treaty.mp3",
    ],
    [
      "The Final Problem",
      "https://audiobooks11.b-cdn.net/7fa1ca674783c2077edd2ae74830b929/The%20final%20problem.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function notesFromTheUndergroundChapters(): Chapter[] {
  const bookId = 'notes-from-the-underground'
  const items: Array<[string, string]> = [
    [
      "Part 1 Chapter 1",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%201.mp3",
    ],
    [
      "Part 1 Chapter 2",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%202.mp3",
    ],
    [
      "Part 1 Chapter 3",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%203.mp3",
    ],
    [
      "Part 1 Chapter 4",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%204.mp3",
    ],
    [
      "Part 1 Chapter 5",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%205.mp3",
    ],
    [
      "Part 1 Chapter 6",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%206.mp3",
    ],
    [
      "Part 1 Chapter 7",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%207.mp3",
    ],
    [
      "Part 1 Chapter 8",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%208.mp3",
    ],
    [
      "Part 1 Chapter 9",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%209.mp3",
    ],
    [
      "Part 1 Chapter 10-11",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%201%20Chapter%2010-11.mp3",
    ],
    [
      "Part 2 Chapter 1",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%201.mp3",
    ],
    [
      "Part 2 Chapter 2",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%202.mp3",
    ],
    [
      "Part 2 Chapter 3",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%203.mp3",
    ],
    [
      "Part 2 Chapter 4",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%204.mp3",
    ],
    [
      "Part 2 Chapter 5",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%205.mp3",
    ],
    [
      "Part 2 Chapter 6",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%206.mp3",
    ],
    [
      "Part 2 Chapter 7",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%207.mp3",
    ],
    [
      "Part 2 Chapter 8",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%208.mp3",
    ],
    [
      "Part 2 Chapter 9",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%209.mp3",
    ],
    [
      "Part 2 Chapter 10",
      "https://audiobooks11.b-cdn.net/81382e2f3671f5482f0355e1135cc11/Part%202%20Chapter%2010.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function heartOfDarknessChapters(): Chapter[] {
  const bookId = 'heart-of-darkness'
  const items: Array<[string, string]> = [
    [
      "Chapter 1 Part 1",
      "https://audiobooks11.b-cdn.net/81c526d7022e93c85cb33b826e467abd/Chapter%201%20Part%201.mp3",
    ],
    [
      "Chapter 1 Part 2",
      "https://audiobooks11.b-cdn.net/81c526d7022e93c85cb33b826e467abd/Chapter%201%20Part%202.mp3",
    ],
    [
      "Chapter 2 Part 1",
      "https://audiobooks11.b-cdn.net/81c526d7022e93c85cb33b826e467abd/Chapter%202%20Part%201.mp3",
    ],
    [
      "Chapter 2 Part 2",
      "https://audiobooks11.b-cdn.net/81c526d7022e93c85cb33b826e467abd/Chapter%202%20Part%202.mp3",
    ],
    [
      "Chapter 3 Part 1",
      "https://audiobooks11.b-cdn.net/81c526d7022e93c85cb33b826e467abd/Chapter%203%20Part%201.mp3",
    ],
    [
      "Chapter 3 Part 2",
      "https://audiobooks11.b-cdn.net/81c526d7022e93c85cb33b826e467abd/Chapter%203%20Part%202.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function meditationsChapters(): Chapter[] {
  const bookId = 'meditations'
  const items: Array<[string, string]> = [
    [
      "Book I",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20I.mp3",
    ],
    [
      "Book II",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20II.mp3",
    ],
    [
      "Book III",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20III.mp3",
    ],
    [
      "Book IV",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20IV.mp3",
    ],
    [
      "Book V",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20V.mp3",
    ],
    [
      "Book VI",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20VI.mp3",
    ],
    [
      "Book VII",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20VII.mp3",
    ],
    [
      "Book VIII",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20VIII.mp3",
    ],
    [
      "Book IX",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20IX.mp3",
    ],
    [
      "Book X",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20X.mp3",
    ],
    [
      "Book XI",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20XI.mp3",
    ],
    [
      "Book XII",
      "https://audiobooks11.b-cdn.net/82b44e2f70e94acc398c00097bef4ac3/Book%20XII.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function adventuresOfTomSawyerChapters(): Chapter[] {
  const bookId = 'adventures-of-tom-sawyer'
  const items: Array<[string, string]> = [
    [
      "Chapters 01 to 02",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2001%20to%2002.mp3",
    ],
    [
      "Chapters 03 to 04",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2003%20to%2004.mp3",
    ],
    [
      "Chapters 05 to 06",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2005%20to%2006.mp3",
    ],
    [
      "Chapters 07 to 08",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2007%20to%2008.mp3",
    ],
    [
      "Chapters 09 to 10",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2009%20to%2010.mp3",
    ],
    [
      "Chapters 11 to 12",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2011%20to%2012.mp3",
    ],
    [
      "Chapters 13 to 15",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2013%20to%2015.mp3",
    ],
    [
      "Chapters 16 to 17",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2016%20to%2017.mp3",
    ],
    [
      "Chapters 18 to 20",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2018%20to%2020.mp3",
    ],
    [
      "Chapters 21 to 23",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2021%20to%2023.mp3",
    ],
    [
      "Chapters 24 to 25",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2024%20to%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapter%2026.mp3",
    ],
    [
      "Chapters 27 to 28",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2027%20to%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapter%2030.mp3",
    ],
    [
      "Chapters 31 to 32",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2031%20to%2032.mp3",
    ],
    [
      "Chapters 33 to 35",
      "https://audiobooks11.b-cdn.net/82d2d800efb3915f2346a65d119bf24d/Chapters%2033%20to%2035.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function railwayChildrenChapters(): Chapter[] {
  const bookId = 'railway-children'
  const items: Array<[string, string]> = [
    [
      "The Beginning of Things",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2001%20-%20The%20Beginning%20of%20Things.mp3",
    ],
    [
      "Peter's Coal-mine",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2002%20-%20Peter's%20Coal-mine.mp3",
    ],
    [
      "The Old Gentleman",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2003%20-%20The%20Old%20Gentleman.mp3",
    ],
    [
      "The Engine Burglar",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2004%20-%20The%20Engine%20Burglar.mp3",
    ],
    [
      "Prisoners and Captives",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2005%20-%20Prisoners%20and%20Captives.mp3",
    ],
    [
      "Saviours of the Train",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2006%20-%20Saviours%20of%20the%20Train.mp3",
    ],
    [
      "For Valour",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2007%20-%20For%20Valour.mp3",
    ],
    [
      "The Amateur Firemen",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2008%20-%20The%20Amateur%20Firemen.mp3",
    ],
    [
      "The Pride of Perks",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2009%20-%20The%20Pride%20of%20Perks.mp3",
    ],
    [
      "The Terrible Secret",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2010%20-%20The%20Terrible%20Secret.mp3",
    ],
    [
      "The Hound in the Red Jersey",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2011%20-%20The%20Hound%20in%20the%20Red%20Jersey.mp3",
    ],
    [
      "What Bobbie Brought Home",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2012%20-%20What%20Bobbie%20Brought%20Home.mp3",
    ],
    [
      "The Hound's Grandfather",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2013%20-%20The%20Hound's%20Grandfather.mp3",
    ],
    [
      "The End",
      "https://audiobooks11.b-cdn.net/82ef1f6cfbedaaa531941c291f6298f8/Chapter%2014%20-%20The%20End.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function masteryChapters(): Chapter[] {
  const bookId = 'mastery'
  const items: Array<[string, string]> = [
    [
      "Mastery — Read by ALP",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20ALP.mp3",
    ],
    [
      "Mastery — Read by AS",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20AS.mp3",
    ],
    [
      "Mastery — Read by AW",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20AW.mp3",
    ],
    [
      "Mastery — Read by BM",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20BM.mp3",
    ],
    [
      "Mastery — Read by BW",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20BW.mp3",
    ],
    [
      "Mastery — Read by CMP",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20CMP.mp3",
    ],
    [
      "Mastery — Read by CS",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20CS.mp3",
    ],
    [
      "Mastery — Read by DL",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20DL.mp3",
    ],
    [
      "Mastery — Read by EEP",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20EEP.mp3",
    ],
    [
      "Mastery — Read by ELLI",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20ELLI.mp3",
    ],
    [
      "Mastery — Read by JCM",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20JCM.mp3",
    ],
    [
      "Mastery — Read by JM",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20JM.mp3",
    ],
    [
      "Mastery — Read by LAH",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20LAH.mp3",
    ],
    [
      "Mastery — Read by LB",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20LB.mp3",
    ],
    [
      "Mastery — Read by LLW",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20LLW.mp3",
    ],
    [
      "Mastery — Read by PM",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20PM.mp3",
    ],
    [
      "Mastery — Read by RDS",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20RDS.mp3",
    ],
    [
      "Mastery — Read by RG",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20RG.mp3",
    ],
    [
      "Mastery — Read by RN",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20RN.mp3",
    ],
    [
      "Mastery — Read by TS",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20TS.mp3",
    ],
    [
      "Mastery — Read by Z",
      "https://audiobooks11.b-cdn.net/84b9f8ee1d1c4966e3e48307deb8b5e5/Mastery%20-%20Read%20by%20Z.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function northangerAbbeyChapters(): Chapter[] {
  const bookId = 'northanger-abbey'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/85f297b287893c7df3731815ad4cf56/Chapter%2031.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function mysteriousIslandChapters(): Chapter[] {
  const bookId = 'mysterious-island'
  const items: Array<[string, string]> = [
    [
      "1-01 The Storm of 1865. Voices in the Air",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-01%20The%20Storm%20of%201865.%20Voices%20in%20the%20Air.mp3",
    ],
    [
      "1-02 An Incident in the War of Secession",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-02%20An%20Incident%20in%20the%20War%20of%20Secession.mp3",
    ],
    [
      "1-03 Five O'Clock in the Evening",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-03%20Five%20O'Clock%20in%20the%20Evening.mp3",
    ],
    [
      "1-04 Lithodomes. The River's Mouth. The Chimn",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-04%20Lithodomes.%20The%20River's%20Mouth.%20The%20Chimn....mp3",
    ],
    [
      "1-05 Arranging the Chimneys. How to Procur",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-05%20Arranging%20the%20Chimneys.%20How%20to%20Procur....mp3",
    ],
    [
      "1-06 The Inventory of the Castaways. Expedition to",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-06%20The%20Inventory%20of%20the%20Castaways.%20Expedition%20to%20....mp3",
    ],
    [
      "1-07 Neb Has Not Yet Returned. A Threatening",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-07%20Neb%20Has%20Not%20Yet%20Returned.%20A%20Threatening%20....mp3",
    ],
    [
      "1-08 Is Cyrus Harding Living? Neb's Recital",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-08%20Is%20Cyrus%20Harding%20Living_%20Neb's%20Recital.mp3",
    ],
    [
      "1-09 Cyrus is Here. Pencroft's Attempts",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-09%20Cyrus%20is%20Here.%20Pencroft's%20Attempts.mp3",
    ],
    [
      "1-10 The Engineer's Invention. Volcanic Soil",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-10%20The%20Engineer's%20Invention.%20Volcanic%20Soil.mp3",
    ],
    [
      "1-11 At the Summit of the Cone",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-11%20At%20the%20Summit%20of%20the%20Cone.mp3",
    ],
    [
      "1-12 Regulating the Watches. Pencroft is Satis",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-12%20Regulating%20the%20Watches.%20Pencroft%20is%20Satis....mp3",
    ],
    [
      "1-13 What is Found Upon Top",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-13%20What%20is%20Found%20Upon%20Top.mp3",
    ],
    [
      "1-14 Measuring the Cliff. Latitude of the Island",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-14%20Measuring%20the%20Cliff.%20Latitude%20of%20the%20Island.mp3",
    ],
    [
      "1-15 It Is Decided to Winter on the Island",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-15%20It%20Is%20Decided%20to%20Winter%20on%20the%20Island.mp3",
    ],
    [
      "1-16 The Question of a Dwelling is Again Discussed",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-16%20The%20Question%20of%20a%20Dwelling%20is%20Again%20Discussed.mp3",
    ],
    [
      "1-17 Visit to the Lake. The Indicating Current",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-17%20Visit%20to%20the%20Lake.%20The%20Indicating%20Current.mp3",
    ],
    [
      "1-18 Pencroft Now Doubts Nothing",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-18%20Pencroft%20Now%20Doubts%20Nothing.mp3",
    ],
    [
      "1-19 Cyrus Harding's Project. The Rope Ladder",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-19%20Cyrus%20Harding's%20Project.%20The%20Rope%20Ladder.mp3",
    ],
    [
      "1-20 The Rainy Season. The Question of Clothes",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-20%20The%20Rainy%20Season.%20The%20Question%20of%20Clothes.mp3",
    ],
    [
      "1-21 Some Degrees Below Zero",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-21%20Some%20Degrees%20Below%20Zero.mp3",
    ],
    [
      "1-22 Traps. Foxes. Peccaries",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/1-22%20Traps.%20Foxes.%20Peccaries.mp3",
    ],
    [
      "2-01 Conversation on the Subject of the Bullet",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-01%20Conversation%20on%20the%20Subject%20of%20the%20Bullet.mp3",
    ],
    [
      "2-02 First Trial of the Canoe. A Wreck on the Co",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-02%20First%20Trial%20of%20the%20Canoe.%20A%20Wreck%20on%20the%20Co....mp3",
    ],
    [
      "2-03 The Start. The Rising Tide",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-03%20The%20Start.%20The%20Rising%20Tide.mp3",
    ],
    [
      "2-04 Journey to the Coast. Troops of Monkeys",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-04%20Journey%20to%20the%20Coast.%20Troops%20of%20Monkeys.mp3",
    ],
    [
      "2-05 Proposal to Return By the Southern Shore",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-05%20Proposal%20to%20Return%20By%20the%20Southern%20Shore.mp3",
    ],
    [
      "2-06 Pencroft's Halloos. A Night in the Chimneys",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-06%20Pencroft's%20Halloos.%20A%20Night%20in%20the%20Chimneys.mp3",
    ],
    [
      "2-07 Plans. A Bridge Over the Mercy",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-07%20Plans.%20A%20Bridge%20Over%20the%20Mercy.mp3",
    ],
    [
      "2-08 Linen. Shoes of Seal-Leather",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-08%20Linen.%20Shoes%20of%20Seal-Leather.mp3",
    ],
    [
      "2-09 Bad Weather. The Hydraulic Lift",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-09%20Bad%20Weather.%20The%20Hydraulic%20Lift.mp3",
    ],
    [
      "2-10 Boat-Building. Second Crop of Corn",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-10%20Boat-Building.%20Second%20Crop%20of%20Corn.mp3",
    ],
    [
      "2-11 Winter. Felling Wood. The Mill",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-11%20Winter.%20Felling%20Wood.%20The%20Mill.mp3",
    ],
    [
      "2-12 The Rigging of the Vessel",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-12%20The%20Rigging%20of%20the%20Vessel.mp3",
    ],
    [
      "2-13 Departure Decided Upon. Conjectures",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-13%20Departure%20Decided%20Upon.%20Conjectures.mp3",
    ],
    [
      "2-14 The Inventory. Night. A Few Letters",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-14%20The%20Inventory.%20Night.%20A%20Few%20Letters.mp3",
    ],
    [
      "2-15 The Return. Discussion",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-15%20The%20Return.%20Discussion.mp3",
    ],
    [
      "2-16 A Mystery to be Cleared Up",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-16%20A%20Mystery%20to%20be%20Cleared%20Up.mp3",
    ],
    [
      "2-17 Still Alone. The Stranger's Request",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-17%20Still%20Alone.%20The%20Stranger's%20Request.mp3",
    ],
    [
      "2-18 Conversation. Cyrus Harding and Gideon Spilett",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-18%20Conversation.%20Cyrus%20Harding%20and%20Gideon%20Spilett.mp3",
    ],
    [
      "2-19 Recollections of Their Native Land",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-19%20Recollections%20of%20Their%20Native%20Land.mp3",
    ],
    [
      "2-20 A Night at Sea. Shark Gulf. Confidences",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/2-20%20A%20Night%20at%20Sea.%20Shark%20Gulf.%20Confidences.mp3",
    ],
    [
      "3-01 Lost or Saved? Ayrton Summoned",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-01%20Lost%20or%20Saved_%20Ayrton%20Summoned.mp3",
    ],
    [
      "3-02 Discussions. Presentiments",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-02%20Discussions.%20Presentiments.mp3",
    ],
    [
      "3-03 The Mist Rises. The Engineer's Preparations",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-03%20The%20Mist%20Rises.%20The%20Engineer's%20Preparations.mp3",
    ],
    [
      "3-04 The Colonists on the Beach",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-04%20The%20Colonists%20on%20the%20Beach.mp3",
    ],
    [
      "3-05 The Engineer's Declaration",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-05%20The%20Engineer's%20Declaration.mp3",
    ],
    [
      "3-06 Expeditions Planned. Ayrton at the Corral",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-06%20Expeditions%20Planned.%20Ayrton%20at%20the%20Corral.mp3",
    ],
    [
      "3-07 The Reporter and Pencroft in the Corral",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-07%20The%20Reporter%20and%20Pencroft%20in%20the%20Corral.mp3",
    ],
    [
      "3-08 The Convicts in the Neighborhood of the Corral",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-08%20The%20Convicts%20in%20the%20Neighborhood%20of%20the%20Corral.mp3",
    ],
    [
      "3-09 No news of Neb. A Proposal",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-09%20No%20news%20of%20Neb.%20A%20Proposal.mp3",
    ],
    [
      "3-10 Herbert Carried to Granite House",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-10%20Herbert%20Carried%20to%20Granite%20House.mp3",
    ],
    [
      "3-11 Inexplicable Mystery. Herbert's Convalescence",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-11%20Inexplicable%20Mystery.%20Herbert's%20Convalescence.mp3",
    ],
    [
      "3-12 Exploration on the Serpentine Peninsula",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-12%20Exploration%20on%20the%20Serpentine%20Peninsula.mp3",
    ],
    [
      "3-13 Ayrton's Story. A Subterranean Volcano",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-13%20Ayrton's%20Story.%20A%20Subterranean%20Volcano.mp3",
    ],
    [
      "3-14 Three Years Have Passed. The New Vessel",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-14%20Three%20Years%20Have%20Passed.%20The%20New%20Vessel.mp3",
    ],
    [
      "3-15 The Awakening of the Volcano. The Fine Season",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-15%20The%20Awakening%20of%20the%20Volcano.%20The%20Fine%20Season.mp3",
    ],
    [
      "3-16 Captain Nemo. His First Words",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-16%20Captain%20Nemo.%20His%20First%20Words.mp3",
    ],
    [
      "3-17 Last Moments of Captain Nemo",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-17%20Last%20Moments%20of%20Captain%20Nemo.mp3",
    ],
    [
      "3-18 Reflections of the Colonists",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-18%20Reflections%20of%20the%20Colonists.mp3",
    ],
    [
      "3-19 Cyrus Harding's Account of His Exploration",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-19%20Cyrus%20Harding's%20Account%20of%20His%20Exploration.mp3",
    ],
    [
      "3-20 An Isolated Rock in the Pacific",
      "https://audiobooks11.b-cdn.net/882b675f0b46ac5e2f66c441d3f09512/3-20%20An%20Isolated%20Rock%20in%20the%20Pacific.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function darkAndreyevChapters(): Chapter[] {
  const bookId = 'dark'
  const items: Array<[string, string]> = [
    [
      "Section 1",
      "https://audiobooks11.b-cdn.net/8b72cd3bdb966f83ffe9071f14420f68/Section%201.mp3",
    ],
    [
      "Section 2",
      "https://audiobooks11.b-cdn.net/8b72cd3bdb966f83ffe9071f14420f68/Section%202.mp3",
    ],
    [
      "Section 3",
      "https://audiobooks11.b-cdn.net/8b72cd3bdb966f83ffe9071f14420f68/Section%203.mp3",
    ],
    [
      "Section 4",
      "https://audiobooks11.b-cdn.net/8b72cd3bdb966f83ffe9071f14420f68/Section%204.mp3",
    ],
    [
      "Section 5",
      "https://audiobooks11.b-cdn.net/8b72cd3bdb966f83ffe9071f14420f68/Section%205.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function strangeCaseOfDrJekyllAndMrHydeChapters(): Chapter[] {
  const bookId = 'strange-case-of-dr-jekyll-and-mr-hyde'
  const items: Array<[string, string]> = [
    [
      "Chapter 1 to 3",
      "https://audiobooks11.b-cdn.net/8bd70ab8b4517c97834e030a677147b3/Chapter%201%20to%203.mp3",
    ],
    [
      "Chapter 4 to 7",
      "https://audiobooks11.b-cdn.net/8bd70ab8b4517c97834e030a677147b3/Chapter%204%20to%207.mp3",
    ],
    [
      "Chapter 8 to 9",
      "https://audiobooks11.b-cdn.net/8bd70ab8b4517c97834e030a677147b3/Chapter%208%20to%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/8bd70ab8b4517c97834e030a677147b3/Chapter%2010.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function sinkingOfTheTitanicChapters(): Chapter[] {
  const bookId = 'sinking-of-the-titanic'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%201.mp3",
    ],
    [
      "Chapter 2 and 3",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%202%20and%203.mp3",
    ],
    [
      "Chapter 4 and 5",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%204%20and%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%207.mp3",
    ],
    [
      "Chapter 8 and 9",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%208%20and%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%2011.mp3",
    ],
    [
      "Chapter 12, part 1",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%2012%2C%20part%201.mp3",
    ],
    [
      "Chapter 12, part 2",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%2012%2C%20part%202.mp3",
    ],
    [
      "Chapters 13 and 14",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapters%2013%20and%2014.mp3",
    ],
    [
      "Chapters 15, 16 and 17",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapters%2015%2C%2016%20and%2017.mp3",
    ],
    [
      "Chapters 18 and 19",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapters%2018%20and%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%2020.mp3",
    ],
    [
      "Chapters 21 and 22",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapters%2021%20and%2022.mp3",
    ],
    [
      "Chapters 23, 24 and 25",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapters%2023%2C%2024%20and%2025.mp3",
    ],
    [
      "Chapters 26 and 27",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapters%2026%20and%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/8bee34a0d67f09bc98c3e2ca0e0efeb5/Chapter%2029.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function gulliversTravelsChapters(): Chapter[] {
  const bookId = 'gullivers-travels'
  const items: Array<[string, string]> = [
    [
      "Introduction",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Introduction.mp3",
    ],
    [
      "Part 1, Chapter 1",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%201%2C%20Chapter%201.mp3",
    ],
    [
      "Part 1, Chapter 2",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%201%2C%20Chapter%202.mp3",
    ],
    [
      "Part 1, Chapter 3",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%201%2C%20Chapter%203.mp3",
    ],
    [
      "Part 1, Chapter 4",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%201%2C%20Chapter%204.mp3",
    ],
    [
      "Part 1, Chapter 5",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%201%2C%20Chapter%205.mp3",
    ],
    [
      "Part 1, Chapter 6",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%201%2C%20Chapter%206.mp3",
    ],
    [
      "Part 1, Chapter 7",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%201%2C%20Chapter%207.mp3",
    ],
    [
      "Part 1, Chapter 8",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%201%2C%20Chapter%208.mp3",
    ],
    [
      "Part 2, Chapter 1",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%202%2C%20Chapter%201.mp3",
    ],
    [
      "Part 2, Chapter 2",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%202%2C%20Chapter%202.mp3",
    ],
    [
      "Part 2, Chapter 3",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%202%2C%20Chapter%203.mp3",
    ],
    [
      "Part 2, Chapter 4",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%202%2C%20Chapter%204.mp3",
    ],
    [
      "Part 2, Chapter 5",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%202%2C%20Chapter%205.mp3",
    ],
    [
      "Part 2, Chapter 6",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%202%2C%20Chapter%206.mp3",
    ],
    [
      "Part 2, Chapter 7",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%202%2C%20Chapter%207.mp3",
    ],
    [
      "Part 2, Chapter 8",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%202%2C%20Chapter%208.mp3",
    ],
    [
      "Part 3, Chapter 1",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%201.mp3",
    ],
    [
      "Part 3, Chapter 2",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%202.mp3",
    ],
    [
      "Part 3, Chapter 3",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%203.mp3",
    ],
    [
      "Part 3, Chapter 4",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%204.mp3",
    ],
    [
      "Part 3, Chapter 5",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%205.mp3",
    ],
    [
      "Part 3, Chapter 6",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%206.mp3",
    ],
    [
      "Part 3, Chapter 7",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%207.mp3",
    ],
    [
      "Part 3, Chapter 8",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%208.mp3",
    ],
    [
      "Part 3, Chapter 9",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%209.mp3",
    ],
    [
      "Part 3, Chapter 10",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%2010.mp3",
    ],
    [
      "Part 3, Chapter 11",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%203%2C%20Chapter%2011.mp3",
    ],
    [
      "Part 4, Chapter 1",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%201.mp3",
    ],
    [
      "Part 4, Chapter 2",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%202.mp3",
    ],
    [
      "Part 4, Chapter 3",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%203.mp3",
    ],
    [
      "Part 4, Chapter 4",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%204.mp3",
    ],
    [
      "Part 4, Chapter 5",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%205.mp3",
    ],
    [
      "Part 4, Chapter 6",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%206.mp3",
    ],
    [
      "Part 4, Chapter 7",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%207.mp3",
    ],
    [
      "Part 4, Chapter 8",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%208.mp3",
    ],
    [
      "Part 4, Chapter 9",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%209.mp3",
    ],
    [
      "Part 4, Chapter 10",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%2010.mp3",
    ],
    [
      "Part 4, Chapter 11",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%2011.mp3",
    ],
    [
      "Part 4, Chapter 12",
      "https://audiobooks11.b-cdn.net/8d114a446fbddd6ca22527559d684814/Part%204%2C%20Chapter%2012.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function windInTheWillowsAlternateChapters(): Chapter[] {
  const bookId = 'wind-in-the-willows-alternate'
  const items: Array<[string, string]> = [
    [
      "The River Bank",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/1%20The%20River%20Bank.mp3",
    ],
    [
      "The Open Road",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/2%20The%20Open%20Road.mp3",
    ],
    [
      "The Wild Wood",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/3%20The%20Wild%20Wood.mp3",
    ],
    [
      "Mr. Badger",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/4%20Mr.%20Badger.mp3",
    ],
    [
      "Dolce Domum",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/5%20Dolce%20Dolmum.mp3",
    ],
    [
      "Mr. Toad",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/6%20Mr.%20Toad.mp3",
    ],
    [
      "The Piper at the Gates of Dawn",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/7%20The%20Piper%20at%20the%20Gates%20of%20Dawn.mp3",
    ],
    [
      "Toad's Adventures",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/8%20Toad's%20Adventures.mp3",
    ],
    [
      "Wayfarers All",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/9%20Wayfarers%20All.mp3",
    ],
    [
      "The Further Adventures of Toad",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/10%20The%20Further%20Adventures%20of%20Toad.mp3",
    ],
    [
      "'Like Summer Tempests Came His Tears'",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/11%20'Like%20Summer%20Tempests%20Came%20His%20Tears'.mp3",
    ],
    [
      "The Return of Ulysses",
      "https://audiobooks11.b-cdn.net/8e0d0cded7f3d0b258ad757758bf5fd3/12%20The%20Return%20of%20Ulysses.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function shortGhostAndHorrorCollection001Chapters(): Chapter[] {
  const bookId = 'short-ghost-and-horror-collection-001'
  const items: Array<[string, string]> = [
    [
      "The Boarded Window",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/1%20The%20Boarded%20Window.mp3",
    ],
    [
      "The Cask of Amontillado",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/2%20The%20Cask%20of%20Amontillado.mp3",
    ],
    [
      "Casting the Runes",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/3%20Casting%20the%20Runes.mp3",
    ],
    [
      "A Cold Greeting",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/4%20A%20Cold%20Greeting.mp3",
    ],
    [
      "The Dead Mother",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/5%20The%20Dead%20Mother.mp3",
    ],
    [
      "Death and the Woman",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/6%20Death%20and%20the%20Woman.mp3",
    ],
    [
      "I Have a Rendezvous with Death",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/7%20I%20Have%20a%20Rendezvous%20with%20Death.mp3",
    ],
    [
      "An Inhabitant of Carcosa",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/8%20An%20Inhabitant%20of%20Carcosa.mp3",
    ],
    [
      "The Masque of the Red Death",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/9%20The%20Masque%20of%20the%20Red%20Death.mp3",
    ],
    [
      "A Strange Goldfield",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/10%20A%20Strange%20Goldfield.mp3",
    ],
    [
      "The Strange Orchid",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/11%20The%20Strange%20Orchid.mp3",
    ],
    [
      "Two Military Executuions",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/12%20Two%20Military%20Executuions.mp3",
    ],
    [
      "The Valley of the Beasts",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/13%20The%20Valley%20of%20the%20Beasts.mp3",
    ],
    [
      "What Was It?",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/14%20What%20Was%20It_.mp3",
    ],
    [
      "Yuki-Onna",
      "https://audiobooks11.b-cdn.net/8f2f4ae0e8d530c8a942c231e3b60485/15%20Yuki-Onna.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function pictureOfDorianGrayChapters(): Chapter[] {
  const bookId = 'picture-of-dorian-gray'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/907b93dd194ff9ccd9ef801db5971277/Chapter%2013.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function commonSenseVersion2Chapters(): Chapter[] {
  const bookId = 'common-sense-version-2'
  const items: Array<[string, string]> = [
    [
      "Introduction: Of The Origin And Design Of Governmen",
      "https://audiobooks11.b-cdn.net/912e63d9a7107de7afd1764901bf8f9d/1%20Introduction_Of%20The%20Origin%20And%20Design%20Of%20Governmen....mp3",
    ],
    [
      "Of Monarchy And Hereditary Succession",
      "https://audiobooks11.b-cdn.net/912e63d9a7107de7afd1764901bf8f9d/2%20Of%20Monarchy%20And%20Hereditary%20Succession.mp3",
    ],
    [
      "Thoughts On The Present State Of American Affairs",
      "https://audiobooks11.b-cdn.net/912e63d9a7107de7afd1764901bf8f9d/3%20Thoughts%20On%20The%20Present%20State%20Of%20American%20Affairs.mp3",
    ],
    [
      "Of The Present Ability Of America, With Some Misc",
      "https://audiobooks11.b-cdn.net/912e63d9a7107de7afd1764901bf8f9d/4%20Of%20The%20Present%20Ability%20Of%20America%2C%20With%20Some%20Misc....mp3",
    ],
    [
      "Appendix",
      "https://audiobooks11.b-cdn.net/912e63d9a7107de7afd1764901bf8f9d/5%20Appendix.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function janeEyreVersion3DramaticChapters(): Chapter[] {
  const bookId = 'jane-eyre-version-3-dramatic'
  const items: Array<[string, string]> = [
    [
      "Preface / Dramatis Personae",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/00%20-%20Preface_Dramatis%20Personae.mp3",
    ],
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/01%20-%20Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/02%20-%20Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/03%20-%20Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/04%20-%20Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/05%20-%20Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/06%20-%20Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/07%20-%20Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/08%20-%20Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/09%20-%20Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/10%20-%20Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/11%20-%20Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/12%20-%20Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/13%20-%20Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/14%20-%20Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/15%20-%20Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/16%20-%20Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/17%20-%20Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/18%20-%20Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/19%20-%20Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/20%20-%20Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/21%20-%20Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/22%20-%20Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/23%20-%20Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/24%20-%20Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/25%20-%20Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/26%20-%20Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/27%20-%20Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/28%20-%20Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/29%20-%20Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/30%20-%20Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/31%20-%20Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/32%20-%20Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/33%20-%20Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/34%20-%20Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/35%20-%20Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/36%20-%20Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/37%20-%20Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/92b63a9279c0ced60224a35f92391b90/38%20-%20Chapter%2038.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function monkeysPawChapters(): Chapter[] {
  const bookId = 'monkeys-paw'
  const items: Array<[string, string]> = [
    [
      "The Monkey's Paw",
      "https://audiobooks11.b-cdn.net/93d521ab50a6938f0f9e416005ec3b7a/The%20Monkey’s%20Paw.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function jewOfMaltaChapters(): Chapter[] {
  const bookId = 'jew-of-malta'
  const items: Array<[string, string]> = [
    [
      "Introduction, Prologues and Epilogues",
      "https://audiobooks11.b-cdn.net/9407a6026bbb70232de8cfd741148d81/1%20-%20Introduction%2C%20Prologues%20and%20Epilogues.mp3",
    ],
    [
      "Dramatis Personae",
      "https://audiobooks11.b-cdn.net/9407a6026bbb70232de8cfd741148d81/2%20-%20Dramatis%20Personae.mp3",
    ],
    [
      "Act 1",
      "https://audiobooks11.b-cdn.net/9407a6026bbb70232de8cfd741148d81/3%20-%20Act%201.mp3",
    ],
    [
      "Act 2",
      "https://audiobooks11.b-cdn.net/9407a6026bbb70232de8cfd741148d81/4%20-%20Act%202.mp3",
    ],
    [
      "Act 3",
      "https://audiobooks11.b-cdn.net/9407a6026bbb70232de8cfd741148d81/5%20-%20Act%203.mp3",
    ],
    [
      "Act 4",
      "https://audiobooks11.b-cdn.net/9407a6026bbb70232de8cfd741148d81/6%20-%20Act%204.mp3",
    ],
    [
      "Act 5",
      "https://audiobooks11.b-cdn.net/9407a6026bbb70232de8cfd741148d81/7%20-%20Act%205.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function whiteCompanyChapters(): Chapter[] {
  const bookId = 'white-company'
  const items: Array<[string, string]> = [
    [
      "How the Black Sheep Came forth from the Fold",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/1%20How%20the%20Black%20Sheep%20Came%20forth%20from%20the%20Fold.mp3",
    ],
    [
      "How Alleyne Edricson came out into the World",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/2%20How%20Alleyne%20Edricson%20came%20out%20into%20the%20World.mp3",
    ],
    [
      "How Hordle John Cozened the Fuller of Lymington",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/3%20How%20Hordle%20John%20Cozened%20the%20Fuller%20of%20Lymington.mp3",
    ],
    [
      "How the Bailiff of Southampton Slew the Tw",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/4%20How%20the%20Bailiff%20of%20Southampton%20Slew%20the%20Tw....mp3",
    ],
    [
      "How a Strange Company Gathered at the _Pied Merl",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/5%20How%20a%20Strange%20Company%20Gathered%20at%20the%20_Pied%20Merl....mp3",
    ],
    [
      "How Samkin Aylward Wagered his Feather-bed",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/6%20How%20Samkin%20Aylward%20Wagered%20his%20Feather-bed.mp3",
    ],
    [
      "How the Three Comrades Journeyed through the Wo",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/7%20How%20the%20Three%20Comrades%20Journeyed%20through%20the%20Wo....mp3",
    ],
    [
      "The Three Friends",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/8%20The%20Three%20Friends.mp3",
    ],
    [
      "How Strange Things Befell in Minstead Wood",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/9%20How%20Strange%20Things%20Befell%20in%20Minstead%20Wood.mp3",
    ],
    [
      "How Hordle John Found a Man Whom He Might Follow",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/10%20How%20Hordle%20John%20Found%20a%20Man%20Whom%20He%20Might%20Follow.mp3",
    ],
    [
      "How a Young Shepherd had a Perilous Flock",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/11%20How%20a%20Young%20Shepherd%20had%20a%20Perilous%20Flock.mp3",
    ],
    [
      "How Alleyne Learned More than he could Teach",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/12%20How%20Alleyne%20Learned%20More%20than%20he%20could%20Teach.mp3",
    ],
    [
      "How the White Company set forth to the Wars",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/13%20How%20the%20White%20Company%20set%20forth%20to%20the%20Wars.mp3",
    ],
    [
      "How Sir Nigel sought for a Wayside Venture",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/14%20How%20Sir%20Nigel%20sought%20for%20a%20Wayside%20Venture.mp3",
    ],
    [
      "How the Yellow Cog sailed forth from Lepe",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/15%20How%20the%20Yellow%20Cog%20sailed%20forth%20from%20Lepe.mp3",
    ],
    [
      "How the Yellow Cog fought the Two Rover Galleys",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/16%20How%20the%20Yellow%20Cog%20fought%20the%20Two%20Rover%20Galleys.mp3",
    ],
    [
      "How the Yellow Cog crossed the Bar of Gironde",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/17%20How%20the%20Yellow%20Cog%20crossed%20the%20Bar%20of%20Gironde.mp3",
    ],
    [
      "How Sir Nigel Loring put a Patch upon his Eye",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/18%20How%20Sir%20Nigel%20Loring%20put%20a%20Patch%20upon%20his%20Eye.mp3",
    ],
    [
      "How there was Stir at the Abbey of St. Andrew's",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/19%20How%20there%20was%20Stir%20at%20the%20Abbey%20of%20St.%20Andrew's.mp3",
    ],
    [
      "How Alleyne Won his Place in an Honorable Guild",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/20%20How%20Alleyne%20Won%20his%20Place%20in%20an%20Honorable%20Guild.mp3",
    ],
    [
      "How Agostino Pisano Risked his Head",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/21%20How%20Agostino%20Pisano%20Risked%20his%20Head.mp3",
    ],
    [
      "How the Bowmen held Wassail at the _Rose de G",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/22%20How%20the%20Bowmen%20held%20Wassail%20at%20the%20_Rose%20de%20G....mp3",
    ],
    [
      "How England held the Lists at Bordeaux",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/23%20How%20England%20held%20the%20Lists%20at%20Bordeaux.mp3",
    ],
    [
      "How a Champion came forth from the East",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/24%20How%20a%20Champion%20came%20forth%20from%20the%20East.mp3",
    ],
    [
      "How Sir Nigel wrote to Twynham Castle",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/25%20How%20Sir%20Nigel%20wrote%20to%20Twynham%20Castle.mp3",
    ],
    [
      "How the Three Comrades Gained a Mighty Treasure",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/26%20How%20the%20Three%20Comrades%20Gained%20a%20Mighty%20Treasure.mp3",
    ],
    [
      "How Roger Club-foot was Passed into Paradise",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/27%20How%20Roger%20Club-foot%20was%20Passed%20into%20Paradise.mp3",
    ],
    [
      "How the Comrades came over the Marches of France",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/28%20How%20the%20Comrades%20came%20over%20the%20Marches%20of%20France.mp3",
    ],
    [
      "How the Blessed Hour of Sight Came to the Lady Ti",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/29%20How%20the%20Blessed%20Hour%20of%20Sight%20Came%20to%20the%20Lady%20Ti....mp3",
    ],
    [
      "How the Brushwood Men came to the Chateau of Vi",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/30%20How%20the%20Brushwood%20Men%20came%20to%20the%20Chateau%20of%20Vi....mp3",
    ],
    [
      "How Five Men held the Keep of Villefranche",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/31%20How%20Five%20Men%20held%20the%20Keep%20of%20Villefranche.mp3",
    ],
    [
      "How the Company took Counsel Round the Fallen",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/32%20How%20the%20Company%20took%20Counsel%20Round%20the%20Fallen%20....mp3",
    ],
    [
      "How the Army made the Passage of Roncesvalles",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/33%20How%20the%20Army%20made%20the%20Passage%20of%20Roncesvalles.mp3",
    ],
    [
      "How the Company Made Sport in the Vale of Pamp",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/34%20How%20the%20Company%20Made%20Sport%20in%20the%20Vale%20of%20Pamp....mp3",
    ],
    [
      "How Sir Nigel Hawked at an Eagle",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/35%20How%20Sir%20Nigel%20Hawked%20at%20an%20Eagle.mp3",
    ],
    [
      "How Sir Nigel Took the Patch from his Eye",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/36%20How%20Sir%20Nigel%20Took%20the%20Patch%20from%20his%20Eye.mp3",
    ],
    [
      "How the White Company came to be Disbanded",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/37%20How%20the%20White%20Company%20came%20to%20be%20Disbanded.mp3",
    ],
    [
      "Of the Home-coming to Hampshire",
      "https://audiobooks11.b-cdn.net/9514da0427c3173272494532f90de9de/38%20Of%20the%20Home-coming%20to%20Hampshire.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function adventuresOfSherlockHolmesV3Chapters(): Chapter[] {
  const bookId = 'adventures-of-sherlock-holmes-v3'
  const items: Array<[string, string]> = [
    [
      "A Scandal in Bohemia, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/01%20-%20A%20Scandal%20in%20Bohemia%2C%20Part%201.mp3",
    ],
    [
      "A Scandal in Bohemia, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/02%20-%20A%20Scandal%20in%20Bohemia%2C%20Part%202.mp3",
    ],
    [
      "The Red-Headed League, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/03%20-%20The%20Red-Headed%20League%2C%20Part%201.mp3",
    ],
    [
      "The Red-Headed League, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/04%20-%20The%20Red-Headed%20League%2C%20Part%202.mp3",
    ],
    [
      "A Case of Identity, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/05%20-%20A%20Case%20of%20Identity%2C%20Part%201.mp3",
    ],
    [
      "A Case of Identity, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/06%20-%20A%20Case%20of%20Identity%2C%20Part%202.mp3",
    ],
    [
      "The Boscombe Valley Mystery, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/07%20-%20The%20Boscombe%20Valley%20Mystery%2C%20Part%201.mp3",
    ],
    [
      "The Boscombe Valley Mystery, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/08%20-%20The%20Boscombe%20Valley%20Mystery%2C%20Part%202.mp3",
    ],
    [
      "The Five Orange Pips, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/09%20-%20The%20Five%20Orange%20Pips%2C%20Part%201.mp3",
    ],
    [
      "The Five Orange Pips, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/10%20-%20The%20Five%20Orange%20Pips%2C%20Part%202.mp3",
    ],
    [
      "The Man with the Twisted Lip, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/11%20-%20The%20Man%20with%20the%20Twisted%20Lip%2C%20Part%201.mp3",
    ],
    [
      "The Man with the Twisted Lip, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/12%20-%20The%20Man%20with%20the%20Twisted%20Lip%2C%20Part%202.mp3",
    ],
    [
      "The Adventure of the Blue Carbuncle, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/13%20-%20The%20Adventure%20of%20the%20Blue%20Carbuncle%2C%20Part%201.mp3",
    ],
    [
      "The Adventure of the Blue Carbuncle, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/14%20-%20The%20Adventure%20of%20the%20Blue%20Carbuncle%2C%20Part%202.mp3",
    ],
    [
      "The Adventure of the Speckled Band, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/15%20-%20The%20Adventure%20of%20the%20Speckled%20Band%2C%20Part%201.mp3",
    ],
    [
      "The Adventure of the Speckled Band, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/16%20-%20The%20Adventure%20of%20the%20Speckled%20Band%2C%20Part%202.mp3",
    ],
    [
      "The Adventure of the Engineer's Thumb, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/17%20-%20The%20Adventure%20of%20the%20Engineer's%20Thumb%2C%20Part%201.mp3",
    ],
    [
      "The Adventure of the Engineer's Thumb, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/18%20-%20The%20Adventure%20of%20the%20Engineer's%20Thumb%2C%20Part%202.mp3",
    ],
    [
      "The Adventure of the Noble Bachelor, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/19%20-%20The%20Adventure%20of%20the%20Noble%20Bachelor%2C%20Part%201.mp3",
    ],
    [
      "The Adventure of the Nobel Bachelor, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/20%20-%20The%20Adventure%20of%20the%20Nobel%20Bachelor%2C%20Part%202.mp3",
    ],
    [
      "The Adventure of the Beryl Coronet, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/21%20-%20The%20Adventure%20of%20the%20Beryl%20Coronet%2C%20Part%201.mp3",
    ],
    [
      "The Adventure of the Beryl Coronet, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/22%20-%20The%20Adventure%20of%20the%20Beryl%20Coronet%2C%20Part%202.mp3",
    ],
    [
      "The Adventure of the Copper Beeches, Part 1",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/23%20-%20The%20Adventure%20of%20the%20Copper%20Beeches%2C%20Part%201.mp3",
    ],
    [
      "The Adventure of the Copper Beeches, Part 2",
      "https://audiobooks11.b-cdn.net/964310cadd3de66de24bf5edbdb18cc3/24%20-%20The%20Adventure%20of%20the%20Copper%20Beeches%2C%20Part%202.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function silverWeddingChapters(): Chapter[] {
  const bookId = 'silver-wedding'
  const items: Array<[string, string]> = [
    [
      "The Silver Wedding — Read by CEB",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/1%20The%20Silver%20Wedding%20-%20Read%20by%20CEB.mp3",
    ],
    [
      "The Silver Wedding — Read by DL",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/2%20The%20Silver%20Wedding%20-%20Read%20by%20DL.mp3",
    ],
    [
      "The Silver Wedding — Read by EZWA",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/3%20The%20Silver%20Wedding%20-%20Read%20by%20EZWA.mp3",
    ],
    [
      "The Silver Wedding — Read by GB",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/4%20The%20Silver%20Wedding%20-%20Read%20by%20GB.mp3",
    ],
    [
      "The Silver Wedding — Read by GHS",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/5%20The%20Silver%20Wedding%20-%20Read%20by%20GHS.mp3",
    ],
    [
      "The Silver Wedding — Read by KH",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/6%20The%20Silver%20Wedding%20-%20Read%20by%20KH.mp3",
    ],
    [
      "The Silver Wedding — Read by KRG",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/7%20The%20Silver%20Wedding%20-%20Read%20by%20KRG.mp3",
    ],
    [
      "The Silver Wedding — Read by KTS",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/8%20The%20Silver%20Wedding%20-%20Read%20by%20KTS.mp3",
    ],
    [
      "The Silver Wedding — Read by LAH",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/9%20The%20Silver%20Wedding%20-%20Read%20by%20LAH.mp3",
    ],
    [
      "The Silver Wedding — Read by LKP",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/10%20The%20Silver%20Wedding%20-%20Read%20by%20LKP.mp3",
    ],
    [
      "The Silver Wedding — Read by LKW",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/11%20The%20Silver%20Wedding%20-%20Read%20by%20LKW.mp3",
    ],
    [
      "The Silver Wedding — Read by LLW",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/12%20The%20Silver%20Wedding%20-%20Read%20by%20LLW.mp3",
    ],
    [
      "The Silver Wedding — Read by LN",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/13%20The%20Silver%20Wedding%20-%20Read%20by%20LN.mp3",
    ],
    [
      "The Silver Wedding — Read by RN",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/14%20The%20Silver%20Wedding%20-%20Read%20by%20RN.mp3",
    ],
    [
      "The Silver Wedding — Read by TG",
      "https://audiobooks11.b-cdn.net/96cd746d3cae3210cce7b78155d26564/15%20The%20Silver%20Wedding%20-%20Read%20by%20TG.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function whiteFangChapters(): Chapter[] {
  const bookId = 'white-fang'
  const items: Array<[string, string]> = [
    [
      "Part 1, Chapter 1",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%201,%20Chapter%201.mp3",
    ],
    [
      "Part 1, Chapter 2",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%201,%20Chapter%202.mp3",
    ],
    [
      "Part 1, Chapter 3",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%201,%20Chapter%203.mp3",
    ],
    [
      "Part 2, Chapter 1",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%202,%20Chapter%201.mp3",
    ],
    [
      "Part 2, Chapter 2",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%202,%20Chapter%202.mp3",
    ],
    [
      "Part 2, Chapter 3",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%202,%20Chapter%203.mp3",
    ],
    [
      "Part 2, Chapter 4",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%202,%20Chapter%204.mp3",
    ],
    [
      "Part 2, Chapter 5",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%202,%20Chapter%205.mp3",
    ],
    [
      "Part 3, Chapter 1",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%203,%20Chapter%201.mp3",
    ],
    [
      "Part 3, Chapter 2",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%203,%20Chapter%202.mp3",
    ],
    [
      "Part 3, Chapter 3",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%203,%20Chapter%203.mp3",
    ],
    [
      "Part 3, Chapter 4",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%203,%20Chapter%204.mp3",
    ],
    [
      "Part 3, Chapter 5",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%203,%20Chapter%205.mp3",
    ],
    [
      "Part 3, Chapter 6",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%203,%20Chapter%206.mp3",
    ],
    [
      "Part 4, Chapter 1",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%204,%20Chapter%201.mp3",
    ],
    [
      "Part 4, Chapter 2",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%204,%20Chapter%202.mp3",
    ],
    [
      "Part 4, Chapter 3",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%204,%20Chapter%203.mp3",
    ],
    [
      "Part 4, Chapter 4",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%204,%20Chapter%204.mp3",
    ],
    [
      "Part 4, Chapter 5",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%204,%20Chapter%205.mp3",
    ],
    [
      "Part 4, Chapter 6",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%204,%20Chapter%206.mp3",
    ],
    [
      "Part 5, Chapter 1",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%205,%20Chapter%201.mp3",
    ],
    [
      "Part 5, Chapter 2",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%205,%20Chapter%202.mp3",
    ],
    [
      "Part 5, Chapter 3",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%205,%20Chapter%203.mp3",
    ],
    [
      "Part 5, Chapter 4",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%205,%20Chapter%204.mp3",
    ],
    [
      "Part 5, Chapter 5",
      "https://audiobooks11.b-cdn.net/9c9cb660bbc352f366553e029953bd3b/Part%205,%20Chapter%205.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function anneOfGreenGablesChapters(): Chapter[] {
  const bookId = 'anne-of-green-gables'
  const items: Array<[string, string]> = [
    [
      "Mrs. Rachel Lynde Is Surprised",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/1%20Mrs.%20Rachel%20Lynde%20Is%20Surprised.mp3",
    ],
    [
      "Matthew Cuthbert Is Surprised",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/2%20Matthew%20Cuthbert%20Is%20Surprised.mp3",
    ],
    [
      "Marilla Cuthbert Is Surprised",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/3%20Marilla%20Cuthbert%20Is%20Surprised.mp3",
    ],
    [
      "Morning at Green Gables",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/4%20Morning%20at%20Green%20Gables.mp3",
    ],
    [
      "Anne's History",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/5%20Anne's%20History.mp3",
    ],
    [
      "Marilla Makes Up Her Mind",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/6%20Marilla%20Makes%20Up%20Her%20Mind.mp3",
    ],
    [
      "Anne Says Her Prayers",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/7%20Anne%20Says%20Her%20Prayers.mp3",
    ],
    [
      "Anne's Bringing-Up Is Begun",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/8%20Anne's%20Bringing-Up%20Is%20Begun.mp3",
    ],
    [
      "Mrs. Rachel Lynde Is Properly Horrified",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/9%20Mrs.%20Rachel%20Lynde%20Is%20Properly%20Horrified.mp3",
    ],
    [
      "Anne's Apology",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/10%20Anne's%20Apology.mp3",
    ],
    [
      "Anne's Impressions of Sunday School",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/11%20Anne's%20Impressions%20of%20Sunday%20School.mp3",
    ],
    [
      "A Solemn Vow and Promise",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/12%20A%20Solemn%20Vow%20and%20Promise.mp3",
    ],
    [
      "The Delights of Anticipation",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/13%20The%20Delights%20of%20Anticipation.mp3",
    ],
    [
      "Anne's Confession",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/14%20Anne's%20Confession.mp3",
    ],
    [
      "A Tempest in the School Teapot",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/15%20A%20Tempest%20in%20the%20School%20Teapot.mp3",
    ],
    [
      "Diana Is Invited to Tea with Tragic Results",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/16%20Diana%20Is%20Invited%20to%20Tea%20with%20Tragic%20Results.mp3",
    ],
    [
      "A New Interest in Life",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/17%20A%20New%20Interest%20in%20Life.mp3",
    ],
    [
      "Anne to the Rescue",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/18%20Anne%20to%20the%20Rescue.mp3",
    ],
    [
      "A Concert a Catastrophe and a Confession",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/19%20A%20Concert%20a%20Catastrophe%20and%20a%20Confession.mp3",
    ],
    [
      "A Good Imagination Gone Wrong",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/20%20A%20Good%20Imagination%20Gone%20Wrong.mp3",
    ],
    [
      "A New Departure in Flavorings",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/21%20A%20New%20Departure%20in%20Flavorings.mp3",
    ],
    [
      "Anne is Invited Out to Tea",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/22%20Anne%20is%20Invited%20Out%20to%20Tea.mp3",
    ],
    [
      "Anne Comes to Grief in an Affair of Honor",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/23%20Anne%20Comes%20to%20Grief%20in%20an%20Affair%20of%20Honor.mp3",
    ],
    [
      "Miss Stacy and Her Pupils Get Up a Concert",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/24%20Miss%20Stacy%20and%20Her%20Pupils%20Get%20Up%20a%20Concert.mp3",
    ],
    [
      "Matthew Insists on Puffed Sleeves",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/25%20Matthew%20Insists%20on%20Puffed%20Sleeves.mp3",
    ],
    [
      "The Story Club Is Formed",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/26%20The%20Story%20Club%20Is%20Formed.mp3",
    ],
    [
      "Vanity and Vexation of Spirit",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/27%20Vanity%20and%20Vexation%20of%20Spirit.mp3",
    ],
    [
      "An Unfortunate Lily Maid",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/28%20An%20Unfortunate%20Lily%20Maid.mp3",
    ],
    [
      "An Epoch in Anne's Life",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/29%20An%20Epoch%20in%20Anne's%20Life.mp3",
    ],
    [
      "The Queens Class Is Organized",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/30%20The%20Queens%20Class%20Is%20Organized.mp3",
    ],
    [
      "Where the Brook and River Meet",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/31%20Where%20the%20Brook%20and%20River%20Meet.mp3",
    ],
    [
      "The Pass List Is Out",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/32%20The%20Pass%20List%20Is%20Out.mp3",
    ],
    [
      "The Hotel Concert",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/33%20The%20Hotel%20Concert.mp3",
    ],
    [
      "A Queen's Girl",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/34%20A%20Queen's%20Girl.mp3",
    ],
    [
      "The Winter at Queen's",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/35%20The%20Winter%20at%20Queen's.mp3",
    ],
    [
      "The Glory and the Dream",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/36%20The%20Glory%20and%20the%20Dream.mp3",
    ],
    [
      "The Reaper Whose Name Is Death",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/37%20The%20Reaper%20Whose%20Name%20Is%20Death.mp3",
    ],
    [
      "The Bend in the road",
      "https://audiobooks11.b-cdn.net/9e05c2ea749e5db02737a0f46ec3f5fc/38%20The%20Bend%20in%20the%20road.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function truthAboutTheTitanicChapters(): Chapter[] {
  const bookId = 'truth-about-the-titanic'
  const items: Array<[string, string]> = [
    [
      "The Last Day Aboard Ship",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/1%20The%20Last%20Day%20Aboard%20Ship.mp3",
    ],
    [
      "Struck By an Iceberg - Part 1",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/2%20Struck%20By%20an%20Iceberg%20-%20Part%201.mp3",
    ],
    [
      "Struck By an Iceberg - Part 2",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/3%20Struck%20By%20an%20Iceberg%20-%20Part%202.mp3",
    ],
    [
      "Struck By an Iceberg - Part 3",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/4%20Struck%20By%20an%20Iceberg%20-%20Part%203.mp3",
    ],
    [
      "The Foundering of the \"Titanic\"",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/5%20The%20Foundering%20of%20the%20%E2%80%9CTitanic%E2%80%9D.mp3",
    ],
    [
      "Struggling in the Water for Life - Part1",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/6%20Struggling%20in%20the%20Water%20for%20Life%20-%20Part1.mp3",
    ],
    [
      "Struggling in the Water for Life - Part2",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/7%20Struggling%20in%20the%20Water%20for%20Life%20-%20Part2.mp3",
    ],
    [
      "All Night on Bottom of Half-Submerged Upturned Boa",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/8%20All%20Night%20on%20Bottom%20of%20Half-Submerged%20Upturned%20Boa....mp3",
    ],
    [
      "The Port Side: Women and Children First - Part 1",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/9%20The%20Port%20Side_%20Women%20and%20Children%20First%20-%20Part%201.mp3",
    ],
    [
      "The Port Side: Women and Children First - Part 2",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/10%20The%20Port%20Side_%20Women%20and%20Children%20First%20-%20Part%202.mp3",
    ],
    [
      "The Port Side: Women and Children First - Part 3",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/11%20The%20Port%20Side_%20Women%20and%20Children%20First%20-%20Part%203.mp3",
    ],
    [
      "The Port Side: Women and Children First - Part 4",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/12%20The%20Port%20Side_%20Women%20and%20Children%20First%20-%20Part%204.mp3",
    ],
    [
      "The Port Side: Women and Children First - Part 5",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/13%20The%20Port%20Side_%20Women%20and%20Children%20First%20-%20Part%205.mp3",
    ],
    [
      "The Port Side: Women and Children First - Part 6",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/14%20The%20Port%20Side_%20Women%20and%20Children%20First%20-%20Part%206.mp3",
    ],
    [
      "The Port Side: Women and Children First - Part 7",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/15%20The%20Port%20Side_%20Women%20and%20Children%20First%20-%20Part%207.mp3",
    ],
    [
      "The Port Side: Women and Children First - Part 8",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/16%20The%20Port%20Side_%20Women%20and%20Children%20First%20-%20Part%208.mp3",
    ],
    [
      "Starboard Side: Women First, But Men When Ther",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/17%20Starboard%20Side_%20Women%20First%2C%20But%20Men%20When%20Ther....mp3",
    ],
    [
      "Concluding Note",
      "https://audiobooks11.b-cdn.net/a08ca0de1810e3badedab4fe67adf416/18%20Concluding%20Note.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function theAmericanChapters(): Chapter[] {
  const bookId = 'the-american'
  const items: Array<[string, string]> = [
    [
      "Chapter I",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/01%20-%20Chapter%20I.mp3",
    ],
    [
      "Chapter II",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/02%20-%20Chnapter%20II.mp3",
    ],
    [
      "Chapter III",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/03%20-%20Chapter%20III.mp3",
    ],
    [
      "Chapter IV",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/04%20-%20Chapter%20IV.mp3",
    ],
    [
      "Chapter V",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/05%20-%20Chapter%20V.mp3",
    ],
    [
      "Chapter VI",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/06%20-%20Chapter%20VI.mp3",
    ],
    [
      "Chapter VII",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/07%20-%20Chapter%20VII.mp3",
    ],
    [
      "Chapter VIII",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/08%20-%20Chapter%20VIII.mp3",
    ],
    [
      "Chapter IX",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/09%20-%20Chapter%20IX.mp3",
    ],
    [
      "Chapter X",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/10%20-%20Chapter%20X.mp3",
    ],
    [
      "Chapter XI",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/11%20-%20Chapter%20XI.mp3",
    ],
    [
      "Chapter XII",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/12%20-%20Chapter%20XII.mp3",
    ],
    [
      "Chapter XIII",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/13%20-%20Chapter%20XIII.mp3",
    ],
    [
      "Chapter XIV",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/14%20-%20Chapter%20XIV.mp3",
    ],
    [
      "Chapter XV",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/15%20-%20Chapter%20XV.mp3",
    ],
    [
      "Chapter XVI",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/16%20-%20Chapter%20XVI.mp3",
    ],
    [
      "Chapter XVII",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/17%20-%20Chapter%20XVII.mp3",
    ],
    [
      "Chapter XVIII",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/18%20-%20Chapter%20XVIII.mp3",
    ],
    [
      "Chapter XIX",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/19%20-%20Chapter%20XIX.mp3",
    ],
    [
      "Chapter XX",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/20%20-%20Chapter%20XX.mp3",
    ],
    [
      "Chapter XXI",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/21%20-%20Chapter%20XXI.mp3",
    ],
    [
      "Chapter XXII",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/22%20-%20Chapter%20XXII.mp3",
    ],
    [
      "Chapter XXIII",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/23%20-%20Chapter%20XXIII.mp3",
    ],
    [
      "Chapter XXIV",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/24%20-%20Chapter%20XXIV.mp3",
    ],
    [
      "Chapter XXV",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/25%20-%20Chapter%20XXV.mp3",
    ],
    [
      "Chapter XXVI",
      "https://audiobooks11.b-cdn.net/a14162250dad709620c1b5433b9dfddd/26%20-%20Chapter%20XXVI.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function theAwakeningChapters(): Chapter[] {
  const bookId = 'the-awakening'
  const items: Array<[string, string]> = [
    [
      "Chapters I-V",
      "https://audiobooks11.b-cdn.net/a46084439cdb6d7194e9732ffe4625a6/Chapters%20I-V.mp3",
    ],
    [
      "Chapters VI-X",
      "https://audiobooks11.b-cdn.net/a46084439cdb6d7194e9732ffe4625a6/Chapters%20VI-X.mp3",
    ],
    [
      "Chapters XI-XV",
      "https://audiobooks11.b-cdn.net/a46084439cdb6d7194e9732ffe4625a6/Chapters%20XI-XV.mp3",
    ],
    [
      "Chapters XVI-XX",
      "https://audiobooks11.b-cdn.net/a46084439cdb6d7194e9732ffe4625a6/Chapters%20XVI-XX.mp3",
    ],
    [
      "Chapters XXI-XXV",
      "https://audiobooks11.b-cdn.net/a46084439cdb6d7194e9732ffe4625a6/Chapters%20XXI-XXV.mp3",
    ],
    [
      "Chapters XXVI-XXX",
      "https://audiobooks11.b-cdn.net/a46084439cdb6d7194e9732ffe4625a6/Chapters%20XXVI-XXX.mp3",
    ],
    [
      "Chapters XXXI-XXXV",
      "https://audiobooks11.b-cdn.net/a46084439cdb6d7194e9732ffe4625a6/Chapters%20XXXI-XXXV.mp3",
    ],
    [
      "Chapters XXXVI-XXXIX",
      "https://audiobooks11.b-cdn.net/a46084439cdb6d7194e9732ffe4625a6/Chapters%20XXXVI-XXXIX.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function beyondGoodAndEvilChapters(): Chapter[] {
  const bookId = 'beyond-good-and-evil'
  const items: Array<[string, string]> = [
    [
      "Preface",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/1%20Preface.mp3",
    ],
    [
      "Prejudices of Philosophers",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/2%20Prejudices%20of%20Philosophers.mp3",
    ],
    [
      "The Free Spirit",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/3%20The%20Free%20Spirit.mp3",
    ],
    [
      "The Religious Mood",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/4%20The%20Religious%20Mood.mp3",
    ],
    [
      "Apophtegms and Interludes",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/5%20Apophtegms%20and%20Interludes.mp3",
    ],
    [
      "The Natural History of Morals",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/6%20The%20Natural%20History%20of%20Morals.mp3",
    ],
    [
      "We Scholars",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/7%20We%20Scholars.mp3",
    ],
    [
      "Our Virtues",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/8%20Our%20Virtues.mp3",
    ],
    [
      "Peoples and Countries",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/9%20Peoples%20and%20Countries.mp3",
    ],
    [
      "What is Noble?",
      "https://audiobooks11.b-cdn.net/a847973cf7371d1ede6f53d0b702fb48/10%20What%20is%20Noble_.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function pictureOfDorianGrayVersion2Chapters(): Chapter[] {
  const bookId = 'picture-of-dorian-gray-version-2'
  const items: Array<[string, string]> = [
    [
      "Chapter 00",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2000.mp3",
    ],
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/aa91608db3524550d42c257688a03caf/Chapter%2020.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function returnOfSherlockHolmesDramaticChapters(): Chapter[] {
  const bookId = 'return-of-sherlock-holmes-dramatic'
  const items: Array<[string, string]> = [
    [
      "The Adventure of the Empty House",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/1%20The%20Adventure%20of%20the%20Empty%20House.mp3",
    ],
    [
      "The Adventure of the Norwood Builder",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/2%20The%20Adventure%20of%20the%20Norwood%20Builder.mp3",
    ],
    [
      "The Adventure of the Dancing Men",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/3%20The%20Adventure%20of%20the%20Dancing%20Men.mp3",
    ],
    [
      "The Adventure of the Solitary Bicyclist",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/4%20The%20Adventure%20of%20the%20Solitary%20Bicyclist.mp3",
    ],
    [
      "The Adventure of the Priory School Part 1",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/5%20The%20Adventure%20of%20the%20Priory%20School%20Part%201.mp3",
    ],
    [
      "The Adventure of the Priory School Part 2",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/6%20The%20Adventure%20of%20the%20Priory%20School%20Part%202.mp3",
    ],
    [
      "The Adventure of Black Peter",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/7%20The%20Adventure%20of%20Black%20Peter.mp3",
    ],
    [
      "The Adventure of Charles Augustus Milverton",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/8%20The%20Adventure%20of%20Charles%20Augustus%20Milverton.mp3",
    ],
    [
      "The Adventure of the Six Napoleons",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/9%20The%20Adventure%20of%20the%20Six%20Napoleons.mp3",
    ],
    [
      "The Adventure of The Three Students",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/10%20The%20Adventure%20of%20The%20Three%20Students.mp3",
    ],
    [
      "The Adventure of the Golden Pince-Nez",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/11%20The%20Adventure%20of%20the%20Golden%20Pince-Nez.mp3",
    ],
    [
      "The Adventure of the Missing Three-Quarter",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/12%20The%20Adventure%20of%20the%20Missing%20Three-Quarter.mp3",
    ],
    [
      "The Adventure of the Abbey Grange",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/13%20The%20Adventure%20of%20the%20Abbey%20Grange.mp3",
    ],
    [
      "The Adventure of the Second Stain",
      "https://audiobooks11.b-cdn.net/ab2635cdf96648e5d9cbde90ea365b5e/14%20The%20Adventure%20of%20the%20Second%20Stain.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function motherWestWindsChildrenChapters(): Chapter[] {
  const bookId = 'mother-west-winds-children'
  const items: Array<[string, string]> = [
    [
      "Danny Meadow Mouse Learns Why His Tail Is Short",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/01%20-%20Danny%20Meadow%20Mouse%20Learns%20Why%20His%20Tail%20Is%20Short.mp3",
    ],
    [
      "Why Reddy Fox Has No Friends",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/02%20-%20Why%20Reddy%20Fox%20Has%20No%20Friends.mp3",
    ],
    [
      "Why Peter Rabbit's Ears Are Long",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/03%20-%20Why%20Peter%20Rabbit's%20Ears%20Are%20Long.mp3",
    ],
    [
      "Reddy Fox Disobeys",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/04%20-%20Reddy%20Fox%20Disobeys.mp3",
    ],
    [
      "Striped Chipmunk's Pockets",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/05%20-%20Striped%20Chipmunk's%20Pockets.mp3",
    ],
    [
      "Reddy Fox, the Boaster",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/06%20-%20Reddy%20Fox%2C%20the%20Boaster.mp3",
    ],
    [
      "Johnny Chuck's Secret",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/07%20-%20Johnny%20Chuck's%20Secret.mp3",
    ],
    [
      "Johnny Chuck's Great Fight",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/08%20-%20Johnny%20Chuck's%20Great%20Fight.mp3",
    ],
    [
      "Mr. Toad's Old Suit",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/09%20-%20Mr.%20Toad's%20Old%20Suit.mp3",
    ],
    [
      "Grandfather Frog Gets Even",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/10%20-%20Grandfather%20Frog%20Gets%20Even.mp3",
    ],
    [
      "The Disappointed Bush",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/11%20-%20The%20Disappointed%20Bush.mp3",
    ],
    [
      "Why Bobby Coon Washes His Food",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/12%20-%20Why%20Bobby%20Coon%20Washes%20His%20Food.mp3",
    ],
    [
      "The Merry Little Breezes Have a Busy Day",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/13%20-%20The%20Merry%20Little%20Breezes%20Have%20a%20Busy%20Day.mp3",
    ],
    [
      "Why Hooty the Owl Does Not Play on the Gree",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/14%20-%20Why%20Hooty%20the%20Owl%20Does%20Not%20Play%20on%20the%20Gree....mp3",
    ],
    [
      "Danny Meadow Mouse Learns to Laugh",
      "https://audiobooks11.b-cdn.net/accb6fd46f4159288ed451d3885e1295/15%20-%20Danny%20Meadow%20Mouse%20Learns%20to%20Laugh.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function hardTimesChapters(): Chapter[] {
  const bookId = 'hard-times'
  const items: Array<[string, string]> = [
    [
      "Book 1, Chapters 1-3",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%201%2C%20Chapters%201-3.mp3",
    ],
    [
      "Book 1, Chapters 4-5",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%201%2C%20Chapters%204-5.mp3",
    ],
    [
      "Book 1, Chapter 6",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%201%2C%20Chapter%206.mp3",
    ],
    [
      "Book 1, Chapters 7-8",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%201%2C%20Chapters%207-8.mp3",
    ],
    [
      "Book 1, Chapters 9-10",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%201%2C%20Chapters%209-10.mp3",
    ],
    [
      "Book 1, Chapters 11-12",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%201%2C%20Chapters%2011-12.mp3",
    ],
    [
      "Book 1, Chapters 13-14",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%201%2C%20Chapters%2013-14.mp3",
    ],
    [
      "Book 1, Chapters 15-16",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%201%2C%20Chapters%2015-16.mp3",
    ],
    [
      "Book 2, Chapter 1",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%202%2C%20Chapter%201.mp3",
    ],
    [
      "Book 2, Chapters 2-3",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%202%2C%20Chapters%202-3.mp3",
    ],
    [
      "Book 2, Chapters 4-5",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%202%2C%20Chapters%204-5.mp3",
    ],
    [
      "Book 2, Chapter 6",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%202%2C%20Chapter%206.mp3",
    ],
    [
      "Book 2, Chapter 7",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%202%2C%20Chapter%207.mp3",
    ],
    [
      "Book 2, Chapter 8",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%202%2C%20Chapter%208.mp3",
    ],
    [
      "Book 2, Chapters 9-10",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%202%2C%20Chapters%209-10.mp3",
    ],
    [
      "Book 2, Chapters 11-12",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%202%2C%20Chapters%2011-12.mp3",
    ],
    [
      "Book 3, Chapters 1-2",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%203%2C%20Chapters%201-2.mp3",
    ],
    [
      "Book 3, Chapters 3-4",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%203%2C%20Chapters%203-4.mp3",
    ],
    [
      "Book 3, Chapter 5",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%203%2C%20Chapter%205.mp3",
    ],
    [
      "Book 3, Chapter 6",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%203%2C%20Chapter%206.mp3",
    ],
    [
      "Book 3, Chapter 7",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%203%2C%20Chapter%207.mp3",
    ],
    [
      "Book 3, Chapters 8-9",
      "https://audiobooks11.b-cdn.net/addddaf7bf22d6e946532b8a1346485a/Book%203%2C%20Chapters%208-9.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function alicesAdventuresInWonderlandChapters(): Chapter[] {
  const bookId = 'alices-adventures-in-wonderland'
  const items: Array<[string, string]> = [
    [
      "Down the Rabbit Hole",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/01%20Down%20the%20Rabbit%20Hole.mp3",
    ],
    [
      "The Pool of Tears",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/02%20The%20Pool%20of%20Tears.mp3",
    ],
    [
      "A Caucus-Race and a Long Tale",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/03%20A%20Caucus-Race%20and%20a%20Long%20Tale.mp3",
    ],
    [
      "The Rabbit Sends in a Little Bill",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/04%20The%20Rabbit%20Sends%20in%20a%20Little%20Bill.mp3",
    ],
    [
      "Advice from a Caterpillar",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/05%20Advice%20from%20a%20Caterpillar.mp3",
    ],
    [
      "Pig and Pepper",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/06%20Pig%20and%20Pepper.mp3",
    ],
    [
      "A Mad Tea-Party",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/07%20A%20Mad%20Tea-Party.mp3",
    ],
    [
      "The Queen's Croquet-Ground",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/08%20The%20Queen's%20Croquet-Ground.mp3",
    ],
    [
      "The Mock Turtle's Story",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/09%20The%20Mock%20Turtle's%20Story.mp3",
    ],
    [
      "The Lobster Quadrille",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/10%20The%20Lobster%20Quadrille.mp3",
    ],
    [
      "Who Stole the Tarts?",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/11%20Who%20Stole%20the%20Tarts_.mp3",
    ],
    [
      "Alice's Evidence",
      "https://audiobooks11.b-cdn.net/ae45b594e1ec7be25e922911d03479f9/12%20Alice's%20Evidence.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function metalMonsterChapters(): Chapter[] {
  const bookId = 'metal-monster'
  const items: Array<[string, string]> = [
    [
      "Prologue",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/1%20Prologue.mp3",
    ],
    [
      "Valley Of The Blue Poppies",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/2%20Valley%20Of%20The%20Blue%20Poppies.mp3",
    ],
    [
      "The Sigil On The Rocks",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/3%20The%20Sigil%20On%20The%20Rocks.mp3",
    ],
    [
      "Ruth Ventor",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/4%20Ruth%20Ventor.mp3",
    ],
    [
      "Metal With A Brain",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/5%20Metal%20With%20A%20Brain.mp3",
    ],
    [
      "The Smiting Thing",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/6%20The%20Smiting%20Thing.mp3",
    ],
    [
      "Norhala Of The Lightnings",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/7%20Norhala%20Of%20The%20Lightnings.mp3",
    ],
    [
      "The Shapes In the Mist",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/8%20The%20Shapes%20In%20the%20Mist.mp3",
    ],
    [
      "The Drums Of Thunder",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/9%20The%20Drums%20Of%20Thunder.mp3",
    ],
    [
      "The Portal Of Flame",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/10%20The%20Portal%20Of%20Flame.mp3",
    ],
    [
      "Witch! Give Back My Sister",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/11%20Witch!%20Give%20Back%20My%20Sister.mp3",
    ],
    [
      "The Metal Emperor",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/12%20The%20Metal%20Emperor.mp3",
    ],
    [
      "I Will Give You Peace",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/13%20I%20Will%20Give%20You%20Peace.mp3",
    ],
    [
      "Voice From The Void",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/14%20Voice%20From%20The%20Void.mp3",
    ],
    [
      "Free! But A Monster!",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/15%20Free!%20But%20A%20Monster!.mp3",
    ],
    [
      "The House Of Norhala",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/16%20The%20House%20Of%20Norhala.mp3",
    ],
    [
      "Concious Metal",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/17%20Concious%20Metal.mp3",
    ],
    [
      "Yuruk",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/18%20Yuruk.mp3",
    ],
    [
      "Into The Pit",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/19%20Into%20The%20Pit.mp3",
    ],
    [
      "The City That Was Alive",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/20%20The%20City%20That%20Was%20Alive.mp3",
    ],
    [
      "Vampires Of The Sun",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/21%20Vampires%20Of%20The%20Sun.mp3",
    ],
    [
      "Phantasmagoria Metallioue",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/22%20Phantasmagoria%20Metallioue.mp3",
    ],
    [
      "The Ensorcelled Chamber",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/23%20The%20Ensorcelled%20Chamber.mp3",
    ],
    [
      "The Treachery Of Yuruk",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/24%20The%20Treachery%20Of%20Yuruk.mp3",
    ],
    [
      "Ruszark",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/25%20Ruszark.mp3",
    ],
    [
      "Cherkis",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/26%20Cherkis.mp3",
    ],
    [
      "The Vengeance Of Norhala",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/27%20The%20Vengeance%20Of%20Norhala.mp3",
    ],
    [
      "The Drums Of Destiny",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/28%20The%20Drums%20Of%20Destiny.mp3",
    ],
    [
      "The Frenzy Of Ruth",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/29%20The%20Frenzy%20Of%20Ruth.mp3",
    ],
    [
      "The Passing Of Norhala",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/30%20The%20Passing%20Of%20Norhala.mp3",
    ],
    [
      "Burned Out",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/31%20Burned%20Out.mp3",
    ],
    [
      "Slag",
      "https://audiobooks11.b-cdn.net/b0f0ab6b01fc0b3c56926772926e02a5/32%20Slag.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function countOfMonteCristoVersion3Chapters(): Chapter[] {
  const bookId = 'count-of-monte-cristo-version-3'
  const items: Array<[string, string]> = [
    [
      "Marseilles - The Arrival",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/001%20-%20Marseilles%20-%20The%20Arrival.mp3",
    ],
    [
      "Father and Son",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/002%20-%20Father%20and%20Son.mp3",
    ],
    [
      "The Catalans",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/003%20-%20The%20Catalans.mp3",
    ],
    [
      "Conspiracy",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/004%20-%20Conspiracy.mp3",
    ],
    [
      "The Marriage Feast",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/005%20-%20The%20Marriage%20Feast.mp3",
    ],
    [
      "The Depurty Procureur Du Roi",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/006%20-%20The%20Depurty%20Procureur%20Du%20Roi.mp3",
    ],
    [
      "The Examination",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/007%20-%20The%20Examination.mp3",
    ],
    [
      "The Chateau D'If",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/008%20-%20The%20Chateau%20D'If.mp3",
    ],
    [
      "The Evening of the Betrothal",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/009%20-%20The%20Evening%20of%20the%20Betrothal.mp3",
    ],
    [
      "The King's Closet at the Tuileries",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/010%20-%20The%20King's%20Closet%20at%20the%20Tuileries.mp3",
    ],
    [
      "The Corsican Ogre",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/011%20-%20The%20Corsican%20Ogre.mp3",
    ],
    [
      "Father and Son",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/012%20-%20Father%20and%20Son.mp3",
    ],
    [
      "The Hundred Days",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/013%20-%20The%20Hundred%20Days.mp3",
    ],
    [
      "The Two Prisoners",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/014%20-%20The%20Two%20Prisoners.mp3",
    ],
    [
      "Number 34 and Number 27",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/015%20-%20Number%2034%20and%20Number%2027.mp3",
    ],
    [
      "A Learned Italian",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/016%20-%20A%20Learned%20Italian.mp3",
    ],
    [
      "The Abbes Chamber",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/017%20-%20The%20Abbes%20Chamber.mp3",
    ],
    [
      "The Treasure",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/018%20-%20The%20Treasure.mp3",
    ],
    [
      "The Third Attack",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/019%20-%20The%20Third%20Attack.mp3",
    ],
    [
      "The Cemetry of the Chateau D'If",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/020%20-%20The%20Cemetry%20of%20the%20Chateau%20D'If.mp3",
    ],
    [
      "The Island of Tiboulen",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/021%20-%20The%20Island%20of%20Tiboulen.mp3",
    ],
    [
      "The Smugglers",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/022%20-%20The%20Smugglers.mp3",
    ],
    [
      "The Island of Monte Cristo",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/023%20-%20The%20Island%20of%20Monte%20Cristo.mp3",
    ],
    [
      "The Secret Cave",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/024%20-%20The%20Secret%20Cave.mp3",
    ],
    [
      "The Unknown",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/025%20-%20The%20Unknown.mp3",
    ],
    [
      "The Pont Du Gard Inn",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/026%20-%20The%20Pont%20Du%20Gard%20Inn.mp3",
    ],
    [
      "The Story",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/027%20-%20The%20Story.mp3",
    ],
    [
      "The Prison Register",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/028%20-%20The%20Prison%20Register.mp3",
    ],
    [
      "The House of Morrell and Son",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/029%20-%20The%20House%20of%20Morrell%20and%20Son.mp3",
    ],
    [
      "The 5th September",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/030%20-%20The%205th%20September.mp3",
    ],
    [
      "Italy: Sinbad the Sailor",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/031%20-%20Italy_%20Sinbad%20the%20Sailor.mp3",
    ],
    [
      "The Waking",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/032%20-%20The%20Waking.mp3",
    ],
    [
      "Roman Bandits",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/033%20-%20Roman%20Bandits.mp3",
    ],
    [
      "The Coliseum",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/034%20-%20The%20Coliseum.mp3",
    ],
    [
      "La Mazzolata",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/035%20-%20La%20Mazzolata.mp3",
    ],
    [
      "The Carnival at Rome",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/036%20-%20The%20Carnival%20at%20Rome.mp3",
    ],
    [
      "The Catacombs of San Sebastian",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/037%20-%20The%20Catacombs%20of%20San%20Sebastian.mp3",
    ],
    [
      "The Compact",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/038%20-%20The%20Compact.mp3",
    ],
    [
      "The Guests",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/039%20-%20The%20Guests.mp3",
    ],
    [
      "The Breakfast",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/040%20-%20The%20Breakfast.mp3",
    ],
    [
      "The Presentation",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/041%20-%20The%20Presentation.mp3",
    ],
    [
      "Monsieur Bettuccio",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/042%20-%20Monsieur%20Bettuccio.mp3",
    ],
    [
      "The House at Auteuil",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/043%20-%20The%20House%20at%20Auteuil.mp3",
    ],
    [
      "The Vendetta",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/044%20-%20The%20Vendetta.mp3",
    ],
    [
      "The Rain of Blood",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/045%20-%20The%20Rain%20of%20Blood.mp3",
    ],
    [
      "Unlimited Credit",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/046%20-%20Unlimited%20Credit.mp3",
    ],
    [
      "The Dappled Greys",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/047%20-%20The%20Dappled%20Greys.mp3",
    ],
    [
      "Ideology",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/048%20-%20Ideology.mp3",
    ],
    [
      "Haidee",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/049%20-%20Haidee.mp3",
    ],
    [
      "The Morrel Family",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/050%20-%20The%20Morrel%20Family.mp3",
    ],
    [
      "Pyramus and Thisbe",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/051%20-%20Pyramus%20and%20Thisbe.mp3",
    ],
    [
      "Toxicology",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/052%20-%20Toxicology.mp3",
    ],
    [
      "Robert Le Diable",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/053%20-%20Robert%20Le%20Diable.mp3",
    ],
    [
      "A Flurry of Stocks",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/054%20-%20A%20Flurry%20of%20Stocks.mp3",
    ],
    [
      "Major Cavalcanti",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/055%20-%20Major%20Cavalcanti.mp3",
    ],
    [
      "Andrea Cavalcanti",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/056%20-%20Andrea%20Cavalcanti.mp3",
    ],
    [
      "In The Lucerne Patch",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/057%20-%20In%20The%20Lucerne%20Patch.mp3",
    ],
    [
      "M. Noirtier de Villefort",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/058%20-%20M.%20Noirtier%20de%20Villefort.mp3",
    ],
    [
      "The Will",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/059%20-%20The%20Will.mp3",
    ],
    [
      "The Telegraph",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/060%20-%20The%20Telegraph.mp3",
    ],
    [
      "How a Gardner May Get Rid of the Dormice tha",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/061%20-%20How%20a%20Gardner%20May%20Get%20Rid%20of%20the%20Dormice%20tha.....mp3",
    ],
    [
      "Ghosts",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/062%20-%20Ghosts.mp3",
    ],
    [
      "The Dinner",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/063%20-%20The%20Dinner.mp3",
    ],
    [
      "The Beggar",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/064%20-%20The%20Beggar.mp3",
    ],
    [
      "A Conjugal Scene",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/065%20-%20A%20Conjugal%20Scene.mp3",
    ],
    [
      "Matrimonial Projects",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/066%20-%20Matrimonial%20Projects.mp3",
    ],
    [
      "At the Office of the King's Attorney",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/067%20-%20At%20the%20Office%20of%20the%20King's%20Attorney.mp3",
    ],
    [
      "A Summer Ball",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/068%20-%20A%20Summer%20Ball.mp3",
    ],
    [
      "The Inquiry",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/069%20-%20The%20Inquiry.mp3",
    ],
    [
      "The Ball",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/070%20-%20The%20Ball.mp3",
    ],
    [
      "Bread and Salt",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/071%20-%20Bread%20and%20Salt.mp3",
    ],
    [
      "Madame de Saint Meran",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/072%20-%20Madame%20de%20Saint%20Meran.mp3",
    ],
    [
      "The Promise",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/073%20-%20The%20Promise.mp3",
    ],
    [
      "The Villefort Family Vault",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/074%20-%20The%20Villefort%20Family%20Vault.mp3",
    ],
    [
      "A Signed Statement",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/075%20-%20A%20Signed%20Statement.mp3",
    ],
    [
      "The Progress of Cavalcanti The Younger",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/076%20-%20The%20Progress%20of%20Cavalcanti%20The%20Younger.mp3",
    ],
    [
      "Haidee",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/077%20-%20Haidee.mp3",
    ],
    [
      "We Hear From Yanina",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/078%20-%20We%20Hear%20From%20Yanina.mp3",
    ],
    [
      "The Lemonade",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/079%20-%20The%20Lemonade.mp3",
    ],
    [
      "The Accusation",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/080%20-%20The%20Accusation.mp3",
    ],
    [
      "The Room of the Retired Baker",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/081%20-%20The%20Room%20of%20the%20Retired%20Baker.mp3",
    ],
    [
      "The Burglary",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/082%20-%20The%20Burglary.mp3",
    ],
    [
      "The Hand of God",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/083%20-%20The%20Hand%20of%20God.mp3",
    ],
    [
      "Beauchamp",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/084%20-%20Beauchamp.mp3",
    ],
    [
      "The Journey",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/085%20-%20The%20Journey.mp3",
    ],
    [
      "The Trial",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/086%20-%20The%20Trial.mp3",
    ],
    [
      "The Challenge",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/087%20-%20The%20Challenge.mp3",
    ],
    [
      "The Insult",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/088%20-%20The%20Insult.mp3",
    ],
    [
      "A Nocturnal Interview",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/089%20-%20A%20Nocturnal%20Interview.mp3",
    ],
    [
      "The Meeting",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/090%20-%20The%20Meeting.mp3",
    ],
    [
      "Mother and Son",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/091%20-%20Mother%20and%20Son.mp3",
    ],
    [
      "The Suicide",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/092%20-%20The%20Suicide.mp3",
    ],
    [
      "Valentine",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/093%20-%20Valentine.mp3",
    ],
    [
      "Maximilian's Avowal",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/094%20-%20Maximilian's%20Avowal.mp3",
    ],
    [
      "Father and Daughter",
      "https://audiobooks11.b-cdn.net/b17bedd100994bae79ea84989b41aa52/095%20-%20Father%20and%20Daughter.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function doingsOfRafflesHawChapters(): Chapter[] {
  const bookId = 'doings-of-raffles-haw'
  const items: Array<[string, string]> = [
    [
      "The Double Enigma",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/01%20-%20The%20Double%20Enigma.mp3",
    ],
    [
      "The Tenant of the New Hall",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/02%20-%20The%20Tenant%20of%20the%20New%20Hall.mp3",
    ],
    [
      "A House of Wonders",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/03%20-%20A%20House%20of%20Wonders.mp3",
    ],
    [
      "From Clime to Clime",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/04%20-%20From%20Clime%20to%20Clime.mp3",
    ],
    [
      "Laura's Request",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/05%20-%20Laura's%20Request.mp3",
    ],
    [
      "A Strange Visitor",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/06%20-%20A%20Strange%20Visitor.mp3",
    ],
    [
      "The Workings of Wealth",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/07%20-%20The%20Workings%20of%20Wealth.mp3",
    ],
    [
      "A Billionaire's Plans",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/08%20-%20A%20Billionaire's%20Plans.mp3",
    ],
    [
      "A New Departure",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/09%20-%20A%20New%20Departure.mp3",
    ],
    [
      "The Great Secret",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/10%20-%20The%20Great%20Secret.mp3",
    ],
    [
      "A Chemical Demonstration",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/11%20-%20A%20Chemical%20Demonstration.mp3",
    ],
    [
      "A Family Jar",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/12%20-%20A%20Family%20Jar.mp3",
    ],
    [
      "A Midnight Venture",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/13%20-%20A%20Midnight%20Venture.mp3",
    ],
    [
      "The Spread of the Blight",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/14%20-%20The%20Spread%20of%20the%20Blight.mp3",
    ],
    [
      "The Greater Secret",
      "https://audiobooks11.b-cdn.net/b181c7b70503a0e674710b6033ed2a48/15%20-%20The%20Greater%20Secret.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function mobyDickChapters(): Chapter[] {
  const bookId = 'moby-dick'
  const items: Array<[string, string]> = [
    [
      "Etymology and Extracts",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20000_%20Etymology%20and%20Extracts.mp3",
    ],
    [
      "Chapter 001-002",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20001-002.mp3",
    ],
    [
      "Chapter 003",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20003.mp3",
    ],
    [
      "Chapter 004-007",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20004-007.mp3",
    ],
    [
      "Chapter 008-009",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20008-009.mp3",
    ],
    [
      "Chapter 010-012",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20010-012.mp3",
    ],
    [
      "Chapter 013-015",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20013-015.mp3",
    ],
    [
      "Chapter 016",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20016.mp3",
    ],
    [
      "Chapter 017-021",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20017-021.mp3",
    ],
    [
      "Chapter 022-025",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20022-025.mp3",
    ],
    [
      "Chapter 026-027",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20026-027.mp3",
    ],
    [
      "Chapter 028-031",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20028-031.mp3",
    ],
    [
      "Chapter 032",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20032.mp3",
    ],
    [
      "Chapter 033-035",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20033-035.mp3",
    ],
    [
      "Chapter 036-040",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20036-040.mp3",
    ],
    [
      "Chapter 041",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20041.mp3",
    ],
    [
      "Chapter 042-044",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20042-044.mp3",
    ],
    [
      "Chapter 045-047",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20045-047.mp3",
    ],
    [
      "Chapter 048-050",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20048-050.mp3",
    ],
    [
      "Chapter 051-053",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20051-053.mp3",
    ],
    [
      "Chapter 054",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20054.mp3",
    ],
    [
      "Chapter 055-058",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20055-058.mp3",
    ],
    [
      "Chapter 059-063",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20059-063.mp3",
    ],
    [
      "Chapter 064-067",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20064-067.mp3",
    ],
    [
      "Chapter 068-071",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20068-071.mp3",
    ],
    [
      "Chapter 072-073",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20072-073.mp3",
    ],
    [
      "Chapter 074-077",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20074-077.mp3",
    ],
    [
      "Chapter 078-080",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20078-080.mp3",
    ],
    [
      "Chapter 081-082",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20081-082.mp3",
    ],
    [
      "Chapter 083-086",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20083-086.mp3",
    ],
    [
      "Chapter 087-088",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20087-088.mp3",
    ],
    [
      "Chapter 089-091",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20089-091.mp3",
    ],
    [
      "Chapter 092-096",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20092-096.mp3",
    ],
    [
      "Chapter 097-100",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20097-100.mp3",
    ],
    [
      "Chapter 101-104",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20101-104.mp3",
    ],
    [
      "Chapter 105-108",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20105-108.mp3",
    ],
    [
      "Chapter 109-113",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20109-113.mp3",
    ],
    [
      "Chapter 114-118",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20114-118.mp3",
    ],
    [
      "Chapter 119-123",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20119-123.mp3",
    ],
    [
      "Chapter 124-127",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20124-127.mp3",
    ],
    [
      "Chapter 128-132",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20128-132.mp3",
    ],
    [
      "Chapter 133",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20133.mp3",
    ],
    [
      "Chapter 134",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20134.mp3",
    ],
    [
      "Chapter 135 and Epilogue",
      "https://audiobooks11.b-cdn.net/b260f7cd1f689b5273e92c7c2f2dedb3/Chapter%20135%20and%20Epilogue.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function returnOfSherlockHolmesV3Chapters(): Chapter[] {
  const bookId = 'return-of-sherlock-holmes-v3'
  const items: Array<[string, string]> = [
    [
      "The Adventure of the Empty House, part 1",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Empty%20House%2C%20part%201.mp3",
    ],
    [
      "The Adventure of the Empty House, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Empty%20House%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Norwood Builder, part 1 (p",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Norwood%20Builder%2C%20part%201%20(p....mp3",
    ],
    [
      "The Adventure of the Norwood Builder, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Norwood%20Builder%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Dancing Men, part 1 (p. 36)",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Dancing%20Men%2C%20part%201%20(p.%2036).mp3",
    ],
    [
      "The Adventure of the Dancing Men, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Dancing%20Men%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Solitary Cyclist, part 1 (p.",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Solitary%20Cyclist%2C%20part%201%20(p.%20....mp3",
    ],
    [
      "The Adventure of the Solitary Cyclist, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Solitary%20Cyclist%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Priory School, part 1 (p. 71)",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Priory%20School%2C%20part%201%20(p.%2071).mp3",
    ],
    [
      "The Adventure of the Priory School, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Priory%20School%2C%20part%202.mp3",
    ],
    [
      "The Adventure of Black Peter, part 1 (p. 98)",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20Black%20Peter%2C%20part%201%20(p.%2098).mp3",
    ],
    [
      "The Adventure of Black Peter, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20Black%20Peter%2C%20part%202.mp3",
    ],
    [
      "The Adventure of Charles Augustus Milverton, part",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20Charles%20Augustus%20Milverton%2C%20part%20....mp3",
    ],
    [
      "The Adventure of Charles Augustus Milverton, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20Charles%20Augustus%20Milverton%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Six Napoleons, part 1 (p. 128)",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Six%20Napoleons%2C%20part%201%20(p.%20128).mp3",
    ],
    [
      "The Adventure of the Six Napoleons, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Six%20Napoleons%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Three Students, part 1 (p. 144)",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Three%20Students%2C%20part%201%20(p.%20144).mp3",
    ],
    [
      "The Adventure of the Three Students, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Three%20Students%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Golden Pince-Nez, part 1 (",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Golden%20Pince-Nez%2C%20part%201%20(....mp3",
    ],
    [
      "The Adventure of the Golden Pince-Nez, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Golden%20Pince-Nez%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Missing Three-Quarter, pa",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Missing%20Three-Quarter%2C%20pa....mp3",
    ],
    [
      "The Adventure of the Abbey Grange, part 1 (p. 196)",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Abbey%20Grange%2C%20part%201%20(p.%20196).mp3",
    ],
    [
      "The Adventure of the Abbey Grange, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Abbey%20Grange%2C%20part%202.mp3",
    ],
    [
      "The Adventure of the Second Stain, part 1 (p. 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Second%20Stain%2C%20part%201%20(p.%202....mp3",
    ],
    [
      "The Adventure of the Second Stain, part 2",
      "https://audiobooks11.b-cdn.net/b2863d5457f1e1a3d6ff635102c7d95c/The%20Adventure%20of%20the%20Second%20Stain%2C%20part%202.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function donQuixoteVol1Chapters(): Chapter[] {
  const bookId = 'don-quixote-vol-1'
  const items: Array<[string, string]> = [
    [
      "Translator's Preface, part 1",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Translator's%20Preface%2C%20part%201.mp3",
    ],
    [
      "Translator’s Preface, part 2",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Translator%E2%80%99s%20Preface%2C%20part%202.mp3",
    ],
    [
      "Author's Preface",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Author's%20Preface.mp3",
    ],
    [
      "Some Commendatory Verses (11 poems)",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Some%20Commendatory%20Verses%20(11%20poems).mp3",
    ],
    [
      "Dedication of Part 1, Chapters 1-3",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Dedication%20of%20Part%201%2C%20Chapters%201-3.mp3",
    ],
    [
      "Chapters 4-5",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%204-5.mp3",
    ],
    [
      "Chapters 6-8",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%206-8.mp3",
    ],
    [
      "Chapters 9-13",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%209-13.mp3",
    ],
    [
      "Chapters 14-15",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2014-15.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2024.mp3",
    ],
    [
      "Chapter 25 part 1",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2025%20part%201.mp3",
    ],
    [
      "Chapter 25 part 2",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2025%20part%202.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2029.mp3",
    ],
    [
      "Chapters 30-32",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2030-32.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2033.mp3",
    ],
    [
      "Chapters 34-35",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2034-35.mp3",
    ],
    [
      "Chapters 36-38",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2036-38.mp3",
    ],
    [
      "Chapters 39-40",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2039-40.mp3",
    ],
    [
      "Chapter 41",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2041.mp3",
    ],
    [
      "Chapters 42-43",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2042-43.mp3",
    ],
    [
      "Chapters 44-45",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2044-45.mp3",
    ],
    [
      "Chapter 46",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2046.mp3",
    ],
    [
      "Chapters 47-49",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2047-49.mp3",
    ],
    [
      "Chapter 50",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapter%2050.mp3",
    ],
    [
      "Chapters 51-52",
      "https://audiobooks11.b-cdn.net/b2df3bc79888c94d8b6d4ffb75a6070c/Chapters%2051-52.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function williamWalkerAtkinsonLessonsChapters(): Chapter[] {
  const bookId = 'william-walker-atkinson-lessons'
  const items: Array<[string, string]> = [
    [
      "Introduction",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Introduction.mp3",
    ],
    [
      "Lessons 1-2",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%201-2.mp3",
    ],
    [
      "Lessons 3-4",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%203-4.mp3",
    ],
    [
      "Lessons 5-6",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%205-6.mp3",
    ],
    [
      "Lessons 7-8",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%207-8.mp3",
    ],
    [
      "Lessons 9-10",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%209-10.mp3",
    ],
    [
      "Lessons 11-12",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%2011-12.mp3",
    ],
    [
      "Lessons 13-14",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%2013-14.mp3",
    ],
    [
      "Lessons 15-16",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%2015-16.mp3",
    ],
    [
      "Lessons 17-18",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%2017-18.mp3",
    ],
    [
      "Lessons 19-20",
      "https://audiobooks11.b-cdn.net/b38a1e2cbb15938a24a60d146d68c56c/Lessons%2019-20.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function wutheringHeightsV2Chapters(): Chapter[] {
  const bookId = 'wuthering-heights-v2'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/b41534126d234563a7a347ead4058a4c/Chapter%2034.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function oliverTwistChapters(): Chapter[] {
  const bookId = 'oliver-twist'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2038.mp3",
    ],
    [
      "Chapter 39",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2039.mp3",
    ],
    [
      "Chapter 40",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2040.mp3",
    ],
    [
      "Chapter 41",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2041.mp3",
    ],
    [
      "Chapter 42",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2042.mp3",
    ],
    [
      "Chapter 43",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2043.mp3",
    ],
    [
      "Chapter 44",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2044.mp3",
    ],
    [
      "Chapter 45",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2045.mp3",
    ],
    [
      "Chapter 46",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2046.mp3",
    ],
    [
      "Chapter 47",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2047.mp3",
    ],
    [
      "Chapter 48",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2048.mp3",
    ],
    [
      "Chapter 49",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2049.mp3",
    ],
    [
      "Chapter 50",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2050.mp3",
    ],
    [
      "Chapter 51",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2051.mp3",
    ],
    [
      "Chapter 52",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2052.mp3",
    ],
    [
      "Chapter 53",
      "https://audiobooks11.b-cdn.net/b4481245e1670ca70b41ac521b9900a9/Chapter%2053.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function candideV2Chapters(): Chapter[] {
  const bookId = 'candide-v2'
  const items: Array<[string, string]> = [
    [
      "Chapter 00",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2000.mp3",
    ],
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/b4af5e0eb01cb811a2259d61c44eef97/Chapter%2030.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function storyOfMyLifeV2Chapters(): Chapter[] {
  const bookId = 'story-of-my-life-v2'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/01%20-%20Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/02%20-%20Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/03%20-%20Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/04%20-%20Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/05%20-%20Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/06%20-%20Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/07%20-%20Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/08%20-%20Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/09%20-%20Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/10%20-%20Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/11%20-%20Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/12%20-%20Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/13%20-%20Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/14%20-%20Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/15%20-%20Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/16%20-%20Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/17%20-%20Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/18%20-%20Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/19%20-%20Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/20%20-%20Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/21%20-%20Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/22%20-%20Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/b6727e6c0ec6fca411bd4131a3df81c0/23%20-%20Chapter%2023.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function heidiChapters(): Chapter[] {
  const bookId = 'heidi'
  const items: Array<[string, string]> = [
    [
      "Chapter 1 – Up the Mountain to Alm-Uncle",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%201%20%E2%80%93%20Up%20the%20Mountain%20to%20Alm-Uncle.mp3",
    ],
    [
      "Chapter 2 – At Home with Grandfather",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%202%20%E2%80%93%20At%20Home%20with%20Grandfather.mp3",
    ],
    [
      "Chapter 3 – Out With The Goats",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%203%20%E2%80%93%20Out%20With%20The%20Goats.mp3",
    ],
    [
      "Chapter 4 – The Visit to Grandmother",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%204%20%E2%80%93%20The%20Visit%20to%20Grandmother.mp3",
    ],
    [
      "Chapter 5 – Two Visits and What Came of Them",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%205%20%E2%80%93%20Two%20Visits%20and%20What%20Came%20of%20Them.mp3",
    ],
    [
      "Chapter 6 – A New Chapter About New Things",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%206%20%E2%80%93%20A%20New%20Chapter%20About%20New%20Things.mp3",
    ],
    [
      "Chapter 7 – Fraulein Rottenmeier Spends an U...",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%207%20%E2%80%93%20Fraulein%20Rottenmeier%20Spends%20an%20U....mp3",
    ],
    [
      "Chapter 8 – There is Great Commotion in the Large H...",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%208%20%E2%80%93%20There%20is%20Great%20Commotion%20in%20the%20Large%20H....mp3",
    ],
    [
      "Chapter 9 – Herr Sesemann Hears of Things Which are...",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%209%20%E2%80%93%20Herr%20Sesemann%20Hears%20of%20Things%20Which%20are....mp3",
    ],
    [
      "Chapter 10 – Another Grandmother",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2010%20%E2%80%93%20Another%20Grandmother.mp3",
    ],
    [
      "Chapter 11 – Heidi Gains in One Way and Loses in An...",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2011%20%E2%80%93%20Heidi%20Gains%20in%20One%20Way%20and%20Loses%20in%20An....mp3",
    ],
    [
      "Chapter 12 – A Ghost in the House",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2012%20%E2%80%93%20A%20Ghost%20in%20the%20House.mp3",
    ],
    [
      "Chapter 13 – A Summer Evening on the Mountain",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2013%20%E2%80%93%20A%20Summer%20Evening%20on%20the%20Mountain.mp3",
    ],
    [
      "Chapter 14 – Sunday Bells",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2014%20%E2%80%93%20Sunday%20Bells.mp3",
    ],
    [
      "Chapter 15 – Preparations for a Journey",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2015%20%E2%80%93%20Preparations%20for%20a%20Journey.mp3",
    ],
    [
      "Chapter 16 – A Visitor",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2016%20%E2%80%93%20A%20Visitor.mp3",
    ],
    [
      "Chapter 17 – A Compensation",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2017%20%E2%80%93%20A%20Compensation.mp3",
    ],
    [
      "Chapter 18 – Winter in Dorfli",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2018%20%E2%80%93%20Winter%20in%20Dorfli.mp3",
    ],
    [
      "Chapter 19 – The Winter Continues",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2019%20%E2%80%93%20The%20Winter%20Continues.mp3",
    ],
    [
      "Chapter 20 – News from Distant Friends",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2020%20%E2%80%93%20News%20from%20Distant%20Friends.mp3",
    ],
    [
      "Chapter 21 – How Life Went on at Grandfather’s",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2021%20%E2%80%93%20How%20Life%20Went%20on%20at%20Grandfather%E2%80%99s.mp3",
    ],
    [
      "Chapter 22 – Something Unexpected Happens",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2022%20%E2%80%93%20Something%20Unexpected%20Happens.mp3",
    ],
    [
      "Chapter 23 – Goodbye Til We Meet Again",
      "https://audiobooks11.b-cdn.net/b6fe572d6c832961ab547b38990245be/Chapter%2023%20%E2%80%93%20Goodbye%20Til%20We%20Meet%20Again.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function threeMenInABoatChapters(): Chapter[] {
  const bookId = 'three-men-in-a-boat'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/b8ed49f6524c81288ae9ec4082f0795f/Chapter%2019.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function alicesAdventuresInWonderlandV2Chapters(): Chapter[] {
  const bookId = 'alices-adventures-in-wonderland-v2'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/baee35e5cfc721baaca74ae957e7f66d/Chapter%2012.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function littleWomenV4Chapters(): Chapter[] {
  const bookId = 'little-women-v4'
  const items: Array<[string, string]> = [
    [
      "Playing Pilgrims",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Playing%20Pilgrims.mp3",
    ],
    [
      "A Merry Christmas",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/A%20Merry%20Christmas.mp3",
    ],
    [
      "The Laurence Boy",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/The%20Laurence%20Boy.mp3",
    ],
    [
      "Burdens",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Burdens.mp3",
    ],
    [
      "Being Neighborly",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Being%20Neighborly.mp3",
    ],
    [
      "Beth Finds the Palace Beautiful",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Beth%20Finds%20the%20Palace%20Beautiful.mp3",
    ],
    [
      "Amy's Valley of Humiliation",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Amy's%20Valley%20of%20Humiliation.mp3",
    ],
    [
      "Jo Meets Apollyon",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Jo%20Meets%20Apollyon.mp3",
    ],
    [
      "Meg Goes to Vanity Fair",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Meg%20Goes%20to%20Vanity%20Fair.mp3",
    ],
    [
      "The P. C. and P. O.",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/The%20P.%20C.%20and%20P.%20O..mp3",
    ],
    [
      "Experiments",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Experiments.mp3",
    ],
    [
      "Camp Laurence",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Camp%20Laurence.mp3",
    ],
    [
      "Castles in the Air",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Castles%20in%20the%20Air.mp3",
    ],
    [
      "Secrets",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Secrets.mp3",
    ],
    [
      "A Telegram",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/A%20Telegram.mp3",
    ],
    [
      "Letters",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Letters.mp3",
    ],
    [
      "Little Faithful",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Little%20Faithful.mp3",
    ],
    [
      "Dark Days",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Dark%20Days.mp3",
    ],
    [
      "Amy's Will",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Amy's%20Will.mp3",
    ],
    [
      "Confidential",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Confidential.mp3",
    ],
    [
      "Laurie Makes Mischief, and Jo Makes Peace",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Laurie%20Makes%20Mischief,%20and%20Jo%20Makes%20Peace.mp3",
    ],
    [
      "Pleasant Meadows",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Pleasant%20Meadows.mp3",
    ],
    [
      "Aunt March Settles the Question",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Aunt%20March%20Settles%20the%20Question.mp3",
    ],
    [
      "Gossip",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Gossip.mp3",
    ],
    [
      "The First Wedding",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/The%20First%20Wedding.mp3",
    ],
    [
      "Artistic Attempts",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Artistic%20Attempts.mp3",
    ],
    [
      "Literary Lessons",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Literary%20Lessons.mp3",
    ],
    [
      "Domestic Experiences",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Domestic%20Experiences.mp3",
    ],
    [
      "Calls",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Calls.mp3",
    ],
    [
      "Consequences",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Consequences.mp3",
    ],
    [
      "Our Foreign Correspondent",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Our%20Foreign%20Correspondent.mp3",
    ],
    [
      "Tender Troubles",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Tender%20Troubles.mp3",
    ],
    [
      "Jo's Journal",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Jo's%20Journal.mp3",
    ],
    [
      "A Friend",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/A%20Friend.mp3",
    ],
    [
      "Heartache",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Heartache.mp3",
    ],
    [
      "Beth's Secret",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Beth's%20Secret.mp3",
    ],
    [
      "New Impressions",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/New%20Impressions.mp3",
    ],
    [
      "On the Shelf",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/On%20the%20Shelf.mp3",
    ],
    [
      "Lazy Laurence",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Lazy%20Laurence.mp3",
    ],
    [
      "The Valley of the Shadow",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/The%20Valley%20of%20the%20Shadow.mp3",
    ],
    [
      "Learning to Forget",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Learning%20to%20Forget.mp3",
    ],
    [
      "All Alone",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/All%20Alone.mp3",
    ],
    [
      "Surprises",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Surprises.mp3",
    ],
    [
      "My Lord and Lady",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/My%20Lord%20and%20Lady.mp3",
    ],
    [
      "Daisy and Demi",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Daisy%20and%20Demi.mp3",
    ],
    [
      "Under the Umbrella",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Under%20the%20Umbrella.mp3",
    ],
    [
      "Harvest Time",
      "https://audiobooks11.b-cdn.net/bb139fd62e49d8504365eb4a91c2dde2/Harvest%20Time.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function romeoAndJulietChapters(): Chapter[] {
  const bookId = 'romeo-and-juliet'
  const items: Array<[string, string]> = [
    [
      "Act 1",
      "https://audiobooks11.b-cdn.net/bc784e904882b3c9c58916b36edbb29b/Act%201.mp3",
    ],
    [
      "Act 2",
      "https://audiobooks11.b-cdn.net/bc784e904882b3c9c58916b36edbb29b/Act%202.mp3",
    ],
    [
      "Act 3",
      "https://audiobooks11.b-cdn.net/bc784e904882b3c9c58916b36edbb29b/Act%203.mp3",
    ],
    [
      "Act 4",
      "https://audiobooks11.b-cdn.net/bc784e904882b3c9c58916b36edbb29b/Act%204.mp3",
    ],
    [
      "Act 5",
      "https://audiobooks11.b-cdn.net/bc784e904882b3c9c58916b36edbb29b/Act%205.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function cantervilleGhostChapters(): Chapter[] {
  const bookId = 'canterville-ghost'
  const items: Array<[string, string]> = [
    [
      "Chapters 1 to 3",
      "https://audiobooks11.b-cdn.net/c47ab39e53f9438ab9ae759a091ad4b1/Chapters%201%20to%203.mp3",
    ],
    [
      "Chapters 4 to 5",
      "https://audiobooks11.b-cdn.net/c47ab39e53f9438ab9ae759a091ad4b1/Chapters%204%20to%205.mp3",
    ],
    [
      "Chapters 6 to 7",
      "https://audiobooks11.b-cdn.net/c47ab39e53f9438ab9ae759a091ad4b1/Chapters%206%20to%207.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function childrenOfOdinChapters(): Chapter[] {
  const bookId = 'children-of-odin'
  const items: Array<[string, string]> = [
    [
      "01 - Part 1, Chapters 1 and 2",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/01%20-%20Part%201,%20Chapters%201%20and%202.mp3",
    ],
    [
      "02 - Part 1, Chapter 3",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/02%20-%20Part%201,%20Chapter%203.mp3",
    ],
    [
      "03 - Part 1, Chapter 4",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/03%20-%20Part%201,%20Chapter%204.mp3",
    ],
    [
      "04 - Part 1, Chapter 5",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/04%20-%20Part%201,%20Chapter%205.mp3",
    ],
    [
      "05 - Part 1, Chapter 6",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/05%20-%20Part%201,%20Chapter%206.mp3",
    ],
    [
      "06 - Part 1, Chapter 7",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/06%20-%20Part%201,%20Chapter%207.mp3",
    ],
    [
      "07 - Part 1, Chapters 8 and 9",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/07%20-%20Part%201,%20Chapters%208%20and%209.mp3",
    ],
    [
      "08 - Part 2, Chapter 1",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/08%20-%20Part%202,%20Chapter%201.mp3",
    ],
    [
      "09 - Part 2, Chapter 2",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/09%20-%20Part%202,%20Chapter%202.mp3",
    ],
    [
      "10 - Part 2, Chapters 3 and 4",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/10%20-%20Part%202,%20Chapters%203%20and%204.mp3",
    ],
    [
      "11 - Part 2, Chapter 5",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/11%20-%20Part%202,%20Chapter%205.mp3",
    ],
    [
      "12 - Part 2, Chapter 6",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/12%20-%20Part%202,%20Chapter%206.mp3",
    ],
    [
      "13 - Part 2, Chapter 7",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/13%20-%20Part%202,%20Chapter%207.mp3",
    ],
    [
      "14 - Part 2, Chapter 8",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/14%20-%20Part%202,%20Chapter%208.mp3",
    ],
    [
      "15 - Part 3, Chapters 1 and 2",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/15%20-%20Part%203,%20Chapters%201%20and%202.mp3",
    ],
    [
      "16 - Part 3, Chapters 3 and 4",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/16%20-%20Part%203,%20Chapters%203%20and%204.mp3",
    ],
    [
      "17 - Part 3, Chapter 5",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/17%20-%20Part%203,%20Chapter%205.mp3",
    ],
    [
      "18 - Part 3, Chapter 6",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/18%20-%20Part%203,%20Chapter%206.mp3",
    ],
    [
      "19 - Part 3, Chapter 7",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/19%20-%20Part%203,%20Chapter%207.mp3",
    ],
    [
      "20 - Part 4, Chapter 1",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/20%20-%20Part%204,%20Chapter%201.mp3",
    ],
    [
      "21 - Part 4, Chapter 2",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/21%20-%20Part%204,%20Chapter%202.mp3",
    ],
    [
      "22 - Part 4, Chapter 3",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/22%20-%20Part%204,%20Chapter%203.mp3",
    ],
    [
      "23 - Part 4, Chapter 4",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/23%20-%20Part%204,%20Chapter%204.mp3",
    ],
    [
      "24 - Part 4, Chapters 5 and 6",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/24%20-%20Part%204,%20Chapters%205%20and%206.mp3",
    ],
    [
      "25 - Part 4, Chapters 7 and 8",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/25%20-%20Part%204,%20Chapters%207%20and%208.mp3",
    ],
    [
      "26 - Part 4, Chapters 9 and 10",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/26%20-%20Part%204,%20Chapters%209%20and%2010.mp3",
    ],
    [
      "27 - Part 4, Chapter 11",
      "https://audiobooks11.b-cdn.net/c5cf0d492d3ac79b1599626b962fb49b/27%20-%20Part%204,%20Chapter%2011.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function houseToLetChapters(): Chapter[] {
  const bookId = 'house-to-let'
  const items: Array<[string, string]> = [
    [
      "1 Over the Way",
      "https://audiobooks11.b-cdn.net/c8417e9ce3e3f94fd42fb54a38a75096/1%20Over%20the%20Way.mp3",
    ],
    [
      "2 The Manchester Marriage Part 1",
      "https://audiobooks11.b-cdn.net/c8417e9ce3e3f94fd42fb54a38a75096/2%20The%20Manchester%20Marriage%20Part%201.mp3",
    ],
    [
      "3 The Manchester Marriage Part 2",
      "https://audiobooks11.b-cdn.net/c8417e9ce3e3f94fd42fb54a38a75096/3%20The%20Manchester%20Marriage%20Part%202.mp3",
    ],
    [
      "4 Going into Society",
      "https://audiobooks11.b-cdn.net/c8417e9ce3e3f94fd42fb54a38a75096/4%20Going%20into%20Society.mp3",
    ],
    [
      "5 Three Evenings in the House",
      "https://audiobooks11.b-cdn.net/c8417e9ce3e3f94fd42fb54a38a75096/5%20Three%20Evenings%20in%20the%20House.mp3",
    ],
    [
      "6 Trottle's Report",
      "https://audiobooks11.b-cdn.net/c8417e9ce3e3f94fd42fb54a38a75096/6%20Trottle's%20Report.mp3",
    ],
    [
      "7 Let at Last",
      "https://audiobooks11.b-cdn.net/c8417e9ce3e3f94fd42fb54a38a75096/7%20Let%20at%20Last.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function artOfWarV3Chapters(): Chapter[] {
  const bookId = 'art-of-war-v3'
  const items: Array<[string, string]> = [
    [
      "01 - LAYING PLANS",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/01%20-%20LAYING%20PLANS.mp3",
    ],
    [
      "02 - WAGING WAR",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/02%20-%20WAGING%20WAR.mp3",
    ],
    [
      "03 - ATTACK BY STRATAGEM",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/03%20-%20ATTACK%20BY%20STRATAGEM.mp3",
    ],
    [
      "04 - TACTICAL DISPOSITIONS",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/04%20-%20TACTICAL%20DISPOSITIONS.mp3",
    ],
    [
      "05 - ENERGY",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/05%20-%20ENERGY.mp3",
    ],
    [
      "06 - WEAK POINTS AND STRONG",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/06%20-%20WEAK%20POINTS%20AND%20STRONG.mp3",
    ],
    [
      "07 - MANEUVERING",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/07%20-%20MANEUVERING.mp3",
    ],
    [
      "08 - VARIATION IN TACTICS",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/08%20-%20VARIATION%20IN%20TACTICS.mp3",
    ],
    [
      "09 - THE ARMY ON THE MARCH",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/09%20-%20THE%20ARMY%20ON%20THE%20MARCH.mp3",
    ],
    [
      "10 - TERRAIN",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/10%20-%20TERRAIN.mp3",
    ],
    [
      "11 - THE NINE SITUATIONS",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/11%20-%20THE%20NINE%20SITUATIONS.mp3",
    ],
    [
      "12 - THE ATTACK BY FIRE",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/12%20-%20THE%20ATTACK%20BY%20FIRE.mp3",
    ],
    [
      "13 - THE USE OF SPIES",
      "https://audiobooks11.b-cdn.net/c8d38eadfe05c9db7687b273dd8473ba/13%20-%20THE%20USE%20OF%20SPIES.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function charlieAndHisKittenTopsyChapters(): Chapter[] {
  const bookId = 'charlie-and-his-kitten-topsy'
  const items: Array<[string, string]> = [
    [
      "1 How Charlie Made Topsy Love Him",
      "https://audiobooks11.b-cdn.net/c92935af5e027de63bbbe3deda7e0dac/1%20How%20Charlie%20Made%20Topsy%20Love%20Him.mp3",
    ],
    [
      "2 Why Topsy Decided To Be A Kitten After All",
      "https://audiobooks11.b-cdn.net/c92935af5e027de63bbbe3deda7e0dac/2%20Why%20Topsy%20Decided%20To%20Be%20A%20Kitten%20After%20All.mp3",
    ],
    [
      "3 How Charlie Became A Little Fish",
      "https://audiobooks11.b-cdn.net/c92935af5e027de63bbbe3deda7e0dac/3%20How%20Charlie%20Became%20A%20Little%20Fish.mp3",
    ],
    [
      "4 How Charlie Took Root",
      "https://audiobooks11.b-cdn.net/c92935af5e027de63bbbe3deda7e0dac/4%20How%20Charlie%20Took%20Root.mp3",
    ],
    [
      "5 How The Wind Changed",
      "https://audiobooks11.b-cdn.net/c92935af5e027de63bbbe3deda7e0dac/5%20How%20The%20Wind%20Changed.mp3",
    ],
    [
      "6 How Topsy Climbed A Tree",
      "https://audiobooks11.b-cdn.net/c92935af5e027de63bbbe3deda7e0dac/6%20How%20Topsy%20Climbed%20A%20Tree.mp3",
    ],
    [
      "7 How Charlie Grew Littler Instead of Bigger",
      "https://audiobooks11.b-cdn.net/c92935af5e027de63bbbe3deda7e0dac/7%20How%20Charlie%20Grew%20Littler%20Instead%20of%20Bigger.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function howToSpeakAndWriteCorrectlyChapters(): Chapter[] {
  const bookId = 'how-to-speak-and-write-correctly'
  const items: Array<[string, string]> = [
    [
      "1 Introduction",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/1%20Introduction.mp3",
    ],
    [
      "2 Requirements of Speech",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/2%20Requirements%20of%20Speech.mp3",
    ],
    [
      "3 Essentials of English Grammar",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/3%20Essentials%20of%20English%20Grammar.mp3",
    ],
    [
      "4 The Sentence",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/4%20The%20Sentence.mp3",
    ],
    [
      "5 Figurative Language",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/5%20Figurative%20Language.mp3",
    ],
    [
      "6 Punctuation",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/6%20Punctuation.mp3",
    ],
    [
      "7 Letter Writing",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/7%20Letter%20Writing.mp3",
    ],
    [
      "8 Errors",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/8%20Errors.mp3",
    ],
    [
      "9 Pitfalls to Avoid",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/9%20Pitfalls%20to%20Avoid.mp3",
    ],
    [
      "10 Style",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/10%20Style.mp3",
    ],
    [
      "11 Suggestions",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/11%20Suggestions.mp3",
    ],
    [
      "12 Slang",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/12%20Slang.mp3",
    ],
    [
      "13 Writing for Newspapers",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/13%20Writing%20for%20Newspapers.mp3",
    ],
    [
      "14 Choice of Words",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/14%20Choice%20of%20Words.mp3",
    ],
    [
      "15 English Language",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/15%20English%20Language.mp3",
    ],
    [
      "16 Masters and Masterpieces of Literature",
      "https://audiobooks11.b-cdn.net/c985ebf2084463b1808edcb46a663687/16%20Masters%20and%20Masterpieces%20of%20Literature.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function manWhoKnewTooMuchChapters(): Chapter[] {
  const bookId = 'man-who-knew-too-much'
  const items: Array<[string, string]> = [
    [
      "Chapter 1 – The face in the target",
      "https://audiobooks11.b-cdn.net/c9de7e292d4d9deb7b211501d7ceb43d/Chapter%201%20%E2%80%93%20The%20face%20in%20the%20target.mp3",
    ],
    [
      "Chapter 2 – The vanishing prince",
      "https://audiobooks11.b-cdn.net/c9de7e292d4d9deb7b211501d7ceb43d/Chapter%202%20%E2%80%93%20The%20vanishing%20prince.mp3",
    ],
    [
      "Chapter 3 – The soul of the schoolboy",
      "https://audiobooks11.b-cdn.net/c9de7e292d4d9deb7b211501d7ceb43d/Chapter%203%20%E2%80%93%20The%20soul%20of%20the%20schoolboy.mp3",
    ],
    [
      "Chapter 4 – The bottomless well",
      "https://audiobooks11.b-cdn.net/c9de7e292d4d9deb7b211501d7ceb43d/Chapter%204%20%E2%80%93%20The%20bottomless%20well.mp3",
    ],
    [
      "Chapter 5 – The fad of the fisherman",
      "https://audiobooks11.b-cdn.net/c9de7e292d4d9deb7b211501d7ceb43d/Chapter%205%20%E2%80%93%20The%20fad%20of%20the%20fisherman.mp3",
    ],
    [
      "Chapter 6 – The hole in the wall",
      "https://audiobooks11.b-cdn.net/c9de7e292d4d9deb7b211501d7ceb43d/Chapter%206%20%E2%80%93%20The%20hole%20in%20the%20wall.mp3",
    ],
    [
      "Chapter 7 – The temple of silence",
      "https://audiobooks11.b-cdn.net/c9de7e292d4d9deb7b211501d7ceb43d/Chapter%207%20%E2%80%93%20The%20temple%20of%20silence.mp3",
    ],
    [
      "Chapter 8 – The vengeance of the statue",
      "https://audiobooks11.b-cdn.net/c9de7e292d4d9deb7b211501d7ceb43d/Chapter%208%20%E2%80%93%20The%20vengeance%20of%20the%20statue.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function ulyssesChapters(): Chapter[] {
  const bookId = 'ulysses'
  const items: Array<[string, string]> = [
    [
      "1 stately, plump Buck",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/1%20stately,%20plump%20Buck.mp3",
    ],
    [
      "2 you, cochrane, what city sent",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/2%20you,%20cochrane,%20what%20city%20sent.mp3",
    ],
    [
      "3 ineluctable modality of the visible",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/3%20ineluctable%20modality%20of%20the%20visible.mp3",
    ],
    [
      "4 mr. leopold bloom ate with relish",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/4%20mr.%20leopold%20bloom%20ate%20with%20relish.mp3",
    ],
    [
      "5 by lorries along sir john rogerson's",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/5%20by%20lorries%20along%20sir%20john%20rogerson's.mp3",
    ],
    [
      "6 martin cunningham, first, poked",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/6%20martin%20cunningham,%20first,%20poked.mp3",
    ],
    [
      "7 in the heart of the hibernian",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/7%20in%20the%20heart%20of%20the%20hibernian.mp3",
    ],
    [
      "8 pineapple rock, lemon platt",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/8%20pineapple%20rock,%20lemon%20platt.mp3",
    ],
    [
      "9 grafton street gay with …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/9%20grafton%20street%20gay%20with%20%E2%80%A6.mp3",
    ],
    [
      "10 urbane, to confort them",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/10%20urbane,%20to%20confort%20them.mp3",
    ],
    [
      "11 buck Mulligan rapped…",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/11%20buck%20Mulligan%20rapped%E2%80%A6.mp3",
    ],
    [
      "12 the superior, very reverend",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/12%20the%20superior,%20very%20reverend.mp3",
    ],
    [
      "13 the lacquey by the door",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/13%20the%20lacquey%20by%20the%20door.mp3",
    ],
    [
      "14 bronze by gold heard",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/14%20bronze%20by%20gold%20heard.mp3",
    ],
    [
      "15 never would richie",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/15%20never%20would%20richie.mp3",
    ],
    [
      "16 I was just passing the time",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/16%20I%20was%20just%20passing%20the%20time.mp3",
    ],
    [
      "17 here says joe …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/17%20here%20says%20joe%20%E2%80%A6.mp3",
    ],
    [
      "18 the summer evening had",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/18%20the%20summer%20evening%20had.mp3",
    ],
    [
      "19 edy boardman asked …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/19%20edy%20boardman%20asked%20%E2%80%A6.mp3",
    ],
    [
      "20 canon ohanlon put …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/20%20canon%20ohanlon%20put%20%E2%80%A6.mp3",
    ],
    [
      "21 wonder how is she",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/21%20wonder%20how%20is%20she.mp3",
    ],
    [
      "22 deshil holles eamus",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/22%20deshil%20holles%20eamus.mp3",
    ],
    [
      "23 to revert to mr. bloom",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/23%20to%20revert%20to%20mr.%20bloom.mp3",
    ],
    [
      "24 the mabbot street entrance…",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/24%20the%20mabbot%20street%20entrance%E2%80%A6.mp3",
    ],
    [
      "25 GEORGE FOTTRELL_ (Clerk of the crown…",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/25%20GEORGE%20FOTTRELL_%20(Clerk%20of%20the%20crown%E2%80%A6.mp3",
    ],
    [
      "26 bloom explains to those near him…",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/26%20bloom%20explains%20to%20those%20near%20him%E2%80%A6.mp3",
    ],
    [
      "27 ELIJAH_ No yapping…",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/27%20ELIJAH_%20No%20yapping%E2%80%A6.mp3",
    ],
    [
      "28 RICHIE GOULDING_ (Bagweighted…",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/28%20RICHIE%20GOULDING_%20(Bagweighted%E2%80%A6.mp3",
    ],
    [
      "29 BLOOM_ (Pigeonbreasted…",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/29%20BLOOM_%20(Pigeonbreasted%E2%80%A6.mp3",
    ],
    [
      "30 SIMON_ Think of your mother…",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/30%20SIMON_%20Think%20of%20your%20mother%E2%80%A6.mp3",
    ],
    [
      "31 preparatory to anything",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/31%20preparatory%20to%20anything.mp3",
    ],
    [
      "32 there ensued a somewhat …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/32%20there%20ensued%20a%20somewhat%20%E2%80%A6.mp3",
    ],
    [
      "33 this morning hynes …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/33%20this%20morning%20hynes%20%E2%80%A6.mp3",
    ],
    [
      "34 what parallel courses did",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/34%20what%20parallel%20courses%20did.mp3",
    ],
    [
      "35 what two temperaments",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/35%20what%20two%20temperaments.mp3",
    ],
    [
      "36 how did the centripetal …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/36%20how%20did%20the%20centripetal%20%E2%80%A6.mp3",
    ],
    [
      "37 what did the 2nd …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/37%20what%20did%20the%202nd%20%E2%80%A6.mp3",
    ],
    [
      "38 yes because he never did",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/38%20yes%20because%20he%20never%20did.mp3",
    ],
    [
      "39 he was looking at me …",
      "https://audiobooks11.b-cdn.net/ce582b158c4ed4d2ea856cdccc823734/39%20he%20was%20looking%20at%20me%20%E2%80%A6.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function daddyLongLegsChapters(): Chapter[] {
  const bookId = 'daddy-long-legs'
  const items: Array<[string, string]> = [
    [
      "Part 01",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2001.mp3",
    ],
    [
      "Part 02",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2002.mp3",
    ],
    [
      "Part 03",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2003.mp3",
    ],
    [
      "Part 04",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2004.mp3",
    ],
    [
      "Part 05",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2005.mp3",
    ],
    [
      "Part 06",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2006.mp3",
    ],
    [
      "Part 07",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2007.mp3",
    ],
    [
      "Part 08",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2008.mp3",
    ],
    [
      "Part 09",
      "https://audiobooks11.b-cdn.net/cf566e53eeff2127e0d15fb0e30ca9d/Part%2009.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function tarzanOfTheApesChapters(): Chapter[] {
  const bookId = 'tarzan-of-the-apes'
  const items: Array<[string, string]> = [
    [
      "1 Out of the Sea",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/1%20Out%20of%20the%20Sea.mp3",
    ],
    [
      "2 The Savage Home",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/2%20The%20Savage%20Home.mp3",
    ],
    [
      "3 Life and Death",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/3%20Life%20and%20Death.mp3",
    ],
    [
      "4 The Apes",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/4%20The%20Apes.mp3",
    ],
    [
      "5 The White Ape",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/5%20The%20White%20Ape.mp3",
    ],
    [
      "6 Jungle Battles",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/6%20Jungle%20Battles.mp3",
    ],
    [
      "7 The Light of Knowledge",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/7%20The%20Light%20of%20Knowledge.mp3",
    ],
    [
      "8 The Tree-Top Hunter",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/8%20The%20Tree-Top%20Hunter.mp3",
    ],
    [
      "9 Man and Man",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/9%20Man%20and%20Man.mp3",
    ],
    [
      "10 The Fear-Phantom",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/10%20The%20Fear-Phantom.mp3",
    ],
    [
      "11 King of the Apes",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/11%20King%20of%20the%20Apes.mp3",
    ],
    [
      "12 Man’s Reason",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/12%20Man%E2%80%99s%20Reason.mp3",
    ],
    [
      "13 His Own Kind",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/13%20His%20Own%20Kind.mp3",
    ],
    [
      "14 At the Mercy of the Jungle",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/14%20At%20the%20Mercy%20of%20the%20Jungle.mp3",
    ],
    [
      "15 The Forest God",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/15%20The%20Forest%20God.mp3",
    ],
    [
      "16 Most Remarkable",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/16%20Most%20Remarkable.mp3",
    ],
    [
      "17 Burials",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/17%20Burials.mp3",
    ],
    [
      "18 The Jungle Toll",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/18%20The%20Jungle%20Toll.mp3",
    ],
    [
      "19 Call of the Primitive",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/19%20Call%20of%20the%20Primitive.mp3",
    ],
    [
      "20 Heredity",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/20%20Heredity.mp3",
    ],
    [
      "21 The Village of Torture",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/21%20The%20Village%20of%20Torture.mp3",
    ],
    [
      "22 The Search Party",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/22%20The%20Search%20Party.mp3",
    ],
    [
      "23 Brother Men",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/23%20Brother%20Men.mp3",
    ],
    [
      "24 Lost Treasure",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/24%20Lost%20Treasure.mp3",
    ],
    [
      "25 The Outpost of the World",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/25%20The%20Outpost%20of%20the%20World.mp3",
    ],
    [
      "26 The Height of Civilization",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/26%20The%20Height%20of%20Civilization.mp3",
    ],
    [
      "27 The Giant Again",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/27%20The%20Giant%20Again.mp3",
    ],
    [
      "28 Conclusion",
      "https://audiobooks11.b-cdn.net/d2922ba9a7ab7982b040af8d66bb97fb/28%20Conclusion.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function redHeadedLeagueChapters(): Chapter[] {
  const bookId = 'red-headed-league'
  const items: Array<[string, string]> = [
    [
      "Part 1",
      "https://audiobooks11.b-cdn.net/d2a4b7af7e79a19895a0afe2e5f39025/Part%201.mp3",
    ],
    [
      "Part 2",
      "https://audiobooks11.b-cdn.net/d2a4b7af7e79a19895a0afe2e5f39025/Part%202.mp3",
    ],
    [
      "Part 3",
      "https://audiobooks11.b-cdn.net/d2a4b7af7e79a19895a0afe2e5f39025/Part%203.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function meditationsV2Chapters(): Chapter[] {
  const bookId = 'meditations-v2'
  const items: Array<[string, string]> = [
    [
      "Introduction",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Introduction.mp3",
    ],
    [
      "M. Aurelius Antoninus",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/M.%20Aurelius%20Antoninus.mp3",
    ],
    [
      "The Philosophy of Marcus Aurelius",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/The%20Philosophy%20of%20Marcus%20Aurelius.mp3",
    ],
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/d41865cd245caead3be4974ed3546e5a/Chapter%2012.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function stoicismChapters(): Chapter[] {
  const bookId = 'stoicism'
  const items: Array<[string, string]> = [
    [
      "Foreword _ Chapter I - Philosophy Among the Gr...",
      "https://audiobooks11.b-cdn.net/d8329700c64127e79251d8fdac92c505/Foreword%20_%20Chapter%20I%20-%20Philosophy%20Among%20the%20Gr....mp3",
    ],
    [
      "Chapter II - Division of Philosophy",
      "https://audiobooks11.b-cdn.net/d8329700c64127e79251d8fdac92c505/Chapter%20II%20-%20Division%20of%20Philosophy.mp3",
    ],
    [
      "Chapter III - Logic",
      "https://audiobooks11.b-cdn.net/d8329700c64127e79251d8fdac92c505/Chapter%20III%20-%20Logic.mp3",
    ],
    [
      "Chapter IV - Ethic",
      "https://audiobooks11.b-cdn.net/d8329700c64127e79251d8fdac92c505/Chapter%20IV%20-%20Ethic.mp3",
    ],
    [
      "Chapter V - Physic",
      "https://audiobooks11.b-cdn.net/d8329700c64127e79251d8fdac92c505/Chapter%20V%20-%20Physic.mp3",
    ],
    [
      "Chapter VI - Conclusion",
      "https://audiobooks11.b-cdn.net/d8329700c64127e79251d8fdac92c505/Chapter%20VI%20-%20Conclusion.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function greatExpectationsChapters(): Chapter[] {
  const bookId = 'great-expectations'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2038.mp3",
    ],
    [
      "Chapter 39",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2039.mp3",
    ],
    [
      "Chapter 40",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2040.mp3",
    ],
    [
      "Chapter 41",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2041.mp3",
    ],
    [
      "Chapter 42",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2042.mp3",
    ],
    [
      "Chapter 43",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2043.mp3",
    ],
    [
      "Chapter 44",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2044.mp3",
    ],
    [
      "Chapter 45",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2045.mp3",
    ],
    [
      "Chapter 46",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2046.mp3",
    ],
    [
      "Chapter 47",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2047.mp3",
    ],
    [
      "Chapter 48",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2048.mp3",
    ],
    [
      "Chapter 49",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2049.mp3",
    ],
    [
      "Chapter 50",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2050.mp3",
    ],
    [
      "Chapter 51",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2051.mp3",
    ],
    [
      "Chapter 52",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2052.mp3",
    ],
    [
      "Chapter 53",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2053.mp3",
    ],
    [
      "Chapter 54",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2054.mp3",
    ],
    [
      "Chapter 55",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2055.mp3",
    ],
    [
      "Chapter 56",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2056.mp3",
    ],
    [
      "Chapter 57",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2057.mp3",
    ],
    [
      "Chapter 58",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2058.mp3",
    ],
    [
      "Chapter 59",
      "https://audiobooks11.b-cdn.net/d971fef2de1db8875cd1197fd1955f95/Chapter%2059.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function empireOfBusinessChapters(): Chapter[] {
  const bookId = 'empire-of-business'
  const items: Array<[string, string]> = [
    [
      "I. The Road To Business Success - A Talk To Young...",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/I.%20The%20Road%20To%20Business%20Success%20-%20A%20Talk%20To%20Young....mp3",
    ],
    [
      "II. The Common Interest of Labour and Capital",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/II.%20The%20Common%20Interest%20of%20Labour%20and%20Capital.mp3",
    ],
    [
      "III. Thrift As A Duty",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/III.%20Thrift%20As%20A%20Duty.mp3",
    ],
    [
      "IV. How To Win Fortune",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/IV.%20How%20To%20Win%20Fortune.mp3",
    ],
    [
      "V. Wealth and Its Uses",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/V.%20Wealth%20and%20Its%20Uses.mp3",
    ],
    [
      "VI. Anglo-American Trade Relations",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/VI.%20Anglo-American%20Trade%20Relations.mp3",
    ],
    [
      "VII. Business, Part 1",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/VII.%20Business,%20Part%201.mp3",
    ],
    [
      "VIII. Business Part 2",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/VIII.%20Business%20Part%202.mp3",
    ],
    [
      "IX. The Three-Legged Stool",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/IX.%20The%20Three-Legged%20Stool.mp3",
    ],
    [
      "X. Railroads, Past and Present",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/X.%20Railroads,%20Past%20and%20Present.mp3",
    ],
    [
      "XI. Wealth, Part 1",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XI.%20Wealth,%20Part%201.mp3",
    ],
    [
      "XII. Wealth, Part 2",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XII.%20Wealth,%20Part%202.mp3",
    ],
    [
      "XIII. Labour",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XIII.%20Labour.mp3",
    ],
    [
      "XIV. Wages",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XIV.%20Wages.mp3",
    ],
    [
      "XV. Thrift",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XV.%20Thrift.mp3",
    ],
    [
      "XVI. The Land",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XVI.%20The%20Land.mp3",
    ],
    [
      "XVII. Individualism versus Socialism",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XVII.%20Individualism%20versus%20Socialism.mp3",
    ],
    [
      "XVIII. Variety versus Uniformity",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XVIII.%20Variety%20versus%20Uniformity.mp3",
    ],
    [
      "XIX. Family Relations",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XIX.%20Family%20Relations.mp3",
    ],
    [
      "XX. The Long March Upward",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XX.%20The%20Long%20March%20Upward.mp3",
    ],
    [
      "XXI. My Experience with Railway Rates and Rebates",
      "https://audiobooks11.b-cdn.net/dbe838ca66098f7ab002454238ec8b21/XXI.%20My%20Experience%20with%20Railway%20Rates%20and%20Rebates.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function artOfWarChapters(): Chapter[] {
  const bookId = 'art-of-war'
  const items: Array<[string, string]> = [
    [
      "01 - Laying Plans _ 02 - Waging War",
      "https://audiobooks11.b-cdn.net/dde384cea887710191f27841fd8e44f8/01%20-%20Laying%20Plans%20_%2002%20-%20Waging%20War.mp3",
    ],
    [
      "03 - Attack By Stratagem _ 04 - Tactical Dispositions",
      "https://audiobooks11.b-cdn.net/dde384cea887710191f27841fd8e44f8/03%20-%20Attack%20By%20Stratagem%20_%2004%20-%20Tactical%20Dispositions.mp3",
    ],
    [
      "05 - Energy _ 06 - Weak Points and Strong",
      "https://audiobooks11.b-cdn.net/dde384cea887710191f27841fd8e44f8/05%20-%20Energy%20_%2006%20-%20Weak%20Points%20and%20Strong.mp3",
    ],
    [
      "07 - Maneuvering _ 08 - Variation in Tactics",
      "https://audiobooks11.b-cdn.net/dde384cea887710191f27841fd8e44f8/07%20-%20Maneuvering%20_%2008%20-%20Variation%20in%20Tactics.mp3",
    ],
    [
      "09 - The Army on the March _ 10 - Terrain",
      "https://audiobooks11.b-cdn.net/dde384cea887710191f27841fd8e44f8/09%20-%20The%20Army%20on%20the%20March%20_%2010%20-%20Terrain.mp3",
    ],
    [
      "11 - The Nine Situations",
      "https://audiobooks11.b-cdn.net/dde384cea887710191f27841fd8e44f8/11%20-%20The%20Nine%20Situations.mp3",
    ],
    [
      "12 - The Attack By Fire _ 13 - The Use of Spies",
      "https://audiobooks11.b-cdn.net/dde384cea887710191f27841fd8e44f8/12%20-%20The%20Attack%20By%20Fire%20_%2013%20-%20The%20Use%20of%20Spies.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function huckleberryFinnV2Chapters(): Chapter[] {
  const bookId = 'huckleberry-finn-v2'
  const items: Array<[string, string]> = [
    [
      "Chapter 01",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2001.mp3",
    ],
    [
      "Chapter 02",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2002.mp3",
    ],
    [
      "Chapter 03",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2003.mp3",
    ],
    [
      "Chapter 04",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2004.mp3",
    ],
    [
      "Chapter 05",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2005.mp3",
    ],
    [
      "Chapter 06",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2006.mp3",
    ],
    [
      "Chapter 07",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2007.mp3",
    ],
    [
      "Chapter 08",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2008.mp3",
    ],
    [
      "Chapter 09",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2009.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2023.mp3",
    ],
    [
      "Chapter 24",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2024.mp3",
    ],
    [
      "Chapter 25",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2025.mp3",
    ],
    [
      "Chapter 26",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2026.mp3",
    ],
    [
      "Chapter 27",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2027.mp3",
    ],
    [
      "Chapter 28",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2028.mp3",
    ],
    [
      "Chapter 29",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2029.mp3",
    ],
    [
      "Chapter 30",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2030.mp3",
    ],
    [
      "Chapter 31",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2031.mp3",
    ],
    [
      "Chapter 32",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2032.mp3",
    ],
    [
      "Chapter 33",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2033.mp3",
    ],
    [
      "Chapter 34",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2034.mp3",
    ],
    [
      "Chapter 35",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2035.mp3",
    ],
    [
      "Chapter 36",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2036.mp3",
    ],
    [
      "Chapter 37",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2037.mp3",
    ],
    [
      "Chapter 38",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2038.mp3",
    ],
    [
      "Chapter 39",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2039.mp3",
    ],
    [
      "Chapter 40",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2040.mp3",
    ],
    [
      "Chapter 41",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2041.mp3",
    ],
    [
      "Chapter 42",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2042.mp3",
    ],
    [
      "Chapter 43",
      "https://audiobooks11.b-cdn.net/ddfa234d6e7cccd5e83b76da6faf1a10/Chapter%2043.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function odysseyButlerChapters(): Chapter[] {
  const bookId = 'odyssey'
  const items: Array<[string, string]> = [
    [
      "Book 01",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2001.mp3",
    ],
    [
      "Book 02",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2002.mp3",
    ],
    [
      "Book 03",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2003.mp3",
    ],
    [
      "Book 04",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2004.mp3",
    ],
    [
      "Book 05",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2005.mp3",
    ],
    [
      "Book 06",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2006.mp3",
    ],
    [
      "Book 07",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2007.mp3",
    ],
    [
      "Book 08",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2008.mp3",
    ],
    [
      "Book 09",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2009.mp3",
    ],
    [
      "Book 10",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2010.mp3",
    ],
    [
      "Book 11",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2011.mp3",
    ],
    [
      "Book 12",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2012.mp3",
    ],
    [
      "Book 13",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2013.mp3",
    ],
    [
      "Book 14",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2014.mp3",
    ],
    [
      "Book 15",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2015.mp3",
    ],
    [
      "Book 16",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2016.mp3",
    ],
    [
      "Book 17",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2017.mp3",
    ],
    [
      "Book 18",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2018.mp3",
    ],
    [
      "Book 19",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2019.mp3",
    ],
    [
      "Book 20",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2020.mp3",
    ],
    [
      "Book 21",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2021.mp3",
    ],
    [
      "Book 22",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2022.mp3",
    ],
    [
      "Book 23",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2023.mp3",
    ],
    [
      "Book 24",
      "https://audiobooks11.b-cdn.net/fd12c54845a45425ddf83b6afd66d024/Book%2024.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function secretGardenV3Chapters(): Chapter[] {
  const bookId = 'secret-garden-v3'
  const items: Array<[string, string]> = [
    [
      "01 - There is No One Left",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/01%20-%20There%20is%20No%20One%20Left.mp3",
    ],
    [
      "02 - Mistress Mary Quite Contrary",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/02%20-%20Mistress%20Mary%20Quite%20Contrary.mp3",
    ],
    [
      "03 - Across the Moor",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/03%20-%20Across%20the%20Moor.mp3",
    ],
    [
      "04 - Martha",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/04%20-%20Martha.mp3",
    ],
    [
      "05 - The Cry in The Corridor",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/05%20-%20The%20Cry%20in%20The%20Corridor.mp3",
    ],
    [
      "06 - There Was Someone Crying - There Was!",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/06%20-%20There%20Was%20Someone%20Crying%20-%20There%20Was!.mp3",
    ],
    [
      "07 - The Key to the Garden",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/07%20-%20The%20Key%20to%20the%20Garden.mp3",
    ],
    [
      "08 - The Robin Who Showed the Way",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/08%20-%20The%20Robin%20Who%20Showed%20the%20Way.mp3",
    ],
    [
      "09 - The Strangest House Any One Ever Lived In",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/09%20-%20The%20Strangest%20House%20Any%20One%20Ever%20Lived%20In.mp3",
    ],
    [
      "10 - Dickon",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/10%20-%20Dickon.mp3",
    ],
    [
      "11 - The Nest of the Missel Thrush",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/11%20-%20The%20Nest%20of%20the%20Missel%20Thrush.mp3",
    ],
    [
      "12 - Might I Have a Bit of Earth_",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/12%20-%20Might%20I%20Have%20a%20Bit%20of%20Earth_.mp3",
    ],
    [
      "13 - I am Colin",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/13%20-%20I%20am%20Colin.mp3",
    ],
    [
      "14 - A Young Rajah",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/14%20-%20A%20Young%20Rajah.mp3",
    ],
    [
      "15 - Nest Building",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/15%20-%20Nest%20Building.mp3",
    ],
    [
      "16 - I Won't! Said Mary",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/16%20-%20I%20Won't!%20Said%20Mary.mp3",
    ],
    [
      "17 - A Tantrum",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/17%20-%20A%20Tantrum.mp3",
    ],
    [
      "18 - Tha' Munnot Waste No Time",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/18%20-%20Tha'%20Munnot%20Waste%20No%20Time.mp3",
    ],
    [
      "19 - It Has Come",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/19%20-%20It%20Has%20Come.mp3",
    ],
    [
      "20 - I Shall Live Forever - and Ever - and Ever!",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/20%20-%20I%20Shall%20Live%20Forever%20-%20and%20Ever%20-%20and%20Ever!.mp3",
    ],
    [
      "21 - Ben Weatherstaff",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/21%20-%20Ben%20Weatherstaff.mp3",
    ],
    [
      "22 - When the Sun Went Down",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/22%20-%20When%20the%20Sun%20Went%20Down.mp3",
    ],
    [
      "23 - Magic",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/23%20-%20Magic.mp3",
    ],
    [
      "24 - Let Them Laugh",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/24%20-%20Let%20Them%20Laugh.mp3",
    ],
    [
      "25 - The Curtain",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/25%20-%20The%20Curtain.mp3",
    ],
    [
      "26 - It's Mother!",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/26%20-%20It's%20Mother!.mp3",
    ],
    [
      "27 - In the Garden",
      "https://audiobooks11.b-cdn.net/f8a77bcb19f66092b72a46d23c77055b/27%20-%20In%20the%20Garden.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function waldenChapters(): Chapter[] {
  const bookId = 'walden'
  const items: Array<[string, string]> = [
    [
      "Chapter 1, Part 1",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%201,%20Part%201.mp3",
    ],
    [
      "Chapter 1, Part 2",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%201,%20Part%202.mp3",
    ],
    [
      "Chapter 1, Part 3",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%201,%20Part%203.mp3",
    ],
    [
      "Chapter 1, Part 4",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%201,%20Part%204.mp3",
    ],
    [
      "Chapter 1, Part 5",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%201,%20Part%205.mp3",
    ],
    [
      "Chapter 2, Part 1",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%202,%20Part%201.mp3",
    ],
    [
      "Chapter 2, Part 2",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%202,%20Part%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/f724a921be0eb80998de963ce3090569/Chapter%2018.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function womanInWhiteChapters(): Chapter[] {
  const bookId = 'woman-in-white'
  const items: Array<[string, string]> = [
    [
      "The First Epoch_ The Story Begun by Walter Hartright_ Introduction - IV (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20First%20Epoch_%20The%20Story%20Begun%20by%20Walter%20Hartright_%20Introduction%20-%20IV%20(Walter%20Hartright).mp3",
    ],
    [
      "III - IV (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/III%20-%20IV%20(Walter%20Hartright).mp3",
    ],
    [
      "V - VI (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/V%20-%20VI%20(Walter%20Hartright).mp3",
    ],
    [
      "V - VII (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/V%20-%20VII%20(Walter%20Hartright).mp3",
    ],
    [
      "VII (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/VII%20(Walter%20Hartright).mp3",
    ],
    [
      "VIII (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/VIII%20(Walter%20Hartright).mp3",
    ],
    [
      "VIII - IX (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/VIII%20-%20IX%20(Walter%20Hartright).mp3",
    ],
    [
      "IX (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/IX%20(Walter%20Hartright).mp3",
    ],
    [
      "X (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/X%20(Walter%20Hartright).mp3",
    ],
    [
      "X - XII (Walter Hartright, Anne Catherick)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/X%20-%20XII%20(Walter%20Hartright,%20Anne%20Catherick).mp3",
    ],
    [
      "XI (Walter Hartright, Mrs. Catherick)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/XI%20(Walter%20Hartright,%20Mrs.%20Catherick).mp3",
    ],
    [
      "XIII (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/XIII%20(Walter%20Hartright).mp3",
    ],
    [
      "XIV - XV (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/XIV%20-%20XV%20(Walter%20Hartright).mp3",
    ],
    [
      "III - IV (Vincent Gilmore)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/III%20-%20IV%20(Vincent%20Gilmore).mp3",
    ],
    [
      "The Second Epoch_ I (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Second%20Epoch_%20I%20(Marian%20Halcombe).mp3",
    ],
    [
      "II (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/II%20(Marian%20Halcombe).mp3",
    ],
    [
      "III (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/III%20(Marian%20Halcombe).mp3",
    ],
    [
      "IV (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/IV%20(Marian%20Halcombe).mp3",
    ],
    [
      "V (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/V%20(Marian%20Halcombe).mp3",
    ],
    [
      "VI (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/VI%20(Marian%20Halcombe).mp3",
    ],
    [
      "VII (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/VII%20(Marian%20Halcombe).mp3",
    ],
    [
      "VIII (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/VIII%20(Marian%20Halcombe).mp3",
    ],
    [
      "IX (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/IX%20(Marian%20Halcombe).mp3",
    ],
    [
      "X (Marian Halcombe, Count Fosco, Narrator)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/X%20(Marian%20Halcombe,%20Count%20Fosco,%20Narrator).mp3",
    ],
    [
      "The Story Continued by Vincent Gilmore_ I - II (Vincent Gilmore)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Story%20Continued%20by%20Vincent%20Gilmore_%20I%20-%20II%20(Vincent%20Gilmore).mp3",
    ],
    [
      "The Story Continued by Frederick Fairlie Esq, of Limmeridge House (Frederick Fairlie)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Story%20Continued%20by%20Frederick%20Fairlie%20Esq,%20of%20Limmeridge%20House%20(Frederick%20Fairlie).mp3",
    ],
    [
      "The Story Continued by Eliza Michelson_ I (Eliza Michelson)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Story%20Continued%20by%20Eliza%20Michelson_%20I%20(Eliza%20Michelson).mp3",
    ],
    [
      "II (Eliza Michelson)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/II%20(Eliza%20Michelson).mp3",
    ],
    [
      "The Story Continued in Several Narratives (Hester Pinhorn, The Doctor, Jane Gould, The Tombstone, Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Story%20Continued%20in%20Several%20Narratives%20(Hester%20Pinhorn,%20The%20Doctor,%20Jane%20Gould,%20The%20Tombstone,%20Walter%20Hartright).mp3",
    ],
    [
      "The Third Epoch_ The Story Continued by Walter Hartwright_ I - II (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Third%20Epoch_%20The%20Story%20Continued%20by%20Walter%20Hartwright_%20I%20-%20II%20(Walter%20Hartright).mp3",
    ],
    [
      "The Story Continued by Walter Hartright_ I - II",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Story%20Continued%20by%20Walter%20Hartright_%20I%20-%20II.mp3",
    ],
    [
      "The Story Continued by Marian Halcombe_ I (Marian Halcombe)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Story%20Continued%20by%20Marian%20Halcombe_%20I%20(Marian%20Halcombe).mp3",
    ],
    [
      "The Story Concluded by Walter Hartright_ I - III (Walter Hartright)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Story%20Concluded%20by%20Walter%20Hartright_%20I%20-%20III%20(Walter%20Hartright).mp3",
    ],
    [
      "The Story Continued by Isidore Ottavio Baldassare Fosco (Count Fosco)",
      "https://audiobooks11.b-cdn.net/f47ef2573344398e566070ccb8399a1f/The%20Story%20Continued%20by%20Isidore%20Ottavio%20Baldassare%20Fosco%20(Count%20Fosco).mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function adventuresOfSherlockHolmesV5Chapters(): Chapter[] {
  const bookId = 'adventures-of-sherlock-holmes-v5'
  const items: Array<[string, string]> = [
    [
      "A Scandal In Bohemia Part 1",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/A%20Scandal%20In%20Bohemia%20Part%201.mp3",
    ],
    [
      "A Scandal In Bohemia Part 2",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/A%20Scandal%20In%20Bohemia%20Part%202.mp3",
    ],
    [
      "A Scandal In Bohemia Part 3",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/A%20Scandal%20In%20Bohemia%20Part%203.mp3",
    ],
    [
      "The Red Headed League",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Red%20Headed%20League.mp3",
    ],
    [
      "A Case of Identity",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/A%20Case%20of%20Identity.mp3",
    ],
    [
      "The Boscombe Valley Mystery",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Boscombe%20Valley%20Mystery.mp3",
    ],
    [
      "The Five Orange Pips",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Five%20Orange%20Pips.mp3",
    ],
    [
      "The Man With the Twisted Lip",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Man%20With%20the%20Twisted%20Lip.mp3",
    ],
    [
      "The Adventure of the Blue Carbuncle",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Adventure%20of%20the%20Blue%20Carbuncle.mp3",
    ],
    [
      "The Adventure of the Speckled Band",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Adventure%20of%20the%20Speckled%20Band.mp3",
    ],
    [
      "The Adventure of the Engineer's Thumb",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Adventure%20of%20the%20Engineer's%20Thumb.mp3",
    ],
    [
      "The Adventure of the Noble Bachelor",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Adventure%20of%20the%20Noble%20Bachelor.mp3",
    ],
    [
      "The Adventure of the Beryl Coronet",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Adventure%20of%20the%20Beryl%20Coronet.mp3",
    ],
    [
      "The Adventure of the Copper Beeches",
      "https://audiobooks11.b-cdn.net/f277897ae3ed5fa6467544946cab5061/The%20Adventure%20of%20the%20Copper%20Beeches.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function historyOfEnglandVol1Ch5Chapters(): Chapter[] {
  const bookId = 'history-of-england-vol1-ch5'
  const items: Array<[string, string]> = [
    [
      "Chapter V, Part 1",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%201.mp3",
    ],
    [
      "Chapter V, Part 2",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%202.mp3",
    ],
    [
      "Chapter V, Part 3",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%203.mp3",
    ],
    [
      "Chapter V, Part 4",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%204.mp3",
    ],
    [
      "Chapter V, Part 5",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%205.mp3",
    ],
    [
      "Chapter V, Part 6",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%206.mp3",
    ],
    [
      "Chapter V, Part 7",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%207.mp3",
    ],
    [
      "Chapter V, Part 8",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%208.mp3",
    ],
    [
      "Chapter V, Part 9",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%209.mp3",
    ],
    [
      "Chapter V, Part 10",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2010.mp3",
    ],
    [
      "Chapter V, Part 11",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2011.mp3",
    ],
    [
      "Chapter V, Part 12",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2012.mp3",
    ],
    [
      "Chapter V, Part 13",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2013.mp3",
    ],
    [
      "Chapter V, Part 14",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2014.mp3",
    ],
    [
      "Chapter V, Part 15",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2015.mp3",
    ],
    [
      "Chapter V, Part 16",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2016.mp3",
    ],
    [
      "Chapter V, Part 17",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2017.mp3",
    ],
    [
      "Chapter V, Part 18",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2018.mp3",
    ],
    [
      "Chapter V, Part 19",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2019.mp3",
    ],
    [
      "Chapter V, Part 20",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2020.mp3",
    ],
    [
      "Chapter V, Part 21",
      "https://audiobooks11.b-cdn.net/f128075ae0cde559b7c515afb15a4c5e/Chapter%20V,%20Part%2021.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function aroundTheWorldInEightyDaysV2Chapters(): Chapter[] {
  const bookId = 'around-the-world-in-eighty-days-v2'
  const items: Array<[string, string]> = [
    [
      "In Which Phileas Fogg and Passepartout Accept Each Other, the One as Master, the Other as Man",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20and%20Passepartout%20Accept%20Each%20Other,%20the%20One%20as%20Master,%20the%20Other%20as%20Man.mp3",
    ],
    [
      "In Which Passepartout Is Convinced That He Has at Last Found His Ideal",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout%20Is%20Convinced%20That%20He%20Has%20at%20Last%20Found%20His%20Ideal.mp3",
    ],
    [
      "In Which a Conversation Takes Place Which Seems Likely to Cost Phileas Fogg Dearly",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20a%20Conversation%20Takes%20Place%20Which%20Seems%20Likely%20to%20Cost%20Phileas%20Fogg%20Dearly.mp3",
    ],
    [
      "In Which Phileas Fogg Astounds Passepartout",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20Astounds%20Passepartout.mp3",
    ],
    [
      "In Which Phileas Fogg Does Not Have to Repeat His Orders to Passepartout Twice",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20Does%20Not%20Have%20to%20Repeat%20His%20Orders%20to%20Passepartout%20Twice.mp3",
    ],
    [
      "In Which a New Security Appears on the London Exchange",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20a%20New%20Security%20Appears%20on%20the%20London%20Exchange.mp3",
    ],
    [
      "In Which Fix, the Detective, Betrays a Very Natural Impatience",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Fix,%20the%20Detective,%20Betrays%20a%20Very%20Natural%20Impatience.mp3",
    ],
    [
      "In Which the Bag of Banknotes Disgorges Some Thousands of Pounds More",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20the%20Bag%20of%20Banknotes%20Disgorges%20Some%20Thousands%20of%20Pounds%20More.mp3",
    ],
    [
      "In Which the Red Sea and the Indian Ocean Prove Propitious to the Designs of Phileas Fogg",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20the%20Red%20Sea%20and%20the%20Indian%20Ocean%20Prove%20Propitious%20to%20the%20Designs%20of%20Phileas%20Fogg.mp3",
    ],
    [
      "In Which Passepartout Takes a Too Great Interest in His Master, and What Comes of It",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout%20Takes%20a%20Too%20Great%20Interest%20in%20His%20Master,%20and%20What%20Comes%20of%20It.mp3",
    ],
    [
      "Which Once More Demonstrates the Uselessness of Passports as Aids to Detectives",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/Which%20Once%20More%20Demonstrates%20the%20Uselessness%20of%20Passports%20as%20Aids%20to%20Detectives.mp3",
    ],
    [
      "In Which Passepartout Is Only Too Glad to Get off with the Loss of His Shoes",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout%20Is%20Only%20Too%20Glad%20to%20Get%20off%20with%20the%20Loss%20of%20His%20Shoes.mp3",
    ],
    [
      "In Which Phileas Fogg and His Companions Venture across the Indian Forests, and What Follows",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20and%20His%20Companions%20Venture%20across%20the%20Indian%20Forests,%20and%20What%20Follows.mp3",
    ],
    [
      "In Which Phileas Fogg Descends the Whole Length of the Beautiful Valley of the Ganges without Ever Thinking of Seeing It",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20Descends%20the%20Whole%20Length%20of%20the%20Beautiful%20Valley%20of%20the%20Ganges%20without%20Ever%20Thinking%20of%20Seeing%20It.mp3",
    ],
    [
      "In Which Fix Comes Face to Face with Phileas Fogg",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Fix%20Comes%20Face%20to%20Face%20with%20Phileas%20Fogg.mp3",
    ],
    [
      "Showing What Happened on the Voyage from Singapore to Hong Kong",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/Showing%20What%20Happened%20on%20the%20Voyage%20from%20Singapore%20to%20Hong%20Kong.mp3",
    ],
    [
      "In Which Fix Does Not Seem to Understand in the Least What is Said to Him",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Fix%20Does%20Not%20Seem%20to%20Understand%20in%20the%20Least%20What%20is%20Said%20to%20Him.mp3",
    ],
    [
      "In Which the Master of the Tankadere Runs Great Risk of Losing a Reward of Two Hundred Pounds",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20the%20Master%20of%20the%20Tankadere%20Runs%20Great%20Risk%20of%20Losing%20a%20Reward%20of%20Two%20Hundred%20Pounds.mp3",
    ],
    [
      "In Which Passepartout Receives a New Proof That Fortune Favors the Brave",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout%20Receives%20a%20New%20Proof%20That%20Fortune%20Favors%20the%20Brave.mp3",
    ],
    [
      "During Which Mr. Fogg and Party Cross the Pacific Ocean",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/During%20Which%20Mr.%20Fogg%20and%20Party%20Cross%20the%20Pacific%20Ocean.mp3",
    ],
    [
      "In Which a Slight Glimpse Is Had of San Francisco",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20a%20Slight%20Glimpse%20Is%20Had%20of%20San%20Francisco.mp3",
    ],
    [
      "In Which Phileas Fogg and Party Travel by the Pacific Railroad",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20and%20Party%20Travel%20by%20the%20Pacific%20Railroad.mp3",
    ],
    [
      "In Which Passepartout Undergoes, at a Speed of Twenty Miles an Hour, a Course of Mormon History",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout%20Undergoes,%20at%20a%20Speed%20of%20Twenty%20Miles%20an%20Hour,%20a%20Course%20of%20Mormon%20History.mp3",
    ],
    [
      "In Which Certain Incidents Are Narrated Which Are Only to Be Met with on American Railroads",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Certain%20Incidents%20Are%20Narrated%20Which%20Are%20Only%20to%20Be%20Met%20with%20on%20American%20Railroads.mp3",
    ],
    [
      "In Which Phileas Fogg Shows Himself Equal to the Occasion",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20Shows%20Himself%20Equal%20to%20the%20Occasion.mp3",
    ],
    [
      "In Which Phileas Fogg Simply Does His Duty",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20Simply%20Does%20His%20Duty.mp3",
    ],
    [
      "Fix the Detective Considerably Furthers the Interests of Phileas Fogg",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/Fix%20the%20Detective%20Considerably%20Furthers%20the%20Interests%20of%20Phileas%20Fogg.mp3",
    ],
    [
      "In Which Passepartout's Nose Becomes Outrageously Long",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout's%20Nose%20Becomes%20Outrageously%20Long.mp3",
    ],
    [
      "In Which Passepartout Talks Rather More, Perhaps, than Is Prudent",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout%20Talks%20Rather%20More,%20Perhaps,%20than%20Is%20Prudent.mp3",
    ],
    [
      "In Which Phileas Fogg Engages in a Direct Struggle with Bad Fortune",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20Engages%20in%20a%20Direct%20Struggle%20with%20Bad%20Fortune.mp3",
    ],
    [
      "In Which Phileas Fogg Buys a Curious Means of Conveyance at a Fabulous Price",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20Buys%20a%20Curious%20Means%20of%20Conveyance%20at%20a%20Fabulous%20Price.mp3",
    ],
    [
      "In Which Phileas Fogg at Last Reaches London",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg%20at%20Last%20Reaches%20London.mp3",
    ],
    [
      "In Which Phileas Fogg, Passepartout and Fix Go Each about His Business",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg,%20Passepartout%20and%20Fix%20Go%20Each%20about%20His%20Business.mp3",
    ],
    [
      "In Which Phileas Fogg's Name Is Once More at a Premium on the Market",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Phileas%20Fogg's%20Name%20Is%20Once%20More%20at%20a%20Premium%20on%20the%20Market.mp3",
    ],
    [
      "In Which It Is Shown That Phileas Fogg Gained Nothing by His Tour around the World Except Happiness",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20It%20Is%20Shown%20That%20Phileas%20Fogg%20Gained%20Nothing%20by%20His%20Tour%20around%20the%20World%20Except%20Happiness.mp3",
    ],
    [
      "In Which Passepartout Does Not Succeed in Making Anybody Listen to Reason",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout%20Does%20Not%20Succeed%20in%20Making%20Anybody%20Listen%20to%20Reason.mp3",
    ],
    [
      "In Which Passepartout Finds Out That, Even at the Antipodes, It Is Convenient to Have Some Money in One's Pocket",
      "https://audiobooks11.b-cdn.net/f0803f4ca6cd1c76a2a5ab58f5e2e54f/In%20Which%20Passepartout%20Finds%20Out%20That,%20Even%20at%20the%20Antipodes,%20It%20Is%20Convenient%20to%20Have%20Some%20Money%20in%20One's%20Pocket.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function foolishDictionaryChapters(): Chapter[] {
  const bookId = 'foolish-dictionary'
  const items: Array<[string, string]> = [
    [
      "Preface and Letter A",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Preface%20and%20Letter%20A.mp3",
    ],
    [
      "Letter B",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20B.mp3",
    ],
    [
      "Letter C",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20C.mp3",
    ],
    [
      "Letter D",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20D.mp3",
    ],
    [
      "Letter E",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20E.mp3",
    ],
    [
      "Letter F and G",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20F%20and%20G.mp3",
    ],
    [
      "Letter H",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20H.mp3",
    ],
    [
      "Letter I and J",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20I%20and%20J.mp3",
    ],
    [
      "Letter K and L",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20K%20and%20L.mp3",
    ],
    [
      "Letter M and N",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20M%20and%20N.mp3",
    ],
    [
      "Letter O and P",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20O%20and%20P.mp3",
    ],
    [
      "Letter Q and R",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20Q%20and%20R.mp3",
    ],
    [
      "Letter S",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20S.mp3",
    ],
    [
      "Letter T",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20T.mp3",
    ],
    [
      "Letter U - Z",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Letter%20U%20-%20Z.mp3",
    ],
    [
      "A Few Mythological and Classical Names",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/A%20Few%20Mythological%20and%20Classical%20Names.mp3",
    ],
    [
      "Legal and Local Holidays in the United States",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Legal%20and%20Local%20Holidays%20in%20the%20United%20States.mp3",
    ],
    [
      "Postage and Postal Information",
      "https://audiobooks11.b-cdn.net/eefdc0a2ae2a0c5f7db11054b238db08/Postage%20and%20Postal%20Information.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function marvelousLandOfOzChapters(): Chapter[] {
  const bookId = 'marvelous-land-of-oz'
  const items: Array<[string, string]> = [
    [
      "Preface and Author’s Note",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Preface%20and%20Author%E2%80%99s%20Note.mp3",
    ],
    [
      "Tip Manufactures a Pumkinhead",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Tip%20Manufactures%20a%20Pumkinhead.mp3",
    ],
    [
      "Tip Makes an Experiment in Magic",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Tip%20Makes%20an%20Experiment%20in%20Magic.mp3",
    ],
    [
      "The Flight of the Fugitives",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Flight%20of%20the%20Fugitives.mp3",
    ],
    [
      "The Marvelous Powder of Life",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Marvelous%20Powder%20of%20Life.mp3",
    ],
    [
      "The Awakening of the Saw-horse",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Awakening%20of%20the%20Saw-horse.mp3",
    ],
    [
      "Jack Pumpkinhead’s Ride to the Emerald City",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Jack%20Pumpkinhead%E2%80%99s%20Ride%20to%20the%20Emerald%20City.mp3",
    ],
    [
      "His Majesty the Scarecrow",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/His%20Majesty%20the%20Scarecrow.mp3",
    ],
    [
      "Gen. Jinjur’s Army of Revolt",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Gen.%20Jinjur%E2%80%99s%20Army%20of%20Revolt.mp3",
    ],
    [
      "The Scarecrow Plans an Escape",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Scarecrow%20Plans%20an%20Escape.mp3",
    ],
    [
      "The Journey to the Tin Woodman",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Journey%20to%20the%20Tin%20Woodman.mp3",
    ],
    [
      "A Nickel-Plated Emperor",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/A%20Nickel-Plated%20Emperor.mp3",
    ],
    [
      "Mr. H.M. Woggle-Bug T.E",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Mr.%20H.M.%20Woggle-Bug%20T.E.mp3",
    ],
    [
      "A Highly Magnified History",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/A%20Highly%20Magnified%20History.mp3",
    ],
    [
      "Old Mombi Indulges in Witchcraft",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Old%20Mombi%20Indulges%20in%20Witchcraft.mp3",
    ],
    [
      "The Prisoners of the Queen",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Prisoners%20of%20the%20Queen.mp3",
    ],
    [
      "The Scarecrow Takes Time to Think",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Scarecrow%20Takes%20Time%20to%20Think.mp3",
    ],
    [
      "The Astonishing Flight of the Gump",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Astonishing%20Flight%20of%20the%20Gump.mp3",
    ],
    [
      "In the Jackdaw’s Nest",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/In%20the%20Jackdaw%E2%80%99s%20Nest.mp3",
    ],
    [
      "Dr. Nikidik’s Famous Wishing Pills",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Dr.%20Nikidik%E2%80%99s%20Famous%20Wishing%20Pills.mp3",
    ],
    [
      "The Scarecrow Appeals to Glenda the Good",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Scarecrow%20Appeals%20to%20Glenda%20the%20Good.mp3",
    ],
    [
      "The Tin-Woodman Plucks a Rose",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Tin-Woodman%20Plucks%20a%20Rose.mp3",
    ],
    [
      "The Transformation of Old Mombi",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Transformation%20of%20Old%20Mombi.mp3",
    ],
    [
      "Princess Ozma of Oz",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/Princess%20Ozma%20of%20Oz.mp3",
    ],
    [
      "The Riches of Content",
      "https://audiobooks11.b-cdn.net/ee49205aeecb49bdf4a9d014a24ab1ec/The%20Riches%20of%20Content.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function goodWivesChapters(): Chapter[] {
  const bookId = 'good-wives'
  const items: Array<[string, string]> = [
    [
      "Gossip",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Gossip.mp3",
    ],
    [
      "The First Wedding",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/The%20First%20Wedding.mp3",
    ],
    [
      "Artistic Attempts",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Artistic%20Attempts.mp3",
    ],
    [
      "Literary Lessons",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Literary%20Lessons.mp3",
    ],
    [
      "Domestic Experiences",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Domestic%20Experiences.mp3",
    ],
    [
      "Calls",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Calls.mp3",
    ],
    [
      "Consequences",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Consequences.mp3",
    ],
    [
      "Our Foreign Correspondent",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Our%20Foreign%20Correspondent.mp3",
    ],
    [
      "Tender Troubles",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Tender%20Troubles.mp3",
    ],
    [
      "Jo's Journal",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Jo's%20Journal.mp3",
    ],
    [
      "A Friend",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/A%20Friend.mp3",
    ],
    [
      "Heartache",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Heartache.mp3",
    ],
    [
      "Beth's Secret",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Beth's%20Secret.mp3",
    ],
    [
      "New Impressions",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/New%20Impressions.mp3",
    ],
    [
      "On the Shelf",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/On%20the%20Shelf.mp3",
    ],
    [
      "Lazy Laurence",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Lazy%20Laurence.mp3",
    ],
    [
      "The Valley of the Shadow",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/The%20Valley%20of%20the%20Shadow.mp3",
    ],
    [
      "Learning to Forget",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Learning%20to%20Forget.mp3",
    ],
    [
      "All Alone",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/All%20Alone.mp3",
    ],
    [
      "Surprises",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Surprises.mp3",
    ],
    [
      "My Lord and Lady",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/My%20Lord%20and%20Lady.mp3",
    ],
    [
      "Daisy and Demi",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Daisy%20and%20Demi.mp3",
    ],
    [
      "Under the Umbrella",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Under%20the%20Umbrella.mp3",
    ],
    [
      "Harvest Time",
      "https://audiobooks11.b-cdn.net/ed841c7949c5fb439f2f85b4ba94447b/Harvest%20Time.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function etiquetteEmilyPostChapters(): Chapter[] {
  const bookId = 'etiquette-emily-post'
  const items: Array<[string, string]> = [
    [
      "Introduction_ Manners and Morals, by Richard Duffy",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Introduction_%20Manners%20and%20Morals,%20by%20Richard%20Duffy.mp3",
    ],
    [
      "Ch. 1_ What is Best Society_",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%201_%20What%20is%20Best%20Society_.mp3",
    ],
    [
      "Ch. 2_ Introductions",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%202_%20Introductions.mp3",
    ],
    [
      "Ch. 3_ Greetings 10 min",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%203_%20Greetings%2010%20min.mp3",
    ],
    [
      "Ch. 4_ Salutations of Courtesy",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%204_%20Salutations%20of%20Courtesy.mp3",
    ],
    [
      "Ch. 5_ On the Street and in Public",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%205_%20On%20the%20Street%20and%20in%20Public.mp3",
    ],
    [
      "Ch. 6_ At Public Gatherings",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%206_%20At%20Public%20Gatherings.mp3",
    ],
    [
      "Ch. 7_ Conversation",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%207_%20Conversation.mp3",
    ],
    [
      "Ch. 8_ Words, Phrases, and Pronunciation",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%208_%20Words,%20Phrases,%20and%20Pronunciation.mp3",
    ],
    [
      "Ch. 9_ One's Position in the Community",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%209_%20One's%20Position%20in%20the%20Community.mp3",
    ],
    [
      "Ch. 10_ Cards and Visits",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2010_%20Cards%20and%20Visits.mp3",
    ],
    [
      "Ch. 11_ Invitations, Acceptances and Regrets",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2011_%20Invitations,%20Acceptances%20and%20Regrets.mp3",
    ],
    [
      "Ch. 12 Part 1_ The Well-Appointed House (para. 1-46)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2012%20Part%201_%20The%20Well-Appointed%20House%20(para.%201-46).mp3",
    ],
    [
      "Ch. 12 Part 2_ The Well-Appointed House (para. 47-106)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2012%20Part%202_%20The%20Well-Appointed%20House%20(para.%2047-106).mp3",
    ],
    [
      "Ch. 12 Part 3_ The Well-Appointed House (para. 107-end)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2012%20Part%203_%20The%20Well-Appointed%20House%20(para.%20107-end).mp3",
    ],
    [
      "Ch. 13_ Teas and Other Afternoon Parties",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2013_%20Teas%20and%20Other%20Afternoon%20Parties.mp3",
    ],
    [
      "Ch. 14 Part 1_ Formal Dinners (para. 1-36)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2014%20Part%201_%20Formal%20Dinners%20(para.%201-36).mp3",
    ],
    [
      "Ch. 14 Part 2_ Formal Dinners (para. 37-80)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2014%20Part%202_%20Formal%20Dinners%20(para.%2037-80).mp3",
    ],
    [
      "Ch. 14 Part 3_ Formal Dinners (para. 81-116)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2014%20Part%203_%20Formal%20Dinners%20(para.%2081-116).mp3",
    ],
    [
      "Ch. 14 Part 4_ Formal Dinners (para. 117-152)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2014%20Part%204_%20Formal%20Dinners%20(para.%20117-152).mp3",
    ],
    [
      "Ch. 14 Part 5_ Formal Dinners (para. 153-end)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2014%20Part%205_%20Formal%20Dinners%20(para.%20153-end).mp3",
    ],
    [
      "Ch. 15_ Dinner-Giving with Limited Equipment",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2015_%20Dinner-Giving%20with%20Limited%20Equipment.mp3",
    ],
    [
      "Ch. 16_ Luncheons, Breakfasts and Suppers",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2016_%20Luncheons,%20Breakfasts%20and%20Suppers.mp3",
    ],
    [
      "Ch. 17 Part 1_ Balls and Dances (para. 1-53)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2017%20Part%201_%20Balls%20and%20Dances%20(para.%201-53).mp3",
    ],
    [
      "Ch. 17 Part 2_ Balls and Dances (para. 54-end)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2017%20Part%202_%20Balls%20and%20Dances%20(para.%2054-end).mp3",
    ],
    [
      "Ch. 18_ The Debutante",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2018_%20The%20Debutante.mp3",
    ],
    [
      "Ch. 19_ The Chaperon and Other Conventions",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2019_%20The%20Chaperon%20and%20Other%20Conventions.mp3",
    ],
    [
      "Ch. 20_ Engagements",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2020_%20Engagements.mp3",
    ],
    [
      "Ch. 21 Part 1_ First Preparations before a Wedding (para. 1-50)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2021%20Part%201_%20First%20Preparations%20before%20a%20Wedding%20(para.%201-50).mp3",
    ],
    [
      "Ch. 21 Part 2_ First Preparations before a Wedding (para. 51-114)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2021%20Part%202_%20First%20Preparations%20before%20a%20Wedding%20(para.%2051-114).mp3",
    ],
    [
      "Ch. 21 Part 3_ First Preparations before a Wedding (para. 115-end)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2021%20Part%203_%20First%20Preparations%20before%20a%20Wedding%20(para.%20115-end).mp3",
    ],
    [
      "Ch. 22 Part 1_ The Day of the Wedding (para. 1-57)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2022%20Part%201_%20The%20Day%20of%20the%20Wedding%20(para.%201-57).mp3",
    ],
    [
      "Ch. 22 Part 2_ The Day of the Wedding (para 58-108)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2022%20Part%202_%20The%20Day%20of%20the%20Wedding%20(para%2058-108).mp3",
    ],
    [
      "Ch. 22 Part 3_ The Day of the Wedding (para. 109-end)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2022%20Part%203_%20The%20Day%20of%20the%20Wedding%20(para.%20109-end).mp3",
    ],
    [
      "Ch. 23_ Christenings",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2023_%20Christenings.mp3",
    ],
    [
      "Ch. 24_ Funerals",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2024_%20Funerals.mp3",
    ],
    [
      "Ch. 25 Part 1_ The Country House and Its Hospitality",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2025%20Part%201_%20The%20Country%20House%20and%20Its%20Hospitality.mp3",
    ],
    [
      "Ch. 25 Part 2_ The Country House and Its Hospitality",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2025%20Part%202_%20The%20Country%20House%20and%20Its%20Hospitality.mp3",
    ],
    [
      "Ch. 26_ The House Party in Camp",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2026_%20The%20House%20Party%20in%20Camp.mp3",
    ],
    [
      "Ch. 27 Part 1_ Notes and Shorter Letters (para. 1-24)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2027%20Part%201_%20Notes%20and%20Shorter%20Letters%20(para.%201-24).mp3",
    ],
    [
      "Ch. 27 Part 2_ Notes and Shorter Letters (para. 25-59)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2027%20Part%202_%20Notes%20and%20Shorter%20Letters%20(para.%2025-59).mp3",
    ],
    [
      "Ch. 27 Part 3_ Notes and Shorter Letters (para. 60-97)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2027%20Part%203_%20Notes%20and%20Shorter%20Letters%20(para.%2060-97).mp3",
    ],
    [
      "Ch. 27 Part 4_ Notes and Shorter Letters (para. 98-140)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2027%20Part%204_%20Notes%20and%20Shorter%20Letters%20(para.%2098-140).mp3",
    ],
    [
      "Ch. 27 Part 5_ Notes and Shorter Letters (chart How to Address Important Personages - to end)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2027%20Part%205_%20Notes%20and%20Shorter%20Letters%20(chart%20How%20to%20Address%20Important%20Personages%20-%20to%20end).mp3",
    ],
    [
      "Ch. 28_ Longer Letters",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2028_%20Longer%20Letters.mp3",
    ],
    [
      "Ch. 29_ The Fundamentals of Good Behavior",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2029_%20The%20Fundamentals%20of%20Good%20Behavior.mp3",
    ],
    [
      "Ch. 30_ Clubs and Club Etiquette",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2030_%20Clubs%20and%20Club%20Etiquette.mp3",
    ],
    [
      "Ch. 31_ Games and Sports",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2031_%20Games%20and%20Sports.mp3",
    ],
    [
      "Ch. 32_ Etiquette in Business and Politics",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2032_%20Etiquette%20in%20Business%20and%20Politics.mp3",
    ],
    [
      "Ch. 33 Part 1_ Dress (para. 1-39)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2033%20Part%201_%20Dress%20(para.%201-39).mp3",
    ],
    [
      "Ch. 33 Part 2_ Dress (para. 40-end)",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2033%20Part%202_%20Dress%20(para.%2040-end).mp3",
    ],
    [
      "Ch. 34_ The Clothes of a Gentleman",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2034_%20The%20Clothes%20of%20a%20Gentleman.mp3",
    ],
    [
      "Ch. 35_ The Kindergarten of Etiquette",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2035_%20The%20Kindergarten%20of%20Etiquette.mp3",
    ],
    [
      "Ch. 36_ Every-Day Manners at Home",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2036_%20Every-Day%20Manners%20at%20Home.mp3",
    ],
    [
      "Ch. 37 Part 1_ Traveling At Home and Abroad",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2037%20Part%201_%20Traveling%20At%20Home%20and%20Abroad.mp3",
    ],
    [
      "Ch. 37 Part 2_ Traveling At Home and Abroad",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2037%20Part%202_%20Traveling%20At%20Home%20and%20Abroad.mp3",
    ],
    [
      "Ch. 38_ The Growth of Good Taste in America",
      "https://audiobooks11.b-cdn.net/eb6d0b72d7de22c64d3328c75aaf98ef/Ch.%2038_%20The%20Growth%20of%20Good%20Taste%20in%20America.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function secretGardenChapters(): Chapter[] {
  const bookId = 'secret-garden'
  const items: Array<[string, string]> = [
    [
      "There is No One Left",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/There%20is%20No%20One%20Left.mp3",
    ],
    [
      "Mistress Mary Quite Contrary",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/Mistress%20Mary%20Quite%20Contrary.mp3",
    ],
    [
      "Across the Moor",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/Across%20the%20Moor.mp3",
    ],
    [
      "Martha",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/Martha.mp3",
    ],
    [
      "The Cry in the Corridor",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/The%20Cry%20in%20the%20Corridor.mp3",
    ],
    [
      "There was Someone Crying, There Was!",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/There%20was%20Someone%20Crying,%20There%20Was!.mp3",
    ],
    [
      "The Key to the Garden",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/The%20Key%20to%20the%20Garden.mp3",
    ],
    [
      "The Robin Who Showed the Way",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/The%20Robin%20Who%20Showed%20the%20Way.mp3",
    ],
    [
      "The Strangest House Anyone Ever Lived In",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/The%20Strangest%20House%20Anyone%20Ever%20Lived%20In.mp3",
    ],
    [
      "Dickon",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/Dickon.mp3",
    ],
    [
      "The Nest of the Missel Thrush",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/The%20Nest%20of%20the%20Missel%20Thrush.mp3",
    ],
    [
      "“Might I have a Bit of Earth_”",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/%E2%80%9CMight%20I%20have%20a%20Bit%20of%20Earth_%E2%80%9D.mp3",
    ],
    [
      "“I Am Colin”",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/%E2%80%9CI%20Am%20Colin%E2%80%9D.mp3",
    ],
    [
      "A Young Rajah",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/A%20Young%20Rajah.mp3",
    ],
    [
      "Nest Building",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/Nest%20Building.mp3",
    ],
    [
      "“I Won’t” Said Mary",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/%E2%80%9CI%20Won%E2%80%99t%E2%80%9D%20Said%20Mary.mp3",
    ],
    [
      "A Tantrum",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/A%20Tantrum.mp3",
    ],
    [
      "“Tha’ Munnot Waste no Time”",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/%E2%80%9CTha%E2%80%99%20Munnot%20Waste%20no%20Time%E2%80%9D.mp3",
    ],
    [
      "“It Has Come!”",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/%E2%80%9CIt%20Has%20Come!%E2%80%9D.mp3",
    ],
    [
      "“I Shall Live Forever – and Ever – and Ever!”",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/%E2%80%9CI%20Shall%20Live%20Forever%20%E2%80%93%20and%20Ever%20%E2%80%93%20and%20Ever!%E2%80%9D.mp3",
    ],
    [
      "Ben Weatherstaff",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/Ben%20Weatherstaff.mp3",
    ],
    [
      "When the Sun Went Down",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/When%20the%20Sun%20Went%20Down.mp3",
    ],
    [
      "Magic",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/Magic.mp3",
    ],
    [
      "“Let Them Laugh”",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/%E2%80%9CLet%20Them%20Laugh%E2%80%9D.mp3",
    ],
    [
      "The Curtain",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/The%20Curtain.mp3",
    ],
    [
      "“It’s Mother!”",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/%E2%80%9CIt%E2%80%99s%20Mother!%E2%80%9D.mp3",
    ],
    [
      "In The Garden",
      "https://audiobooks11.b-cdn.net/eb1d6c9fbb29820b60ea08fe821570be/In%20The%20Garden.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function mrsDallowayV2Chapters(): Chapter[] {
  const bookId = 'mrs-dalloway-v2'
  const items: Array<[string, string]> = [
    [
      "Part 1",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%201.mp3",
    ],
    [
      "Part 2",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%202.mp3",
    ],
    [
      "Part 3",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%203.mp3",
    ],
    [
      "Part 4",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%204.mp3",
    ],
    [
      "Part 5",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%205.mp3",
    ],
    [
      "Part 6",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%206.mp3",
    ],
    [
      "Part 7",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%207.mp3",
    ],
    [
      "Part 8",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%208.mp3",
    ],
    [
      "Part 9",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%209.mp3",
    ],
    [
      "Part 10",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2010.mp3",
    ],
    [
      "Part 11",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2011.mp3",
    ],
    [
      "Part 12",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2012.mp3",
    ],
    [
      "Part 13",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2013.mp3",
    ],
    [
      "Part 14",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2014.mp3",
    ],
    [
      "Part 15",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2015.mp3",
    ],
    [
      "Part 16",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2016.mp3",
    ],
    [
      "Part 17",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2017.mp3",
    ],
    [
      "Part 18",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2018.mp3",
    ],
    [
      "Part 19",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2019.mp3",
    ],
    [
      "Part 20",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2020.mp3",
    ],
    [
      "Part 21",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2021.mp3",
    ],
    [
      "Part 22",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2022.mp3",
    ],
    [
      "Part 23",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2023.mp3",
    ],
    [
      "Part 24",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2024.mp3",
    ],
    [
      "Part 25",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2025.mp3",
    ],
    [
      "Part 26",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2026.mp3",
    ],
    [
      "Part 27",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2027.mp3",
    ],
    [
      "Part 28",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2028.mp3",
    ],
    [
      "Part 29",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2029.mp3",
    ],
    [
      "Part 30",
      "https://audiobooks11.b-cdn.net/eb14dd311d31359ced30ddc172e6bfc5/Part%2030.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function jockOfTheBushveldChapters(): Chapter[] {
  const bookId = 'jock-of-the-bushveld'
  const items: Array<[string, string]> = [
    [
      "00 - Dedication and Preface",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/00%20-%20Dedication%20and%20Preface.mp3",
    ],
    [
      "01 - The Background",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/01%20-%20The%20Background.mp3",
    ],
    [
      "02 - Into the Bushveld",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/02%20-%20Into%20the%20Bushveld.mp3",
    ],
    [
      "03 - Jess",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/03%20-%20Jess.mp3",
    ],
    [
      "04 - The Pick of the Puppies",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/04%20-%20The%20Pick%20of%20the%20Puppies.mp3",
    ],
    [
      "05 - Jock's Schooldays",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/05%20-%20Jock's%20Schooldays.mp3",
    ],
    [
      "06 - The First Hunt",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/06%20-%20The%20First%20Hunt.mp3",
    ],
    [
      "07 - In the Heart of the Bush",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/07%20-%20In%20the%20Heart%20of%20the%20Bush.mp3",
    ],
    [
      "08 - Lost in the Veld",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/08%20-%20Lost%20in%20the%20Veld.mp3",
    ],
    [
      "09 - The Impala Stampede",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/09%20-%20The%20Impala%20Stampede.mp3",
    ],
    [
      "10 - Jock's Night Out",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/10%20-%20Jock's%20Night%20Out.mp3",
    ],
    [
      "11 - The Koodoo Bull",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/11%20-%20The%20Koodoo%20Bull.mp3",
    ],
    [
      "12 - Jim Makokel",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/12%20-%20Jim%20Makokel.mp3",
    ],
    [
      "13 - The Allies",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/13%20-%20The%20Allies.mp3",
    ],
    [
      "14 - The Berg",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/14%20-%20The%20Berg.mp3",
    ],
    [
      "15 - Paradise Camp",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/15%20-%20Paradise%20Camp.mp3",
    ],
    [
      "16 - The Tiger and Baboons",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/16%20-%20The%20Tiger%20and%20Baboons.mp3",
    ],
    [
      "17 - Buffalo, Bushfire, and Wild Dogs",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/17%20-%20Buffalo,%20Bushfire,%20and%20Wild%20Dogs.mp3",
    ],
    [
      "18 - Snowball and Tsetse",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/18%20-%20Snowball%20and%20Tsetse.mp3",
    ],
    [
      "19 - Jock's Mistake",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/19%20-%20Jock's%20Mistake.mp3",
    ],
    [
      "20 - Jantje",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/20%20-%20Jantje.mp3",
    ],
    [
      "21 - Monkeys and Wildebeeste",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/21%20-%20Monkeys%20and%20Wildebeeste.mp3",
    ],
    [
      "22 - The Old Crocodile",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/22%20-%20The%20Old%20Crocodile.mp3",
    ],
    [
      "23 - The Fighting Baboon",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/23%20-%20The%20Fighting%20Baboon.mp3",
    ],
    [
      "24 - The Last Trek",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/24%20-%20The%20Last%20Trek.mp3",
    ],
    [
      "25 - Our Last Hunt",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/25%20-%20Our%20Last%20Hunt.mp3",
    ],
    [
      "26 - Our Various Ways",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/26%20-%20Our%20Various%20Ways.mp3",
    ],
    [
      "27 - His Duty",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/27%20-%20His%20Duty.mp3",
    ],
    [
      "28 - Notes and Glossary",
      "https://audiobooks11.b-cdn.net/e6608b7b4d982ffbb90960c46cd515/28%20-%20Notes%20and%20Glossary.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function twentyThousandLeaguesChapters(): Chapter[] {
  const bookId = 'twenty-thousand-leagues'
  const items: Array<[string, string]> = [
    [
      "A Runaway Reef",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/A%20Runaway%20Reef.mp3",
    ],
    [
      "The Pros and Cons",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Pros%20and%20Cons.mp3",
    ],
    [
      "As Master Wishes",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/As%20Master%20Wishes.mp3",
    ],
    [
      "Ned Land",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Ned%20Land.mp3",
    ],
    [
      "At Random!",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/At%20Random!.mp3",
    ],
    [
      "At Full Steam",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/At%20Full%20Steam.mp3",
    ],
    [
      "A Whale of Unknown Species",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/A%20Whale%20of%20Unknown%20Species.mp3",
    ],
    [
      "_Mobilis in Mobili_",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/_Mobilis%20in%20Mobili_.mp3",
    ],
    [
      "The Man of the Waters",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Man%20of%20the%20Waters.mp3",
    ],
    [
      "The Nautilus",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Nautilus.mp3",
    ],
    [
      "Everything through Electricity",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Everything%20through%20Electricity.mp3",
    ],
    [
      "Some Figures",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Some%20Figures.mp3",
    ],
    [
      "The Black Current",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Black%20Current.mp3",
    ],
    [
      "An Invitation in Writing",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/An%20Invitation%20in%20Writing.mp3",
    ],
    [
      "_Aegri Somnia_",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/_Aegri%20Somnia_.mp3",
    ],
    [
      "Four Thousand Leagues Under the Pacific",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Four%20Thousand%20Leagues%20Under%20the%20Pacific.mp3",
    ],
    [
      "Vanikoro",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Vanikoro.mp3",
    ],
    [
      "The Torres Strait",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Torres%20Strait.mp3",
    ],
    [
      "Some Days Ashore",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Some%20Days%20Ashore.mp3",
    ],
    [
      "The Lightning Bolts of Captain Nemo",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Lightning%20Bolts%20of%20Captain%20Nemo.mp3",
    ],
    [
      "Strolling the Plains",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Strolling%20the%20Plains.mp3",
    ],
    [
      "An Underwater Forest",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/An%20Underwater%20Forest.mp3",
    ],
    [
      "The Underwater Coalfields",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Underwater%20Coalfields.mp3",
    ],
    [
      "The Coral Realm",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Coral%20Realm.mp3",
    ],
    [
      "The Indian Ocean",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Indian%20Ocean.mp3",
    ],
    [
      "A Pearl Worth Ten Million",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/A%20Pearl%20Worth%20Ten%20Million.mp3",
    ],
    [
      "The Red Sea",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Red%20Sea.mp3",
    ],
    [
      "Arabian Tunnel",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Arabian%20Tunnel.mp3",
    ],
    [
      "The Greek Islands",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Greek%20Islands.mp3",
    ],
    [
      "The Mediterranean in Forty-Eight Hours",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Mediterranean%20in%20Forty-Eight%20Hours.mp3",
    ],
    [
      "The Bay of Vigo",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Bay%20of%20Vigo.mp3",
    ],
    [
      "A Lost Continent",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/A%20Lost%20Continent.mp3",
    ],
    [
      "The Sargasso Sea",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Sargasso%20Sea.mp3",
    ],
    [
      "Sperm Whales and Baleen Whales",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Sperm%20Whales%20and%20Baleen%20Whales.mp3",
    ],
    [
      "The Ice Bank",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Ice%20Bank.mp3",
    ],
    [
      "The South Pole",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20South%20Pole.mp3",
    ],
    [
      "Accident or Incident_",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Accident%20or%20Incident_.mp3",
    ],
    [
      "Shortage of Air",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Shortage%20of%20Air.mp3",
    ],
    [
      "From Cape Horn to the Amazon",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/From%20Cape%20Horn%20to%20the%20Amazon.mp3",
    ],
    [
      "The Tantrums of Ned Land",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Tantrums%20of%20Ned%20Land.mp3",
    ],
    [
      "A New Proposition from Captain Nemo",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/A%20New%20Proposition%20from%20Captain%20Nemo.mp3",
    ],
    [
      "The Devilfish",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Devilfish.mp3",
    ],
    [
      "The Gulf Stream",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Gulf%20Stream.mp3",
    ],
    [
      "In Latitude 47 degrees 24' and Longitude 17 degrees 28'",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/In%20Latitude%2047%20degrees%2024'%20and%20Longitude%2017%20degrees%2028'.mp3",
    ],
    [
      "A Mass Execution",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/A%20Mass%20Execution.mp3",
    ],
    [
      "The Last Words of Captain Nemo",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/The%20Last%20Words%20of%20Captain%20Nemo.mp3",
    ],
    [
      "Conclusion",
      "https://audiobooks11.b-cdn.net/e5cd79229bcba4b45b96450a9d206fff/Conclusion.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function studyInScarletChapters(): Chapter[] {
  const bookId = 'study-in-scarlet'
  const items: Array<[string, string]> = [
    [
      "1-1 Mr. Sherlock Holmes",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/1-1%20Mr.%20Sherlock%20Holmes.mp3",
    ],
    [
      "1-2 The Science of Deduction",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/1-2%20The%20Science%20of%20Deduction.mp3",
    ],
    [
      "1-3 The Lauriston Garden Mystery",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/1-3%20The%20Lauriston%20Garden%20Mystery.mp3",
    ],
    [
      "1-4 What John Rance Had to Tell",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/1-4%20What%20John%20Rance%20Had%20to%20Tell.mp3",
    ],
    [
      "1-5 Our Advertisement Brings a Visitor",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/1-5%20Our%20Advertisement%20Brings%20a%20Visitor.mp3",
    ],
    [
      "1-6 Tobias Gregson Shows What He Can Do",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/1-6%20Tobias%20Gregson%20Shows%20What%20He%20Can%20Do.mp3",
    ],
    [
      "1-7 Light in the Darkness",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/1-7%20Light%20in%20the%20Darkness.mp3",
    ],
    [
      "2-1 On the Great Alkali Plain",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/2-1%20On%20the%20Great%20Alkali%20Plain.mp3",
    ],
    [
      "2-2 The Flower of Utah",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/2-2%20The%20Flower%20of%20Utah.mp3",
    ],
    [
      "2-3 John Ferrier Talks with the Prophet",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/2-3%20John%20Ferrier%20Talks%20with%20the%20Prophet.mp3",
    ],
    [
      "2-4 A Flight for Life",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/2-4%20A%20Flight%20for%20Life.mp3",
    ],
    [
      "2-5 The Avenging Angels",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/2-5%20The%20Avenging%20Angels.mp3",
    ],
    [
      "2-6 A Continuation of the Reminiscences of John Watson, M.D",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/2-6%20A%20Continuation%20of%20the%20Reminiscences%20of%20John%20Watson,%20M.D.mp3",
    ],
    [
      "2-7 The Conclusion",
      "https://audiobooks11.b-cdn.net/e59d2db1fc613d6212f8790dda30e453/2-7%20The%20Conclusion.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function motherGooseInProseChapters(): Chapter[] {
  const bookId = 'mother-goose-in-prose'
  const items: Array<[string, string]> = [
    [
      "1 Introduction",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/1%20Introduction.mp3",
    ],
    [
      "2 Singa Song o Sixpense",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/2%20Singa%20Song%20o%20Sixpense.mp3",
    ],
    [
      "3 Little Boy Blue",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/3%20Little%20Boy%20Blue.mp3",
    ],
    [
      "4 The Cat and the Fiddle",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/4%20The%20Cat%20and%20the%20Fiddle.mp3",
    ],
    [
      "5 The Black Sheep",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/5%20The%20Black%20Sheep.mp3",
    ],
    [
      "6 Old King Cole",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/6%20Old%20King%20Cole.mp3",
    ],
    [
      "7 Mistress Mary",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/7%20Mistress%20Mary.mp3",
    ],
    [
      "8 The Wondrous Wise Man",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/8%20The%20Wondrous%20Wise%20Man.mp3",
    ],
    [
      "9 What Little Jack Horner Did",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/9%20What%20Little%20Jack%20Horner%20Did.mp3",
    ],
    [
      "10 The Man in the Moon",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/10%20The%20Man%20in%20the%20Moon.mp3",
    ],
    [
      "11 The Jolly Miller",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/11%20The%20Jolly%20Miller.mp3",
    ],
    [
      "12 The Little Man and His Little Gun",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/12%20The%20Little%20Man%20and%20His%20Little%20Gun.mp3",
    ],
    [
      "13 Hickory Dickory Dock",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/13%20Hickory%20Dickory%20Dock.mp3",
    ],
    [
      "14 Little Bo-Peep",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/14%20Little%20Bo-Peep.mp3",
    ],
    [
      "15 The Story of Tommy Tucker",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/15%20The%20Story%20of%20Tommy%20Tucker.mp3",
    ],
    [
      "16 Pussy Cat Mew",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/16%20Pussy%20Cat%20Mew.mp3",
    ],
    [
      "17 How the Beggars Came To Town",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/17%20How%20the%20Beggars%20Came%20To%20Town.mp3",
    ],
    [
      "18 Tom The Piper’s Son",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/18%20Tom%20The%20Piper%E2%80%99s%20Son.mp3",
    ],
    [
      "19 Humpty Dumpty",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/19%20Humpty%20Dumpty.mp3",
    ],
    [
      "20 The Woman Who Lived in a Shoe",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/20%20The%20Woman%20Who%20Lived%20in%20a%20Shoe.mp3",
    ],
    [
      "21 Little Miss Muffet",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/21%20Little%20Miss%20Muffet.mp3",
    ],
    [
      "22 Three Wise Men of Gotham",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/22%20Three%20Wise%20Men%20of%20Gotham.mp3",
    ],
    [
      "23 Little Bun Rabbit",
      "https://audiobooks11.b-cdn.net/e550fa0d5d31007d0026d232d73c4067/23%20Little%20Bun%20Rabbit.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function littleWomenChapters(): Chapter[] {
  const bookId = 'little-women'
  const items: Array<[string, string]> = [
    [
      "01 - Playing Pilgrims",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/01%20-%20Playing%20Pilgrims.mp3",
    ],
    [
      "02 - A Merry Christmas",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/02%20-%20A%20Merry%20Christmas.mp3",
    ],
    [
      "03 - The Laurence Boy",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/03%20-%20The%20Laurence%20Boy.mp3",
    ],
    [
      "04 - Burdens",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/04%20-%20Burdens.mp3",
    ],
    [
      "05 - Being Neighborly",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/05%20-%20Being%20Neighborly.mp3",
    ],
    [
      "06 - Beth Finds the Palace Beautiful",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/06%20-%20Beth%20Finds%20the%20Palace%20Beautiful.mp3",
    ],
    [
      "07 - Amy's Valley of Humiliation",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/07%20-%20Amy's%20Valley%20of%20Humiliation.mp3",
    ],
    [
      "08 - Jo Meets Apollyon",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/08%20-%20Jo%20Meets%20Apollyon.mp3",
    ],
    [
      "09 - Meg Goes to Vanity Fair",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/09%20-%20Meg%20Goes%20to%20Vanity%20Fair.mp3",
    ],
    [
      "10 - The P.C. and P.O",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/10%20-%20The%20P.C.%20and%20P.O.mp3",
    ],
    [
      "11 - Experiments",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/11%20-%20Experiments.mp3",
    ],
    [
      "12 - Camp Laurence",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/12%20-%20Camp%20Laurence.mp3",
    ],
    [
      "13 - Castles in the Air",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/13%20-%20Castles%20in%20the%20Air.mp3",
    ],
    [
      "14 - Secrets",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/14%20-%20Secrets.mp3",
    ],
    [
      "15 - A Telegram",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/15%20-%20A%20Telegram.mp3",
    ],
    [
      "16 - Letters",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/16%20-%20Letters.mp3",
    ],
    [
      "17 - Little Faithful",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/17%20-%20Little%20Faithful.mp3",
    ],
    [
      "18 - Dark Days",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/18%20-%20Dark%20Days.mp3",
    ],
    [
      "19 - Amy's Will",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/19%20-%20Amy's%20Will.mp3",
    ],
    [
      "20 - Confidential",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/20%20-%20Confidential.mp3",
    ],
    [
      "21 - Laurie Makes Mischief, and Jo Makes Peace",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/21%20-%20Laurie%20Makes%20Mischief,%20and%20Jo%20Makes%20Peace.mp3",
    ],
    [
      "22 - Pleasant Meadows",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/22%20-%20Pleasant%20Meadows.mp3",
    ],
    [
      "23 - Aunt March Settles the Question",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/23%20-%20Aunt%20March%20Settles%20the%20Question.mp3",
    ],
    [
      "24 - Gossip",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/24%20-%20Gossip.mp3",
    ],
    [
      "25 - The First Wedding",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/25%20-%20The%20First%20Wedding.mp3",
    ],
    [
      "26 - Artistic Attempts",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/26%20-%20Artistic%20Attempts.mp3",
    ],
    [
      "27 - Literary Lessons",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/27%20-%20Literary%20Lessons.mp3",
    ],
    [
      "28 - Domestic Experiments",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/28%20-%20Domestic%20Experiments.mp3",
    ],
    [
      "29 - Calls",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/29%20-%20Calls.mp3",
    ],
    [
      "30 - Consequences",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/30%20-%20Consequences.mp3",
    ],
    [
      "31 - Our Foreign Correspondent",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/31%20-%20Our%20Foreign%20Correspondent.mp3",
    ],
    [
      "32 - Tender Troubles",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/32%20-%20Tender%20Troubles.mp3",
    ],
    [
      "33 - Jo's Journal",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/33%20-%20Jo's%20Journal.mp3",
    ],
    [
      "34 - A Friend",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/34%20-%20A%20Friend.mp3",
    ],
    [
      "35 - Heartache",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/35%20-%20Heartache.mp3",
    ],
    [
      "36 - Beth's Secret",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/36%20-%20Beth's%20Secret.mp3",
    ],
    [
      "37 - New Impressions",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/37%20-%20New%20Impressions.mp3",
    ],
    [
      "38 - On the Shelf",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/38%20-%20On%20the%20Shelf.mp3",
    ],
    [
      "39 - Lazy Laurence",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/39%20-%20Lazy%20Laurence.mp3",
    ],
    [
      "40 - The Valley of the Shadow",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/40%20-%20The%20Valley%20of%20the%20Shadow.mp3",
    ],
    [
      "41 - Learning to Forget",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/41%20-%20Learning%20to%20Forget.mp3",
    ],
    [
      "42 - All Alone",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/42%20-%20All%20Alone.mp3",
    ],
    [
      "43 - Surprises",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/43%20-%20Surprises.mp3",
    ],
    [
      "44 - My Lord and Lady",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/44%20-%20My%20Lord%20and%20Lady.mp3",
    ],
    [
      "45 - Daisy and Demi",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/45%20-%20Daisy%20and%20Demi.mp3",
    ],
    [
      "46 - Under the Umbrella",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/46%20-%20Under%20the%20Umbrella.mp3",
    ],
    [
      "47 - Harvest Time",
      "https://audiobooks11.b-cdn.net/e4c0c90f56a47d520ce169f734832ab2/47%20-%20Harvest%20Time.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function happyPrinceAndOtherTalesV5Chapters(): Chapter[] {
  const bookId = 'happy-prince-and-other-tales-v5'
  const items: Array<[string, string]> = [
    [
      "1 The Happy Prince",
      "https://audiobooks11.b-cdn.net/e41179f47a77a27ef7388527c0364f35/1%20The%20Happy%20Prince.mp3",
    ],
    [
      "2 The Nightingale and the Rose",
      "https://audiobooks11.b-cdn.net/e41179f47a77a27ef7388527c0364f35/2%20The%20Nightingale%20and%20the%20Rose.mp3",
    ],
    [
      "3 The Selfish Giant",
      "https://audiobooks11.b-cdn.net/e41179f47a77a27ef7388527c0364f35/3%20The%20Selfish%20Giant.mp3",
    ],
    [
      "4 The Devoted Friend",
      "https://audiobooks11.b-cdn.net/e41179f47a77a27ef7388527c0364f35/4%20The%20Devoted%20Friend.mp3",
    ],
    [
      "5 The Remarkable Rocket",
      "https://audiobooks11.b-cdn.net/e41179f47a77a27ef7388527c0364f35/5%20The%20Remarkable%20Rocket.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function kingInYellowPart1Chapters(): Chapter[] {
  const bookId = 'king-in-yellow-part-1'
  const items: Array<[string, string]> = [
    [
      "1 The Repairer of Reputations - Part One",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/1%20The%20Repairer%20of%20Reputations%20-%20Part%20One.mp3",
    ],
    [
      "2 The Repairer of Reputations - Part Two",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/2%20The%20Repairer%20of%20Reputations%20-%20Part%20Two.mp3",
    ],
    [
      "3 The Repairer of Reputations - Part Three",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/3%20The%20Repairer%20of%20Reputations%20-%20Part%20Three.mp3",
    ],
    [
      "4 The Mask",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/4%20The%20Mask.mp3",
    ],
    [
      "5 The Court Of The Dragon",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/5%20The%20Court%20Of%20The%20Dragon.mp3",
    ],
    [
      "6 The Yellow Sign",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/6%20The%20Yellow%20Sign.mp3",
    ],
    [
      "7 The Demoiselle D",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/7%20The%20Demoiselle%20D.mp3",
    ],
    [
      "8 (Short Fragments)",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/8%20(Short%20Fragments).mp3",
    ],
    [
      "9 The Street of the Four Winds",
      "https://audiobooks11.b-cdn.net/e3d3e61a0659beabe4580b6fb0efb06c/9%20The%20Street%20of%20the%20Four%20Winds.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function peterPanChapters(): Chapter[] {
  const bookId = 'peter-pan'
  const items: Array<[string, string]> = [
    [
      "1 Peter Breaks Through",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/1%20Peter%20Breaks%20Through.mp3",
    ],
    [
      "2 The Shadow",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/2%20The%20Shadow.mp3",
    ],
    [
      "3 Come Away, Come Away!",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/3%20Come%20Away,%20Come%20Away!.mp3",
    ],
    [
      "4 The Flight",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/4%20The%20Flight.mp3",
    ],
    [
      "5 The Island Come True",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/5%20The%20Island%20Come%20True.mp3",
    ],
    [
      "6 The Little House",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/6%20The%20Little%20House.mp3",
    ],
    [
      "7 The Home Under the Ground",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/7%20The%20Home%20Under%20the%20Ground.mp3",
    ],
    [
      "8 The Mermaid's Lagoon",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/8%20The%20Mermaid's%20Lagoon.mp3",
    ],
    [
      "9 The Never Bird",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/9%20The%20Never%20Bird.mp3",
    ],
    [
      "10 The Happy Home",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/10%20The%20Happy%20Home.mp3",
    ],
    [
      "11 Wendy's Story",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/11%20Wendy's%20Story.mp3",
    ],
    [
      "12 The Children are Carried Off",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/12%20The%20Children%20are%20Carried%20Off.mp3",
    ],
    [
      "13 Do You Believe in Fairies_",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/13%20Do%20You%20Believe%20in%20Fairies_.mp3",
    ],
    [
      "14 The Pirate Ship",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/14%20The%20Pirate%20Ship.mp3",
    ],
    [
      "15 _Hook or Me This Time_",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/15%20_Hook%20or%20Me%20This%20Time_.mp3",
    ],
    [
      "16 The Return Home",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/16%20The%20Return%20Home.mp3",
    ],
    [
      "17 When Wendy Grew Up",
      "https://audiobooks11.b-cdn.net/e2da8342211c3aca50740e65f7cbd14d/17%20When%20Wendy%20Grew%20Up.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function storyOfMyLifeChapters(): Chapter[] {
  const bookId = 'story-of-my-life'
  const items: Array<[string, string]> = [
    [
      "Chapter 1",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%201.mp3",
    ],
    [
      "Chapter 2",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%202.mp3",
    ],
    [
      "Chapter 3",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%203.mp3",
    ],
    [
      "Chapter 4",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%204.mp3",
    ],
    [
      "Chapter 5",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%205.mp3",
    ],
    [
      "Chapter 6",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%206.mp3",
    ],
    [
      "Chapter 7",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%207.mp3",
    ],
    [
      "Chapter 8",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%208.mp3",
    ],
    [
      "Chapter 9",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%209.mp3",
    ],
    [
      "Chapter 10",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2010.mp3",
    ],
    [
      "Chapter 11",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2011.mp3",
    ],
    [
      "Chapter 12",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2012.mp3",
    ],
    [
      "Chapter 13",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2013.mp3",
    ],
    [
      "Chapter 14",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2014.mp3",
    ],
    [
      "Chapter 15",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2015.mp3",
    ],
    [
      "Chapter 16",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2016.mp3",
    ],
    [
      "Chapter 17",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2017.mp3",
    ],
    [
      "Chapter 18",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2018.mp3",
    ],
    [
      "Chapter 19",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2019.mp3",
    ],
    [
      "Chapter 20",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2020.mp3",
    ],
    [
      "Chapter 21",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2021.mp3",
    ],
    [
      "Chapter 22",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2022.mp3",
    ],
    [
      "Chapter 23",
      "https://audiobooks11.b-cdn.net/e26f63dfc578a039c15fd27ba27b70c1/Chapter%2023.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function heidiV2DramaticChapters(): Chapter[] {
  const bookId = 'heidi-v2-dramatic'
  const items: Array<[string, string]> = [
    [
      "01 - Going up to the Alm-Uncle",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/01%20-%20Going%20up%20to%20the%20Alm-Uncle.mp3",
    ],
    [
      "02 - With the Grandfather",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/02%20-%20With%20the%20Grandfather.mp3",
    ],
    [
      "03 - On the Pasture",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/03%20-%20On%20the%20Pasture.mp3",
    ],
    [
      "04 - In the Grandmother's Hut",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/04%20-%20In%20the%20Grandmother's%20Hut.mp3",
    ],
    [
      "05 - Two Visitors",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/05%20-%20Two%20Visitors.mp3",
    ],
    [
      "06 - A New Chapter with New Things",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/06%20-%20A%20New%20Chapter%20with%20New%20Things.mp3",
    ],
    [
      "07 - Miss Rottenmeier Has an Uncomfortable Day",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/07%20-%20Miss%20Rottenmeier%20Has%20an%20Uncomfortable%20Day.mp3",
    ],
    [
      "08 - Great Disturbances in the Sesemann House",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/08%20-%20Great%20Disturbances%20in%20the%20Sesemann%20House.mp3",
    ],
    [
      "09 - The Master of the House Hears of Strange D...",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/09%20-%20The%20Master%20of%20the%20House%20Hears%20of%20Strange%20D....mp3",
    ],
    [
      "10 - A Grandmama",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/10%20-%20A%20Grandmama.mp3",
    ],
    [
      "11 - Heidi Gains in Some Respects and Loses in Ot...",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/11%20-%20Heidi%20Gains%20in%20Some%20Respects%20and%20Loses%20in%20Ot....mp3",
    ],
    [
      "12 - The Sesemann House is Haunted",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/12%20-%20The%20Sesemann%20House%20is%20Haunted.mp3",
    ],
    [
      "13 - Up the Alp on a Summer Evening",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/13%20-%20Up%20the%20Alp%20on%20a%20Summer%20Evening.mp3",
    ],
    [
      "14 - On Sunday When the Church Bells Ring",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/14%20-%20On%20Sunday%20When%20the%20Church%20Bells%20Ring.mp3",
    ],
    [
      "15 - Preparations for a Journey",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/15%20-%20Preparations%20for%20a%20Journey.mp3",
    ],
    [
      "16 - A Guest on the Alp",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/16%20-%20A%20Guest%20on%20the%20Alp.mp3",
    ],
    [
      "17 - Retaliation",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/17%20-%20Retaliation.mp3",
    ],
    [
      "18 - Winter in the Village",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/18%20-%20Winter%20in%20the%20Village.mp3",
    ],
    [
      "19 - Winter Still Continues",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/19%20-%20Winter%20Still%20Continues.mp3",
    ],
    [
      "20 - News from Distant Friends",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/20%20-%20News%20from%20Distant%20Friends.mp3",
    ],
    [
      "21 - Of Further Events on the Alp",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/21%20-%20Of%20Further%20Events%20on%20the%20Alp.mp3",
    ],
    [
      "22 - Something Unexpected Happens",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/22%20-%20Something%20Unexpected%20Happens.mp3",
    ],
    [
      "23 - Parting to Meet Again",
      "https://audiobooks11.b-cdn.net/e06cc6bb3a82aa679d99d3ff107cd0c8/23%20-%20Parting%20to%20Meet%20Again.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function donQuixoteCaweinChapters(): Chapter[] {
  const bookId = 'don-quixote-cawein'
  const items: Array<[string, string]> = [
    [
      "Don Quixote - Read by ALP",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20ALP.mp3",
    ],
    [
      "Don Quixote - Read by BMS",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20BMS.mp3",
    ],
    [
      "Don Quixote - Read by CB",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20CB.mp3",
    ],
    [
      "Don Quixote - Read by CLP",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20CLP.mp3",
    ],
    [
      "Don Quixote - Read by DL",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20DL.mp3",
    ],
    [
      "Don Quixote - Read by EL",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20EL.mp3",
    ],
    [
      "Don Quixote - Read by FS",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20FS.mp3",
    ],
    [
      "Don Quixote - Read by GG",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20GG.mp3",
    ],
    [
      "Don Quixote - Read by JM",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20JM.mp3",
    ],
    [
      "Don Quixote - Read by LAH",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20LAH.mp3",
    ],
    [
      "Don Quixote - Read by LCW",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20LCW.mp3",
    ],
    [
      "Don Quixote - Read by LLW",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20LLW.mp3",
    ],
    [
      "Don Quixote - Read by MK",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20MK.mp3",
    ],
    [
      "Don Quixote - Read by NB",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20NB.mp3",
    ],
    [
      "Don Quixote - Read by WT",
      "https://audiobooks11.b-cdn.net/dfff465e89bfe8d25791a05046373212/Don%20Quixote%20-%20Read%20by%20WT.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

function edgarAllanPoePoemsChapters(): Chapter[] {
  const bookId = 'edgar-allan-poe-poems'
  const items: Array<[string, string]> = [
    [
      "“In Youth I Have Known One”",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/%E2%80%9CIn%20Youth%20I%20Have%20Known%20One%E2%80%9D.mp3",
    ],
    [
      "A Dream",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/A%20Dream.mp3",
    ],
    [
      "A Paean",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/A%20Paean.mp3",
    ],
    [
      "A Valentine",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/A%20Valentine.mp3",
    ],
    [
      "Alone",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Alone.mp3",
    ],
    [
      "An Enigma",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/An%20Enigma.mp3",
    ],
    [
      "Annabel Lee",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Annabel%20Lee.mp3",
    ],
    [
      "Bridal Ballads",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Bridal%20Ballads.mp3",
    ],
    [
      "Dream-Land",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Dream-Land.mp3",
    ],
    [
      "Dreams",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Dreams.mp3",
    ],
    [
      "Eldorado",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Eldorado.mp3",
    ],
    [
      "Eulalie",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Eulalie.mp3",
    ],
    [
      "Evening Star",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Evening%20Star.mp3",
    ],
    [
      "Fairy Land",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Fairy%20Land.mp3",
    ],
    [
      "For Annie",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/For%20Annie.mp3",
    ],
    [
      "Hymn To Aristogeton And Harmodius",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Hymn%20To%20Aristogeton%20And%20Harmodius.mp3",
    ],
    [
      "Hymn",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Hymn.mp3",
    ],
    [
      "Imitation",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Imitation.mp3",
    ],
    [
      "Israfel",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Israfel.mp3",
    ],
    [
      "Lenore",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Lenore.mp3",
    ],
    [
      "Romance",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Romance.mp3",
    ],
    [
      "Silence",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Silence.mp3",
    ],
    [
      "Song",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Song.mp3",
    ],
    [
      "Sonnet - To Science",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Sonnet%20-%20To%20Science.mp3",
    ],
    [
      "Spirits of The Dead",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Spirits%20of%20The%20Dead.mp3",
    ],
    [
      "The Bells",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Bells.mp3",
    ],
    [
      "The City in the Sea",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20City%20in%20the%20Sea.mp3",
    ],
    [
      "The Coliseum",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Coliseum.mp3",
    ],
    [
      "The Conqueror Worm",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Conqueror%20Worm.mp3",
    ],
    [
      "The Forest Reverie",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Forest%20Reverie.mp3",
    ],
    [
      "The Happiest Day",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Happiest%20Day.mp3",
    ],
    [
      "The Haunted Palace",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Haunted%20Palace.mp3",
    ],
    [
      "The Lake -- To -----",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Lake%20--%20To%20-----.mp3",
    ],
    [
      "The Raven",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Raven.mp3",
    ],
    [
      "The Sleeper",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Sleeper.mp3",
    ],
    [
      "The Valley of Unrest",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Valley%20of%20Unrest.mp3",
    ],
    [
      "The Village Street",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/The%20Village%20Street.mp3",
    ],
    [
      "To --------",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20--------.mp3",
    ],
    [
      "To ----",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20----.mp3",
    ],
    [
      "To F----",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20F----.mp3",
    ],
    [
      "To Francis S. Osgood",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20Francis%20S.%20Osgood.mp3",
    ],
    [
      "To Helen",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20Helen.mp3",
    ],
    [
      "To Marie Louise (Shew)",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20Marie%20Louise%20(Shew).mp3",
    ],
    [
      "To My Mother",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20My%20Mother.mp3",
    ],
    [
      "To One in Paradise",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20One%20in%20Paradise.mp3",
    ],
    [
      "To The River",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20The%20River.mp3",
    ],
    [
      "To Zante",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/To%20Zante.mp3",
    ],
    [
      "Ulalume",
      "https://audiobooks11.b-cdn.net/dfd1ee6059069cab9cb12027846868d7/Ulalume.mp3",
    ],
  ]

  return items.map(([title, audio], index) =>
    chapter(bookId, index + 1, title, audio),
  )
}

export const audiobooks: Audiobook[] = [
  {
    id: 'order-number-11',
    title: 'Order Number 11',
    author: 'Joanne Chiles Eakin',
    category: 'History',
    description:
      'A historical account of General Order No. 11, issued August 25, 1863, from Headquarters, District of the Border in Kansas City, Missouri—ordering the forced removal of residents from Jackson, Cass, Bates, and parts of Vernon Counties during the American Civil War border conflict.',
    cover: '/assets/covers/Order Number 11.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: orderNumber11Chapters(),
  },
  {
    id: 'treasure-island',
    title: 'Treasure Island',
    author: 'Robert Louis Stevenson',
    category: 'Adventure',
    description:
      'Young Jim Hawkins discovers a pirate treasure map and sets sail aboard the Hispaniola, facing mutiny, Long John Silver, and a deadly hunt for buried gold on a remote island.',
    cover: '/assets/covers/Treasure Island.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: treasureIslandChapters(),
  },
  {
    id: 'on-the-nature-of-things',
    title: 'On the Nature of Things',
    author: 'Titus Lucretius Carus',
    category: 'Education',
    description:
      'Lucretius’s epic philosophical poem presenting Epicurean physics—atoms and void, the mortal soul, the senses, love, and the formation of worlds—as a path to freedom from fear.',
    cover: '/assets/covers/On the Nature of Things.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: onTheNatureOfThingsChapters(),
  },
  {
    id: 'prime-minister',
    title: 'The Prime Minister',
    author: 'Anthony Trollope',
    category: 'Fiction',
    description:
      'In Trollope’s Palliser series, Plantagenet Palliser struggles as Prime Minister while Ferdinand Lopez’s ambitious rise and fall entangle love, politics, and society in Victorian England.',
    cover: '/assets/covers/Prime Minister.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: primeMinisterChapters(),
  },
  {
    id: 'the-mind-and-the-brain',
    title: 'The Mind and the Brain',
    author: 'Alfred Binet',
    category: 'Education',
    description:
      'A classic inquiry into matter, mind, sensation, consciousness, and the union of soul and body—tracing spiritualist, idealist, materialist, and modern theories of psychology.',
    cover: '/assets/covers/The Mind and the Brain.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: mindAndTheBrainChapters(),
  },
  {
    id: 'plague-ship',
    title: 'Plague Ship',
    author: 'Andre Norton',
    category: 'Adventure',
    description:
      'The Free Traders of the Solar Queen make a dangerous bargain on a distant world—and find themselves hunted across space when plague and politics close in.',
    cover: '/assets/covers/Plague Ship.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: plagueShipChapters(),
  },
  {
    id: 'it-happened-in-egypt',
    title: 'It Happened in Egypt',
    author: 'C. N. Williamson & A. M. Williamson',
    category: 'Adventure',
    description:
      'A romantic adventure set against the Nile and desert landscapes of Egypt—intrigue, travel, and heart entwined on a journey through ancient lands.',
    cover: '/assets/covers/It Happened in Egypt.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: itHappenedInEgyptChapters(),
  },
  {
    id: 'the-time-machine',
    title: 'The Time Machine',
    author: 'H. G. Wells',
    category: 'Fiction',
    description:
      'A Victorian inventor travels far into the future and discovers a divided humanity—the gentle Eloi and the subterranean Morlocks—in Wells’s pioneering science-fiction classic.',
    cover: '/assets/covers/The Time Maschine.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: theTimeMachineChapters(),
  },
  {
    id: 'post-haste',
    title: 'Post Haste',
    author: 'R. M. Ballantyne',
    category: 'Adventure',
    description:
      'A lively tale of the postal service—shipwrecks, city streets, loyalty, and courage—following young Phil Maylands through peril and friendship.',
    cover: '/assets/covers/Post Haste.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: postHasteChapters(),
  },
  {
    id: 'much-ado-about-nothing',
    title: 'Much Ado About Nothing',
    author: 'William Shakespeare',
    category: 'Fiction',
    description:
      'Shakespeare’s sparkling comedy of wit and misunderstanding—Beatrice and Benedick spar while Claudio and Hero’s romance is nearly undone by deception.',
    cover: '/assets/covers/Much Ado About Nothing William Shakespeare.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: muchAdoAboutNothingChapters(),
  },
  {
    id: 'sense-and-sensibility',
    title: 'Sense and Sensibility',
    author: 'Jane Austen',
    category: 'Romance',
    description:
      'The Dashwood sisters navigate love, loss, and society—Elinor’s restraint and Marianne’s passion tested by fortune and the heart.',
    cover: '/assets/covers/Sense and Sensibility.JPG',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: senseAndSensibilityChapters(),
  },
  {
    id: 'the-rosary',
    title: 'The Rosary',
    author: 'Florence L. Barclay',
    category: 'Romance',
    description:
      'A story of love, sacrifice, and healing—Jane Champion and artist Garth Dalmain find hope through devotion when sight and certainty are lost.',
    cover: "/assets/covers/The Rosary A Gospel Prayer.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: theRosaryChapters(),
  },
  {
    id: 'philosophy-of-logical-atomism',
    title: 'The Philosophy of Logical Atomism',
    author: 'Bertrand Russell',
    category: 'Education',
    description:
      'Russell’s classic lectures on logical atomism—facts, propositions, and the structure of language and reality.',
    cover: "/assets/covers/Philosophy of Logical Atomism.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: philosophyOfLogicalAtomismChapters(),
  },
  {
    id: 'count-of-monte-cristo',
    title: 'The Count of Monte Cristo',
    author: 'Alexandre Dumas',
    category: 'Adventure',
    description:
      'Wrongfully imprisoned, Edmond Dantès escapes, discovers a fortune, and returns as the Count of Monte Cristo to repay betrayal with calculated vengeance.',
    cover: "/assets/covers/The Count of Monte Cristo Alexandre Dumas.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: countOfMonteCristoChapters(),
  },
  {
    id: 'character-by-samuel-smiles',
    title: 'Character',
    author: 'Samuel Smiles',
    category: 'Self Help',
    description:
      'Smiles on the forming of character—home, work, courage, self-control, duty, companionship, and the discipline of experience.',
    cover: "/assets/covers/Character by Samuel Smiles.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: characterBySamuelSmilesChapters(),
  },
  {
    id: 'brief-grammar-of-the-portuguese',
    title: 'A Brief Grammar of the Portuguese Language',
    author: 'John Casper Branner',
    category: 'Education',
    description:
      'A compact guide to Portuguese sounds, articles, nouns, adjectives, numerals, pronouns, verbs, and the indeclinables.',
    cover:
      "/assets/covers/Brief Grammar of the Portuguese Language  by John Casper Branner.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: briefGrammarPortugueseChapters(),
  },
  {
    id: 'shakespeares-sonnets',
    title: "Shakespeare's Sonnets",
    author: 'William Shakespeare',
    category: 'Fiction',
    description:
      'The complete sonnets of Shakespeare—love, time, beauty, and rivalry across 154 poems, presented in sequential groups.',
    cover: "/assets/covers/Shakespeare's Sonnets (version 2) by William Shakespeare.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: shakespearesSonnetsChapters(),
  },
  {
    id: 'emma',
    title: 'Emma',
    author: 'Jane Austen',
    category: 'Romance',
    description:
      'Handsome, clever, and rich, Emma Woodhouse meddles in matchmaking—until her schemes reveal more about her own heart than she expects.',
    cover: "/assets/covers/Emma (version 2) book cover by Jane Austen.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: emmaVersion2Chapters(),
  },
  {
    id: 'the-great-gatsby',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Fiction',
    description:
      'Nick Carraway recounts Jay Gatsby’s glittering pursuit of Daisy Buchanan amid Jazz Age excess, longing, and tragedy on Long Island.',
    cover: '/assets/covers/great gatsby book cover by F. Scott Fitzgerald.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: greatGatsbyChapters(),
  },
  {
    id: 'augustus-caesar',
    title: 'Augustus Caesar and the Organisation of the Empire of Rome',
    author: 'John Benjamin Firth',
    category: 'History',
    description:
      'A historical study of Augustus and the administrative shaping of Rome’s imperial order.',
    cover:
      '/assets/covers/Augustus Caesar and the Organisation of the Empire of Rome book cover by John Benjamin Firth.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: augustusCaesarChapters(),
  },
  {
    id: 'hp-lovecraft',
    title: 'H. P. Lovecraft Stories',
    author: 'H. P. Lovecraft',
    category: 'Fiction',
    description:
      'A collection of early Lovecraft tales—Dagon, The Cats of Ulthar, Herbert West–Reanimator, and other weird nightmares.',
    cover: '/assets/covers/H. P. Lovecraft.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: hpLovecraftChapters(),
  },
  {
    id: 'our-mr-wrenn',
    title: 'Our Mr. Wrenn, the Romantic Adventures of a Gentle Man',
    author: 'Sinclair Lewis',
    category: 'Fiction',
    description:
      'Timid Mr. Wrenn leaves his lonely New York routine for adventure abroad—and returns changed by travel, love, and self-discovery.',
    cover:
      '/assets/covers/Our Mr. Wrenn, the Romantic Adventures of a Gentle Man book cover by Sinclair Lewis.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: ourMrWrennChapters(),
  },
  {
    id: 'moon-metal',
    title: 'The Moon Metal',
    author: 'Garrett P. Serviss',
    category: 'Fiction',
    description:
      'A scientific romance of a mysterious new metal, Dr. Syx’s secrets, and a scheme that reaches as far as the Moon.',
    cover: '/assets/covers/Moon Metal book cover by Garrett P. Serviss.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: moonMetalChapters(),
  },
  {
    id: 'the-idiot',
    title: 'The Idiot (Parts I & II)',
    author: 'Fyodor Dostoyevsky',
    category: 'Fiction',
    description:
      'Prince Myshkin returns to Russian society with childlike honesty—colliding with passion, intrigue, and moral darkness.',
    cover:
      '/assets/covers/Idiot (Part 01 and 02) book cover by Fyodor Dostoyevsky.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: theIdiotChapters(),
  },
  {
    id: 'pride-and-prejudice',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Romance',
    description:
      'Elizabeth Bennet and Mr. Darcy clash through pride and first impressions—until misunderstanding yields to love.',
    cover: '/assets/covers/Pride and Prejudice book cover by Jane Austen.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: prideAndPrejudiceChapters(),
  },
  {
    id: 'return-of-sherlock-holmes',
    title: 'The Return of Sherlock Holmes',
    author: 'Sir Arthur Conan Doyle',
    category: 'Mystery',
    description:
      'Holmes returns from the dead in thirteen classic cases—from The Empty House to The Second Stain.',
    cover:
      '/assets/covers/Return of Sherlock Holmes (version 2 Dramatic Reading) book cover by Sir Arthur Conan Doyle.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: returnOfSherlockHolmesChapters(),
  },
  {
    id: 'lorna-doone',
    title: 'Lorna Doone, a Romance of Exmoor',
    author: 'R. D. Blackmore',
    category: 'Romance',
    description:
      'John Ridd’s love for Lorna Doone unfolds amid outlaw violence, loyalty, and the wild beauty of Exmoor.',
    cover:
      '/assets/covers/Lorna Doone, a Romance of Exmoor book cover by Richard Doddridge Blackmore.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: lornaDooneChapters(),
  },
  {
    id: 'huckleberry-finn',
    title: 'Adventures of Huckleberry Finn',
    author: 'Mark Twain',
    category: 'Adventure',
    description:
      'Huck Finn escapes civilization and rafts down the Mississippi with Jim, confronting freedom, friendship, and the conscience of a nation.',
    cover: '/assets/covers/Adventures of Huckleberry Finn.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: huckleberryFinnChapters(),
  },
  {
    id: 'mansfield-park',
    title: 'Mansfield Park',
    author: 'Jane Austen',
    category: 'Romance',
    description:
      'Fanny Price grows up among wealthier relatives at Mansfield Park, where duty, love, and moral courage are quietly tested.',
    cover: '/assets/covers/Mansfield Park book cover by Jane Austen.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: mansfieldParkChapters(),
  },
  {
    id: 'horror-story-collection-001',
    title: 'Horror Story Collection 001',
    author: 'Various',
    category: 'Fiction',
    description:
      'A chilling anthology including The Beast With Five Fingers, The Mark of the Beast, Nyarlathotep, and other classic horrors.',
    cover: '/assets/covers/Horror Story Collection 001.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: horrorStoryCollection001Chapters(),
  },
  {
    id: 'hamlet',
    title: 'Hamlet',
    author: 'William Shakespeare',
    category: 'Fiction',
    description:
      'Shakespeare’s tragedy of revenge, doubt, and destiny—Prince Hamlet confronts a ghost, a corrupted court, and himself.',
    cover: '/assets/covers/Hamlet book cover by William Shakespeare.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: hamletChapters(),
  },
  {
    id: 'charlie-to-the-rescue',
    title: 'Charlie to the Rescue',
    author: 'R. M. Ballantyne',
    category: 'Adventure',
    description:
      'Shipwreck, outlaws, and western danger—Charlie’s courage and loyalty are tested from sea to the Ranch of Roaring Bull.',
    cover:
      '/assets/covers/Charlie to the Rescue book cover by R. M. Ballantyne.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: charlieToTheRescueChapters(),
  },
  {
    id: 'werewolf-five-pieces',
    title: 'Werewolf — Five Pieces',
    author: 'Various',
    category: 'Fiction',
    description:
      'A werewolf anthology: Elliott O’Donnell, Clemence Housman’s The Were-Wolf, folklore origins, and Saki’s The She-Wolf.',
    cover:
      '/assets/covers/Werewolf -- Five Pieces book cover by Clemence Housman.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: werewolfFivePiecesChapters(),
  },
  {
    id: 'wind-in-the-willows',
    title: 'The Wind in the Willows',
    author: 'Kenneth Grahame',
    category: 'Children',
    description:
      'Mole, Rat, Badger, and Toad share riverside friendship, wild-wood peril, and Toad’s reckless adventures.',
    cover:
      '/assets/covers/Wind in the Willows (version 2) book cover by Kenneth Grahame.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: windInTheWillowsChapters(),
  },
  {
    id: 'kim',
    title: 'Kim',
    author: 'Rudyard Kipling',
    category: 'Adventure',
    description:
      'Kimball O’Hara, a street-wise orphan in India, becomes entangled in the Great Game while seeking his own identity.',
    cover: '/assets/covers/Kim book cover by Rudyard Kipling.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: kimChapters(),
  },
  {
    id: 'carmilla',
    title: 'Carmilla',
    author: 'Joseph Sheridan Le Fanu',
    category: 'Fiction',
    description:
      'A gothic vampire classic—Laura’s friendship with the mysterious Carmilla turns into dread in a lonely Styrian castle.',
    cover:
      '/assets/covers/Carmilla book cover by Joseph Sheridan Le Fanu.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: carmillaChapters(),
  },
  {
    id: 'wuthering-heights',
    title: 'Wuthering Heights',
    author: 'Emily Brontë',
    category: 'Romance',
    description:
      'On the Yorkshire moors, Heathcliff and Catherine’s fierce love curdles into revenge across generations at Wuthering Heights.',
    cover:
      '/assets/covers/Wuthering Heights (Version 2) book cover by Emily Brontë.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: wutheringHeightsChapters(),
  },
  {
    id: 'crime-and-punishment',
    title: 'Crime and Punishment',
    author: 'Fyodor Dostoyevsky',
    category: 'Fiction',
    description:
      'Raskolnikov’s philosophical murder plunges him into guilt, poverty, and the pursuit of redemption in St. Petersburg.',
    cover:
      '/assets/covers/Crime and Punishment book cover by Fyodor Dostoyevsky.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: crimeAndPunishmentChapters(),
  },
  {
    id: 'short-poetry-collection-002',
    title: 'Short Poetry Collection 002',
    author: 'Various',
    category: 'Fiction',
    description:
      'A varied poetry anthology—from Annabel Lee and Jabberwocky to Prufrock, Blake, Yeats, and more.',
    cover: '/assets/covers/Short Poetry Collection 002.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: shortPoetryCollection002Chapters(),
  },
  {
    id: 'robinson-crusoe',
    title: 'Robinson Crusoe',
    author: 'Daniel Defoe',
    category: 'Adventure',
    description:
      'Cast away on a desert island, Crusoe builds a life of survival—and finds companionship with Friday.',
    cover: '/assets/covers/Robinson Crusoe book cover by Daniel Defoe.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: robinsonCrusoeChapters(),
  },
  {
    id: 'journey-to-the-interior',
    title: 'Journey to the Interior of the Earth',
    author: 'Jules Verne',
    category: 'Adventure',
    description:
      'Professor Lidenbrock leads an expedition into a volcanic crater—and discovers a prehistoric world beneath the Earth.',
    cover:
      '/assets/covers/Journey to the Interior of the Earth book cover by Jules Verne.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: journeyToTheInteriorChapters(),
  },
  {
    id: 'twenty-years-after',
    title: 'Twenty Years After',
    author: 'Alexandre Dumas',
    category: 'Adventure',
    description:
      'Two decades after The Three Musketeers, Athos, Porthos, Aramis, and D’Artagnan reunite amid civil war and intrigue.',
    cover:
      '/assets/covers/Twenty Years After book cover by Alexandre Dumas.jpg',
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: twentyYearsAfterChapters(),
  },
  {
    id: 'the-odyssey',
    title: 'The Odyssey',
    author: 'Homer',
    category: 'Adventure',
    description:
      'Odysseus’s long voyage home from Troy—monsters, gods, loyalty, and the reclaiming of Ithaca.',
    cover: "/assets/covers/Odyssey book cover by Samuel Butler.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: odysseyChapters(),
  },
  {
    id: 'adventures-of-sherlock-holmes',
    title: 'The Adventures of Sherlock Holmes',
    author: 'Sir Arthur Conan Doyle',
    category: 'Mystery',
    description:
      'Twelve classic Holmes cases—from A Scandal in Bohemia to The Copper Beeches—with Watson at his side.',
    cover:
      "/assets/covers/Adventures of Sherlock Holmes book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: adventuresOfSherlockHolmesChapters(),
  },
  {
    id: 'mahabharata',
    title: 'The Mahabharata',
    author: 'Vyasa (retold by Romesh C. Dutt)',
    category: 'Spiritual',
    description:
      'A condensed English-verse telling of India’s great epic—tournaments, exile, war, and dharma.',
    cover:
      "/assets/covers/Mahabharata by Vyasa The epic of ancient India condensed into English verse book cover by Romesh C. Dutt.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: mahabharataChapters(),
  },
  {
    id: 'othello',
    title: 'Othello',
    author: 'William Shakespeare',
    category: 'Fiction',
    description:
      'Shakespeare’s tragedy of jealousy—Othello, Desdemona, and Iago’s poisonous intrigue in Venice and Cyprus.',
    cover: "/assets/covers/Othello book cover by William Shakespeare.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: othelloChapters(),
  },
  {
    id: 'the-odd-women',
    title: 'The Odd Women',
    author: 'George Gissing',
    category: 'Fiction',
    description:
      'A Victorian novel of “odd women,” independence, and the struggle for meaningful work and love outside marriage.',
    cover: "/assets/covers/Odd Women book cover by George Gissing.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: oddWomenChapters(),
  },
  {
    id: 'midsummer-nights-dream',
    title: "A Midsummer Night's Dream",
    author: 'William Shakespeare',
    category: 'Fiction',
    description:
      'Love potions, fairy mischief, and rustic comedy collide in Shakespeare’s enchanted Athenian forest.',
    cover:
      "/assets/covers/Midsummer Night's Dream book cover by William Shakespeare.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: midsummerNightsDreamChapters(),
  },
  {
    id: 'bhagavad-gita',
    title: 'The Bhagavad Gita',
    author: 'Unknown',
    category: 'Spiritual',
    description:
      'Krishna’s counsel to Arjuna on duty, devotion, knowledge, and liberation—eighteen chapters of the Gita.',
    cover: "/assets/covers/Bhagavad Gita book cover by Unknown.webp",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: bhagavadGitaChapters(),
  },
  {
    id: 'widdershins',
    title: 'Widdershins',
    author: 'Oliver Onions',
    category: 'Fiction',
    description:
      'A classic weird-fiction collection, including The Beckoning Fair One and other unsettling tales.',
    cover: '/assets/covers/Widdershins book cover by Oliver Onions.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: widdershinsChapters(),
  },
  {
    id: 'game-of-life',
    title: 'The Game of Life and How to Play It',
    author: 'Florence Scovel Shinn',
    category: 'Self Help',
    description:
      'A New Thought classic on prosperity, nonresistance, intuition, affirmations, and living by spiritual law.',
    cover:
      '/assets/covers/Game of Life and How to Play It book cover by Florence Scovel Shinn.jpg',
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: gameOfLifeChapters(),
  },
  {
    id: 'white-nights',
    title: 'White Nights & Other Stories',
    author: 'Fyodor Dostoyevsky',
    category: 'Fiction',
    description:
      'Dostoyevsky short fiction including White Nights, Notes from Underground, A Faint Heart, and more.',
    cover:
      "/assets/covers/White Nights & Other Stories book cover by Fyodor Dostoyevsky.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: whiteNightsChapters(),
  },
  {
    id: 'phantom-of-the-opera',
    title: 'The Phantom of the Opera',
    author: 'Gaston Leroux',
    category: 'Fiction',
    description:
      'Beneath the Paris Opera House, a mysterious “ghost” haunts Christine Daaé—and a dark romance of beauty, obsession, and terror unfolds.',
    cover:
      "/assets/covers/Phantom of the Opera book cover by Gaston Leroux.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: phantomOfTheOperaChapters(),
  },
  {
    id: 'world-english-bible',
    title: 'World English Bible — Selected Psalms',
    author: 'World English Bible',
    category: 'Spiritual',
    description:
      'Selected Psalms from the World English Bible—comfort, praise, and prayer in public-domain English.',
    cover: "/assets/covers/World English Bible.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: worldEnglishBibleChapters(),
  },
  {
    id: 'adventures-of-sherlock-holmes-v2',
    title: 'The Adventures of Sherlock Holmes (Alternate)',
    author: 'Sir Arthur Conan Doyle',
    category: 'Mystery',
    description:
      'An alternate reading of the twelve classic Holmes stories, from A Scandal in Bohemia to The Copper Beeches.',
    cover:
      "/assets/covers/Adventures of Sherlock Holmes (version 3) book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: adventuresOfSherlockHolmesV2Chapters(),
  },
  {
    id: 'homeric-hymns',
    title: "Homeric Hymns, Epigrams, and The Battle of Frogs and Mice",
    author: "Homer",
    category: "Classics",
    description:
      "Ancient Greek hymns to the gods, epigrams, and the comic Battle of Frogs and Mice—early epic in a compact listening set.",
    cover: "/assets/covers/Homeric Hymns, Epigrams, and The Battle of Frogs and Mice book cover by Homer.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: homericHymnsChapters(),
  },
  {
    id: 'diary-of-a-nobody',
    title: "The Diary of a Nobody",
    author: "George & Weedon Grossmith",
    category: "Fiction",
    description:
      "Charles Pooter’s comic suburban diary—a classic of Victorian humor about status, mishaps, and everyday dignity.",
    cover: "/assets/covers/Diary of a Nobody book cover by Weedon Grossmith.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: diaryOfANobodyChapters(),
  },
  {
    id: 'sonnets-from-the-portuguese',
    title: "Sonnets from the Portuguese",
    author: "Elizabeth Barrett Browning",
    category: "Poetry",
    description:
      "Forty-four love sonnets, including “How do I love thee? Let me count the ways”—intimate, passionate, and enduring.",
    cover: "/assets/covers/Sonnets from the Portuguese book cover by Elizabeth Barrett Browning.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: sonnetsFromThePortugueseChapters(),
  },
  {
    id: 'country-beyond',
    title: "The Country Beyond",
    author: "James Oliver Curwood",
    category: "Adventure",
    description:
      "A wilderness romance of the North—pursuit, loyalty, and survival beyond the edge of civilization.",
    cover: "/assets/covers/Country Beyond book cover by James Oliver Curwood.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: countryBeyondChapters(),
  },
  {
    id: 'madame-bovary',
    title: "Madame Bovary",
    author: "Gustave Flaubert",
    category: "Fiction",
    description:
      "Emma Bovary’s restless pursuit of romance and status in provincial France—desire, deception, and a devastating fall.",
    cover: "/assets/covers/Madame Bovary book cover by Gustave Flaubert.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: madameBovaryChapters(),
  },
  {
    id: 'brothers-karamazov',
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoyevsky",
    category: "Fiction",
    description:
      "Faith, doubt, and murder among the Karamazov brothers—Dostoyevsky’s vast novel of conscience and the Russian soul.",
    cover: "/assets/covers/Brothers Karamazov book cover by Fyodor Dostoyevsky.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: brothersKaramazovChapters(),
  },
  {
    id: 'dracula',
    title: "Dracula",
    author: "Bram Stoker",
    category: "Horror",
    description:
      "Journals, letters, and diaries chart Count Dracula’s arrival in England—and the hunt that follows.",
    cover: "/assets/covers/Dracula book cover by Bram Stoker.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: draculaChapters(),
  },
  {
    id: 'ghost-breaker',
    title: "The Ghost Breaker (Dramatic Reading)",
    author: "Paul Dickey",
    category: "Mystery",
    description:
      "A dramatic reading of the ghost-hunting adventure—cast credits, castle intrigue, and mystery on stage.",
    cover: "/assets/covers/Ghost Breaker (Dramatic Reading) book cover by Paul Dickey.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: ghostBreakerChapters(),
  },
  {
    id: 'psychology-of-religion',
    title: "The Psychology of Religion",
    author: "Edwin Diller Starbuck",
    category: "Spiritual",
    description:
      "A pioneering study of conversion, adolescence, and religious growth—drawn from questionnaires and psychological observation.",
    cover: "/assets/covers/Psychology of Religion book cover by Edwin Diller Starbuck.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: psychologyOfReligionChapters(),
  },
  {
    id: 'kybalion',
    title: "The Kybalion",
    author: "The Three Initiates",
    category: "Spiritual",
    description:
      "Hermetic philosophy in seven principles—mentalism, correspondence, vibration, polarity, rhythm, causation, and gender.",
    cover: "/assets/covers/Kybalion book cover by The Three Initiates.JPG",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: kybalionChapters(),
  },
  {
    id: 'three-ghost-stories',
    title: "Three Ghost Stories",
    author: "Charles Dickens",
    category: "Horror",
    description:
      "Three classic Dickens ghost tales: The Signal-Man, The Haunted House, and The Trial for Murder.",
    cover: "/assets/covers/Three Ghost Stories book cover by Charles Dickens.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: threeGhostStoriesChapters(),
  },
  {
    id: 'yoga-sutras-of-patanjali',
    title: "The Yoga Sutras of Patanjali",
    author: "Patanjali",
    category: "Spiritual",
    description:
      "The foundational yoga philosophy—mind, practice, powers, and liberation across four books of sutras.",
    cover: "/assets/covers/Yoga Sutras of Patanjali book cover by Patanjali.JPG",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: yogaSutrasOfPatanjaliChapters(),
  },
  {
    id: 'anatomy-of-the-human-body-part-1',
    title: "Anatomy of the Human Body, Part 1 (Gray's Anatomy)",
    author: "Henry Gray",
    category: "Science",
    description:
      "Embryology and osteology from Gray’s classic anatomy—cells, development, skull, spine, and the bones of the limbs.",
    cover: "/assets/covers/Anatomy of the Human Body, Part 1 (Gray's Anatomy) book cover by Henry Gray.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: anatomyOfTheHumanBodyPart1Chapters(),
  },
  {
    id: 'metamorphosis',
    title: "The Metamorphosis",
    author: "Franz Kafka",
    category: "Fiction",
    description:
      "Gregor Samsa wakes as a monstrous insect—alienation, family duty, and one of modern literature’s starkest nightmares.",
    cover: "/assets/covers/Metamorphosis book cover by Franz Kafka.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: metamorphosisChapters(),
  },
  {
    id: 'odyssey-version-3',
    title: "The Odyssey (Version 3)",
    author: "Homer",
    category: "Classics",
    description:
      "An alternate reading of Homer’s epic—twenty-four books of Odysseus’s voyage home to Ithaca.",
    cover: "/assets/covers/Odyssey (Version 3) book cover by Homer.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: odysseyVersion3Chapters(),
  },
  {
    id: 'black-beauty-version-2',
    title: "Black Beauty (Version 2)",
    author: "Anna Sewell",
    category: "Fiction",
    description:
      "A horse’s life story of kindness and cruelty—an alternate reading of Sewell’s enduring animal classic.",
    cover: "/assets/covers/Black Beauty (version 2) book cover by Anna Sewell.JPG",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: blackBeautyVersion2Chapters(),
  },
  {
    id: 'frankenstein',
    title: "Frankenstein; or, The Modern Prometheus (1818)",
    author: "Mary Wollstonecraft Shelley",
    category: "Horror",
    description:
      "Victor Frankenstein’s creation and its demand for a companion—ambition, isolation, and the birth of science fiction.",
    cover: "/assets/covers/Frankenstein; or The Modern Prometheus (1818) book cover by Mary Wollstonecraft Shelley.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: frankensteinChapters(),
  },
  {
    id: 'henry-v',
    title: "Henry V",
    author: "William Shakespeare",
    category: "Drama",
    description:
      "Shakespeare’s history play of Agincourt—“once more unto the breach”—in five acts.",
    cover: "/assets/covers/Henry V book cover by William Shakespeare.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: henryVChapters(),
  },
  {
    id: 'merton-of-the-movies',
    title: "Merton of the Movies",
    author: "Harry Leon Wilson",
    category: "Fiction",
    description:
      "A small-town clerk chases Hollywood stardom—satire of silent-era fame, westerns, and shattered illusions.",
    cover: "/assets/covers/Merton of the Movies book cover by Harry Leon Wilson.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: mertonOfTheMoviesChapters(),
  },
  {
    id: 'little-princess-version-3',
    title: "A Little Princess (Version 3)",
    author: "Frances Hodgson Burnett",
    category: "Fiction",
    description:
      "Sara Crewe’s fall from boarding-school privilege to attic hardship—and the magic of imagination and kindness.",
    cover: "/assets/covers/Little Princess (Version 3) book cover by Frances Hodgson Burnett.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: littlePrincessVersion3Chapters(),
  },
  {
    id: 'true-to-the-old-flag',
    title: "True to the Old Flag",
    author: "G. A. Henty",
    category: "History",
    description:
      "A Henty adventure of the American Revolution from the Loyalist side—frontier raids, Lexington, and the long war.",
    cover: "/assets/covers/True to the Old Flag book cover by G. A. Henty.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: trueToTheOldFlagChapters(),
  },
  {
    id: 'emma-alternate',
    title: "Emma (Alternate)",
    author: "Jane Austen",
    category: "Romance",
    description:
      "An alternate reading of Austen’s comedy of manners—Emma Woodhouse’s matchmaking, mistakes, and eventual self-knowledge.",
    cover: "/assets/covers/Emma book cover by Jane Austen.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: emmaAlternateChapters(),
  },
  {
    id: 'lost-girl',
    title: "The Lost Girl",
    author: "D. H. Lawrence",
    category: "Fiction",
    description:
      "Alvina Houghton’s escape from provincial England into love, travel, and a new identity—Lawrence’s portrait of a woman finding herself.",
    cover: "/assets/covers/Lost Girl book cover by D. H. Lawrence.2105363.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: lostGirlChapters(),
  },
  {
    id: 'snow-white-and-the-seven-dwarfs',
    title: "Snow White and the Seven Dwarfs",
    author: "Jessie Braham White",
    category: "Drama",
    description:
      "A dramatic telling of the fairy tale—queen, mirror, forest, dwarfs, and a glade where enchantment meets courage.",
    cover: "/assets/covers/Snow White and the Seven Dwarfs book cover by Jessie Braham White.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: snowWhiteAndTheSevenDwarfsChapters(),
  },
  {
    id: 'dream-psychology',
    title: "Dream Psychology",
    author: "Sigmund Freud",
    category: "Science",
    description:
      "Freud’s introduction to dream interpretation—wish fulfillment, disguise, the unconscious, and the mechanism of dreams.",
    cover: "/assets/covers/Dream Psychology book cover by Sigmund Freud.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: dreamPsychologyChapters(),
  },
  {
    id: 'around-the-world-in-eighty-days',
    title: "Around the World in Eighty Days",
    author: "Jules Verne",
    category: "Adventure",
    description:
      "Phileas Fogg’s wager to circle the globe in eighty days—trains, steamships, pursuit, and a race against the clock.",
    cover: "/assets/covers/Around the World in Eighty Day book cover by Jules Verne.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: aroundTheWorldInEightyDaysChapters(),
  },
  {
    id: 'crime-and-punishment-version-2',
    title: "Crime and Punishment (Version 2)",
    author: "Fyodor Dostoyevsky",
    category: "Fiction",
    description:
      "An alternate reading of Raskolnikov’s crime and conscience—guilt, investigation, and the long road to confession.",
    cover: "/assets/covers/Crime and Punishment (version 2) book cover by Fyodor Dostoyevsky.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: crimeAndPunishmentVersion2Chapters(),
  },
  {
    id: 'jane-eyre-version-2',
    title: "Jane Eyre (Version 2)",
    author: "Charlotte Brontë",
    category: "Romance",
    description:
      "An alternate reading of Jane’s journey from Lowood to Thornfield—independence, love, and moral courage.",
    cover: "/assets/covers/Jane Eyre (version 2) book cover by Charlotte Brontë.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: janeEyreVersion2Chapters(),
  },
  {
    id: 'great-gatsby-version-3',
    title: "The Great Gatsby (Version 3)",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    description:
      "An alternate reading of Fitzgerald’s Jazz Age classic—Gatsby’s parties, longing, and the green light across the bay.",
    cover: "/assets/covers/Great Gatsby (Version 3) book cover by F. Scott Fitzgerald.webp",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: greatGatsbyVersion3Chapters(),
  },
  {
    id: 'tale-of-two-cities',
    title: "A Tale of Two Cities",
    author: "Charles Dickens",
    category: "Fiction",
    description:
      "London and Paris in the French Revolution—“It was the best of times, it was the worst of times”—sacrifice, reunion, and redemption.",
    cover: "/assets/covers/Tale of Two Cities book cover by Charles Dickens.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: taleOfTwoCitiesChapters(),
  },
  {
    id: 'holy-koran',
    title: "The Holy Koran",
    author: "Quran",
    category: "Spiritual",
    description:
      "An English-language reading of the Quran—surahs from Al-Fatiha through the closing chapters.",
    cover: "/assets/covers/Holy Koran book cover by Quran.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: holyKoranChapters(),
  },
  {
    id: 'adventures-of-pinocchio',
    title: "The Adventures of Pinocchio",
    author: "Carlo Collodi",
    category: "Fiction",
    description:
      "The wooden puppet’s misadventures—lies, temptation, and the long road toward becoming a real boy.",
    cover: "/assets/covers/Adventures of Pinocchio book cover by Carlo Collodi.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: adventuresOfPinocchioChapters(),
  },
  {
    id: 'candide',
    title: "Candide",
    author: "Voltaire",
    category: "Fiction",
    description:
      "Voltaire’s satirical voyage through optimism’s disasters—war, shipwreck, and the ironic advice to cultivate one’s garden.",
    cover: "/assets/covers/Candide book cover by Voltaire.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: candideChapters(),
  },
  {
    id: 'memoirs-of-sherlock-holmes',
    title: "The Memoirs of Sherlock Holmes",
    author: "Sir Arthur Conan Doyle",
    category: "Mystery",
    description:
      "Eleven Holmes cases including Silver Blaze and The Final Problem—the collection that ends with the Reichenbach Falls.",
    cover: "/assets/covers/Memoirs of Sherlock Holmes book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: memoirsOfSherlockHolmesChapters(),
  },
  {
    id: 'notes-from-the-underground',
    title: "Notes from the Underground",
    author: "Fyodor Dostoyevsky",
    category: "Fiction",
    description:
      "The underground man’s bitter confession—spite, free will, and the dark origins of modern existential fiction.",
    cover: "/assets/covers/Notes from the Underground book cover by Fyodor Dostoyevsky.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: notesFromTheUndergroundChapters(),
  },
  {
    id: 'heart-of-darkness',
    title: "Heart of Darkness",
    author: "Joseph Conrad",
    category: "Fiction",
    description:
      "Marlow’s voyage up the Congo to find Kurtz—imperialism, madness, and the horror at the heart of the jungle.",
    cover: "/assets/covers/Heart of Darkness book cover by Joseph Conrad.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: heartOfDarknessChapters(),
  },
  {
    id: 'meditations',
    title: "Meditations of the Emperor Marcus Aurelius",
    author: "Marcus Aurelius",
    category: "Philosophy",
    description:
      "The Roman emperor’s private Stoic reflections—duty, mortality, and how to live with reason and composure.",
    cover: "/assets/covers/Meditations book cover by Marcus Aurelius.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: meditationsChapters(),
  },
  {
    id: 'adventures-of-tom-sawyer',
    title: "The Adventures of Tom Sawyer",
    author: "Mark Twain",
    category: "Fiction",
    description:
      "Tom Sawyer’s Mississippi boyhood—fence-painting, treasure, and mischief on the river with Huck and Becky.",
    cover: "/assets/covers/Adventures of Tom Sawyer book cover by Mark Twain.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: adventuresOfTomSawyerChapters(),
  },
  {
    id: 'railway-children',
    title: "The Railway Children",
    author: "E. Nesbit",
    category: "Fiction",
    description:
      "Three children by the railway tracks—rescues, secrets, and the hope that father will come home again.",
    cover: "/assets/covers/Railway Children book cover by E. Nesbit.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: railwayChildrenChapters(),
  },
  {
    id: 'mastery',
    title: "Mastery",
    author: "Various",
    category: "Poetry",
    description:
      "A multi-reader Librivox collection of the poem “Mastery”—twenty-one alternate interpretations by different voices.",
    cover: "/assets/covers/Mastery.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: masteryChapters(),
  },
  {
    id: 'northanger-abbey',
    title: "Northanger Abbey",
    author: "Jane Austen",
    category: "Romance",
    description:
      "Catherine Morland’s gothic imagination meets Bath society—and a real abbey that is less sinister than she hopes.",
    cover: "/assets/covers/Northanger Abbey book cover by Jane Austen.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: northangerAbbeyChapters(),
  },
  {
    id: 'mysterious-island',
    title: "The Mysterious Island",
    author: "Jules Verne",
    category: "Adventure",
    description:
      "Castaways build a colony on a remote island—engineering, mystery, and a link to Captain Nemo.",
    cover: "/assets/covers/Mysterious Island book cover by Jules Verne.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: mysteriousIslandChapters(),
  },
  {
    id: 'dark',
    title: "Dark",
    author: "Leonid Nikolayevich Andreyev",
    category: "Fiction",
    description:
      "A dark psychological tale from Andreyev—five sections of intensity and moral unease.",
    cover: "/assets/covers/Dark book cover by Leonid Nikolayevich Andreyev.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: darkAndreyevChapters(),
  },
  {
    id: 'strange-case-of-dr-jekyll-and-mr-hyde',
    title: "Strange Case of Dr. Jekyll and Mr. Hyde",
    author: "Robert Louis Stevenson",
    category: "Horror",
    description:
      "Respectable Jekyll and monstrous Hyde—dual nature, secret chemistry, and a London nightmare.",
    cover: "/assets/covers/Strange Case of Dr. Jekyll and Mr. Hyde book cover by Robert Louis Stevenson.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: strangeCaseOfDrJekyllAndMrHydeChapters(),
  },
  {
    id: 'sinking-of-the-titanic',
    title: "Sinking of the Titanic and Great Sea Disasters",
    author: "Logan Marshall",
    category: "History",
    description:
      "A contemporary account of the Titanic disaster and other great sea tragedies of the age.",
    cover: "/assets/covers/Sinking of the Titanic and Great Sea Disasters book cover by Logan Marshall.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: sinkingOfTheTitanicChapters(),
  },
  {
    id: 'gullivers-travels',
    title: "Gulliver's Travels",
    author: "Jonathan Swift",
    category: "Fiction",
    description:
      "Swift’s satirical voyages—Lilliput, Brobdingnag, Laputa, and the land of the Houyhnhnms.",
    cover: "/assets/covers/Gulliver's Travels book cover by Jonathan Swift.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: gulliversTravelsChapters(),
  },
  {
    id: 'wind-in-the-willows-alternate',
    title: "The Wind in the Willows (Alternate)",
    author: "Kenneth Grahame",
    category: "Fiction",
    description:
      "An alternate reading of Mole, Rat, Badger, and Toad—riverbank friendship and wild-wood adventure.",
    cover: "/assets/covers/Wind in the Willows book cover by Kenneth Grahame.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: windInTheWillowsAlternateChapters(),
  },
  {
    id: 'short-ghost-and-horror-collection-001',
    title: "Short Ghost and Horror Collection 001",
    author: "Various",
    category: "Horror",
    description:
      "Fifteen short ghost and horror pieces—from Poe and Bierce to weird tales of orchids, runes, and snow-women.",
    cover: "/assets/covers/Short Ghost and Horror Collection 001.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: shortGhostAndHorrorCollection001Chapters(),
  },
  {
    id: 'picture-of-dorian-gray',
    title: "The Picture of Dorian Gray",
    author: "Oscar Wilde",
    category: "Fiction",
    description:
      "Beauty without consequence—until the portrait in the attic shows the cost of Dorian’s double life.",
    cover: "/assets/covers/Picture of Dorian Gray book cover by Oscar Wilde.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: pictureOfDorianGrayChapters(),
  },
  {
    id: 'common-sense-version-2',
    title: "Common Sense (Version 2)",
    author: "Thomas Paine",
    category: "History",
    description:
      "Paine’s revolutionary pamphlet arguing for American independence—monarchy, hereditary rule, and a new republic.",
    cover: "/assets/covers/Common Sense (version 2) book cover by Thomas Paine.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: commonSenseVersion2Chapters(),
  },
  {
    id: 'jane-eyre-version-3-dramatic',
    title: "Jane Eyre (Version 3 Dramatic Reading)",
    author: "Charlotte Brontë",
    category: "Romance",
    description:
      "A full-cast dramatic reading of Jane’s story—from Lowood to Thornfield and beyond.",
    cover: "/assets/covers/Jane Eyre (version 3 dramatic reading) book cover by Charlotte Brontë.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: janeEyreVersion3DramaticChapters(),
  },
  {
    id: 'monkeys-paw',
    title: "The Monkey's Paw",
    author: "W. W. Jacobs",
    category: "Horror",
    description:
      "Three wishes from a cursed talisman—and the terrible price of tempting fate.",
    cover: "/assets/covers/Monkey's Paw book cover by W. W. Jacobs.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: monkeysPawChapters(),
  },
  {
    id: 'jew-of-malta',
    title: "The Jew of Malta",
    author: "Christopher Marlowe",
    category: "Drama",
    description:
      "Marlowe’s dark tragedy of Barabas—revenge, politics, and ruthless ambition on Malta.",
    cover: "/assets/covers/Jew of Malta book cover by Christopher Marlowe.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: jewOfMaltaChapters(),
  },
  {
    id: 'white-company',
    title: "The White Company",
    author: "Sir Arthur Conan Doyle",
    category: "Adventure",
    description:
      "Medieval adventure with Sir Nigel and Alleyne—archers, honor, and campaign across France.",
    cover: "/assets/covers/White Company book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: whiteCompanyChapters(),
  },
  {
    id: 'adventures-of-sherlock-holmes-v3',
    title: "The Adventures of Sherlock Holmes (Version 3)",
    author: "Sir Arthur Conan Doyle",
    category: "Mystery",
    description:
      "The twelve classic Holmes stories in two-part readings—from A Scandal in Bohemia to The Copper Beeches.",
    cover: "/assets/covers/Adventures of Sherlock Holmes (version 3) book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: adventuresOfSherlockHolmesV3Chapters(),
  },
  {
    id: 'silver-wedding',
    title: "The Silver Wedding",
    author: "John Godfrey Saxe",
    category: "Poetry",
    description:
      "A multi-reader collection of Saxe’s poem “The Silver Wedding”—fifteen alternate voices.",
    cover: "/assets/covers/Silver Wedding book cover by John Godfrey Saxe.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: silverWeddingChapters(),
  },
  {
    id: 'white-fang',
    title: "White Fang",
    author: "Jack London",
    category: "Adventure",
    description:
      "A wolf-dog’s life in the North—wildness, brutality, and the slow earning of trust and civilization.",
    cover: "/assets/covers/White Fang book cover by Jack London.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: whiteFangChapters(),
  },
  {
    id: 'anne-of-green-gables',
    title: "Anne of Green Gables",
    author: "Lucy Maud Montgomery",
    category: "Fiction",
    description:
      "Spirited orphan Anne Shirley arrives at Green Gables—imagination, mishaps, and belonging on Prince Edward Island.",
    cover: "/assets/covers/Anne of Green Gables book cover by Lucy Maud Montgomery.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: anneOfGreenGablesChapters(),
  },
  {
    id: 'truth-about-the-titanic',
    title: "The Truth about the Titanic",
    author: "Archibald Gracie",
    category: "History",
    description:
      "A survivor’s firsthand account of the Titanic’s last night—iceberg, lifeboats, and struggle in the water.",
    cover: "/assets/covers/Truth about the Titanic book cover by Archibald Gracie.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: truthAboutTheTitanicChapters(),
  },
  {
    id: 'the-american',
    title: "The American",
    author: "Henry James",
    category: "Fiction",
    description:
      "A wealthy American in Paris courts an aristocratic widow—culture clash, intrigue, and Old World secrets.",
    cover: "/assets/covers/American book cover by Henry James.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: theAmericanChapters(),
  },
  {
    id: 'the-awakening',
    title: "The Awakening",
    author: "Kate Chopin",
    category: "Fiction",
    description:
      "Edna Pontellier’s awakening to desire and independence in Creole Louisiana—freedom, art, and the sea.",
    cover: "/assets/covers/Awakening book cover by Kate Chopin.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: theAwakeningChapters(),
  },
  {
    id: 'beyond-good-and-evil',
    title: "Beyond Good and Evil",
    author: "Friedrich Nietzsche",
    category: "Philosophy",
    description:
      "Nietzsche’s critique of traditional morality—free spirits, prejudice of philosophers, and the noble.",
    cover: "/assets/covers/Beyond Good and Evil book cover by Friedrich Nietzsche.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: beyondGoodAndEvilChapters(),
  },
  {
    id: 'picture-of-dorian-gray-version-2',
    title: "The Picture of Dorian Gray (Version 2)",
    author: "Oscar Wilde",
    category: "Fiction",
    description:
      "A complete alternate reading of Wilde’s novel—portrait, pleasure, and the corruption behind beauty.",
    cover: "/assets/covers/Picture of Dorian Gray ( 2 dramatic reading) book cover by Oscar Wilde.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: pictureOfDorianGrayVersion2Chapters(),
  },
  {
    id: 'return-of-sherlock-holmes-dramatic',
    title: "The Return of Sherlock Holmes (Dramatic)",
    author: "Sir Arthur Conan Doyle",
    category: "Mystery",
    description:
      "Holmes returns from the Reichenbach Falls—thirteen cases from The Empty House to The Second Stain.",
    cover: "/assets/covers/Return of Sherlock Holmes (version 2 Dramatic Reading) book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: returnOfSherlockHolmesDramaticChapters(),
  },
  {
    id: 'mother-west-winds-children',
    title: "Mother West Wind's Children",
    author: "Thornton W. Burgess",
    category: "Fiction",
    description:
      "Animal tales of the Green Meadows—why Peter Rabbit’s ears are long, and other Mother West Wind stories.",
    cover: "/assets/covers/Mother West Wind's Children book cover by Thornton W. Burgess.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: motherWestWindsChildrenChapters(),
  },
  {
    id: 'hard-times',
    title: "Hard Times",
    author: "Charles Dickens",
    category: "Fiction",
    description:
      "Facts versus fancy in industrial Coketown—Gradgrind, Bounderby, and the human cost of utilitarianism.",
    cover: "/assets/covers/Hard Times book cover by Charles Dickens.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: hardTimesChapters(),
  },
  {
    id: 'alices-adventures-in-wonderland',
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    category: "Fiction",
    description:
      "Down the rabbit-hole into Wonderland—mad tea parties, the Queen of Hearts, and curiouser and curiouser.",
    cover: "/assets/covers/Alice's Adventures in Wonderland book cover by Lewis Carroll.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: alicesAdventuresInWonderlandChapters(),
  },
  {
    id: 'metal-monster',
    title: "The Metal Monster",
    author: "Abraham Merritt",
    category: "Fiction",
    description:
      "Living metal, Norhala of the lightnings, and a city that thinks—Merritt’s cosmic adventure fantasy.",
    cover: "/assets/covers/Metal Monster book cover by Abraham Merritt.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: metalMonsterChapters(),
  },
  {
    id: 'count-of-monte-cristo-version-3',
    title: "The Count of Monte Cristo (Version 3)",
    author: "Alexandre Dumas",
    category: "Adventure",
    description:
      "An alternate reading of Dumas’s epic of betrayal and revenge—from the Château d’If to Paris.",
    cover: "/assets/covers/Count of Monte Cristo (version 3) book cover by Alexandre Dumas.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: countOfMonteCristoVersion3Chapters(),
  },
  {
    id: 'doings-of-raffles-haw',
    title: "The Doings of Raffles Haw",
    author: "Sir Arthur Conan Doyle",
    category: "Fiction",
    description:
      "A mysterious billionaire’s chemical secret brings riches—and a blight—to a quiet English village.",
    cover: "/assets/covers/Doings of Raffles Haw book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: doingsOfRafflesHawChapters(),
  },
  {
    id: 'moby-dick',
    title: "Moby Dick, or The Whale",
    author: "Herman Melville",
    category: "Adventure",
    description:
      "Ishmael, Ahab, and the white whale—obsession, the sea, and the hunt that becomes a reckoning.",
    cover: "/assets/covers/Moby Dick, or The Whale book cover by Herman Melville.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: mobyDickChapters(),
  },
  {
    id: 'return-of-sherlock-holmes-v3',
    title: "The Return of Sherlock Holmes (Version 3)",
    author: "Sir Arthur Conan Doyle",
    category: "Mystery",
    description:
      "Another reading of Holmes’s return—two-part cases from The Empty House through The Second Stain.",
    cover: "/assets/covers/Return of Sherlock Holmes (3) book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: returnOfSherlockHolmesV3Chapters(),
  },
  {
    id: 'don-quixote-vol-1',
    title: "Don Quixote - Vol. 1",
    author: "Miguel de Cervantes Saavedra",
    category: "Classics",
    description:
      "The knight of the woeful countenance sets out with Sancho Panza—idealism, satire, and comic adventure.",
    cover: "/assets/covers/Don Quixote - Vol. Miguel de Cervantes Saavedra.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: donQuixoteVol1Chapters(),
  },
  {
    id: 'william-walker-atkinson-lessons',
    title: "Lessons in Yogi Philosophy (William Walker Atkinson)",
    author: "William Walker Atkinson",
    category: "Spiritual",
    description:
      "Twenty lessons in yogi philosophy and occult practice—introduction through lessons 19–20.",
    cover: "/assets/covers/William Walker Atkinson.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: williamWalkerAtkinsonLessonsChapters(),
  },
  {
    id: 'wuthering-heights-v2',
    title: "Wuthering Heights (version 2)",
    author: "Emily Brontë",
    category: "Romance",
    description:
      "On the Yorkshire moors, Heathcliff and Catherine’s fierce love curdles into revenge across generations at Wuthering Heights.",
    cover: "/assets/covers/Wuthering Heights book cover by Emily Brontë.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: wutheringHeightsV2Chapters(),
  },
  {
    id: 'oliver-twist',
    title: "Oliver Twist",
    author: "Charles Dickens",
    category: "Classics",
    description:
      "An orphan navigates workhouses, thieves, and London’s underworld in Dickens’s tale of poverty, crime, and compassion.",
    cover: "/assets/covers/Oliver Twist book cover by Charles Dickens.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: oliverTwistChapters(),
  },
  {
    id: 'candide-v2',
    title: "Candide (version 2)",
    author: "Voltaire",
    category: "Classics",
    description:
      "Voltaire’s satirical masterpiece follows Candide through war, disaster, and optimism’s absurdities.",
    cover: "/assets/covers/Candide (version 2) book cover by Voltaire.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: candideV2Chapters(),
  },
  {
    id: 'story-of-my-life-v2',
    title: "The Story of My Life (Version 2)",
    author: "Helen Keller",
    category: "Biography",
    description:
      "Helen Keller’s autobiography of overcoming deafness and blindness with Anne Sullivan’s guidance.",
    cover: "/assets/covers/Story of My Life (Version 2) book cover by Helen Keller.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: storyOfMyLifeV2Chapters(),
  },
  {
    id: 'heidi',
    title: "Heidi",
    author: "Johanna Spyri",
    category: "Children",
    description:
      "Heidi’s Alpine childhood with grandfather, and her longing for the mountains when taken to the city.",
    cover: "/assets/covers/Heidi book cover by Johanna Spyri.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: heidiChapters(),
  },
  {
    id: 'three-men-in-a-boat',
    title: "Three Men in a Boat (To Say Nothing of the Dog)",
    author: "Jerome K. Jerome",
    category: "Humor",
    description:
      "Three friends and a dog take a comic boating holiday up the Thames.",
    cover: "/assets/covers/Three Men in a Boat (To Say Nothing of the Dog) book cover by Jerome K. Jerome.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: threeMenInABoatChapters(),
  },
  {
    id: 'alices-adventures-in-wonderland-v2',
    title: "Alice's Adventures in Wonderland (version 2)",
    author: "Lewis Carroll",
    category: "Children",
    description:
      "Alice tumbles down the rabbit hole into Wonderland’s dreamlike nonsense and adventures.",
    cover: "/assets/covers/(2) book cover by Lewis Carroll.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: alicesAdventuresInWonderlandV2Chapters(),
  },
  {
    id: 'little-women-v4',
    title: "Little Women (version 4)",
    author: "Louisa May Alcott",
    category: "Classics",
    description:
      "The March sisters grow up through love, loss, ambition, and sisterhood in Civil War–era New England.",
    cover: "/assets/covers/Little Women (version 4) book cover by Louisa May Alcott.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: littleWomenV4Chapters(),
  },
  {
    id: 'romeo-and-juliet',
    title: "Romeo and Juliet",
    author: "William Shakespeare",
    category: "Fiction",
    description:
      "Shakespeare’s tragedy of star-crossed lovers from feuding houses in Verona.",
    cover: "/assets/covers/Romeo and Juliet book cover by William Shakespeare.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: romeoAndJulietChapters(),
  },
  {
    id: 'canterville-ghost',
    title: "The Canterville Ghost",
    author: "Oscar Wilde",
    category: "Fiction",
    description:
      "An American family moves into a haunted English manor—and the ghost gets more than he bargained for.",
    cover: "/assets/covers/Canterville Ghost book cover by Oscar Wilde.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: cantervilleGhostChapters(),
  },
  {
    id: 'children-of-odin',
    title: "The Children of Odin",
    author: "Pádraic Colum",
    category: "Mythology",
    description:
      "Norse myths retold—from the gods of Asgard to Ragnarok—for a new generation of listeners.",
    cover: "/assets/covers/Children of Odin book cover by Pádraic Colum.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: childrenOfOdinChapters(),
  },
  {
    id: 'house-to-let',
    title: "A House to Let",
    author: "Charles Dickens et al.",
    category: "Fiction",
    description:
      "A collaborative Christmas tale of mystery and neighbors, written by Dickens and friends.",
    cover: "/assets/covers/House to Let.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: houseToLetChapters(),
  },
  {
    id: 'art-of-war-v3',
    title: "The Art of War (version 3)",
    author: "Sun Tzu",
    category: "Philosophy",
    description:
      "Ancient Chinese strategy on planning, terrain, deception, and the use of spies.",
    cover: "/assets/covers/Art of War (version 3) book cover by Sun Tzu 孙武.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: artOfWarV3Chapters(),
  },
  {
    id: 'charlie-and-his-kitten-topsy',
    title: "Charlie and His Kitten Topsy",
    author: "Helen Hill",
    category: "Children",
    description:
      "Whimsical adventures of Charlie and his kitten Topsy—love, trees, fish, and growing littler.",
    cover: "/assets/covers/Charlie and His Kitten Topsy book cover by Helen Hill.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: charlieAndHisKittenTopsyChapters(),
  },
  {
    id: 'how-to-speak-and-write-correctly',
    title: "How to Speak and Write Correctly",
    author: "Joseph Devlin",
    category: "Education",
    description:
      "A practical guide to speech, grammar, style, letter writing, and clear English.",
    cover: "/assets/covers/How to Speak and Write Correctly book cover by Joseph Devlin.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: howToSpeakAndWriteCorrectlyChapters(),
  },
  {
    id: 'man-who-knew-too-much',
    title: "The Man Who Knew Too Much",
    author: "G. K. Chesterton",
    category: "Mystery",
    description:
      "Horne Fisher solves eight mysteries where knowing too much is both gift and burden.",
    cover: "/assets/covers/Man Who Knew Too Much book cover by G. K. Chesterton.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: manWhoKnewTooMuchChapters(),
  },
  {
    id: 'ulysses',
    title: "Ulysses",
    author: "James Joyce",
    category: "Classics",
    description:
      "A single day in Dublin—Leopold Bloom, Stephen Dedalus, and Molly—in Joyce’s modernist epic.",
    cover: "/assets/covers/Ulysses book cover by James Joyce.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: ulyssesChapters(),
  },
  {
    id: 'daddy-long-legs',
    title: "Daddy-Long-Legs",
    author: "Jean Webster",
    category: "Romance",
    description:
      "Orphan Jerusha Abbott’s letters to her mysterious benefactor—coming of age, college, and unexpected love.",
    cover: "/assets/covers/Daddy-Long-Legs book cover by Jean Webster.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: daddyLongLegsChapters(),
  },
  {
    id: 'tarzan-of-the-apes',
    title: "Tarzan of the Apes",
    author: "Edgar Rice Burroughs",
    category: "Adventure",
    description:
      "Raised by apes in the African jungle, Tarzan discovers his human heritage and the call of civilization.",
    cover: "/assets/covers/Tarzan of the Apes book cover by Edgar Rice Burroughs.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: tarzanOfTheApesChapters(),
  },
  {
    id: 'red-headed-league',
    title: "The Red-Headed League",
    author: "Sir Arthur Conan Doyle",
    category: "Mystery",
    description:
      "Sherlock Holmes unravels a curious job for red-headed men that hides a clever criminal scheme.",
    cover: "/assets/covers/Red Headed League book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: redHeadedLeagueChapters(),
  },
  {
    id: 'meditations-v2',
    title: "Meditations (version 2)",
    author: "Marcus Aurelius",
    category: "Philosophy",
    description:
      "Stoic reflections of the Roman emperor—introduction, philosophy, and twelve books of private counsel.",
    cover: "/assets/covers/Meditations book cover by Marcus Aurelius.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: meditationsV2Chapters(),
  },
  {
    id: 'stoicism',
    title: "Stoicism",
    author: "St. George William Joseph Stock",
    category: "Philosophy",
    description:
      "A concise introduction to Stoic philosophy—logic, ethics, physics, and its place among the Greeks.",
    cover: "/assets/covers/Stoicism book cover by St. George William Joseph Stock.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: stoicismChapters(),
  },
  {
    id: 'great-expectations',
    title: "Great Expectations",
    author: "Charles Dickens",
    category: "Classics",
    description:
      "Pip’s journey from forge to fortune—ambition, guilt, and the true meaning of a gentleman.",
    cover: "/assets/covers/Great Expectations book cover by Charles Dickens.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: greatExpectationsChapters(),
  },
  {
    id: 'empire-of-business',
    title: "The Empire of Business",
    author: "Andrew Carnegie",
    category: "Education",
    description:
      "Carnegie on thrift, labor, capital, wealth, and the road to business success.",
    cover: "/assets/covers/Empire of Business book cover by Andrew Carnegie.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: empireOfBusinessChapters(),
  },
  {
    id: 'art-of-war',
    title: "The Art of War",
    author: "Sun Tzu",
    category: "Philosophy",
    description:
      "Classic Chinese strategy—planning, maneuvering, terrain, and the use of spies.",
    cover: "/assets/covers/Art of War book cover by Sun Tzu 孙武.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: artOfWarChapters(),
  },
  {
    id: 'huckleberry-finn-v2',
    title: "Adventures of Huckleberry Finn (version 2)",
    author: "Mark Twain",
    category: "Adventure",
    description:
      "Huck Finn escapes civilization and rafts down the Mississippi with Jim, confronting freedom and conscience.",
    cover: "/assets/covers/Adventures of Huckleberry Finn.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: huckleberryFinnV2Chapters(),
  },
  {
    id: 'odyssey',
    title: "Odyssey",
    author: "Homer (Samuel Butler translation)",
    category: "Classics",
    description:
      "Homer's epic of Odysseus' long voyage home after the Trojan War, in Samuel Butler's translation.",
    cover: "/assets/covers/Odyssey book cover by Samuel Butler.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: odysseyButlerChapters(),
  },
  {
    id: 'secret-garden-v3',
    title: "The Secret Garden (version 3)",
    author: "Frances Hodgson Burnett",
    category: "Children",
    description:
      "Mary Lennox discovers a hidden garden and transforms herself and those around her.",
    cover: "/assets/covers/Secret Garden (version 3) book cover by Frances Hodgson Burnett.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: secretGardenV3Chapters(),
  },
  {
    id: 'walden',
    title: "Walden",
    author: "Henry David Thoreau",
    category: "Philosophy",
    description:
      "Thoreau's account of simple living at Walden Pond and his reflections on nature and society.",
    cover: "/assets/covers/Walden book cover by Henry David Thoreau.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: waldenChapters(),
  },
  {
    id: 'woman-in-white',
    title: "The Woman in White",
    author: "Wilkie Collins",
    category: "Mystery",
    description:
      "A Victorian sensation novel of identity, deception, and a mysterious woman in white.",
    cover: "/assets/covers/Woman in White book cover by Wilkie Collins.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: womanInWhiteChapters(),
  },
  {
    id: 'adventures-of-sherlock-holmes-v5',
    title: "Adventures of Sherlock Holmes (version 5)",
    author: "Sir Arthur Conan Doyle",
    category: "Mystery",
    description:
      "Twelve classic Sherlock Holmes cases including A Scandal in Bohemia and The Speckled Band.",
    cover: "/assets/covers/Adventures of Sherlock Holmes (version 5) book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: adventuresOfSherlockHolmesV5Chapters(),
  },
  {
    id: 'history-of-england-vol1-ch5',
    title: "History of England, from the Accession of James II - (Volume 1, Chapter 05)",
    author: "Thomas Babington Macaulay",
    category: "History",
    description:
      "Macaulay's history of England, Volume 1, Chapter V on the accession of James II.",
    cover: "/assets/covers/History of England, from the Accession of James II - (Volume 1, Chapter 05) book cover by Thomas Babington Macaulay.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: historyOfEnglandVol1Ch5Chapters(),
  },
  {
    id: 'around-the-world-in-eighty-days-v2',
    title: "Around the World in Eighty Days (version 2)",
    author: "Jules Verne",
    category: "Adventure",
    description:
      "Phileas Fogg wagers he can circle the globe in eighty days in this classic Verne adventure.",
    cover: "/assets/covers/Around the World in Eighty Days (version 2) book cover by Jules Verne.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: aroundTheWorldInEightyDaysV2Chapters(),
  },
  {
    id: 'foolish-dictionary',
    title: "The Foolish Dictionary",
    author: "Charles Wayland Towne",
    category: "Humor",
    description:
      "A humorous dictionary of witty and absurd definitions.",
    cover: "/assets/covers/Foolish Dictionary book cover by Charles Wayland Towne.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: foolishDictionaryChapters(),
  },
  {
    id: 'marvelous-land-of-oz',
    title: "The Marvelous Land of Oz",
    author: "L. Frank Baum",
    category: "Fantasy",
    description:
      "The second Oz book follows Tip and the Scarecrow in adventures across the magical land.",
    cover: "/assets/covers/Marvelous Land of Oz book cover by L. Frank Baum.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: marvelousLandOfOzChapters(),
  },
  {
    id: 'good-wives',
    title: "Good Wives",
    author: "Louisa May Alcott",
    category: "Classics",
    description:
      "The second part of Little Women continues the March sisters' lives into adulthood.",
    cover: "/assets/covers/Good Wives book cover by Louisa May Alcott.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: goodWivesChapters(),
  },
  {
    id: 'etiquette-emily-post',
    title: "Etiquette in Society, in Business, in Politics and at Home",
    author: "Emily Post",
    category: "Non-Fiction",
    description:
      "Emily Post's comprehensive guide to manners and social conduct in early twentieth-century America.",
    cover: "/assets/covers/Etiquette in Society, in Business, in Politics and at Home book cover by Emily Post.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: etiquetteEmilyPostChapters(),
  },
  {
    id: 'secret-garden',
    title: "The Secret Garden",
    author: "Frances Hodgson Burnett",
    category: "Children",
    description:
      "A lonely girl discovers a hidden garden and heals herself and a crippled cousin.",
    cover: "/assets/covers/Secret Garden book cover by Frances Hodgson Burnett.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: secretGardenChapters(),
  },
  {
    id: 'mrs-dalloway-v2',
    title: "Mrs. Dalloway (Version 2)",
    author: "Virginia Woolf",
    category: "Classics",
    description:
      "A day in the life of Clarissa Dalloway in post-war London, told in Woolf's stream-of-consciousness style.",
    cover: "/assets/covers/Mrs. Dalloway (Version 2) book cover by Virginia Woolf.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: mrsDallowayV2Chapters(),
  },
  {
    id: 'jock-of-the-bushveld',
    title: "Jock of the Bushveld",
    author: "Sir James Percy Fitzpatrick",
    category: "Adventure",
    description:
      "The true story of a faithful Staffordshire bull terrier and life in the South African bushveld.",
    cover: "/assets/covers/Jock of the Bushveld book cover by Sir James Percy Fitzpatrick.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: jockOfTheBushveldChapters(),
  },
  {
    id: 'twenty-thousand-leagues',
    title: "Twenty Thousand Leagues Under the Sea",
    author: "Jules Verne",
    category: "Adventure",
    description:
      "Professor Aronnax joins Captain Nemo aboard the submarine Nautilus for undersea adventures.",
    cover: "/assets/covers/Twenty Thousand Leagues Under the Sea book cover by Jules Verne.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: twentyThousandLeaguesChapters(),
  },
  {
    id: 'study-in-scarlet',
    title: "A Study in Scarlet",
    author: "Sir Arthur Conan Doyle",
    category: "Mystery",
    description:
      "The first Sherlock Holmes novel introduces Holmes and Watson and a murder mystery in London and Utah.",
    cover: "/assets/covers/Study in Scarlet book cover by Sir Arthur Conan Doyle.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: studyInScarletChapters(),
  },
  {
    id: 'mother-goose-in-prose',
    title: "Mother Goose in Prose",
    author: "L. Frank Baum",
    category: "Children",
    description:
      "L. Frank Baum retells classic nursery rhymes as prose stories for children.",
    cover: "/assets/covers/Mother Goose in Prose book cover by L. Frank Baum.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: motherGooseInProseChapters(),
  },
  {
    id: 'little-women',
    title: "Little Women",
    author: "Louisa May Alcott",
    category: "Classics",
    description:
      "The lives and loves of the four March sisters during and after the American Civil War.",
    cover: "/assets/covers/Little Women book cover by Louisa May Alcott.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: littleWomenChapters(),
  },
  {
    id: 'happy-prince-and-other-tales-v5',
    title: "The Happy Prince and Other Tales (version 5)",
    author: "Oscar Wilde",
    category: "Short Stories",
    description:
      "Oscar Wilde's fairy tales including The Happy Prince and The Selfish Giant.",
    cover: "/assets/covers/Happy Prince and Other Tales (version 5) book cover by Robert W. ChamberscHappy Prince and Other Tales (version 5).jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: happyPrinceAndOtherTalesV5Chapters(),
  },
  {
    id: 'king-in-yellow-part-1',
    title: "The King in Yellow (part 1)",
    author: "Robert W. Chambers",
    category: "Horror",
    description:
      "Weird fiction stories centered on the forbidden play The King in Yellow.",
    cover: "/assets/covers/King in Yellow (part 1) book cover by Robert W. Chambers.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: kingInYellowPart1Chapters(),
  },
  {
    id: 'peter-pan',
    title: "Peter Pan",
    author: "J. M. Barrie",
    category: "Children",
    description:
      "The boy who never grows up takes Wendy and her brothers to Neverland.",
    cover: "/assets/covers/Peter Pan book cover by J. M. Barrie.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: peterPanChapters(),
  },
  {
    id: 'story-of-my-life',
    title: "The Story of My Life",
    author: "Helen Keller",
    category: "Biography",
    description:
      "Helen Keller's autobiography of overcoming deafness and blindness with Annie Sullivan's help.",
    cover: "/assets/covers/Story of My Life book cover by Helen Keller.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: storyOfMyLifeChapters(),
  },
  {
    id: 'heidi-v2-dramatic',
    title: "Heidi (version 2 dramatic reading)",
    author: "Johanna Spyri",
    category: "Children",
    description:
      "A Swiss orphan girl brings joy to her grandfather and friends in the Alps.",
    cover: "/assets/covers/Heidi (version 2 dramatic reading) book cover by Johanna Spyri.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: heidiV2DramaticChapters(),
  },
  {
    id: 'don-quixote-cawein',
    title: "Don Quixote",
    author: "Madison Cawein",
    category: "Poetry",
    description:
      "Madison Cawein’s poetic tribute to Cervantes’ knight—read in segments by multiple narrators.",
    cover: "/assets/covers/Don Quixote book cover by Madison Cawein.jpg",
    totalDuration: '—',
    featured: false,
    recentlyAdded: true,
    chapters: donQuixoteCaweinChapters(),
  },
  {
    id: 'edgar-allan-poe-poems',
    title: "Edgar Allan Poe Poems",
    author: "Edgar Allan Poe",
    category: "Poetry",
    description:
      "A collection of Poe’s verse—including The Raven, Annabel Lee, The Bells, and more.",
    cover: "/assets/covers/Edgar Allan Poe Poems book cover by Edgar Allan Poe.jpg",
    totalDuration: '—',
    featured: true,
    recentlyAdded: true,
    chapters: edgarAllanPoePoemsChapters(),
  },
]

export function getAudiobookById(id: string): Audiobook | undefined {
  return audiobooks.find((book) => book.id === id)
}

export function getCategories(): string[] {
  return [...new Set(audiobooks.map((book) => book.category))].sort((a, b) =>
    a.localeCompare(b),
  )
}

export function searchAudiobooks(query: string): Audiobook[] {
  const normalized = query.trim().toLowerCase().replace(/\s+/g, ' ')
  if (!normalized) return audiobooks

  return audiobooks.filter((book) => {
    const haystack = [book.title, book.author, book.category]
      .join(' ')
      .toLowerCase()
      .replace(/\s+/g, ' ')
    return haystack.includes(normalized)
  })
}

export function getAudiobooksByCategory(category: string): Audiobook[] {
  const normalized = category.trim().toLowerCase()
  return audiobooks.filter(
    (book) => book.category.toLowerCase() === normalized,
  )
}

export function getFeaturedAudiobooks(): Audiobook[] {
  return audiobooks.filter((book) => book.featured)
}

export function getRecentlyAddedAudiobooks(): Audiobook[] {
  return audiobooks.filter((book) => book.recentlyAdded)
}
