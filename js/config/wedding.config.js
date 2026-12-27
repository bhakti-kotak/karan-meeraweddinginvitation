/* ==========================================================================
   KARAN & MEERA — WEDDING CONTENT (GROOM'S SIDE · KANANI FAMILY, JUNAGADH)
   --------------------------------------------------------------------------
   EVERYTHING you will want to edit lives in this one file: names, story,
   events, dates, venues, photos, and invitation wording.

   HOW TO EDIT
   • Text:        change the words between the quotes.
   • Photos:      drop the file into the folder shown in `file`, then set
                  `src` to that same path. Empty `src` = elegant placeholder.
   • Confirmed:   dates, times and venues are confirmed (from the family's
                  invitation), so "Add to calendar" is shown. Set
                  `confirmed: false` on an event to mark it "to be confirmed".
   • Hide a block: set `visible: false`.

   ========================================================================== */
window.WEDDING = {
  /* ---------------------------------------------------------------- Site */
  site: {
    title: 'The Wedding of Karan & Meera',
    description:
      'With Shreenathji’s divine krupa, two families come together to celebrate Karan & Meera. Celebrations, invitation, gallery and venues.',
    url: '', // e.g. 'https://karan-meera.vercel.app' — used for sharing
    hashtag: '', // e.g. '#KaranWedsMeera' — leave empty to hide
  },

  couple: {
    groom: {
      name: 'Karan',
      role: 'Chartered Accountant',
      place: 'Dubai',
      about: 'Karan builds his days around numbers and sound judgement as a Chartered Accountant in Dubai. Wherever work takes him, home is his mom and dad, his elder brother and bhabhi, and the values they all share.',
      photo: { src: '', file: 'assets/images/story/karan-family.jpg', alt: 'Karan with his family', ratio: '3/2' },
    },
    bride: {
      name: 'Meera',
      role: 'Physiotherapist',
      place: '', // add her city if you'd like it shown
      about: 'Meera brings patience and quiet strength to her work as a Physiotherapist, helping people get back on their feet. Her heart is with her big joint family: three generations, five siblings and cousins who grew up as one, and never a quiet dinner table.',
      photo: { src: 'assets/images/story/meera-family.jpg', file: 'assets/images/story/meera-family.jpg', alt: 'Meera with her family', ratio: '3/2' },
    },
  },



  /* ------------------------------------------------------------ Blessing */
  blessing: {
    greetingDevanagari: 'जय श्री कृष्ण',
    greetingLatin: 'Jai Shree Krishna',
    line: 'With Shreenathji’s divine krupa, two families come together to celebrate a lifetime of love.',
    closing: 'May Shreenathji’s grace walk with them, always.',
    /* Optional: a Shreenathji image for the opening niche & invitation.
       While `src` is empty the opening shows no frame at all, and the
       invitation card shows a peacock feather. */
    shreenathjiImage: { src: '', file: 'assets/images/shreenathji/shreenathji.jpg', alt: 'Shreenathji' },
  },

  /* --------------------------------------------------------------- Hero */
  hero: {
    eyebrow: 'Together with their families',
    invite: 'invite you to celebrate their wedding',
    dateLabel: '29 January 2027',
    weddingDateConfirmed: true,
    cta: 'Explore the celebrations',
  },

  /* -------------------------------------------------------------- Story */
  story: {
    eyebrow: 'Their story',
    title: ['Two worlds,', 'one beautiful beginning.'],
    intro:
      'Some stories begin by chance. Theirs began with family, with a gentle introduction, a lot of blessings, and the quiet hope that two good people might find a home in each other.',
    // Placeholder copy — written to be warm but non-specific. Make it theirs.
    chapters: [
      {
        title: 'Two different routines',
        text:
          'In Dubai, Karan’s days run on precision: balance sheets, deadlines and a city that never quite slows down. In Meera’s world, the work is gentler but just as exacting: helping people move, heal and feel strong again. Two lives, each with its own rhythm.',
        image: { src: '', file: 'assets/images/story/chapter-1.jpg', alt: 'Story photograph', ratio: '3/4' },
      },
      {
        title: 'One introduction',
        text:
          'Then Rasikmama, the family’s matchmaker and the kindest of middlemen, made the introduction. A first conversation, then another, and somewhere between the two, a feeling that this was easy, that this was right.',
        image: { src: 'assets/images/story/chapter-2.jpg', file: 'assets/images/story/chapter-2.jpg', alt: 'Karan and Meera together', ratio: '3/4' },
      },
      {
        title: 'Two families, one table',
        text:
          'Along the way, two families found something familiar in each other: the same warmth, the same laughter over chai, the same trust in Shreenathji’s grace.',
        image: { src: 'assets/images/story/chapter-3.jpg', file: 'assets/images/story/chapter-3.jpg', alt: 'Karan and Meera seated with both their parents', ratio: '3/2' },
      },
      {
        title: 'The beginning of forever',
        text:
          'What began as an introduction has become a promise. A Chartered Accountant who keeps everything in balance, and a Physiotherapist who knows how to help others stand tall, ready to do both, together.',
        image: { src: 'assets/images/story/chapter-4.jpg', file: 'assets/images/story/chapter-4.jpg', alt: 'Karan and Meera smiling at each other', ratio: '6/5' },
      },
    ],
    pullQuote: 'A little bit of fate, a lot of family, and a lifetime of together.',
  },

  /* ----------------------------------------------------------- The guys
     Karan's friends. For each photo: drop it at the path in `file`, then set
     `src` to that same path. The first is shown large (landscape works best),
     the rest sit in pairs below it. Change `ratio` to match your photo
     ('3/2', '4/3', '1/1', '4/5'). Add or delete lines for more or fewer.
     Set `visible: false` to hide the section.
     ------------------------------------------------------------------- */
  friends: {
    visible: true,
    eyebrow: 'Home away from home',
    title: ['The guys,', 'his other family.'],
    photos: [
      { src: 'assets/images/friends/guys-01.jpg', file: 'assets/images/friends/guys-01.jpg', alt: 'Karan with his friends', ratio: '4/3' }, // the big one
      { src: 'assets/images/friends/guys-02.jpg', file: 'assets/images/friends/guys-02.jpg', alt: 'Karan with his friends', ratio: '14/9' },
      { src: 'assets/images/friends/guys-03.jpg', file: 'assets/images/friends/guys-03.jpg', alt: 'Karan with his friends', ratio: '14/9' },
    ],
    text: [
      'Karan left home for Mumbai with a suitcase, a degree to earn and strict instructions to eat on time. The degree went to plan. The eating on time, less so. But somewhere between the two, he found the guys.',
      'Then came Dubai, and another city to start over in. Through all of it they have been his alarm clock, his weekend plans and the loudest table in every restaurant. He pretends to be embarrassed. He has never once left early.',
      'They have also been the ones who picked up the phone, saved him a plate, and made a festival far from home still feel like a festival. He has spent years away from home. Because of them, he was never really without one.',
    ],
    places: [
      { name: 'Junagadh', note: 'The home he left' },
      { name: 'Mumbai', note: 'The degree, and the guys' },
      { name: 'Dubai', note: 'The job, and home again' },
    ],
    thanks: 'To the guys: thank you for looking after him. Meera takes over from here, but you may stay on as consultants.',
  },

  /* -------------------------------------------------------- Celebrations
     status: 'completed' → shown as memories
     status: 'upcoming'  → shown as invitations
     theme:  'meethi' | 'engagement' | 'pithi' | 'chundri' | 'wedding' | 'placeholder'
     ------------------------------------------------------------------- */
  events: [
    {
      id: 'meethi-jibh',
      status: 'completed',
      theme: 'meethi',
      name: 'Meethi Jibh',
      kicker: 'A sweet first step',
      date: '2026-05-06',   // 6 May 2026
      dateLabel: '',
      venue: '',
      description:
        'The first sweet step: two families, one mithai box and a lot of smiles.',
      photos: [
        { src: 'assets/images/events/meethi-jibh/meethi-jibh-01.jpg', file: 'assets/images/events/meethi-jibh/meethi-jibh-01.jpg', alt: 'Karan and Meera with Karan’s parents at Meethi Jibh', ratio: '3/2', caption: '' },
        { src: 'assets/images/events/meethi-jibh/meethi-jibh-02.jpg', file: 'assets/images/events/meethi-jibh/meethi-jibh-02.jpg', alt: 'Karan and Meera smiling at each other at Meethi Jibh', ratio: '4/5', caption: '' },
        { src: 'assets/images/events/meethi-jibh/meethi-jibh-03.jpg', file: 'assets/images/events/meethi-jibh/meethi-jibh-03.jpg', alt: 'Karan and Meera with his brother and bhabhi at Meethi Jibh', ratio: '15/11', caption: '' },
      ],
      video: { src: '', file: 'assets/video/meethi-jibh.mp4', poster: '' },
    },
    {
      id: 'engagement',
      status: 'completed',
      theme: 'engagement',
      name: 'Engagement',
      kicker: 'A promise, made official',
      date: '2026-05-08',   // 8 May 2026
      dateLabel: '',
      venue: '',
      description:
        'Rings, blessings and the moment it all became real.',
      photos: [
        { src: 'assets/images/events/engagement/engagement-01.jpg', file: 'assets/images/events/engagement/engagement-01.jpg', alt: 'Karan and Meera with the family at their engagement', ratio: '3/2', caption: '' },
        { src: 'assets/images/events/engagement/engagement-02.jpg', file: 'assets/images/events/engagement/engagement-02.jpg', alt: 'Karan and Meera at their engagement', ratio: '4/5', caption: '' },
        { src: 'assets/images/events/engagement/engagement-03.jpg', file: 'assets/images/events/engagement/engagement-03.jpg', alt: 'The two fathers sharing a hug at the engagement', ratio: '1/1', caption: '' },
      ],
      video: { src: '', file: 'assets/video/engagement.mp4', poster: '' },
    },
    {
      id: 'mandvo-pithi',
      status: 'upcoming',
      theme: 'pithi',
      name: 'Mandvo and Pithi',
      kicker: 'Golden hues and happy hearts',
      parts: [{ title: 'Mandvo and Pithi', of: 'Karan' }],
      date: '2027-01-28',
      time: '15:00',
      timeLabel: '3:00 PM onwards',
      confirmed: true,
      venueId: 'amor',
      description:
        'One day, one big celebration. The mandvo goes up with prayers at 3:00 PM, Karan gets his pithi at 5:00 PM with songs and a lot of laughter, and we all sit down to dinner together at 8:00 PM. Please join us with the whole family.',
    },
    {
      id: 'chundadi',
      status: 'upcoming',
      theme: 'chundri',
      name: 'Chundadi',
      kicker: 'A blessing before the pheras',
      parts: [{ title: 'Chundadi', of: 'Karan & Meera' }],
      date: '2027-01-29',
      time: '12:30',
      timeLabel: '12:30 PM',
      confirmed: true,
      venueId: 'amor',
      description:
        'A graceful ritual of blessings and good wishes, and a quiet, beautiful moment before the wedding day unfolds.',
      asPrinted: 'Chundadi: Friday, 29-01-2027, 12:30 pm at Amor Hotel, Junagadh',
    },
    {
      id: 'jaan-prayan',
      status: 'upcoming',
      theme: 'pithi',
      name: 'Jaan Prayan',
      kicker: 'The journey begins',
      parts: [{ title: 'Jaan Prayan', of: 'Karan’s wedding procession' }],
      date: '2027-01-29',
      time: '12:30',
      timeLabel: '12:30 PM',
      confirmed: true,
      venueId: 'amor',
      description:
        'Karan’s wedding procession sets out with music, dhol and the whole family in celebration. The road to the mandap begins here.',
      asPrinted: 'Jaan Prayan: Friday, 29-01-2027, 12:30 pm from Amor Hotel, Junagadh',
    },
    {
      id: 'wedding',
      status: 'upcoming',
      theme: 'wedding',
      name: 'Wedding',
      shortName: 'Hast Melap',
      kicker: 'Hast Melap, the joining of hands',
      parts: [{ title: 'Wedding', of: 'Karan & Meera' }],
      date: '2027-01-29',
      time: '18:30',
      timeLabel: '6:30 PM',
      confirmed: true,
      venueId: 'parvan',
      description:
        'With Shreenathji’s divine krupa, we celebrate a beautiful union of love and families. Join us as Karan and Meera take their pheras and begin forever.',
      asPrinted: 'Hast Melap: Friday, 29-01-2027 (Samvat 2083, Posh Vad 8), 6:30 pm at Parvan Party Plot, Rajkot',
    },
  ],

  /* -------------------------------------------------------------- Venues
     Only details printed on the invitation are used. No coordinates are
     invented. "Get directions" opens Google Maps navigation to name +
     address (+ city). For a precise route, paste the venue's coordinates
     into `destination` (Google Maps → long-press the pin → copy the numbers).
     ------------------------------------------------------------------- */
  venues: {
    amor: {
      name: 'Amor Hotel',
      address: 'Opp. Nyara Petrol Pump, Dolatpara',
      city: 'Junagadh',
      mapsUrl: '',
      destination: '',
      notes: '',
      confirmed: true,
    },
    parvan: {
      name: 'Parvan Party Plot',
      address: 'Ayodhya Chowk, 150 Feet Ring Road, opp. The One World, Bajrangwadi',
      city: 'Rajkot',
      mapsUrl: '',
      destination: '',
      notes: '',
      confirmed: true,
    },
  },

  /* ------------------------------------------------------------ Gallery
     category: couple | meethi-jibh | engagement | family
     size: 'tall' | 'wide' | 'photo' (uncropped 3:2) | 'square' | 'feature' | 'cinema'
     type: 'image' (default) | 'video'
     ------------------------------------------------------------------- */
  gallery: {
    title: 'Moments, kept',
    intro: 'A growing collection of the days that brought us here. Photographs will be added after each celebration.',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'couple', label: 'Karan & Meera' },
      { id: 'meethi-jibh', label: 'Meethi Jibh' },
      { id: 'engagement', label: 'Engagement' },
      { id: 'family', label: 'Family' },
    ],
    items: [
      { category: 'couple', size: 'feature', ratio: '4/3', src: 'assets/images/gallery/couple/couple-01.jpg', file: 'assets/images/gallery/couple/couple-01.jpg', alt: 'Karan twirling Meera on the dance floor', caption: 'Karan & Meera' },
      { category: 'couple', size: 'tall', ratio: '3/4', src: 'assets/images/gallery/couple/couple-02.jpg', file: 'assets/images/gallery/couple/couple-02.jpg', alt: 'Karan and Meera, hands joined and foreheads touching', caption: '' },
      { category: 'meethi-jibh', size: 'tall', ratio: '3/4', src: 'assets/images/gallery/meethi-jibh/meethi-jibh-02.jpg', file: 'assets/images/gallery/meethi-jibh/meethi-jibh-02.jpg', alt: 'Karan and Meera smiling at each other at Meethi Jibh', caption: '' },
      { category: 'engagement', size: 'wide', ratio: '2/1', src: 'assets/images/gallery/engagement/engagement-01.jpg', file: 'assets/images/gallery/engagement/engagement-01.jpg', alt: 'Karan and Meera with his brother and bhabhi', caption: 'Engagement' },
      { category: 'family', size: 'photo', ratio: '3/2', src: 'assets/images/gallery/family/family-01.jpg', file: 'assets/images/gallery/family/family-01.jpg', alt: 'Karan and Meera with Karan’s parents, brother and bhabhi', caption: 'Karan’s family' },
      { category: 'engagement', size: 'photo', ratio: '3/2', src: 'assets/images/gallery/engagement/engagement-02.jpg', file: 'assets/images/gallery/engagement/engagement-02.jpg', alt: 'Meera being helped with her anklet at the engagement', caption: '' },
      { category: 'meethi-jibh', size: 'photo', ratio: '3/2', src: 'assets/images/gallery/meethi-jibh/meethi-jibh-01.jpg', file: 'assets/images/gallery/meethi-jibh/meethi-jibh-01.jpg', alt: 'Karan and Meera smiling at each other beside both their parents', caption: 'Meethi Jibh' },
      { category: 'family', size: 'photo', ratio: '3/2', src: 'assets/images/gallery/family/family-02.jpg', file: 'assets/images/gallery/family/family-02.jpg', alt: 'Karan and Meera with Karan’s parents, brother and bhabhi at Meethi Jibh', caption: '' },
      { category: 'couple', size: 'cinema', src: '', file: 'assets/images/gallery/couple/couple-wide-01.jpg', alt: 'Karan and Meera', caption: '' },
    ],
  },

  /* --------------------------------------------------------- Invitation */
  invitation: {
    sealHint: 'Tap to open the invitation',
    opening: 'With the blessings of Shreenathji and Kuldevi Sindhvi Mataji',
    request: 'request the pleasure of your company at the wedding of',
    message:
      'Your presence is the blessing we hope for most. Come celebrate the rituals, the music, the food and the beginning of forever with us.',
    eventId: 'wedding', // which event's date & venue to print
    families: [
      { label: 'The groom’s family', names: 'Udaybhai & Chetnaben Kanani' },
      { label: 'The bride’s family', names: 'Jayeshbhai & Minaben Kotak' },
    ],
  },

  /* ------------------------------------------------------------- Contact
     The WhatsApp button on the invitation opens a chat with this number
     (country code + number, digits only). */
  contact: {
    whatsapp: '919428777087',
    whatsappLabel: '+91 94287 77087',
    whatsappGreeting: 'Jai Shree Krishna! I have a question about the wedding of Karan & Meera.',
  },

  /* --------------------------------------------------------------- Music
     Background music starts only when a guest first taps the page — browsers do not allow autoplay.
     • `youtube`: the ID of a YouTube video (the part after youtu.be/). Its audio
       plays hidden in the background through YouTube's own embedded player.
       If it cannot load (offline, or the owner disabled embedding), the
       file in `src` is used instead.
     • To use your own track (e.g. a Pushtimarg / Krishna bhajan instrumental
       you have the rights to), put the file in assets/audio/ and set `src` to its path. Give each
       new track a new file name: browsers keep the old one for a year.
     • Leave `src` empty for no music. Nothing else is ever played instead. */
  music: {
    enabled: true,
    youtubeStart: 30, // seconds into the video where the music begins (and where it loops back to)
    youtube: '', // optional: a YouTube video ID instead of a file (needs internet; may not play from a local file) // YouTube video whose audio plays in the background (leave '' to disable)
    src: 'assets/audio/aaj-sajeya-instrumental.mp3', // your own audio file
    startAt: 0, // seconds into the file where the music begins (and loops back to); use 0 to play from the start
    title: 'Aaj Sajeya (instrumental)',
    volume: 0.55,
  },

  /* -------------------------------------------------------------- Footer */
  footer: {
    signoff: 'With love, from both families',
    withLove: {
      title: 'With love',
      names: [
        'Late Trambaklal Mangalji Kanani', 'Late Sarlaben Trambaklal Kanani',
        'Udaybhai Trambaklal Kanani', 'Chetnaben Udaybhai Kanani',
        'Late Rajeshbhai Trambaklal Kanani', 'Dipaben Rajeshbhai Kanani',
        'Jayminbhai Trambaklal Kanani', 'Vaishaliben Jayminbhai Kanani',
        'Parthkumar Udaybhai Kanani', 'Alkaben Parthbhai Kanani',
      ],
    },
    eager: {
      title: 'Eager to greet you',
      names: ['Darshit Rajeshbhai Kanani', 'Harshil Jayminbhai Kanani', 'Trisha Harshkumar Raychura', 'Vishruti Jayminbhai Kanani'],
    },
    contacts: [
      { label: 'Invited by', name: 'Udaybhai & Chetnaben Kanani, A-1/701, Indraprasth Apartment, Jalaram Society, Junagadh', phone: '+91 94287 77087' },
    ],
  },
};
