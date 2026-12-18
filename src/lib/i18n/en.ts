export type LegalCopy = {
  title: string;
  intro: string;
  sections: Array<{
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    after?: string[];
  }>;
};

export const en = {
  nav: {
    namaz: "Prayers",
    azkaar: "Dhikr",
    tilawat: "Recitation",
    quran: "Quran",
    hifazat: "Self-review",
    read: "Read",
    admin: "Admin",
    menu: "Menu",
    mainAria: "Main navigation",
    closeMenuAria: "Close menu",
  },
  header: {
    greeting: "Assalamu Alaikum",
    menuAria: "Open menu",
    logout: "Logout",
  },
  footer: {
    account: "Account",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
  },
  settings: {
    language: "Language",
    languageHint: "Choose the language used across the app.",
    title: "Account",
    subtitle: "Your details, your data and your account",
    yourDetails: "Your details",
    name: "Name",
    email: "Email",
    memberSince: "Member since",
    loading: "Loading...",
    loadError: "Could not load your details. Please refresh the page.",
    yourData: "Your data",
    yourDataHint: "Download a copy of your prayer, dhikr, recitation and self-review records as a JSON file.",
    downloadData: "Download my data",
    deleteTitle: "Delete account",
    deleteHint: "This permanently deletes your account and every record linked to it. It cannot be undone. You may want to download your data first.",
    deleteConfirmLabel: "Type DELETE to confirm",
    deletePasswordLabel: "Your password",
    deleteButton: "Delete my account",
    deleting: "Deleting...",
    adminNoDelete: "Administrator accounts cannot be deleted from this page.",
    typeDelete: "Type DELETE to confirm",
    passwordRequired: "Please enter your password",
    deleteConfirm: "This permanently deletes your account and all your records. This cannot be undone. Continue?",
    deleted: "Your account has been deleted",
    deleteFail: "Could not delete account",
    deleteFailHint: "Please check your internet connection and try again.",
    emailStatus: "Email status",
    emailVerified: "Verified",
    emailUnverified: "Not verified",
    resendVerification: "Send verification link",
    resendingVerification: "Sending...",
    verificationSent: "Verification email sent",
    verificationSentHint: "Check your inbox and Spam folder.",
    verificationFailed: "Could not send the verification email",
  },
  common: {
    previous: "Previous",
    today: "Today",
    next: "Next",
  },
  dashboard: {
    title: "Analytics",
    subtitle: "Your worship summary",
    todayPrayers: "Today's prayers",
    todayZikr: "Today's dhikr",
    todayTilawat: "Today's recitation",
    todayHifazat: "Today's self-review",
    streak: "Prayer streak",
    kasrat: "bulk",
    days: "days",
    last14Days: "Last 14 days",
    noRecord: "No record",
    quick: {
      prayersTitle: "Record today's prayers",
      prayersSubtitle: "Update your five daily prayers",
      zikrTitle: "Open dhikr",
      zikrSubtitle: "Add today's dhikr",
      tilawatTitle: "Record recitation",
      tilawatSubtitle: "Track Quran recitation and memorized surahs",
      hifazatTitle: "Self-review",
      hifazatSubtitle: "Track protection of eyes, ears, and tongue",
    },
    legend: {
      jamaat: "Masjid mein baa-jamaat",
      infradi: "Individual",
      qaza: "Qaza",
      custom: "Dhikr / recitation / self-review",
      empty: "Empty",
    },
  },
  prayer: {
    title: "Prayer Record",
    subtitle: "Select prayer status and save your record",
    selectedDateLabel: "Selected Date",
    selectDateHint: "Or select specific date:",
    recordedCount: (logged: number, total: number) => `${logged}/${total} recorded`,
    clear: "Clear",
    remove: "Remove",
    customHeading: "Custom Prayers",
    presets: {
      title: "Add a common prayer",
      hint: "One tap adds it to your custom prayers.",
    },
    addCustom: {
      placeholder: "e.g., Salat ul Tawbah, Sunnah, etc.",
      open: "Add custom prayer",
      name: "Name",
      hint: "Hint (optional)",
      add: "Add",
      adding: "Adding...",
      cancel: "Cancel",
      nameRequired: "Please enter a name",
      nameTooShort: "Name must be at least 2 characters",
      added: (name: string) => `${name} added successfully`,
      addFail: "Failed to add item",
      addFailHint: "Please try again.",
    },
    saveButton: {
      saving: "Saving...",
      default: "Save Prayer Record",
    },
    toast: {
      selectOne: "Please select at least one prayer status",
      selectOneHint: "Choose a status for at least one prayer.",
      saved: "Prayer record saved successfully!",
      savedHint: "Your prayer status has been recorded.",
      failed: "Failed to save prayer record",
      failedHint: "Please check your internet connection and try again.",
      clear: "Record cleared",
      clearFail: "Could not clear record",
      clearFailHint: "Please try again.",
      futureDate: "Cannot select future date",
      futureDateHint: "Please select today or a past date.",
      loadFail: "Could not load your prayer record",
      loadFailHint: "Please check your internet connection and refresh the page.",
      removeFail: "Could not remove prayer",
      removeFailHint: "Please try again.",
      removeSuccess: "Prayer removed",
    },
  },
  zikr: {
    eyebrow: "Daily worship",
    title: "Dhikr",
    subtitle: "Record your daily dhikr",
    selectedDateLabel: "Selected Date",
    selectDateHint: "Or select specific date:",
    myAzkaar: "My dhikr",
    addZikrHint: "Add your own dhikr to record alongside the daily dhikr.",
    zikrPlaceholder: "Name of your dhikr",
    addButton: {
      adding: "Adding...",
      default: "Add",
    },
    cancelLabel: "Custom count",
    cancelHint: "How many times?",
    kasratLabel: "Bulk mode",
    kasratHint: "More than 300",
    kasratSaved: "Saved as bulk",
    todayCount: (count: number) => `Today's count: ${count}`,
    saveButton: {
      saving: "Saving...",
      default: "Save all dhikr",
    },
    clear: "Clear",
    remove: "Remove",
    toast: {
      futureDate: "Cannot select future date",
      futureDateHint: "Please select today or a past date.",
      noName: "Please enter a name for your dhikr",
      addSuccess: "Dhikr added",
      loadFail: "Could not load your dhikr",
      loadFailHint: "Please check your internet connection and refresh the page.",
      noToSave: "No dhikr to save",
      noToSaveHint: "Please enter at least one dhikr count.",
      saved: "All dhikr saved successfully!",
      savedHint: (total: number) => `${total} dhikr recorded.`,
      failed: "Failed to save dhikr",
      failedHint: "Please check your internet connection and try again.",
      clearFail: "Could not clear dhikr",
      clearFailHint: "Please try again.",
      clear: "Dhikr record cleared",
      removeFail: "Could not remove dhikr",
      removeFailHint: "Please try again.",
      removeSuccess: "Dhikr removed",
      addFail: "Could not add dhikr",
      addFailHint: "Please try again.",
    },
  },
  tilawat: {
    title: "Recitation",
    subtitle: "Record your Quran recitation and memorized surahs",
  },
  quran: {
    title: "Quran Progress",
    subtitle: "Track which surahs you have recited and memorized",
    overall: "Overall progress",
    ayahsDone: (done: number, total: number) => `${done} of ${total} ayahs`,
    surahsDone: (done: number, total: number) => `${done} of ${total} surahs completed`,
    memorizedCount: (count: number) => `${count} memorized`,
    searchPlaceholder: "Search by surah name or number",
    filterLabel: "Show",
    filters: {
      all: "All surahs",
      notStarted: "Not started",
      inProgress: "In progress",
      completed: "Completed",
      memorized: "Memorized",
    },
    statuses: {
      NOT_STARTED: "Not started",
      IN_PROGRESS: "In progress",
      COMPLETED: "Completed",
    },
    memorized: "Memorized",
    statusLabel: "Status",
    lastAyah: "Reached ayah",
    lastAyahPlaceholder: "e.g. 20",
    resume: {
      title: "Continue where you left off",
      at: (name: string, ayah: number, total: number) => `${name} — ayah ${ayah} of ${total}`,
      noAyah: (name: string) => `${name} — no ayah saved yet`,
      continue: "Continue",
      nextUnread: "Next unread surah",
      go: "Go to surah",
    },
    ayahs: (count: number) => `${count} ayahs`,
    loading: "Loading your progress...",
    noResults: "No surah matches this search",
    retry: "Try again",
    clear: "Clear",
    clearConfirm: (name: string) => `Clear your saved progress for ${name}?`,
    toast: {
      saveFail: "Could not save your progress",
      saveFailHint: "Please check your internet connection and try again.",
      loadFail: "Could not load your Quran progress",
      loadFailHint: "Please check your internet connection and refresh the page.",
      clearFail: "Could not clear this record",
      cleared: "Record cleared",
    },
  },
  hifazat: {
    title: "Self-review",
    subtitle: "Track protection of eyes, ears, and tongue",
  },
  meta: {
    prayers: {
      FAJR: "Fajr",
      DHUHR: "Zuhr",
      ASR: "Asr",
      MAGHRIB: "Maghrib",
      ISHA: "Isha",
      SALAT_TAWBAH: "Salat ul Tawbah",
      JUMMAH: "Jummah",
    },
    statuses: {
      JAMAAT: "Masjid mein baa-jamaat",
      INFRADI: "Individual",
      QAZA: "Qaza",
    },
    statusHints: {
      JAMAAT: "Prayed in the masjid with the jamaat",
      INFRADI: "Prayed alone",
      QAZA: "Its time has passed",
    },
    tilawat: {
      QURAN_2_RUKU: { label: "Quran recitation (2 ruku)", hint: "Recite 2 ruku daily" },
      SURAH_YASEEN: { label: "Surah Yaseen" },
      SURAH_WAQIAH: { label: "Surah Waqiah" },
      SURAH_MULK: { label: "Surah Mulk" },
      SURAH_KAHF: { label: "Surah Kahf" },
    },
    hifazat: {
      NAZAR: { label: "Guarding the eyes", hint: "Avoid looking at non-mahrams" },
      KAAN: { label: "Guarding the ears", hint: "Avoid backbiting and music" },
      ZABAN: { label: "Guarding the tongue", hint: "Avoid lies, backbiting and idle talk" },
    },
  },
  public: {
    notFound: {
      code: "Error 404",
      title: "Page not found",
      body: "The page you are looking for does not exist or may have moved.",
      home: "Go to home page",
      tools: "Browse tools",
    },
    shell: {
      mainAria: "Main",
      footerAria: "Footer",
      homeAria: (site: string) => `${site} home`,
      signIn: "Sign in",
      getStarted: "Get started",
      createAccount: "Create account",
      tools: "Tools",
      guides: "Guides",
      home: "Home",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      lastUpdated: (date: string) => `Last updated: ${date}`,
    },
    home: {
      eyebrow: "Prayers and dhikr tracker",
      title: "Build the habit of worship, one day at a time",
      subtitle:
        "Track your daily salah, dhikr, Quran reading and self-accountability in one place, and watch your consistency grow.",
      createAccount: "Create your account",
      signIn: "Sign in",
      featuresHeading: "Everything you need for your daily amaal",
      features: [
        {
          title: "Salah tracking",
          text: "Mark each of the five daily prayers as jamaat in the masjid, individual, or Qaza, and see your whole day at a glance.",
        },
        {
          title: "Dhikr counter",
          text: "Count your daily adhkar, with a bulk mode for high-volume dhikr.",
        },
        {
          title: "Quran and recitation",
          text: "A daily checklist for recitation, Surah Yaseen, Waqiah, Mulk and the Friday Surah Kahf, with key Surahs to read inside the app.",
        },
        {
          title: "Self-review",
          text: "A daily self-review for guarding your eyes, ears and tongue, with a short reminder for each.",
        },
      ],
      stepsHeading: "How it works",
      steps: [
        { title: "Create your account", text: "Sign up with your email in under a minute." },
        { title: "Mark your day", text: "Record your prayers, dhikr, recitation and self-review as you go." },
        { title: "Review and improve", text: "See where you are consistent and where you can do better." },
      ],
      toolsHeading: "Useful tools, no account needed",
      tasbeehTitle: "Online Tasbeeh Counter",
      tasbeehText: "Count your dhikr with one tap and keep your progress on your device.",
      qazaTitle: "Qaza Prayer Calculator",
      qazaText: "Estimate your missed prayers and plan how to make them up.",
      trackerTitle: "Namaz Tracker Online",
      trackerText: "Record your five prayers, keep a streak and see your whole week at a glance.",
      finalHeading: "Start tracking your amaal today",
      finalText:
        "Small, consistent deeds are beloved to Allah. Make them easy to see and easy to keep.",
      getStarted: "Get started",
      footerTagline: "Track your daily prayers and dhikr",
      copyright: (year: number) => `© ${year} Track Your Amaal`,
    },
    tools: {
      title: "Tools for your daily worship",
      subtitle:
        "Simple tools that work right in your browser. You do not need an account to use them.",
      tasbeehTitle: "Online Tasbeeh Counter",
      tasbeehText:
        "Count your dhikr with one big tap button. Choose a target such as 33 or 100, and your progress stays saved on your device.",
            qazaTitle: "Qaza Prayer Calculator",
      qazaText: "Estimate how many prayers you need to make up, and how long it may take at your own pace.",
      trackerTitle: "Namaz Tracker Online",
      trackerText:
        "Record all five daily prayers, dhikr, Quran recitation and self-review in one free tracker.",
    },
    tasbeeh: {
      title: "Online Tasbeeh Counter",
      subtitle:
        "Tap the big button for every dhikr you recite. Pick a target, and the counter tells you when a round is complete. Works on phones, tablets and computers.",
      howHeading: "How to use the tasbeeh counter",
      steps: [
        "Choose the dhikr you are reciting, or pick Any dhikr.",
        "Set a target such as 33, 99 or 100, or choose No target to count freely.",
        "Tap the large button once for each recitation. On supported phones it vibrates gently.",
        "Use Undo if you tapped by mistake, and Reset to start again.",
      ],
      note: "Your count is stored only in your browser on this device, so it is still there when you come back.",
      sections: [
        {
          heading: "What to recite with a tasbeeh counter",
          bullets: [
            "After every salah: SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times.",
            "Salawat on the Prophet, peace be upon him, which many people recite 100 times a day.",
            "Istighfar, asking Allah for forgiveness, commonly 100 times a day.",
            "Any dhikr your family or teacher recites daily, counted with Any dhikr.",
          ],
        },
        {
          heading: "Why a digital counter helps",
          paragraphs: [
            "A ring or a string of beads is easy to lose, and after a while you start guessing the number. A digital counter shows the exact count, keeps the round and remembers the total when you open the page again.",
            "You can also set a target. When the round is complete the counter tells you, which is useful for sets of 33, 99 or 100.",
          ],
        },
        {
          heading: "Counting dhikr with a target",
          bullets: [
            "33 for the tasbeeh after salah.",
            "99 or 100 for a daily istighfar or salawat routine.",
            "No target if you only want to count freely and stop when you wish.",
            "Undo a wrong tap, or reset the count to start the round again.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is a tasbeeh counter?",
          answer:
            "A tasbeeh counter is a tool that counts how many times you recite a dhikr. This one is digital, so you tap a button instead of moving beads.",
        },
        {
          question: "Is the online tasbeeh counter free?",
          answer:
            "Yes. The counter is free and needs no account. Open the page and start counting.",
        },
        {
          question: "Will my count be lost if I close the page?",
          answer:
            "No. The count is saved in your browser on this device, so it is still there when you come back to the page.",
        },
        {
          question: "Can I count more than one dhikr?",
          answer:
            "Yes. Choose the dhikr from the list before you start, or leave it on Any dhikr and count whatever you are reciting.",
        },
        {
          question: "What does the round counter do?",
          answer:
            "When you reach your target the counter marks the round complete and starts a new one, so you can see how many full rounds of 33 or 100 you have finished.",
        },
        {
          question: "Does it work on a phone?",
          answer:
            "Yes. The counter works on phones, tablets and computers, and the button is large enough to tap with a thumb.",
        },
      ],
    },
    qaza: {
      title: "Qaza Prayer Calculator",
      subtitle:
        "Qaza means making up prayers that were missed. Enter the dates to get an estimate of how many prayers you need to make up, and plan how long it may take at your own pace.",
      howHeading: "How the estimate works",
      bullets: [
        "The calculator counts the days between the date prayer became obligatory for you and the date you started praying regularly.",
        "It removes any days you exclude and any whole days of Qaza you have already made up.",
        "Each remaining day counts as five daily prayers, plus Witr if you include it.",
      ],
      note: "Nothing you enter is sent anywhere. The calculation happens in your browser.",
      sections: [
        {
          heading: "Who owes Qaza prayers",
          paragraphs: [
            "Every fard prayer that passed after prayer became obligatory for you, and was not prayed, stays due. In the Hanafi school Witr is owed as well, because it is treated as a necessary prayer. Missed sunnah prayers are not owed as Qaza.",
          ],
        },
        {
          heading: "How to plan the make-up prayers",
          bullets: [
            "Keep today's five prayers first. Qaza is added on top of them, never instead of them.",
            "Pick a number you can keep every day, for example one day of prayers, and stay with it.",
            "Record the Qaza you have prayed in the namaz tracker, so the number goes down week by week.",
            "If a day slips, continue the next day. Do not restart the whole plan.",
          ],
        },
        {
          heading: "When the estimate will not be exact",
          paragraphs: [
            "The count is only as good as the dates you enter. If you do not remember the exact date, enter a date you are sure about, and ask a scholar how to be safe about the rest.",
            "Some situations, such as long illness, unconsciousness, or bleeding after childbirth, have their own rulings. A calculator cannot settle them. This page gives an estimate to help you plan. It is not a fatwa.",
          ],
        },
      ],
      faqs: [
        {
          question: "How do I know how many Qaza prayers I owe?",
          answer:
            "Count the days from the date prayer became obligatory for you to the date you started praying regularly. Each day counts as five fard prayers, plus Witr in the Hanafi school. The calculator does this subtraction for you.",
        },
        {
          question: "Does Qaza include sunnah prayers?",
          answer:
            "In the Hanafi school only the missed fard prayers and Witr are owed. The sunnah prayers you missed are not made up as Qaza, and the calculator counts fard prayers and Witr only.",
        },
        {
          question: "Can I pray many Qaza prayers in one day?",
          answer:
            "Yes. You may make up as many as you can manage, outside the times when prayer is disliked, such as while the sun is rising, at its highest point, or setting.",
        },
        {
          question: "Can I give fidya instead of praying Qaza?",
          answer:
            "Fidya is for a person who cannot pray at all and has no hope of making the prayers up, for example because of lasting illness. If you can still pray, the prayers stay due. Please ask a scholar about your own case.",
        },
        {
          question: "What if I do not remember the date prayer became obligatory for me?",
          answer:
            "Use the date you are most sure of, such as the year you reached puberty, and enter it as a full date. If you cannot judge, ask a scholar how to choose so that you do not undercount.",
        },
        {
          question: "Does the calculator save my dates?",
          answer:
            "No. Nothing you enter is sent to a server or saved on an account. The estimate is worked out in your browser and disappears when you close the page.",
        },
      ],
    },
    namazTracker: {
      h1: "Namaz Tracker Online: Record All Five Daily Prayers",
      intro:
        "Track Your Amaal is a free namaz tracker that runs in your browser. Mark each of the five prayers as jamaat in the masjid, individual, or qaza, add the extra prayers you keep, and see your day and your last two weeks in one view — no download and no paper chart.",
      ctaPrimary: "Create your free account",
      ctaSecondary: "Open the Qaza calculator",
      note: "Free to use. Works on phones, tablets and computers, in English and Urdu.",
      featuresHeading: "What you can record",
      features: [
        {
          title: "All five daily prayers",
          text: "Fajr, Zuhr, Asr, Maghrib and Isha, each marked as jamaat, individual or qaza, including the prayers you still owe.",
        },
        {
          title: "Extra and custom prayers",
          text: "Add Jummah, Salat ul Tawbah, sunnah or any prayer of your own that you want to keep an eye on.",
        },
        {
          title: "Dhikr, Quran and self-review",
          text: "Count your daily adhkar, tick off recitation and Surah Yaseen, Waqiah, Mulk and Kahf, and keep a short daily self-review.",
        },
        {
          title: "Streak and 14-day history",
          text: "A prayer streak and a two-week view show where you are consistent and where the week slipped.",
        },
      ],
      sections: [
        {
          heading: "How the namaz tracker works",
          bullets: [
            "Create a free account with your email — it takes under a minute.",
            "Mark each prayer as you pray it, or fill in the whole day at night.",
            "Choose a past date to record prayers you missed; future dates are not allowed.",
            "Open Analytics to see today's prayers, your prayer streak and the last 14 days.",
          ],
        },
        {
          heading: "Why an online tracker beats a paper chart",
          paragraphs: [
            "A printed namaz tracker chart has one weakness: it is never with you at the moment you pray. An online tracker sits in the phone already in your pocket, updates the moment you tap, and keeps months of history without printing a new sheet.",
            "It is also honest. If you marked a prayer by mistake, you can correct it, and the record shows the real pattern instead of the tidy version you remember.",
          ],
        },
        {
          heading: "Current prayers and qaza in one record",
          paragraphs: [
            "If prayers were missed, mark them as qaza next to today's prayers instead of keeping a separate notebook that gets lost. The Qaza calculator works out how many prayers are left from your dates and how long they take at your pace, and the guide explains how to plan them without dropping the five daily prayers.",
          ],
        },
        {
          heading: "Free, private and no app to install",
          paragraphs: [
            "The tracker runs in your browser, so there is nothing to download from an app store and nothing to update. Your record belongs to your account and is not shown to anyone else.",
            "You can switch the whole site between English and Urdu, so the tracker, the guides and the tools all read in the language you prefer.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is this namaz tracker free?",
          answer:
            "Yes. Creating an account is free, and the tasbeeh counter and qaza calculator work without an account at all.",
        },
        {
          question: "Do I need to download an app?",
          answer:
            "No. The tracker runs in your browser on a phone, tablet or computer. Open the site, sign in, and your record is there.",
        },
        {
          question: "Can I track qaza prayers as well?",
          answer:
            "Yes. Each prayer can be marked as qaza, and the free Qaza calculator estimates how many prayers are left and how long they take at the pace you choose.",
        },
        {
          question: "Does it show a prayer streak?",
          answer:
            "Yes. Analytics shows your prayer streak together with today's prayers and a 14-day overview, so you can see consistency rather than guess at it.",
        },
        {
          question: "Can I use the tracker in Urdu?",
          answer:
            "Yes. Use the language switch in the header to change the whole site — tracker, tools and guides — to Urdu, or open the /ur pages directly.",
        },
        {
          question: "Can I record prayers for a past date?",
          answer:
            "Yes. Pick any past date to fill in what you prayed, which is useful if you record the day at night. Future dates cannot be selected.",
        },
        {
          question: "Is my prayer record private?",
          answer:
            "Your record is tied to your account and is not published anywhere. Only you can see your prayers, dhikr, recitation and self-review.",
        },
      ],
      cta: {
        heading: "Start your namaz record today",
        text: "Create a free account, mark today's five prayers, and see your streak from the very first day.",
        button: "Create your free account",
      },
    },
    guides: {
      nav: "Guides",
      indexTitle: "Guides for your daily worship",
      indexSubtitle:
        "Practical, step-by-step guides on the things people ask about most: how to make wudu, the niyyah for salah, how many rakats Juma has, making up missed prayers, how long qaza stays due, daily dhikr, staying consistent with salah and keeping a daily self-review.",
      readGuide: "Read the guide",
      faqHeading: "Frequently asked questions",
      relatedHeading: "More guides",
      breadcrumbHome: "Home",
      breadcrumbGuides: "Guides",
      updated: (date: string) => `Last updated: ${date}`,
    },
    read: {
      readNow: "Read Now",
    },
    counter: {
      chooseDhikrAria: "Choose dhikr",
      anyDhikr: "Any dhikr",
      ofTarget: (target: number) => `of ${target}`,
      rounds: (rounds: number) => `Rounds completed: ${rounds}`,
      total: (total: number) => `Total count: ${total}`,
      target: "Target",
      noTarget: "No target",
      undo: "Undo",
      reset: "Reset",
      resetConfirm: "Reset the counter to zero?",
      roundComplete: (round: number) => `Round ${round} complete`,
      countAria: (label: string, shown: number) =>
        `Count one ${label}. Current count ${shown}`,
      savedOnDevice: "Your count is saved on this device only.",
      createAccount: "Create an account",
      savedHint: "to record your daily dhikr and see your progress over time.",
    },
    calculator: {
      startLabel: "Date prayer became obligatory for you",
      endLabel: "Date you started praying regularly",
      excludedLabel: "Days to exclude (optional)",
      excludedHint:
        "Days on which prayer was not obligatory for you, for example during menstruation.",
      madeUpLabel: "Days of Qaza already made up (optional)",
      madeUpHint: "Count whole days, meaning all the prayers of a day.",
      perDayLabel: "Qaza days you can make up each day",
      includeWitr: "Include Witr (as in the Hanafi school)",
      emptyHint: "Choose both dates to see your estimate.",
      errorDates:
        "The date you started praying regularly must be after the date prayer became obligatory for you.",
      estimated: "Estimated Qaza remaining",
      prayersValue: (prayers: number) => `${prayers} prayers`,
      daysAndPerDay: (days: number, perDay: number) => `${days} days · ${perDay} prayers a day`,
      noRemaining: "No Qaza remaining for these dates.",
      plan: (perDay: number, duration: string) =>
        `At ${perDay} days of Qaza each day, this would take about ${duration}.`,
      durationDay: (days: number) => `${days} ${days === 1 ? "day" : "days"}`,
      durationYear: (years: number) => `${years} ${years === 1 ? "year" : "years"}`,
      durationMonth: (months: number) => `${months} ${months === 1 ? "month" : "months"}`,
      witr: "Witr",
      disclaimer:
        "This is only an estimate to help you plan. Rulings differ between schools of thought and depend on your situation, so please ask a qualified scholar about your own case.",
      createAccount: "Create an account",
      disclaimerTail: "to record your daily prayers and Qaza in Track Your Amaal.",
    },
    // Per-language page metadata, so /ur pages show Urdu titles and descriptions
    // in search results and shared links instead of the English ones.
    seo: {
      home: {
        title: "Track Your Amaal – Salah, Dhikr & Quran Habit Tracker",
        description:
          "Track your daily salah (jamaat, individual or qaza), dhikr, Quran reading and self-accountability in one simple tracker. Start in a minute.",
      },
      tools: {
        title: "Tasbeeh Counter and Qaza Calculator – Track Your Amaal",
        description:
          "Simple online tools for your daily worship: a digital tasbeeh counter and a Qaza prayer calculator. No sign-up needed.",
      },
      tasbeeh: {
        title: "Online Tasbeeh Counter (Digital Tasbih) – Track Your Amaal",
        description:
          "A simple digital tasbeeh counter for dhikr. Tap to count, set a target such as 33, 99 or 100, and keep your count saved on your device. No sign-up needed.",
      },
      qaza: {
        title: "Qaza Prayer Calculator – Missed Prayers – Track Your Amaal",
        description:
          "Estimate how many missed prayers you need to make up and how long it may take. A simple Qaza namaz calculator that works in your browser. No sign-up needed.",
      },
      tracker: {
        title: "Namaz Tracker Online – Free Salah Tracker for 5 Daily Prayers – Track Your Amaal",
        description:
          "A free online namaz tracker for all five daily prayers: mark jamaat, individual or qaza, keep a prayer streak and track dhikr, Quran and self-review in one place.",
      },
      guides: {
        title: "Guides for Daily Worship – Track Your Amaal",
        description:
          "Practical guides on making up missed prayers, how long qaza stays due, the niyyah for salah, daily dhikr, praying consistently and daily self-review, in English and Urdu.",
      },
      privacy: {
        title: "Privacy Policy – Track Your Amaal",
        description:
          "How Track Your Amaal collects, uses and protects your information, and the choices you have.",
      },
      terms: {
        title: "Terms of Use – Track Your Amaal",
        description: "The terms that apply when you use Track Your Amaal.",
      },
    },
  },
  privacy: {
    title: "Privacy Policy",
    intro:
      "This Privacy Policy explains what information {site} collects, how it is used and the choices you have. By creating an account you agree to the practices described here.",
    sections: [
      {
        heading: "1. Information we collect",
        bullets: [
          "Account information: your name, email address and password. Your password is stored only as a secure one-way hash, so we cannot read it.",
          "Worship records: the information you enter into the app, such as prayer status (jamaat in the masjid, individual or Qaza), dhikr counts, recitation and self-review checklists, and any custom items you create, together with the dates they relate to.",
          "Technical information: a session cookie that keeps you signed in, basic server logs (for example request times and error messages) that we use to keep the service running, and privacy-focused page-view statistics provided by our hosting platform.",
        ],
      },
      {
        heading: "2. How we use your information",
        bullets: [
          "To provide the app, store your records and show your summaries.",
          "To send you a password reset email when you request one.",
          "To protect the service, prevent abuse and fix errors.",
        ],
        paragraphs: [
          "{site} does not show advertisements and does not sell or rent your personal information.",
        ],
      },
      {
        heading: "3. Who can see your records",
        paragraphs: [
          "Your records are linked to your account and are not visible to other users. The administrators of {site} can view user accounts and worship records through an administration area, in order to support users and to run the service.",
        ],
      },
      {
        heading: "4. Service providers",
        paragraphs: ["We use the following providers to run the service:"],
        bullets: [
          "Vercel, for hosting the website and application.",
          "Neon, for the database. Your data is stored on servers located in the United States.",
          "Google Gmail, for sending password reset emails. Your email address and the reset link pass through this service.",
          "Upstash, for short-lived security counters (stored as anonymous hashes) that limit repeated login and sign-up attempts.",
        ],
        after: ["These providers process information only to provide their services to us."],
      },
      {
        heading: "5. Cookies",
        paragraphs: [
          "We use one essential cookie to keep you signed in. We do not use advertising cookies or cross-site tracking.",
        ],
      },
      {
        heading: "6. Retention and deletion",
        paragraphs: [
          "We keep your account and records for as long as your account exists. You can delete your account and all associated records at any time from the Account page after you sign in. You can also ask us to do it by emailing {email}, and we will do so within a reasonable time.",
        ],
      },
      { heading: "7. Security", paragraphs: ["Passwords are stored as hashes and connections to the service are encrypted with HTTPS. No online service is completely secure, so please choose a strong password and keep it private."] },
      {
        heading: "8. Your choices",
        paragraphs: [
          "You can download a copy of your records from the Account page. You can also ask us to correct or delete your information by emailing {email}.",
        ],
      },
      {
        heading: "9. Children",
        paragraphs: [
          "{site} is not directed to children under 13. If you believe a child has given us personal information, please contact us and we will remove it.",
        ],
      },
      {
        heading: "10. Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
        ],
      },
      { heading: "11. Contact", paragraphs: ["Questions about this policy can be sent to {email}."] },
    ],
  } satisfies LegalCopy,
  terms: {
    title: "Terms of Use",
    intro:
      "These terms apply when you use {site}. By creating an account or using the service you agree to them.",
    sections: [
      {
        heading: "1. About the service",
        paragraphs: [
          "{site} is a tool for recording your own worship, such as prayers, dhikr, recitation and self-review. It is provided for personal, non-commercial use.",
        ],
      },
      {
        heading: "2. Your account",
        bullets: [
          "Provide accurate information when you register.",
          "Keep your password private. You are responsible for activity under your account.",
          "Tell us if you think someone has accessed your account without permission.",
        ],
      },
      {
        heading: "3. Acceptable use",
        paragraphs: ["You agree not to:"],
        bullets: [
          "use the service for anything unlawful;",
          "try to access other peoples accounts or data;",
          "disrupt the service or send automated or abusive traffic to it.",
        ],
      },
      {
        heading: "4. Religious content",
        paragraphs: [
          "{site} is a personal tracking tool and is not a source of religious rulings. Texts, reminders and labels in the app are provided for convenience. Please consult qualified scholars for religious guidance, and verify any text before relying on it.",
        ],
      },
      {
        heading: "5. Availability",
        paragraphs: [
          "The service is provided as it is. It may change, be interrupted or be unavailable from time to time. We take care to keep your records safe, but you should not rely on the service as the only copy of anything important to you.",
        ],
      },
      {
        heading: "6. Your data",
        paragraphs: ["How we handle your information is described in our Privacy Policy."],
      },
      {
        heading: "7. Ending your use",
        paragraphs: [
          "You can stop using the service at any time and ask us to delete your account. We may suspend or remove accounts that break these terms.",
        ],
      },
      {
        heading: "8. Limits on our responsibility",
        paragraphs: [
          "To the extent allowed by law, we are not responsible for loss or damage that results from using, or being unable to use, the service.",
        ],
      },
      {
        heading: "9. Changes to these terms",
        paragraphs: [
          "We may update these terms from time to time. The date at the top of this page shows when they were last changed. Continuing to use the service after a change means you accept the updated terms.",
        ],
      },
      { heading: "10. Contact", paragraphs: ["Questions about these terms can be sent to {email}."] },
    ],
  } satisfies LegalCopy,
  email: {
    reset: {
      lang: "en",
      dir: "ltr" as "ltr" | "rtl",
      subject: "Reset your Track Your Amaal password",
      preview: (ttl: string) =>
        `Reset your Track Your Amaal password. This link is valid for ${ttl}.`,
      heading: "Reset your password",
      greeting: (name: string) => `Assalam-o-alaikum ${name || "there"},`,
      intro: (ttl: string) =>
        `We received a request to reset the password for your Track Your Amaal account. Click the button below to choose a new password. This link is valid for ${ttl}.`,
      button: "Reset Password",
      fallbackHint: "If the button does not work, paste this link into your browser:",
      securityNote:
        "If you did not request this, you can safely ignore this email. Your password will not change. Never share this link with anyone.",
      textBody: (ttl: string) => [
        "We received a request to reset the password for your Track Your Amaal account.",
        `Use the link below to choose a new password (valid for ${ttl}):`,
      ],
      textFooter:
        "If you did not request this, you can safely ignore this email. Your password will not change.",
      footerTagline: "Track your daily prayers and dhikr",
      footerNote: "This is an automated message, please do not reply.",
      ttl: (ms: number) => {
        const minutes = Math.max(1, Math.round(ms / 60000));
        if (minutes >= 60 && minutes % 60 === 0) {
          const hours = minutes / 60;
          return `${hours} hour${hours > 1 ? "s" : ""}`;
        }
        return `${minutes} minutes`;
      },
    },
    verify: {
      lang: "en",
      dir: "ltr" as "ltr" | "rtl",
      subject: "Verify your email for Track Your Amaal",
      preview: (ttl: string) => `Confirm your email address. This link is valid for ${ttl}.`,
      heading: "Verify your email",
      greeting: (name: string) => `Assalam-o-alaikum ${name || "there"},`,
      intro: (ttl: string) =>
        `Thank you for creating a Track Your Amaal account. Please confirm this email address so we know it belongs to you. This link is valid for ${ttl}.`,
      button: "Verify Email",
      fallbackHint: "If the button does not work, paste this link into your browser:",
      securityNote:
        "If you did not create this account, you can ignore this email. Only someone with access to this inbox can verify it.",
      textBody: (ttl: string) => [
        "Thank you for creating a Track Your Amaal account.",
        `Use the link below to confirm your email address (valid for ${ttl}):`,
      ],
      textFooter: "If you did not create this account, you can ignore this email.",
      footerTagline: "Track your daily prayers and dhikr",
      footerNote: "This is an automated message, please do not reply.",
      ttl: (ms: number) => {
        const minutes = Math.max(1, Math.round(ms / 60000));
        if (minutes >= 60 && minutes % 60 === 0) {
          const hours = minutes / 60;
          return `${hours} hour${hours > 1 ? "s" : ""}`;
        }
        return `${minutes} minutes`;
      },
    },
  },
  auth: {
    signInTitle: "Sign In",
    signInSubtitle: "Sign in to view your worship records",
    email: "Email",
    emailPlaceholder: "you@example.com",
    password: "Password",
    forgotPassword: "Forgot password?",
    show: "Show",
    hide: "Hide",
    showPassword: "Show password",
    hidePassword: "Hide password",
    signingIn: "Signing in...",
    signIn: "Sign in",
    orContinueWith: "or continue with",
    continueWithGoogle: "Continue with Google",
    termsPrefix: "By continuing you agree to our",
    and: "and",
    noAccount: "Don't have an account?",
    register: "Register",
    registerTitle: "Create Account",
    registerSubtitle: "Register to start tracking your prayers and dhikr",
    name: "Name",
    namePlaceholder: "Your name",
    passwordMinPlaceholder: "Minimum 8 characters",
    creatingAccount: "Creating account...",
    registerButton: "Register",
    registerTermsPrefix: "By creating an account you agree to our",
    haveAccount: "Already have an account?",
    forgotTitle: "Forgot Password?",
    forgotSubtitle: "Enter your email and we'll send you a secure reset link.",
    sendingLink: "Sending link...",
    sendResetLink: "Send Reset Link",
    spamHint: "If you do not see the email within a few minutes, please check your Spam or Junk folder.",
    localTestingLink: "Local testing link:",
    inProductionEmail: "In production, this link will be sent via email.",
    backToSignIn: "Back to sign in",
    resetTitle: "Set New Password",
    resetSubtitle: "Create a strong password with at least 8 characters.",
    newPassword: "New Password",
    newPasswordPlaceholder: "Enter new password",
    confirmPassword: "Confirm Password",
    confirmPasswordPlaceholder: "Confirm new password",
    updating: "Updating...",
    updatePassword: "Update Password",
    updatedTitle: "Password updated successfully",
    updatedSubtitle: "You can now sign in with your new password.",
    signedOutOthers: "For your security, you have been signed out of your other devices.",
    enterEmail: "Please enter your email",
    enterValidEmail: "Please enter a valid email address",
    enterPassword: "Please enter your password",
    invalidCredentials: "Invalid email or password",
    serverUnreachable: "Could not reach the server. Please check your internet connection and try again.",
    enterName: "Please enter your name",
    nameTooShort: "Name must be at least 2 characters",
    passwordTooShort: "Password must be at least 8 characters",
    somethingWrong: "Something went wrong",
    accountCreatedSignIn: "Account created successfully, please sign in",
    passwordsDoNotMatch: "Passwords do not match",
    resetLink: "Reset password",
    resetLinkInvalid: "Reset link is invalid",
    verifyTitle: "Verifying your email",
    verifying: "Verifying your email...",
    verifySentTitle: "Check your inbox",
    verifySentBody:
      "We sent a verification link to your email address. Open it to confirm your email.",
    verifySentHint: "If it does not arrive within a few minutes, check your Spam or Junk folder.",
    verifySuccessTitle: "Email verified",
    verifySuccessBody: "Thank you. Your email address is now confirmed.",
    verifyFailedTitle: "We could not verify this link",
    verifyFailedBody:
      "The link may have expired or already been used. Sign in, then send a new link from your account page.",
    verifyGoDashboard: "Go to dashboard",
    verifyGoSignIn: "Go to sign in",
  },
  admin: {
    panel: "Admin Panel",
    users: "User Management",
    attendance: "Attendance",
    manageUsersHint: "Manage users and track attendance",
    searchPlaceholder: "Search by name or email...",
    recordDate: "Record Date",
    clearFilters: "Clear Filters",
    showing: (count: number) => `Showing ${count} users`,
    loading: "Loading...",
    noRecords: "No records found",
    noRecordsForDate: (date: string) => `No users have records for ${date}`,
    selectDateHint: "Select a date to view user records for that day",
    totalUsers: "Total Users",
    activeToday: "Active Today",
    activeOn: (date: string) => `Active on ${date}`,
    name: "Name",
    email: "Email",
    role: "Role",
    joinDate: "Join Date",
    prayer: "Prayer",
    zikr: "Dhikr",
    tilawat: "Recitation",
    hifazat: "Self-review",
    actions: "Actions",
    detailRecord: "Detail Record",
    sevenDays: "40 Days",
    joined: (date: string) => `Joined: ${date}`,
    loadFail: "Failed to load users",
    invalidDate: "Please select a valid record date between 29 August 2026 and the current date.",
    backToAdmin: "Back to Admin",
    back: "Back",
    goToToday: "Go to Today",
    totalRecordedDays: (days: number) => `Total Recorded Days: ${days}`,
    sevenDayRecord: "40-Day Record",
    notRecorded: "Not recorded",
    customPrayers: "Custom Prayers",
    standardZikr: "Standard dhikr",
    customZikr: "Custom dhikr",
    customTilawat: "Custom recitation",
    customHifazat: "Custom self-review",
    standardCompleted: "Standard Completed",
    customCompleted: "Custom Completed",
    done: "Done",
    notDone: "Not Done",
    kasratSe: "Bulk",
    loadingRecords: (date: string) => `Loading records for ${date}...`,
    loadingUserDetails: "Loading user details...",
    failedLoadDetails: "Failed to load user details",
    userIdRequired: "User ID is required",
    noUserRecords: (name: string, date: string) => `${name} does not have any records for ${date}`,
    selectDifferentDate: "Select a different date to view their records",
    challenge: "40-Day Challenge",
    daysRecorded: "Days Recorded",
    ofDays: (days: number) => `/ ${days} days`,
    totalPrayers: "Total Prayers",
    jamaatCount: (count: number) => `${count} in jamaat`,
    totalZikrCount: "Total dhikr (count)",
    kasratNotCounted: "Bulk mode not counted",
    tilawatHifazat: "Recitation / self-review",
    itemsCompleted: "items completed",
    dailyRecords: "Daily Records",
    prayers: "Prayers",
    noRecordsShort: "No records",
    loading7: "Loading 40-day record...",
    failedLoad7: "Failed to load record",
    attendanceHint: "Mark attendance for users (Saturday & Sunday only)",
    selectedDate: "Selected Date",
    selectDate: "Select date:",
    present: "Present",
    absent: "Absent",
    noUsersFound: "No users found",
    noUsersJoined: "No users have joined by this date",
    selectStatus: "Select Status",
    stats: "Stats",
    addApplicationDetails: "Add Application Details",
    viewStatistics: "View Statistics",
    saving: "Saving...",
    saveAttendance: (marked: number) => `Save Attendance (${marked} marked)`,
    statistics: "Statistics",
    absentDetails: "Absent Details",
    totalPresent: "Total Present",
    totalAbsent: "Total Absent",
    totalMarked: "Total Marked",
    attendanceRate: "Attendance Rate",
    applicationStatus: "Application Status",
    submitted: "Submitted",
    notSubmitted: "Not Submitted",
    noteOptional: "Note (Optional)",
    notePlaceholder: "Add any additional notes...",
    saveDetails: "Save Details",
    toast: {
      noAttendance: "No attendance marked",
      noAttendanceHint: "Please mark at least one user as present or absent.",
      saved: "Attendance saved successfully!",
      savedHint: "Attendance records have been updated.",
      saveFail: "Failed to save attendance",
      loadFail: "Failed to load attendance",
      statsFail: "Failed to load user statistics",
      tryAgain: "Please try again.",
    },
  },
  checklist: {
    hintLabel: "Or select specific date:",
    selectedDateLabel: "Selected Date",
    recordedCount: (done: number, total: number) => `${done}/${total} completed`,
    clearRecord: "Clear record",
    clearRecordConfirm: "Clear the saved record for this day? Your checklist will be empty.",
    removeConfirm: (name: string) => `Remove "${name}"? Its saved records will also be deleted.`,
    addOwnItemsHint: "Add your own items to record alongside the daily list.",
    addButton: {
      adding: "Adding...",
      default: "Add",
    },
    removeButton: "Remove",
    saveButton: {
      saving: "Saving...",
      saved: (title: string) => `Save ${title}`,
    },
    customHeadingTilawat: "My recitation items",
    addCustomPlaceholderTilawat: "Name of your recitation item",
    customHeadingHifazat: "My self-review items",
    addCustomPlaceholderHifazat: "Name of your self-review item",
    toast: {
      futureDate: "Cannot select future date",
      futureDateHint: "Please select today or a past date.",
      noName: "Please enter a name",
      noItem: "Please select at least one item",
      noItemHint: (section: string) => `Mark at least one ${section.toLowerCase()} item as done.`,
      saved: (title: string) => `${title} saved successfully!`,
      savedHint: "Your record has been updated.",
      failed: "Failed to save record",
      failedHint: "Please check your internet connection and try again.",
      clear: "Record cleared",
      clearFail: "Could not clear record",
      clearFailHint: "Please try again.",
      addSuccess: "Item added",
      addFail: "Could not add item",
      addFailHint: "Please try again.",
      removeSuccess: "Item removed",
      removeFail: "Could not remove item",
      removeFailHint: "Please try again.",
      loadFail: "Could not load your record",
      loadFailHint: "Please check your internet connection and refresh the page.",
    },
    fridayOnly: "Friday Only",
  },
};

export type Dictionary = typeof en;
