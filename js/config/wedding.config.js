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
    title: 'Karan & Meera — A Wedding',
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
      about: 'Karan builds his days around numbers and sound judgement — a Chartered Accountant working in Dubai. Wherever work takes him, home is his mom and dad, and the values they gave him.',
      photo: { src: '', file: 'assets/images/story/karan-family.jpg', alt: 'Karan with his mom and dad', ratio: '4/3' },
    },
    bride: {
      name: 'Meera',
      role: 'Physiotherapist',
      place: '', // add her city if you'd like it shown
      about: 'Meera brings patience and quiet strength to her work as a Physiotherapist, helping people get back on their feet. Her heart is with her family — her mom, her dad and her siblings.',
      photo: { src: '', file: 'assets/images/story/meera-family.jpg', alt: 'Meera with her mom, dad and siblings', ratio: '4/3' },
    },
  },



  /* ------------------------------------------------------------ Blessing */
  blessing: {
    greetingDevanagari: 'जय श्री कृष्ण',
    greetingLatin: 'Jai Shree Krishna',
    line: 'With Shreenathji’s divine krupa, two families come together to celebrate a lifetime of love.',
    closing: 'May Shreenathji’s grace walk with them, always.',
    /* Optional: a Shreenathji image for the opening niche & invitation.
       Leave empty to use the lotus & peacock-feather niche artwork. */
    shreenathjiImage: { src: '', file: 'assets/images/shreenathji/shreenathji.png', alt: 'Shreenathji' },
  },

  /* --------------------------------------------------------------- Hero */
  hero: {
    eyebrow: 'Together with their families',
    invite: 'invite you to celebrate their wedding',
    dateLabel: '28 & 29 January 2027',
    weddingDateConfirmed: true,
    cta: 'Explore the celebrations',
  },

  /* -------------------------------------------------------------- Story */
  story: {
    eyebrow: 'Their story',
    title: ['Two worlds,', 'one beautiful beginning.'],
    intro:
      'Some stories begin by chance. Theirs began with family — with a gentle introduction, a lot of blessings, and the quiet hope that two good people might find a home in each other.',
    // Placeholder copy — written to be warm but non-specific. Make it theirs.
    chapters: [
      {
        title: 'Two different routines',
        text:
          'In Dubai, Karan’s days run on precision — balance sheets, deadlines and a city that never quite slows down. In Meera’s world, the work is gentler but just as exacting: helping people move, heal and feel strong again. Two lives, each with its own rhythm.',
        image: { src: '', file: 'assets/images/story/chapter-1.jpg', alt: 'Story photograph', ratio: '3/4' },
      },
      {
        title: 'One introduction',
        text:
          'Then Rasikmama — the family’s matchmaker and the kindest of middlemen — made the introduction. A first conversation, then another — and somewhere between the two, a feeling that this was easy, that this was right.',
        image: { src: '', file: 'assets/images/story/chapter-2.jpg', alt: 'Story photograph', ratio: '4/5' },
      },
      {
        title: 'Two families, one table',
        text:
          'Along the way, two families found something familiar in each other — the same warmth, the same laughter over chai, the same trust in Shreenathji’s grace.',
        image: { src: '', file: 'assets/images/story/chapter-3.jpg', alt: 'Story photograph', ratio: '1/1' },
      },
      {
        title: 'The beginning of forever',
        text:
          'What began as an introduction has become a promise. A Chartered Accountant who keeps everything in balance, and a Physiotherapist who knows how to help others stand tall — ready to do both, together.',
        image: { src: '', file: 'assets/images/story/chapter-4.jpg', alt: 'Story photograph', ratio: '4/5' },
      },
    ],
    pullQuote: 'A little bit of fate, a lot of family, and a lifetime of together.',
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
        'The first sweet step — two families, one mithai box and a lot of smiles.',
      photos: [
        { src: '', file: 'assets/images/events/meethi-jibh/meethi-jibh-01.jpg', alt: 'Meethi Jibh', ratio: '4/5', caption: '' },
        { src: '', file: 'assets/images/events/meethi-jibh/meethi-jibh-02.jpg', alt: 'Meethi Jibh', ratio: '1/1', caption: '' },
        { src: '', file: 'assets/images/events/meethi-jibh/meethi-jibh-03.jpg', alt: 'Meethi Jibh', ratio: '3/4', caption: '' },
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
        { src: '', file: 'assets/images/events/engagement/engagement-01.jpg', alt: 'Engagement', ratio: '3/2', caption: '' },
        { src: '', file: 'assets/images/events/engagement/engagement-02.jpg', alt: 'Engagement', ratio: '4/5', caption: '' },
        { src: '', file: 'assets/images/events/engagement/engagement-03.jpg', alt: 'Engagement', ratio: '4/5', caption: '' },
      ],
      video: { src: '', file: 'assets/video/engagement.mp4', poster: '' },
    },
    {
      id: 'mandap-ropan',
      status: 'upcoming',
      theme: 'pithi',
      name: 'Mandap Ropan',
      kicker: 'The first auspicious step',
      parts: [{ title: 'Mandap Ropan', of: 'Karan & Meera' }],
      date: '2027-01-28',
      time: '15:00',
      timeLabel: '3:00 PM',
      confirmed: true,
      venueId: 'amor',
      description:
        'The sacred mandap is planted with prayers and blessings — the auspicious beginning of the wedding celebrations.',
      asPrinted: 'Mandap Ropan — Thursday, 28-01-2027, 3:00 pm at Amor Hotel, Junagadh',
    },
    {
      id: 'haldi-rasam',
      status: 'upcoming',
      theme: 'pithi',
      name: 'Haldi Rasam',
      kicker: 'Golden hues and happy hearts',
      parts: [{ title: 'Haldi Rasam', of: 'Karan' }],
      date: '2027-01-28',
      time: '17:00',
      timeLabel: '5:00 PM',
      confirmed: true,
      venueId: 'amor',
      description:
        'Turmeric, songs and a lot of laughter — the family gathers to bless Karan with haldi on a bright, joyful evening.',
      asPrinted: 'Haldi Rasam — Thursday, 28-01-2027, 5:00 pm at Amor Hotel, Junagadh',
    },
    {
      id: 'bhojan-samarambh',
      status: 'upcoming',
      theme: 'chundri',
      name: 'Bhojan Samarambh',
      shortName: 'Bhojan Samarambh',
      kicker: 'An evening to feast together',
      parts: [{ title: 'Bhojan Samarambh', of: 'Karan’s wedding' }],
      date: '2027-01-28',
      time: '20:00',
      timeLabel: '8:00 PM',
      confirmed: true,
      venueId: 'amor',
      description:
        'A festive dinner with Karan’s family — good food, warm company and the joy of having everyone together. Please join us with the whole family.',
      asPrinted: 'Bhojan Samarambh (dinner) — Thursday, 28-01-2027, 8:00 pm at Amor Hotel, Junagadh',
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
        'A graceful ritual of blessings and good wishes — a quiet, beautiful moment before the wedding day unfolds.',
      asPrinted: 'Chundadi — Friday, 29-01-2027, 12:30 pm at Amor Hotel, Junagadh',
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
        'Karan’s wedding procession sets out with music, dhol and the whole family in celebration — the road to the mandap begins here.',
      asPrinted: 'Jaan Prayan — Friday, 29-01-2027, 12:30 pm from Amor Hotel, Junagadh',
    },
    {
      id: 'wedding',
      status: 'upcoming',
      theme: 'wedding',
      name: 'Wedding',
      shortName: 'Hast Melap',
      kicker: 'Hast Melap — the joining of hands',
      parts: [{ title: 'Wedding', of: 'Karan & Meera' }],
      date: '2027-01-29',
      time: '18:30',
      timeLabel: '6:30 PM',
      confirmed: true,
      venueId: 'parvan',
      description:
        'With Shreenathji’s divine krupa, we celebrate a beautiful union of love and families. Join us as Karan and Meera take their pheras and begin forever.',
      asPrinted: 'Hast Melap — Friday, 29-01-2027 (Samvat 2083, Posh Vad 8), 6:30 pm at Parvan Party Plot, Rajkot',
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
     category: couple | meethi-jibh | engagement | family | wedding | bts
     size: 'tall' | 'wide' | 'square' | 'feature' | 'cinema' (layout hint)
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
      { id: 'wedding', label: 'Wedding' },
      { id: 'bts', label: 'Behind the scenes' },
    ],
    items: [
      { category: 'couple', size: 'feature', src: '', file: 'assets/images/gallery/couple/couple-01.jpg', alt: 'Karan and Meera', caption: 'Karan & Meera' },
      { category: 'couple', size: 'tall', src: '', file: 'assets/images/gallery/couple/couple-02.jpg', alt: 'Karan and Meera', caption: '' },
      { category: 'meethi-jibh', size: 'square', src: '', file: 'assets/images/gallery/meethi-jibh/meethi-jibh-01.jpg', alt: 'Meethi Jibh', caption: 'Meethi Jibh' },
      { category: 'engagement', size: 'tall', src: '', file: 'assets/images/gallery/engagement/engagement-01.jpg', alt: 'Engagement', caption: 'Engagement' },
      { category: 'family', size: 'wide', src: '', file: 'assets/images/gallery/family/family-01.jpg', alt: 'Family', caption: 'The families' },
      { category: 'bts', size: 'square', src: '', file: 'assets/images/gallery/behind-the-scenes/bts-01.jpg', alt: 'Behind the scenes', caption: '' },
      { category: 'engagement', size: 'square', src: '', file: 'assets/images/gallery/engagement/engagement-02.jpg', alt: 'Engagement', caption: '' },
      { category: 'couple', size: 'cinema', src: '', file: 'assets/images/gallery/couple/couple-wide-01.jpg', alt: 'Karan and Meera', caption: '' },
      { category: 'meethi-jibh', size: 'tall', src: '', file: 'assets/images/gallery/meethi-jibh/meethi-jibh-02.jpg', alt: 'Meethi Jibh', caption: '' },
      { category: 'family', size: 'square', src: '', file: 'assets/images/gallery/family/family-02.jpg', alt: 'Family', caption: '' },
      { category: 'engagement', size: 'wide', type: 'video', src: '', file: 'assets/video/engagement-film.mp4', poster: '', alt: 'Engagement film', caption: 'Engagement film' },
      { category: 'wedding', size: 'tall', src: '', file: 'assets/images/gallery/wedding/wedding-01.jpg', alt: 'Wedding', caption: 'Coming soon' },
      { category: 'bts', size: 'tall', src: '', file: 'assets/images/gallery/behind-the-scenes/bts-02.jpg', alt: 'Behind the scenes', caption: '' },
      { category: 'wedding', size: 'square', src: '', file: 'assets/images/gallery/wedding/wedding-02.jpg', alt: 'Wedding', caption: '' },
    ],
  },

  /* --------------------------------------------------------- Invitation */
  invitation: {
    sealHint: 'Tap to open the invitation',
    opening: 'With the blessings of Shreenathji and Kuldevi Sindhvi Mataji',
    request: 'request the pleasure of your company at the wedding of',
    message:
      'Your presence is the blessing we hope for most. Come celebrate with us — the rituals, the music, the food and the beginning of forever.',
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
     Background music starts only when a guest taps "Enter with music" (or
     the speaker button) — browsers do not allow autoplay.
     • `youtube`: the ID of a YouTube video (the part after youtu.be/). Its audio
       plays hidden in the background through YouTube's own embedded player.
       If it cannot load (offline, or the owner disabled embedding), the
       built-in music below is used instead.
     • To use your own track (e.g. a Pushtimarg / Krishna bhajan instrumental
       you have the rights to), put the file at assets/audio/bhajan.mp3 and set
       `src: 'assets/audio/bhajan.mp3'`.
     • Leave `src` empty to use the built-in soft flute & tanpura (raga Yaman)
       that plays generated live in the browser — no file needed. */
  music: {
    enabled: true,
    youtubeStart: 30, // seconds into the video where the music begins (and where it loops back to)
    youtube: '', // optional: a YouTube video ID instead of a file (needs internet; may not play from a local file) // YouTube video whose audio plays in the background (leave '' to disable)
    src: 'assets/audio/bhajan.mp3', // your own audio file — put it at this path
    startAt: 10, // seconds into the file where the music begins (and loops back to); use 0 to play from the start
    title: 'Krishna bhajan — instrumental',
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
      { label: 'Invited by', name: 'Udaybhai & Chetnaben Kanani — A-1/701, Indraprasth Apartment, Jalaram Society, Junagadh', phone: '+91 94287 77087' },
    ],
  },
};
