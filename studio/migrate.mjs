import {createClient} from '@sanity/client'
import {readFileSync} from 'fs'
import {resolve} from 'path'

const client = createClient({
  projectId: 'vfai4psn',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_TOKEN,
})

const IMAGES_DIR = resolve(import.meta.dirname, '../files/images')

async function uploadImage(filePath) {
  const fullPath = resolve(IMAGES_DIR, filePath)
  console.log(`  Uploading ${filePath}...`)
  const imageBuffer = readFileSync(fullPath)
  const asset = await client.assets.upload('image', imageBuffer, {
    filename: filePath.split('/').pop(),
  })
  return {
    _type: 'image',
    asset: {_type: 'reference', _ref: asset._id},
  }
}

// ── Site Settings ──

async function migrateSiteSettings() {
  console.log('\n=== Migrating Site Settings ===')

  const headerPhotos = []
  for (const file of ['snap1.jpg', 'snap2.jpg', 'snap3.png', 'snap4.jpg', 'snap5.png']) {
    const img = await uploadImage(file)
    headerPhotos.push({...img, _key: file.replace('.', '_')})
  }

  const paintingsIntro = `Jack Leary began painting a few years after he retired and continued for the rest of his life. He preferred oil on canvas for its effect. He also preferred to work from photographic studies rather than to set up his easel in public locations. He took instruction from various teachers who influenced his style and taught him different techniques. Because he did not date or even sign much of his work and might come back to work from a photograph years after it was taken, it is not always possible to identify when a painting was made. For convenience, these paintings are grouped into the geographical locations where Jack lived or visited: the Schenectady Stockade, Maine seaside, Charlottesville Virginia and Myrtle Beach. There are also two unfinished paintings from York and Altamont.`

  const aboutText = [
    {
      _type: 'block',
      _key: 'obit_header',
      style: 'h3',
      children: [
        {_type: 'span', _key: 'h1', text: 'Times Union Editor Leary Noted for his Fierce Spirit'},
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_byline',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 'b1',
          text: 'By CAROL DEMARE Staff writer. Published March 23, 2011, Albany Times-Union. Reprinted with permission of the Albany Times-Union.',
          marks: ['em'],
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p1',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's1',
          text: 'John "Jack" Leary, a mild-mannered newspaper man with a fierce competitive spirit who rose from copy boy to executive editor of the Times Union, died Saturday at home in Myrtle Beach, S.C. He was 87.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p2',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's2',
          text: 'Up until the last weeks of his life, he continued to participate in his retirement hobbies -- painting and writing. He died of cancer after a brief illness.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p3',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's3',
          text: `Leary, who had a dry sense of humor and oversaw a large staff of reporters and editors, led the paper through turbulent times with the Dan O'Connell Democratic political machine in Albany County. Story after story was written of alleged corruption and wheeling and dealing in Albany City Hall and county government. The newspaper was seen as the enemy by the ward leaders and committee people who worked for O'Connell, and Leary was their nemesis in the 1960s and '70s.`,
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p4',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's4',
          text: 'Born Nov. 10, 1923, in Poughkeepsie, Leary joined the Times Union as a copy boy in the 1940s and worked his way up to reporter, section editor, managing editor and executive editor. He retired at age 55 in 1978 after nearly 35 years and entered a new phase of his life that included traveling, living up and down the Eastern seaboard, and spending a summer on his boat on Lake Champlain with his wife, Mary, a retired schoolteacher.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p5',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's5',
          text: 'The Learys met at the University at Albany where Jack Leary was taking courses while employed at the Times Union. He had attended Ohio State University, Columbia School of Journalism and received a degree from Empire State College in Albany.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p6',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's6',
          text: 'The Learys, who were married for 65 years, raised two sons and two daughters at their home in Altamont. After Leary retired, the couple eventually moved into the Stockade neighborhood of Schenectady.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p7',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's7',
          text: 'He took up painting and had a studio in his home there, his daughter, Bridget Sommerville, said Tuesday.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p8',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's8',
          text: '"He continued to paint up until very recently, and he would paint the places where they lived, in Florida, in Virginia and up and down the East Coast," Sommerville said. "If they vacationed in Maine, he would paint in Maine. He left quite a collection."',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p9',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's9',
          text: 'Her father could have sold his work, "he was that good," his daughter said. The paintings are hanging all over the walls of the Myrtle Beach home, she said.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p10',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's10',
          text: 'More recently, Leary turned to writing and self-published six books on Irish history.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p11',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's11',
          text: '"He never stopped working," Sommerville said. "He went right into taking classes, and then painting and writing books. It was hard to catch him on the telephone because he was always busy with a project."',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p12',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 's12',
          text: 'In addition to his wife and daughter, Leary is survived by another daughter, Sharon Leary of Cleveland; two sons, Sean Leary of Pflugerville, Texas, and Brion Leary of Raleigh, N.C.; nine grandchildren; and two great-grandchildren.',
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'obit_p13',
      style: 'normal',
      children: [{_type: 'span', _key: 's13', text: 'A memorial service is planned for a later date.'}],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'mary_header',
      style: 'h3',
      children: [
        {_type: 'span', _key: 'mh1', text: 'Times Union Obituary for Mary P Leary'},
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'mary_byline',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 'mb1',
          text: 'Published October 10, 2015, Albany Times-Union. Reprinted with permission of the Albany Times-Union.',
          marks: ['em'],
        },
      ],
      markDefs: [],
    },
    {
      _type: 'block',
      _key: 'mary_p1',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 'ms1',
          text: `Leary, Mary P. WINCHESTER, Va. Mary Patricia Leary, 90, of Winchester, died Tuesday, October 6, 2015, in a local nursing home. Mrs. Leary was born May 6, 1925, in Troy, daughter of the late Joseph Feehan and Gertrude Curran Feehan. She was an English teacher. She was a member of many book clubs and was an accomplished poet and short story writer and editor. She loved family gatherings and parties. Her husband, John J. Leary, preceded her in death. Surviving are two daughters, Brigid Sommerville and her husband, William, of Winchester and Sharon Leary and her husband, David Henry, of Cleveland Heights, Ohio; two sons, Sean Leary and his wife, Dana, of Pflugerville, Texas and Brion Leary and his wife, Altha, of Raleigh, N.C.; sister, Sister Marilyn Feehan of Latham; nine grandchildren, Sean Bonney, Erica Garrity, Jennifer O'Connell, Sage Okamoto, Hailey Okamoto, Deirdre Leary, Jacob Leary, Matthew Leary and Marilyn Leary; and eleven great-grandchildren. Services will be private. In lieu of flowers, memorial contributions may be made to Blue Ridge Hospice, 333 W. Cork St., Winchester, VA 22601.`,
        },
      ],
      markDefs: [],
    },
  ]

  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    authorName: 'John J. Leary',
    tagline: 'Stories Based on Irish History',
    siteDescription: 'The writings and paintings of John J Leary',
    headerPhotos,
    aboutText,
    paintingsIntro,
    contactEmail: 'admin@johnjleary.com',
  })
  console.log('Site Settings created.')
}

// ── Books ──

const books = [
  {
    title: "Hitler's Bomb From Hell",
    slug: 'hitlers-bomb-from-hell',
    coverImage: 'books/hitlersBombFromHell.medium.new.jpg',
    amazonUrl:
      'http://www.amazon.com/Hitlers-Bomb-From-Hell-ebook/dp/B003RWSE4W/ref=sr_1_1?ie=UTF8&m=AG56TWVU5XWC2&s=digital-text&qid=1276749956&sr=8-1',
    description: `Following the conclusion of the Spanish Civil War (1936-1939) and as the prospect of another world conflict seems imminent, Colin McMahon, Irish-born American journalist, is dispatched to London. There, as chief European correspondent for World News Service, he covers the outbreak of hostilities between the Western Allies and Nazi Germany.

Meanwhile, his younger brother, Niall, who fought to save the Spanish Second Republic as a member of the International Brigades, is captured and imprisoned by Franco's forces. When an agent for Germany's Military Intelligence offers Niall, an Irish nationalist, the opportunity to leave prison and go to Germany, Niall accepts. There he learns that one of Hitler's scientists is about to construct the world's first nuclear bomb.`,
    order: 1,
  },
  {
    title: 'The First Casualty',
    slug: 'the-first-casualty',
    coverImage: 'books/theFirstCasualty.medium.new.jpg',
    amazonUrl:
      'http://www.amazon.com/First-Casualty-Saga-Spanish-Civil/dp/1432739905/ref=sr_1_7?ie=UTF8&s=books&qid=1273399577&sr=1-7',
    description: `When journalist Colin McMahon travels to Dublin to attend his parents' 40th wedding anniversary, he learns that his employer, World News Service has assigned him to go to Spain to report on the rising political tensions in that country. On the day his plane lands in Madrid, a civil war erupts, pitting the Popular Front government against the nation's military elite. While America and her Western allies remain neutral, Nazi Germany and Fascist Italy come to the aid of the rebels. The Spanish Republic receives the support of the Soviet Union.

McMahon's assignment becomes even more challenging when he discovers that his younger sister, Maureen, who has taken the position of governess with one of Spain's aristocratic families, is in danger. Then he learns that two of his brothers are fighting on opposite sides in the conflict. One is a member of the Irish Blueshirts, a Fascist organization, and the other is a young Communist.`,
    order: 2,
  },
  {
    title: 'Charles Dickens and the Irish Fairy King Plot',
    slug: 'charles-dickens-and-the-irish-fairy-king-plot',
    coverImage: 'books/charlesDickensAndTheIrishFairyKingPlot.medium.new.jpg',
    amazonUrl:
      'http://www.amazon.com/Charles-Dickens-Irish-Fairy-King/dp/1432717375/ref=sr_1_1?ie=UTF8&s=books&qid=1273400304&sr=8-1',
    description: `A young veteran of the American Civil War is recruited by Irish nationalists to train soldiers for another rebellion against English rule. Dylan O'Clery, with his marriage in ruins, accepts the assignment and goes to Ireland, the land of his birth.

In Ireland's rural west, O'Clery discovers that almost everyone still believes in the Fairy World. His best friend becomes involved with a beautiful girl who claims she is a princess. O'Clery meets the girl's father, the Fairy King Bodhb Derg, who lives in a palace below one of the country's majestic lakes. He is seven-feet tall and 3,000 years old.

O'Clery learns that his favorite author, Charles Dickens, is coming to Dublin for a series of readings, and that the Fairy king is plotting with Irish rebels to kidnap the famous author and hold him hostage until the country is free.

Charles Dickens is abducted and becomes a prisoner in King Bodhb Derg's palace. When negotiations to free Dickens fail, Queen Victoria herself comes to Ireland to personally meet with the Fairy monarch.`,
    order: 3,
  },
  {
    title: 'Correspondent X',
    slug: 'correspondent-x',
    coverImage: 'books/correspondentX.medium.new.jpg',
    amazonUrl:
      'http://www.amazon.com/Correspondent-X-John-J-Leary/dp/074144027X/ref=sr_1_1?ie=UTF8&s=books&qid=1273400798&sr=1-1',
    description: `A young American wounded war hero, fresh from the trenches of the Western Front, narrates this story of Ireland's War of Independence (1919-21). Conn O'Farrell journeys to the land of his birth to uncover the circumstances of his older brother's death. He learns that both his brother and his father in America had been engaged in running guns and ammunition for the Republican cause. O'Farrell, a journalist, meets Michael Collins, leader of the insurgency against the British occupation, and under the pseudonym, Correspondent X, covers the guerrilla war for Ireland's freedom.`,
    order: 4,
  },
  {
    title: 'The Claddagh Mission',
    slug: 'the-claddagh-mission',
    coverImage: 'books/theCladdaghMission.medium.new.jpg',
    amazonUrl:
      'http://www.amazon.com/Claddagh-Mission-John-J-Leary/dp/0595345573/ref=sr_1_1?ie=UTF8&s=books&qid=1273400922&sr=1-1',
    description: `Lt. Tommy O'Shaughnessy, recent graduate of a southern military academy, is recruited by the U. S. Office of Strategic Services (OSS) to go to southern Ireland. His mission: thwart any attempt by the Nazis to capture one of the country's ports. If he fails, the Germans will sever Britain's Atlantic lifeline to America and Canada.

In a briefing before heading overseas, Tommy is warned to keep his eyes open for two potential adversaries: The Irish Blueshirts, a Fascist organization, and the Danann Brotherhood and Auxiliary. The DB&A is believed to the political wing of the Faerie World.

Tommy travels to Galway, on Ireland's west coast, where he experiences an extraordinary series of adventures in which he combats Nazi spies, is pursued by a Faerie Princess, meets a priest who practices Druidism on the side, and attends a gigantic Faerie rally at Blarney Castle.

The story reaches its climax atop legendary Dun Aengus, an early Celtic fortress guarding Galway Bay. Can Tommy prevent a German invasion that could knock Britain out of the war? Can he overcome the threat of the Faerie World to restore pagan rule to Ireland?`,
    order: 5,
  },
  {
    title: 'Royal Targets',
    slug: 'royal-targets',
    coverImage: 'books/royalTargets.medium.new.jpg',
    amazonUrl:
      'http://www.amazon.com/Royal-Targets-John-J-Leary/dp/1933265825/ref=sr_1_23?ie=UTF8&s=books&qid=1273627431&sr=8-23',
    description: `On the eve of World War II, England's King George VI and Queen Elizabeth tour the Canadian provinces and then, at the invitation of President Franklin D. Roosevelt, cross the border at Niagara Falls and enter the United States. Their unstated mission is to cement ties between Britain and America at a time when Hitler, the Nazi dictator, is determined to conquer Europe.

The Federal Bureau of Investigation receives intelligence that an assassination attempt will be made on the lives of the royal couple. Suspicion falls on two Irish brothers who have just arrived in New York City. Both have histories as rebels opposed to British rule in Ireland.

A third brother, an Irish-American who is deputy managing editor of an upstate New York newspaper, undertakes the task of discovering who is behind the plot. The story reaches its climax when the royal couple motors to Hyde Park, where they will be the weekend guests at the estate of President and Mrs. Roosevelt. The President has planned an all-American picnic at which the royal couple will be served hot dogs and beer.`,
    order: 6,
  },
  {
    title: 'In Search of Irish Kings',
    slug: 'in-search-of-irish-kings',
    coverImage: 'books/inSearchOfIrishKings.medium.new.jpg',
    amazonUrl:
      'http://www.amazon.com/Search-Irish-Kings-John-Leary/dp/1419627139/ref=sr_1_1?ie=UTF8&s=books&qid=1273401051&sr=1-1',
    description: `An American reporter travels to his native land to track down a family legend that he is heir to the riches left by Ireland's High King Laoghaire. A Tinker storyteller confirms that he is a direct descendant of the country's fifth century ruler.

The newsman embarks on a search for the treasure but finds himself trapped in a time-traveling series of adventures. He is witness to the 1916 Easter rebellion and meets prominent figures of the Irish literary revival. As a staffer for a revolutionary newspaper, he covers the Fenian nationalist movement and accompanies their army when it invades Canada. Then his odyssey involves him in the horrors of the Potato Famine.

The American's journey into Ireland's past next takes him to Clontarf and the victory of the Vikings. Finally, he is at the court of the High King Laoghaire when the monarch summons all his Druids to prevent Saint Patrick from converting the pagan Irish to Christianity.`,
    order: 7,
  },
  {
    title: 'The Irish: Our History',
    slug: 'the-irish-our-history',
    coverImage: 'books/theIrishOurHistory.medium.new.jpg',
    amazonUrl:
      'http://www.amazon.com/Irish-History-John-J-Leary/dp/1587210789/ref=sr_1_1?ie=UTF8&s=books&qid=1273401126&sr=1-1',
    description: `This study of the Irish people traces their roots from ancient times to their exodus to America and other lands after their country was devastated by the mid-nineteenth century Potato Famine. It is a poignant story of a race that once had its own kings, queens, and noble families. The book answers the questions of Irish-Americans who want to know more about their heritage and why they came to America.

When the terrible potato blight struck the island, some one million died of starvation and disease. Another million headed for the port cities where they boarded ships for America and other havens around the world. In America, they first encountered bigotry and discrimination, but the Catholic education system they established enabled them to educate their children for a new life. Many of the Irish entered the professions and politics and in 1960, one of their sons, Sean Mac Gearailt O Cinneide, was elected President of the United States.`,
    order: 8,
  },
]

async function migrateBooks() {
  console.log('\n=== Migrating Books ===')
  for (const book of books) {
    console.log(`Book: ${book.title}`)
    const coverImage = await uploadImage(book.coverImage)
    await client.createOrReplace({
      _id: `book-${book.slug}`,
      _type: 'book',
      title: book.title,
      slug: {_type: 'slug', current: book.slug},
      coverImage,
      description: book.description,
      amazonUrl: book.amazonUrl,
      order: book.order,
    })
  }
  console.log('All books migrated.')
}

// ── Painting Collections ──

const collections = [
  {title: 'Schenectady Stockade', slug: 'schenectady-stockade', order: 1},
  {title: 'Maine Lighthouses', slug: 'maine-lighthouses', order: 2},
  {title: 'Maine Seaside Part 1', slug: 'maine-seaside-1', order: 3},
  {title: 'Maine Seaside Part 2', slug: 'maine-seaside-2', order: 4},
  {title: 'Charlottesville', slug: 'charlottesville', order: 5},
  {title: 'Myrtle Beach', slug: 'myrtle-beach', order: 6},
  {title: 'Still Lifes', slug: 'still-lifes', order: 7},
  {title: 'Other Paintings Part 1', slug: 'other-1', order: 8},
  {title: 'Other Paintings Part 2', slug: 'other-2', order: 9},
]

async function migrateCollections() {
  console.log('\n=== Migrating Painting Collections ===')
  for (const col of collections) {
    console.log(`Collection: ${col.title}`)
    await client.createOrReplace({
      _id: `collection-${col.slug}`,
      _type: 'paintingCollection',
      title: col.title,
      slug: {_type: 'slug', current: col.slug},
      order: col.order,
    })
  }
  console.log('All collections migrated.')
}

// ── Paintings ──

const paintings = [
  // Schenectady Stockade
  {
    image: 'saint-georges-church-stockade-12x16',
    description:
      "St George's Episcopal church. Built in 1759 and used as a barracks for Continental troops during the Revolution.",
    collection: 'schenectady-stockade',
    order: 1,
  },
  {
    image: 'house-schenectady-17x20',
    description:
      'House on the Mohawk River in Schenectady. Light is reflected off the river and plays on the light and shadows of the house. If you look for awhile, you may be able to see this.',
    collection: 'schenectady-stockade',
    order: 2,
  },
  {
    image: 'backyard-view-stockade-24x20',
    description:
      "View from the back of mom and dad's apartment in the Stockade. A neighbor in the top floor of the yellow house used to leave by the fire escape at 3:00 am.",
    collection: 'schenectady-stockade',
    order: 3,
  },
  {
    image: 'flags-street-stockade-18x24',
    description: 'One of the historical markers in the Stockade neighborhood.',
    collection: 'schenectady-stockade',
    order: 4,
  },
  {
    image: 'storefront-stockade-14x18',
    description: 'Storefront, Stockade neighborhood.',
    collection: 'schenectady-stockade',
    order: 5,
  },
  {
    image: 'mohawk-river-walk-stockade-16x20',
    description: 'Mom and dad walking along the Mohawk River.',
    collection: 'schenectady-stockade',
    order: 6,
  },
  {
    image: 'mom-and-dad-walk-schenectady-36x25',
    description:
      'Mom and dad walking in downtown Schenectady. This was a summer painting but mom thought dad made her look too fat so he made it winter and put them in bulky clothing.',
    collection: 'schenectady-stockade',
    order: 7,
  },

  // Maine Lighthouses
  {
    image: 'cape-neddick-lighthouse-maine-28x22',
    description:
      'The Cape Neddick lighthouse is identified by the white fence which follows the contour of the hill',
    collection: 'maine-lighthouses',
    order: 1,
  },
  {
    image: 'portland-head-lighthouse-maine-36x32',
    description:
      'The Portland Head lighthouse is identified by the distinctive white house in the foreground',
    collection: 'maine-lighthouses',
    order: 2,
  },
  {
    image: 'pemaquid-point-lighthouse-maine-16x20',
    description:
      'Each lighthouse painting was intended to solve a particular technical problem. The Pemaquid lighthouse problem was to work on the representation of the rocks along the shore.',
    collection: 'maine-lighthouses',
    order: 3,
  },
  {
    image: 'grindle-point-lighthouse-maine-16x20',
    description:
      'The Grindle Point lighthouse identification may or may not be correct. But few Maine lighthouses are found in village settings. The nearby house, which in real life is connected to the lighthouse, was another clue.',
    collection: 'maine-lighthouses',
    order: 4,
  },

  // Maine Seaside Part 1
  {
    image: 'houses-on-stilts-maine-28x22',
    description: "Shops of Kennebunk, seen from the bay side. One of dad's best paintings.",
    collection: 'maine-seaside-1',
    order: 1,
  },
  {
    image: 'boats-houses-maine-30x26',
    description: 'Boats docked at Kennebunk.',
    collection: 'maine-seaside-1',
    order: 2,
  },
  {
    image: 'sailboats-at-anchor-maine-24x12',
    description: 'Sailboats at anchor.',
    collection: 'maine-seaside-1',
    order: 3,
  },
  {
    image: 'sailboat-houses-on-hill-maine-14x18',
    description: 'Sailboat with houses on a hill.',
    collection: 'maine-seaside-1',
    order: 4,
  },

  // Maine Seaside Part 2
  {
    image: 'house-shore-maine-20x24',
    description: 'House near the shore.',
    collection: 'maine-seaside-2',
    order: 1,
  },
  {
    image: 'house-lobster-traps-maine-14x18',
    description: 'House with lobster traps.',
    collection: 'maine-seaside-2',
    order: 2,
  },
  {
    image: 'boats-at-pier-maine-16x20',
    description: 'Boats at a pier.',
    collection: 'maine-seaside-2',
    order: 3,
  },
  {
    image: 'village-inlet-maine-18x24',
    description: 'Village inlet.',
    collection: 'maine-seaside-2',
    order: 4,
  },
  {
    image: 'cadillac-mountain-20x24',
    description: 'Cadillac Mountain Beach',
    collection: 'maine-seaside-2',
    order: 5,
  },

  // Charlottesville
  {
    image: 'historical-home-charlottesville-22x28',
    description:
      'Historical home in Charlottesville. The instructor did not like the way dad painted the tree on the left, and made him paint it over again',
    collection: 'charlottesville',
    order: 1,
  },
  {
    image: 'wheat-field-virginia-18x24',
    description: 'Virginia byways - wheat field.',
    collection: 'charlottesville',
    order: 2,
  },
  {
    image: 'barn-road-virginia-24x18',
    description: 'Virginia byways - barn. Notice how much the trees have improved.',
    collection: 'charlottesville',
    order: 3,
  },
  {
    image: 'farm-with-house-and-tree-virginia-20x30',
    description: 'Virginia byways - farmhouse with car',
    collection: 'charlottesville',
    order: 4,
  },
  {
    image: 'barn-pond-18x24',
    description: 'Virginia byways - barn with pond',
    collection: 'charlottesville',
    order: 5,
  },

  // Myrtle Beach
  {
    image: 'seashore-myrtle-beach-24x18',
    description: 'Seashore at Myrtle Beach',
    collection: 'myrtle-beach',
    order: 1,
  },
  {
    image: 'catamaran-on-seashore-myrtle-beach-14x18',
    description: 'Seashore with catamaran - Myrtle Beach',
    collection: 'myrtle-beach',
    order: 2,
  },
  {
    image: 'umbrella-seashore-myrtle-beach-18x24',
    description: 'Seashore with umbrella - Myrtle Beach',
    collection: 'myrtle-beach',
    order: 3,
  },
  {
    image: 'beach-cottages-murrells-inlet-24x12',
    description: 'Beach with cottages - Murrells Inlet',
    collection: 'myrtle-beach',
    order: 4,
  },
  {
    image: 'skiff-murrells-inlet-24x30',
    description: 'Skiff on Murrells Inlet',
    collection: 'myrtle-beach',
    order: 5,
  },

  // Still Lifes
  {
    image: 'inglenook-still-life-24x18',
    description:
      'Still life with wine. The task in this painting was to represent bottles and fruit realistically',
    collection: 'still-lifes',
    order: 1,
  },
  {
    image: 'lillies-still-life-20x24',
    description: 'Still life with lillies',
    collection: 'still-lifes',
    order: 2,
  },
  {
    image: 'mums-still-life-18x24',
    description: 'Still life with mums',
    collection: 'still-lifes',
    order: 3,
  },
  {
    image: 'tea-still-life-16x20',
    description:
      'Still life with tea. After the painting was completed, the cat ran across the table and broke every piece except the vase. Mom had wanted to keep all of these pieces, so dad was very apologetic.',
    collection: 'still-lifes',
    order: 4,
  },

  // Other Paintings Part 1
  {
    image: 'serenity-evening-at-champlain-18x12',
    description:
      "This may be dad's best work. Probably a recent work based on a Lake Champlain photo.",
    collection: 'other-1',
    order: 1,
  },
  {
    image: 'monet-Argenteuil-study-16x20',
    description:
      'Dad was never fond of this picture. It is a study based on Monet\'s "Late Afternoon at Argenteuil".',
    collection: 'other-1',
    order: 2,
  },
  {
    image: 'egret-myrtle-beach-16x20',
    description:
      'This is the mystery painting. Is it an egret or some other bird? Was it a classroom exercise or did it originate somewhere else? Dad placed this painting prominently in his home in Myrtle Beach, so he must have liked it.',
    collection: 'other-1',
    order: 3,
  },
  {
    image: 'bridge-with-skiffs-study-18x24',
    description:
      'This may be another study. It does not look like any scene from the places where mom and dad lived.',
    collection: 'other-1',
    order: 4,
  },

  // Other Paintings Part 2
  {
    image: 'portrait-of-dad-by-hodgins-20x16',
    description:
      'This is a portrait of dad by one his teachers. The lesson was, "First find some distinctive features, then the rest of the portrait will follow". For dad, the features were his hat, glasses and beard.',
    collection: 'other-2',
    order: 1,
  },
  {
    image: 'prison-basketball-unfinished-york-24x30',
    description:
      'This unfinished work is the only painting we know came from York PA. Dad rarely sketched scenes in real life, but this was an exception. As it turns out, the guards came out to challenge him for hanging around the prison where the basketball game was being played.',
    collection: 'other-2',
    order: 2,
  },
  {
    image: 'warners-hill-altamont-unfinished-24x18',
    description:
      "This was one of dad's last works. He painted Warner's Hill from memory, as seen from the family home. Anyone who has been in Altamont around Christmas will recognize this scene. This is an unfinished work.",
    collection: 'other-2',
    order: 3,
  },
  {
    image: 'daysailer-inlet-champlain-16x20',
    description:
      'This painting may have been based on a picture, but it looks like it could have come from Lake Champlain.',
    collection: 'other-2',
    order: 4,
  },
  {
    image: 'death-of-jfk-24x36',
    description:
      "The task in this painting was to show emotion on people's faces. Dad chose the assasination of John Kennedy as his subject.",
    collection: 'other-2',
    order: 5,
  },
]

function parseDimensions(imageName) {
  const match = imageName.match(/(\d+x\d+)$/)
  return match ? match[1] : null
}

function parseTitle(imageName) {
  // Remove dimensions suffix and convert dashes to spaces
  return imageName
    .replace(/-\d+x\d+$/, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

async function migratePaintings() {
  console.log('\n=== Migrating Paintings ===')
  for (const p of paintings) {
    const title = parseTitle(p.image)
    const slug = p.image
    const dimensions = parseDimensions(p.image)
    const imageFile = `paintings/${p.image}.S20.png`

    console.log(`Painting: ${title}`)
    const image = await uploadImage(imageFile)

    await client.createOrReplace({
      _id: `painting-${slug}`,
      _type: 'painting',
      title,
      slug: {_type: 'slug', current: slug},
      image,
      description: p.description,
      dimensions,
      collection: {_type: 'reference', _ref: `collection-${p.collection}`},
      order: p.order,
    })
  }
  console.log('All paintings migrated.')
}

// ── Run ──

async function main() {
  console.log('Starting migration...')
  await migrateCollections()
  await migrateBooks()
  await migratePaintings()
  await migrateSiteSettings()
  console.log('\n=== Migration complete! ===')
}

main().catch((err) => {
  console.error('Migration failed:', err)
  process.exit(1)
})
