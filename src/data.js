// ===== CONFIG: your data. Clips, quotes, stats, videos and Wrapped numbers =====
window.CONFIG = {
  wrapped: {
    year: 2026,
    hours: 1599, // total hours streamed from twitchtracker.com
    streams: 251, // total active days on twitch proxy 
    longest: '48h', // I think the pupathon was 48 hours technically but it was split up due to having to restart the stream
    day: 'Sunday', // day of the week with the most streams
    panic: 264, // from !panic
    week: [30, 28, 35, 40, 78, 56, 122], // streams on each weekday, Monday first
    months: [121, 139, 129, 126, 165, 191, 159, 118, 163, 116, 109, 111], // hours streamed each month, January first, 12 numbers from TwitchTracker. null hides the busiest-month slide
    games: 33, // how many different games and categories were streamed. null leaves it out
    // Extra numbers that tools/wrapped-maker.html fills in from TwitchTracker pages. Any left as null just skip their slide.
    active: null, // days Pup went live
    longestOn: null, longestTitle: null, // the day of the longest stream and its title
    start: null, // the hour Pup usually goes live, like '9 PM'
    streak: null, // most days live in a row
    avg: null, // average stream length in hours
    cal: null, // one character per day of the year, '1' if Pup was live
    // Wrapped never shows viewers, followers or subs: only time live, games, days and moments.
    moments: [ // the top three clips of the year, best first. Paste the Twitch links; the titles come from the clip list below
      'https://www.twitch.tv/profoundpup/clip/CaringGoodCheeseDxAbomb-FQ1pHUSKUIGLni2Q',
      'https://www.twitch.tv/profoundpup/clip/SnappyCovertStrawberryPeteZarollTie-fFHVnHgNMtr3QmIH',
      'https://www.twitch.tv/profoundpup/clip/PrettySincereJamFreakinStinkin-ZYuTQFcg4Vc10Gv5',
    ],
    top: [
      ['ARC Raiders', 614],
      ['Marvel Rivals', 438],
      ['Clair Obscur: Expedition 33', 79],
      ['Mistfall', 50],
      ['Apex Legends', 49],
    ],
  },
  // Pup's looks: the models shown in the gallery booth and in Wrapped. Files are in assets/looks; rename them freely. old: true keeps a look out of Wrapped.
  looks: [
    { src: 'assets/looks/look1.webp', name: 'The classic' },
    { src: 'assets/looks/look2.webp', name: 'Nerdy look' },
    { src: 'assets/looks/look3.webp', name: 'Halloween pup' },
    { src: 'assets/looks/look4.webp', name: 'Christmas pup' },
    { src: 'assets/looks/look5.webp', name: 'Chibi PNG pup' },
    { src: 'assets/looks/look6.webp', name: 'Chibi pup' },
    { src: 'assets/looks/look7.webp', name: 'Teal pup', old: true },
    { src: 'assets/looks/look8.webp', name: 'Dashing pup', old: true },
    { src: 'assets/looks/look9.webp', name: 'Cozy pup', old: true },
  ],
  channel: 'profoundpup',
  submitUrl: 'https://www.twitch.tv/profoundpup',
  newDays: 14,
  // Rarity codes: N = Common, R = Rare, SR = Super rare, SSR = Legendary.
  tiers: { SSR: 5000, SR: 1000, R: 200 },
  // The scoreboard. `value: null` shows a dash until there is a number.
  // Counted by Nightbot and StreamElements, read from chat on 21 Dec 2026. `counter` is the chat command without the !, so live
  // updates know which line they belong to. `front: true` also puts a line on the board outside.
  stats: [
    { id: 'panic', label: 'Panics', value: 264, counter: 'panic', icon: 'i-heart', front: true },
    { id: 'zanget', label: 'Zanget crashouts', value: 64, counter: 'zanget', icon: 'i-bolt', note: 'He is fine. Probably', front: true },
    { id: 'bork', label: 'Gatsby borks', value: 338, counter: 'bork', icon: 'i-paw', note: 'Good boy', front: true },
    { id: 'tuck', label: 'Chatters tucked into bed', value: 1299, counter: 'tuck', icon: 'i-moon', note: 'Sleep well' },
    { id: 'rip', label: 'RIPs', value: 715, counter: 'rip', icon: 'i-rip', note: 'Gone, not forgotten' },
    { id: 'rat', label: 'Times pup was a rat', value: 37, counter: 'rat', icon: 'i-cheese', note: 'Squeak' },
    { id: 'fall', label: 'Battles lost to gravity', value: 31, counter: 'fall', icon: 'i-fall', note: 'Gravity is undefeated' },
    { id: 'aim', label: 'Complaints about her aim', value: 27, counter: 'aim', icon: 'i-aim', note: 'Blame the mouse' },
    { id: 'fk', label: 'F-bombs', value: 27, counter: 'fk', icon: 'i-chat', note: 'That chat has counted' },
    { id: 'threw', label: 'Games threw by opening the menu', value: null, counter: 'threw', icon: 'i-game', note: 'Mid-fight, naturally' },
    { id: 'hours', label: 'hours streamed', value: 1599, on: 'stream' }, // from TwitchTracker
    { id: 'streams', label: 'streams', value: 251, on: 'stream' }, // from TwitchTracker
    { id: 'subnautica', label: 'hours in Subnautica', value: 3500, show: '3.5k', on: 'stream' }, // from !hours
  ],
  // From !lords: pup's Marvel Rivals heroes.
  rivals: {
    Lords: ['Psylocke', 'Gambit', 'Mantis', 'White Fox', 'Gorr'],
    Champs: ['Luna Snow', 'Invisible Woman', 'Cloak & Dagger', 'Jubilee'],
  },
  statsUrl: '', // an address returning { "panic": 262, "threw": 14, ... }; leave empty to use the numbers above
  statsEvery: 60, // seconds between checks
  // Clip fields: t = title, v = view count, d = clip date, u = clip URL.
  clips: [
    { t: 'the boy who cried wolf', v: 102, d: '2026-11-22', u: 'https://www.twitch.tv/profoundpup/clip/SnappyCovertStrawberryPeteZarollTie-fFHVnHgNMtr3QmIH' },
    { t: 'PVP here we come', v: 65, d: '2026-11-22', u: 'https://www.twitch.tv/profoundpup/clip/EnjoyableBlatantWerewolfHumbleLife-MAfta5A4M25BYYZw' },
    { t: 'distracted T^T', v: 61, d: '2026-01-02', u: 'https://www.twitch.tv/profoundpup/clip/TawdryRenownedMonitorBabyRage-_v9Zq_ZkdN2EEws0' },
    { t: 'pup threw zanget off the map', v: 60, d: '2026-11-22', u: 'https://www.twitch.tv/profoundpup/clip/PrettySincereJamFreakinStinkin-ZYuTQFcg4Vc10Gv5' },
    { t: '!rizzy', v: 55, d: '2026-11-17', u: 'https://www.twitch.tv/profoundpup/clip/EnjoyableUnsightlyWebFUNgineer-PfY8zvhRLylNdaDP' },
    { t: 'ne-ne-ne-', v: 54, d: '2026-06-10', u: 'https://www.twitch.tv/profoundpup/clip/SpicyFuriousHerringCopyThis-jTDY0mH82lVY_hnL' },
    { t: 'pvp professionals', v: 53, d: '2026-02-10', u: 'https://www.twitch.tv/profoundpup/clip/LongConfidentAlbatrossUncleNox-iNSrjw0SHyDjO2tN' },
    { t: "pup's been pushed over the edge", v: 52, d: '2026-04-18', u: 'https://www.twitch.tv/profoundpup/clip/AwkwardGleamingYamDBstyle-IZgacah2HVx3zSSn' },
    { t: 'Sneaky Clutch', v: 50, d: '2026-02-25', u: 'https://www.twitch.tv/profoundpup/clip/ElatedGiantOysterItsBoshyTime-fyeOUx4lGbiusWgq' },
    { t: 'bloodthirsty pup', v: 44, d: '2026-06-26', u: 'https://www.twitch.tv/profoundpup/clip/AliveColorfulGarlicBabyRage-IyQUMmTDcwDSL8Z3' },
    { t: 'fall experiment', v: 40, d: '2026-04-17', u: 'https://www.twitch.tv/profoundpup/clip/PlausibleCharmingAsteriskNononoCat-pBZBSn5k3UHhLty4' },
    { t: 'cup pup confession', v: 40, d: '2026-02-15', u: 'https://www.twitch.tv/profoundpup/clip/TriangularTriumphantPlumFreakinStinkin-XjMekEloJUF3a-XE' },
    { t: '“I am not hitting any pots”', v: 39, d: '2026-09-09', u: 'https://www.twitch.tv/profoundpup/clip/OddDistinctAyeayeKevinTurtle-_KChGUTA1-5GNVjc' },
    { t: 'arc raiders is a horror game', v: 39, d: '2026-11-29', u: 'https://www.twitch.tv/profoundpup/clip/HungrySparklyCarrotCeilingCat-xMi_OjPJZ9X9UzK4' },
    { t: 'foods mama 🐕', v: 36, d: '2026-05-30', u: 'https://www.twitch.tv/profoundpup/clip/ArbitraryObedientTrollHotPokket-Cs7z5BDY0E0Oldek' },
    { t: 'zangey leashed karma unleashed', v: 35, d: '2026-10-17', u: 'https://www.twitch.tv/profoundpup/clip/GloriousEndearingYamFailFish-7juMo-dA0LyEFWgt' },
    { t: 'RAAAA', v: 34, d: '2026-03-11', u: 'https://www.twitch.tv/profoundpup/clip/BloodyElatedMetalEleGiggle-82xSiZf7t9RXiWZp' },
    { t: 'zanget saves pup', v: 33, d: '2026-12-09', u: 'https://www.twitch.tv/profoundpup/clip/DiligentDifficultGoldfishWOOP-HQ85ApMbiLaLZm8V' },
    { t: 'CONTENT!!!', v: 30, d: '2026-12-08', u: 'https://www.twitch.tv/profoundpup/clip/SweetImportantKoalaThunBeast-V1fq2FcaoD3o2RbE' },
    { t: '???', v: 29, d: '2026-02-06', u: 'https://www.twitch.tv/profoundpup/clip/BovineHonorableMinkPartyTime-Iku9H4_xMHyyxss0' },
    { t: 'Not GTA 6 omg L streamer frfr | Nightcrawler lord grind', v: 29, d: '2026-11-20', u: 'https://www.twitch.tv/profoundpup/clip/FlirtyHandsomeSalamanderArsonNoSexy-YWkl5X5Hnd1RBttv' },
    { t: 'the most baller swag money thing ever said', v: 28, d: '2026-12-09', u: 'https://www.twitch.tv/profoundpup/clip/CooperativeFitWebPeanutButterJellyTime-zlkJo2NjPlULX1Qu' },
    { t: 'wall hacks', v: 21, d: '2026-11-23', u: 'https://www.twitch.tv/profoundpup/clip/BadBumblingCattleSuperVinlin-HlPyZzcPrFiOdzS2' },
    { t: 'teehee', v: 21, d: '2026-12-07', u: 'https://www.twitch.tv/profoundpup/clip/ModernJoyousScallionMcaT-r9VTEp-UGjkYhB5o' },
    { t: 'THIS IS FINE', v: 21, d: '2026-12-09', u: 'https://www.twitch.tv/profoundpup/clip/FitAmazingMomRaccAttack-ceAgoB2y5M7abHpE' },
    { t: 'what in tarnation… skibidi toilet?', v: 21, d: '2026-04-15', u: 'https://www.twitch.tv/profoundpup/clip/ApatheticPerfectAmazonOhMyDog-7EPXOKIyfDGn0CwT' },
    { t: 'the sequence of falls', v: 20, d: '2026-05-08', u: 'https://www.twitch.tv/profoundpup/clip/InquisitiveBelovedCakeRlyTho-j6xwXeocYCryo3g_' },
    { t: 'pup did push kurai', v: 20, d: '2026-03-11', u: 'https://www.twitch.tv/profoundpup/clip/CoySoftCheddarJonCarnage-sU5KqrED_ZkpGU_i' },
    { t: 'ambushed', v: 19, d: '2026-05-14', u: 'https://www.twitch.tv/profoundpup/clip/TenderPoorCocoaDatBoi-YciK5gV0h8noGBpD' },
    { t: 'mhm mhm “crutch”', v: 19, d: '2026-09-24', u: 'https://www.twitch.tv/profoundpup/clip/LivelyManlyRaccoonImGlitch-K_rCJx4qB4SjnkLH' },
    { t: 'prime example of jinxed', v: 18, d: '2026-01-03', u: 'https://www.twitch.tv/profoundpup/clip/BenevolentBrightVultureRitzMitz-CBaFZb_v9Epcc4iX' },
    { t: 'Circa makes Pup panic xD', v: 17, d: '2026-09-14', u: 'https://www.twitch.tv/profoundpup/clip/PlacidVainPuddingArgieB8-bX2CjhDc8BbGeQVP' },
    { t: 'nobody saw tht comin', v: 16, d: '2026-05-01', u: 'https://www.twitch.tv/profoundpup/clip/SteamyTemperedLarkNononoCat-oEf4rjt4LkS41w1R' },
    { t: 'lmk if you hear something cuz ALL I HEAR IS DEEZ NUTS BLERPS', v: 16, d: '2026-02-20', u: 'https://www.twitch.tv/profoundpup/clip/CarelessZealousFennelRalpherZ-u26hJPYfFrwpICJg' },
    { t: 'absolute legendary', v: 16, d: '2026-01-06', u: 'https://www.twitch.tv/profoundpup/clip/CheerfulSpicyGoshawkFreakinStinkin-0SycoStHkLD69opT' },
    { t: 'nice shortcut', v: 14, d: '2026-07-09', u: 'https://www.twitch.tv/profoundpup/clip/SparklyAttractiveCobraDeIlluminati-phb5gD3vN8PdVQE8' },
    { t: 'she killed someone!!!', v: 13, d: '2026-10-15', u: 'https://www.twitch.tv/profoundpup/clip/HelpfulBlightedDotterelWTRuck-O5Sp6K65DhK_TGQ7' },
    { t: 'lol jeff', v: 13, d: '2026-08-03', u: 'https://www.twitch.tv/profoundpup/clip/ImportantStupidKumquatSeemsGood-YE8rHu0tK4bNP044' },
    { t: 'it mightve been worth the effort', v: 13, d: '2026-06-14', u: 'https://www.twitch.tv/profoundpup/clip/GoldenProtectiveBarracudaOSsloth-TcTBeMONHsjpbik1' },
    { t: 'HUH', v: 13, d: '2026-11-14', u: 'https://www.twitch.tv/profoundpup/clip/BeautifulLongAppleM4xHeh-MmQ89z3tajq_nIrZ' },
    { t: '… could say she has a EXPLOSIVE personality', v: 12, d: '2026-11-01', u: 'https://www.twitch.tv/profoundpup/clip/HonestTallTriangleMingLee-FWESRvBhSoSY5yQB' },
    { t: 'The Hanged Queen', v: 12, d: '2026-12-05', u: 'https://www.twitch.tv/profoundpup/clip/ExcitedTangibleMelonFutureMan-3TkmkaMWlRJnW-8P' },
    { t: 'dont forget to reload your knife', v: 12, d: '2026-10-03', u: 'https://www.twitch.tv/profoundpup/clip/ThankfulSaltyTirePrimeMe-URMHzlI8KtYxthHP' },
    { t: '!zanget', v: 12, d: '2026-11-19', u: 'https://www.twitch.tv/profoundpup/clip/GentleCrepuscularCrabsKappaPride-wSwQW1wtLmqt-SOn' },
    { t: 'we ride at dawn!', v: 12, d: '2026-06-24', u: 'https://www.twitch.tv/profoundpup/clip/AbrasiveWildDinosaurArsonNoSexy-LoTy_rDIv_Fro78v' },
    { t: 'was that...?', v: 12, d: '2026-09-12', u: 'https://www.twitch.tv/profoundpup/clip/ArtsyHeartlessTapirMVGame-6i73XkDM2ki5UD7s' },
    { t: 'pup aim bot', v: 12, d: '2026-03-17', u: 'https://www.twitch.tv/profoundpup/clip/EvilBoredPicklesTBTacoLeft-bxoVZMU0zNIM-QaE' },
    { t: 'XD nudge nudge', v: 12, d: '2026-10-15', u: 'https://www.twitch.tv/profoundpup/clip/FineFitCookieThisIsSparta-pujLZETQKO94fbhv' },
    { t: 'Superhero Landing', v: 12, d: '2026-10-17', u: 'https://www.twitch.tv/profoundpup/clip/AdventurousWanderingGorillaTriHard-GCYNWwJMW_-KRBnq' },
    { t: 'Yo-Yo larping in arc', v: 12, d: '2026-11-12', u: 'https://www.twitch.tv/profoundpup/clip/SarcasticChillyMinkPeanutButterJellyTime-YlVWCb_oNBNi-aq4' },
    { t: 'oops', v: 12, d: '2026-10-30', u: 'https://www.twitch.tv/profoundpup/clip/SlipperyIcyTruffleImGlitch-R3I0DAKv7tAS7e89' },
    { t: 'Apex wildlife needs to calm down', v: 12, d: '2026-06-10', u: 'https://www.twitch.tv/profoundpup/clip/SeductiveBashfulAlfalfaSMOrc-oa4o7ZU7a25Touoz' },
    { t: 'do u hear shooting??', v: 11, d: '2026-03-08', u: 'https://www.twitch.tv/profoundpup/clip/SweetDirtyDragonAMPTropPunch-yQnBq8cgma-qetVO' },
    { t: 'HER WAR CRY', v: 11, d: '2026-11-05', u: 'https://www.twitch.tv/profoundpup/clip/StylishBlazingNewtUnSane-brQMpO186_o_Z4Iv' },
    { t: 'Pupfun', v: 11, d: '2026-06-12', u: 'https://www.twitch.tv/profoundpup/clip/AmazingCovertHerdPicoMause-J0vvhSHtukETB4xs' },
    { t: 'I like that laugh', v: 11, d: '2026-04-25', u: 'https://www.twitch.tv/profoundpup/clip/InnocentSparklingHerringChefFrank-6w4icyaJJPSDdHfW' },
    { t: 'bug ring', v: 11, d: '2026-05-22', u: 'https://www.twitch.tv/profoundpup/clip/TenderSmoggyLapwingTF2John-rjr52KCW99aC84ul' },
    { t: 'the staff beef', v: 11, d: '2026-05-22', u: 'https://www.twitch.tv/profoundpup/clip/ArtisticImpossibleSnailPJSalt-yIf-EPOndw4G0YhH' },
    { t: 'shes not mad', v: 10, d: '2026-04-15', u: 'https://www.twitch.tv/profoundpup/clip/ManlyAliveHumanWTRuck-BmQIDgp2gHpIT5DG' },
    { t: 'Pup Curiosity Pledge', v: 10, d: '2026-06-12', u: 'https://www.twitch.tv/profoundpup/clip/AnimatedBillowingStinkbugDatSheffy-rrF6gARaC0s45if0' },
    { t: 'Relatable?? Support mains', v: 10, d: '2026-01-11', u: 'https://www.twitch.tv/profoundpup/clip/BlushingHardSkirretCeilingCat-9B2uKVFMkO3F_wmR' },
    { t: 'where duh pp?! huh? maybe pp?', v: 10, d: '2026-09-10', u: 'https://www.twitch.tv/profoundpup/clip/ArtisticObliviousKiwiNerfBlueBlaster-b_DM4RTBVsdWBz6G' },
    { t: 'is this wht we call slipping', v: 10, d: '2026-06-07', u: 'https://www.twitch.tv/profoundpup/clip/FrigidPluckyPotM4xHeh-smhX9BfpXTFy_GwM' },
    { t: 'mike hawk XD', v: 10, d: '2026-07-25', u: 'https://www.twitch.tv/profoundpup/clip/GracefulBashfulDotterelTheThing-hYQUmtAV8LywI4A6' },
    { t: 'birb mode? :3', v: 10, d: '2026-01-28', u: 'https://www.twitch.tv/profoundpup/clip/TenaciousGleamingPandaDxCat-CN34midhu8UxWx8w' },
    { t: 'inverted control boss fight? pups goated asf?', v: 10, d: '2026-09-17', u: 'https://www.twitch.tv/profoundpup/clip/FineColorfulTurnipDxAbomb-G41n3uisNPrkIFgd' },
    { t: 'I WENT SKYYYY DIVING I WENT ROCKY MOUNTAIN CLIMBIN', v: 10, d: '2026-11-22', u: 'https://www.twitch.tv/profoundpup/clip/SmilingIcyMangoMcaT-B4zOHhh5A3tHXYJq' },
    { t: 'bonking is lethal', v: 10, d: '2026-01-01', u: 'https://www.twitch.tv/profoundpup/clip/InventiveOpenPlumOhMyDog-GJgj3eWpt3cX02Ve' },
    { t: 'why', v: 10, d: '2026-02-10', u: 'https://www.twitch.tv/profoundpup/clip/TrustworthyRoundReubenCorgiDerp-oOA3DnPKsXKDhx1X' },
    { t: 'willingly tossing herself into pit', v: 10, d: '2026-09-17', u: 'https://www.twitch.tv/profoundpup/clip/BenevolentCalmTireKevinTurtle-RNkEOVyb_YkiAvQl' },
    { t: '6-7 mentioned', v: 10, d: '2026-05-14', u: 'https://www.twitch.tv/profoundpup/clip/CuteCourteousWerewolfDansGame-yZkis5QQdpLgjn7i' },
    { t: 'We all saw it', v: 9, d: '2026-02-10', u: 'https://www.twitch.tv/profoundpup/clip/InnocentFunMooseTF2John-DRNbTqNH7KejByfb' },
    { t: 'who gave my nana a snaphook', v: 9, d: '2026-03-17', u: 'https://www.twitch.tv/profoundpup/clip/TallThankfulPigMau5-kYsTTa_m441k4Z6_' },
    { t: 'ou a ledge', v: 9, d: '2026-06-13', u: 'https://www.twitch.tv/profoundpup/clip/FineSassyApeOneHand-zLdy5HAdHG90-oGo' },
    { t: 'The great Houdini', v: 9, d: '2026-01-05', u: 'https://www.twitch.tv/profoundpup/clip/RealThankfulRabbitTF2John-VNwSlMHRdK7iq5zF' },
    { t: 'so dramatic', v: 9, d: '2026-03-24', u: 'https://www.twitch.tv/profoundpup/clip/SparklingHedonisticLasagnaMoreCowbell-l-Rk5dfScgra5dgv' },
    { t: 'theyll never see it coming', v: 8, d: '2026-09-19', u: 'https://www.twitch.tv/profoundpup/clip/SpikyUnusualBunnyCharlieBitMe-b2zBuIp77QRn5_oM' },
    { t: 'biggest jump scare of 2026', v: 8, d: '2026-10-15', u: 'https://www.twitch.tv/profoundpup/clip/HungryAverageKiwiBCouch-4FxmmzJ5G7U0V58I' },
    { t: 'surrender was looking fine', v: 8, d: '2026-05-21', u: 'https://www.twitch.tv/profoundpup/clip/KindFantasticFriseePraiseIt-2HMDzNi4YB83pl-9' },
    { t: 'her words pt1', v: 8, d: '2026-05-22', u: 'https://www.twitch.tv/profoundpup/clip/SecretiveCautiousFriesCmonBruh-P_a5iPopxSKXKDTe' },
    { t: 'can you stooooppp', v: 8, d: '2026-05-22', u: 'https://www.twitch.tv/profoundpup/clip/PlainBenevolentPuppyOneHand-AFAL0w9jJN6m2mXc' },
    { t: 'he has a f*ing gun!', v: 8, d: '2026-02-01', u: 'https://www.twitch.tv/profoundpup/clip/AveragePatientMosquitoMau5-h2rLHQJb0NzimkQT' },
    { t: 'uno reverse', v: 8, d: '2026-07-01', u: 'https://www.twitch.tv/profoundpup/clip/DarlingFreezingAnacondaCoolStoryBro-e6dQKdBNgGe_8vM3' },
    { t: 'oh I got a kill!', v: 8, d: '2026-09-12', u: 'https://www.twitch.tv/profoundpup/clip/PeppyAmorphousOilPipeHype-6rY-EWEfBgyDDDnR' },
    { t: 'W ARC\'s hostage', v: 8, d: '2026-05-09', u: 'https://www.twitch.tv/profoundpup/clip/BovineAbnegateKeyboardPRChase-J4POrLJga1uj1BGD' },
    { t: 'stuck for greater bad', v: 8, d: '2026-04-18', u: 'https://www.twitch.tv/profoundpup/clip/JazzyBashfulCardPartyTime-c2qcwUybKJMkdxkF' },
    { t: '"hello whatcha doin"', v: 8, d: '2026-01-02', u: 'https://www.twitch.tv/profoundpup/clip/PrettyCreativeRaccoonArsonNoSexy-_PP_3E5ulE2nSP7t' },
    { t: '"huh wht is tht?"', v: 7, d: '2026-07-09', u: 'https://www.twitch.tv/profoundpup/clip/ExquisiteCrypticMochaHoneyBadger-7b91oPTQmZwDYubO' },
    { t: 'epic pup dodge', v: 7, d: '2026-12-06', u: 'https://www.twitch.tv/profoundpup/clip/FurtiveCarefulJackalPupper-XEoGxA9xpuXWvL5g' },
    { t: 'def not', v: 7, d: '2026-07-03', u: 'https://www.twitch.tv/profoundpup/clip/EncouragingNimblePotMikeHogu-pqB5pxWrnfChwsKc' },
    { t: 'What am I doing!?', v: 7, d: '2026-06-10', u: 'https://www.twitch.tv/profoundpup/clip/UglyConfidentLEDFutureMan-9VH_xDMLBPCgtYJq' },
    { t: 'the best roll ever', v: 7, d: '2026-01-06', u: 'https://www.twitch.tv/profoundpup/clip/OutstandingSpeedyJackalSmoocherZ-zywAp59irdTGhF9D' },
    { t: 'iron man ult oops', v: 7, d: '2026-09-12', u: 'https://www.twitch.tv/profoundpup/clip/ModernAbnegateConsoleCurseLit-EhBt7YyVHhYgxT5O' },
    { t: 'missed the ladder', v: 7, d: '2026-05-22', u: 'https://www.twitch.tv/profoundpup/clip/AthleticBraveBunnyTebowing-_eU29_i_afW_62WC' },
    { t: 'awkward levitation', v: 7, d: '2026-06-12', u: 'https://www.twitch.tv/profoundpup/clip/EnjoyableCovertRedpandaSmoocherZ-DGTWG0tAYcw3qb8o' },
    { t: 'killing glitch man and boy!', v: 7, d: '2026-04-12', u: 'https://www.twitch.tv/profoundpup/clip/DifficultGentlePresidentANELE-44OAv8ZY8_VJapcN' },
    { t: 'Varg', v: 7, d: '2026-12-05', u: 'https://www.twitch.tv/profoundpup/clip/FuriousMistyTitanTheThing-vewcBwr9Ol510ajh' },
    { t: 'Use your words!', v: 7, d: '2026-03-24', u: 'https://www.twitch.tv/profoundpup/clip/DifficultCrowdedKeyboardChefFrank-XY41vflyQ0pOeVm4' },
    { t: 'pup sue cosplay in arc', v: 7, d: '2026-05-03', u: 'https://www.twitch.tv/profoundpup/clip/SneakyTenuousLocustLeeroyJenkins-W0hFVdN07x44lTv0' },
    { t: 'interesting set of events', v: 7, d: '2026-11-11', u: 'https://www.twitch.tv/profoundpup/clip/NimbleHomelyMeerkatOpieOP-KAqx9Uxy5bKEmzzR' },
    { t: 'Pup going to the Darkside now... >;3', v: 7, d: '2026-12-08', u: 'https://www.twitch.tv/profoundpup/clip/HeartlessGracefulCougarPastaThat-7JibJDc-BZS8AFul' },
    { t: 'apex slip', v: 7, d: '2026-06-10', u: 'https://www.twitch.tv/profoundpup/clip/BlazingBenevolentLadiesImGlitch-gFoKPtHirmOqfntq' },
    { t: 'but why XD', v: 7, d: '2026-09-09', u: 'https://www.twitch.tv/profoundpup/clip/DarkBrainyStarLitty-AYLkWNhFuNAIih58' },
    { t: 'Unintentional Fast Travel To Ground~zanget', v: 7, d: '2026-04-28', u: 'https://www.twitch.tv/profoundpup/clip/DarkCarefulPistachioHassaanChop-5Zfp1kUNFjk9lGVk' },
    { t: 'pup emote throw', v: 7, d: '2026-06-10', u: 'https://www.twitch.tv/profoundpup/clip/InventiveShortTomatoMikeHogu-NobZarxmcF22PYss' },
    { t: 'im dead?', v: 7, d: '2026-09-12', u: 'https://www.twitch.tv/profoundpup/clip/IgnorantRacyCocoaDxAbomb-538eCmW13sMMu0aH' },
    { t: 'quite natural at going down', v: 7, d: '2026-06-12', u: 'https://www.twitch.tv/profoundpup/clip/InnocentGracefulJackalDatBoi-034BHM1ysIvjuFE8' },
    { t: '*hawkeye joined the fray*', v: 7, d: '2026-06-12', u: 'https://www.twitch.tv/profoundpup/clip/CallousSillySheepAMPEnergy-0qFntC-pffxxltwO' },
    { t: 'A hole that deep there', v: 6, d: '2026-09-23', u: 'https://www.twitch.tv/profoundpup/clip/GoodMildCheetahGivePLZ-B4B0nQ65vpLpVOdg' },
    { t: 'Falling sim', v: 6, d: '2026-06-26', u: 'https://www.twitch.tv/profoundpup/clip/AffluentAmorphousAubergineMVGame-Nnx_5p6h8s7dsXXE' },
    { t: 'Priorities Soccer ball????', v: 6, d: '2026-02-06', u: 'https://www.twitch.tv/profoundpup/clip/SparklyScaryNikudon4Head-7GMxbnf429gF47O4' },
    { t: 'answer the question!', v: 6, d: '2026-04-15', u: 'https://www.twitch.tv/profoundpup/clip/ManlyDreamyClintDendiFace-VWUswxeAOT_6dtY5' },
    { t: 'What happened here???', v: 6, d: '2026-02-10', u: 'https://www.twitch.tv/profoundpup/clip/AntediluvianCrackySpindleFailFish-E-n1iljrBEE89wty' },
    { t: 'HUH?!', v: 6, d: '2026-06-10', u: 'https://www.twitch.tv/profoundpup/clip/MistyFurryBaboonSeemsGood-GxtVe09SrmhIx5n-' },
    { t: 'Ooft', v: 6, d: '2026-03-11', u: 'https://www.twitch.tv/profoundpup/clip/InterestingFurryAirGuitarDxCat-18H32-e5tft-7ZVc' },
    { t: 'bird to A5', v: 6, d: '2026-07-03', u: 'https://www.twitch.tv/profoundpup/clip/NeighborlyAntsyTardigradeKippa-AvpgcgSKT6brwP_v' },
    { t: 'w emote save', v: 6, d: '2026-10-17', u: 'https://www.twitch.tv/profoundpup/clip/LittleSolidPizzaTBCheesePull-HBLpHELwJI8X7IKC' },
    { t: 'spicy pup. 🫰🫰', v: 6, d: '2026-06-05', u: 'https://www.twitch.tv/profoundpup/clip/HilariousWrongPonyRlyTho-1pzENPuhT9XMkUkQ' },
    { t: 'her words pt2', v: 6, d: '2026-05-22', u: 'https://www.twitch.tv/profoundpup/clip/AcceptableBenevolentLardEagleEye-rbEZdVTWEMbdRApN' },
    { t: 'ABSOLUTELY TOSSED XD XD', v: 6, d: '2026-12-11', u: 'https://www.twitch.tv/profoundpup/clip/CaringGoodCheeseDxAbomb-FQ1pHUSKUIGLni2Q' },
    { t: 'boo', v: 6, d: '2026-06-28', u: 'https://www.twitch.tv/profoundpup/clip/FreezingSpookyAsteriskThisIsSparta-20aejdnWBv_xlpJh' },
    { t: 'prop snaphook play', v: 6, d: '2026-03-17', u: 'https://www.twitch.tv/profoundpup/clip/BlushingSassyYakBloodTrail-fIqBYm9guvKr0XJg' },
    { t: 'at least she didn’t overreact', v: 6, d: '2026-06-07', u: 'https://www.twitch.tv/profoundpup/clip/PunchySmoggyArmadilloRlyTho-4JXpx9uNqxFjDyic' },
    { t: 'dronesurfing', v: 6, d: '2026-02-15', u: 'https://www.twitch.tv/profoundpup/clip/CuteVivaciousKoalaGivePLZ-IcKzfInbHXQXnflX' },
    { t: 'oop', v: 5, d: '2026-03-04', u: 'https://www.twitch.tv/profoundpup/clip/TenaciousSquareDragonfruitRedCoat-p8yeNhqXt9PuBD1t' },
    { t: 'bug ring?(HOLY)', v: 5, d: '2026-07-16', u: 'https://www.twitch.tv/profoundpup/clip/SillyPrettiestAardvarkThunBeast-GKDobz8jLylKoiov' },
    { t: 'zanget fighting for his life', v: 5, d: '2026-11-08', u: 'https://www.twitch.tv/profoundpup/clip/InquisitiveSquareOcelotKevinTurtle-5scTQCMxtRNSRhat' },
    { t: 'Oh... Ohhh..no', v: 5, d: '2026-09-09', u: 'https://www.twitch.tv/profoundpup/clip/TawdryIntelligentSnakeFloof-Wpt_U0-8lk1hxaw2' },
    { t: 'i believe i can fly….', v: 5, d: '2026-05-24', u: 'https://www.twitch.tv/profoundpup/clip/AgitatedYawningHedgehogOpieOP-7LDBqjDFYTQYscrl' },
    { t: 'ANOTHER!!!!', v: 5, d: '2026-11-11', u: 'https://www.twitch.tv/profoundpup/clip/InexpensiveGrotesqueGorillaAsianGlow-3vtRCjaNXpY5wlce' },
    { t: 'is this the house?', v: 5, d: '2026-05-03', u: 'https://www.twitch.tv/profoundpup/clip/TawdryUgliestLampPanicVis-e1GRej75gn2zibzM' },
    { t: 'FIGHT BACK! FIGHT BACK!', v: 5, d: '2026-06-02', u: 'https://www.twitch.tv/profoundpup/clip/AuspiciousPlayfulOysterCharlietheUnicorn-_b3KWKlO1_qnxGnN' },
    { t: 'pro apex slide', v: 5, d: '2026-07-04', u: 'https://www.twitch.tv/profoundpup/clip/ManlyBoxyGoatDBstyle-bXI42zSBKHaZHqiy' },
    { t: 'buh bye', v: 5, d: '2026-09-02', u: 'https://www.twitch.tv/profoundpup/clip/AltruisticSmokyTireSMOrc-_CtW_020GaBJCRJH' },
    { t: 'zanget whining', v: 5, d: '2026-08-08', u: 'https://www.twitch.tv/profoundpup/clip/EnchantingBillowingMangoSSSsss-IIlTUgmY6u-wjA_O' },
    { t: 'cliff diving in rivals', v: 5, d: '2026-11-14', u: 'https://www.twitch.tv/profoundpup/clip/ZealousFantasticTortoisePeanutButterJellyTime-pa15p70YhP05YLcg' },
    { t: 'stealth play gone wrong', v: 5, d: '2026-09-16', u: 'https://www.twitch.tv/profoundpup/clip/PeacefulShortSquirrelRickroll-Sj6yX-fLxZKlmpCW' },
    { t: 'um so yehhhh....', v: 4, d: '2026-07-09', u: 'https://www.twitch.tv/profoundpup/clip/BovineVibrantAnacondaCeilingCat-A4xP4aakVRNIHDC6' },
    { t: 'HUH?!', v: 4, d: '2026-06-13', u: 'https://www.twitch.tv/profoundpup/clip/OriginalHonestAlligatorCoolStoryBro-A9tO0u2YbX8-sXZl' },
    { t: 'escaped the destiny', v: 4, d: '2026-05-23', u: 'https://www.twitch.tv/profoundpup/clip/PlausibleIncredulousPeafowlPJSalt-mh8jhwmEq4QYsbgg' },
    { t: 'quite the boss fight', v: 4, d: '2026-06-21', u: 'https://www.twitch.tv/profoundpup/clip/HeadstrongHealthyMosquitoStrawBeary-WV8nSzLTj6gXPA1f' },
    { t: 'wendysss', v: 4, d: '2026-02-20', u: 'https://www.twitch.tv/profoundpup/clip/TsundereToughHornetThisIsSparta-JRLbcaZWMBPn2otM' },
    { t: 'Trials for a bit -> *Actually* losing all our fancy things today', v: 4, d: '2026-05-09', u: 'https://www.twitch.tv/profoundpup/clip/DifferentFunWoodcockPartyTime-XMiWQc9p5BkfcKGZ' },
    { t: 'Cheese?', v: 4, d: '2026-08-29', u: 'https://www.twitch.tv/profoundpup/clip/HappyColdConsoleGivePLZ-PEkuug-iLxJ4bK-r' },
    { t: 'walked right into tht one', v: 4, d: '2026-06-25', u: 'https://www.twitch.tv/profoundpup/clip/StrangePoliteSquidANELE-qOH8Xo6lARyBiX_A' },
    { t: 'somethings happened', v: 4, d: '2026-06-21', u: 'https://www.twitch.tv/profoundpup/clip/CleanMildCheeseSeemsGood-apGeYfs0H1FOBa3I' },
    { t: 'i am the rock', v: 4, d: '2026-05-30', u: 'https://www.twitch.tv/profoundpup/clip/UninterestedTriangularNigiriLitFam-A-egKJ449jK7PEj3' },
    { t: 'born again..DEAD', v: 4, d: '2026-06-10', u: 'https://www.twitch.tv/profoundpup/clip/PlausibleOutstandingSowYouWHY-dEbPurGlelaDK5nm' },
    { t: 'queen slayed ~inc', v: 4, d: '2026-04-22', u: 'https://www.twitch.tv/profoundpup/clip/HorribleKindStrawberryResidentSleeper-boKwOBdmhpGIyPUT' },
    { t: 'my brother is gonna save me!', v: 4, d: '2026-03-11', u: 'https://www.twitch.tv/profoundpup/clip/BitterIntelligentClintmullinsJonCarnage--BBF__o-UQoYcPps' },
    { t: 'magic him .......exactly like tht', v: 4, d: '2026-07-09', u: 'https://www.twitch.tv/profoundpup/clip/BumblingTangentialLaptopPicoMause-o-o-DTbOPAENUwxs' },
    { t: 'Terrain final boss', v: 4, d: '2026-06-10', u: 'https://www.twitch.tv/profoundpup/clip/ScaryBashfulLarkTBTacoLeft-MWo_SPlnpidC5SSb' },
    { t: 'bending the air barrier?', v: 4, d: '2026-08-04', u: 'https://www.twitch.tv/profoundpup/clip/GrossObservantSaladTheRinger-n_r-kBmd5OOx3yCR' },
    { t: 'my hatchet must shine', v: 4, d: '2026-10-16', u: 'https://www.twitch.tv/profoundpup/clip/WittyComfortableLettuceArgieB8-rVafxNsGJIKhy7v3' },
    { t: 'pup says 67', v: 4, d: '2026-11-14', u: 'https://www.twitch.tv/profoundpup/clip/ArtisticAmorphousLouseCurseLit-ZoqPSBDWvPOg_YVX' },
    { t: 'Blowing his mind with KNOWLEDGE!!', v: 4, d: '2026-03-18', u: 'https://www.twitch.tv/profoundpup/clip/HealthyFurtiveJaguarCorgiDerp-bnvu46QuWc59q68-' },
    { t: 'do a backflip!', v: 4, d: '2026-04-17', u: 'https://www.twitch.tv/profoundpup/clip/ModernSweetTruffleBIRB-yjg1RsIJowF0aFDP' },
    { t: 'another one for pancake compilation', v: 4, d: '2026-11-11', u: 'https://www.twitch.tv/profoundpup/clip/TubularAlluringWitchNerfRedBlaster-_HoocZZ4Dg_H6fP_' },
    { t: 'XD', v: 4, d: '2026-03-17', u: 'https://www.twitch.tv/profoundpup/clip/EnjoyableVastAniseVoteYea-H--LczrcZJq4J45g' },
    { t: 'tarzan pancake', v: 3, d: '2026-11-12', u: 'https://www.twitch.tv/profoundpup/clip/AverageModernKoupreyDerp-NVHc-nNaKZXv6Hoy' },
    { t: 'Noooooooooooooo', v: 3, d: '2026-09-23', u: 'https://www.twitch.tv/profoundpup/clip/UnsightlyFaintDolphinGrammarKing-0ivYiYpjaoITgXiS' },
    { t: 'pt2', v: 3, d: '2026-06-26', u: 'https://www.twitch.tv/profoundpup/clip/AttractiveBloodyWoodcockCurseLit-Uu_XqKt9HjIBR6CM' },
    { t: 'Bonk testing', v: 3, d: '2026-06-04', u: 'https://www.twitch.tv/profoundpup/clip/ElatedAuspiciousFennelBIRB-jHEcreh_woWOURda' },
    { t: 'pup tried ig', v: 3, d: '2026-06-26', u: 'https://www.twitch.tv/profoundpup/clip/AmusedUnsightlyFrogCharlieBitMe-CURNtPXB2N4yptaJ' },
    { t: 'The only thing it\'s missing is me panicking', v: 3, d: '2026-09-14', u: 'https://www.twitch.tv/profoundpup/clip/BlightedSecretiveTurnipOpieOP-IT80fdWnBLQwAW64' },
    { t: 'dashed too hard', v: 3, d: '2026-04-18', u: 'https://www.twitch.tv/profoundpup/clip/ExcitedEnthusiasticLasagnaBibleThump-0J3AqA75i6LZ-Cc7' },
    { t: 'anything', v: 3, d: '2026-05-03', u: 'https://www.twitch.tv/profoundpup/clip/TentativeManlyBatterySaltBae-CcNg7N6dcp26D6mg' },
    { t: 'bastion go brrrrrr', v: 3, d: '2026-04-26', u: 'https://www.twitch.tv/profoundpup/clip/ExquisiteBusyFalconChefFrank-pC-dk4iJwin9aGDS' },
    { t: 'chinchilla beef', v: 3, d: '2026-05-29', u: 'https://www.twitch.tv/profoundpup/clip/SpoopyCuteKoupreyHeyGuys-ExikluXc1hixVL8a' },
    { t: 'nut going in swirls', v: 3, d: '2026-09-06', u: 'https://www.twitch.tv/profoundpup/clip/AliveAbstruseRamenBudStar-E_EnIgKsrCa_qhH_' },
    { t: 'W fast travel', v: 3, d: '2026-06-13', u: 'https://www.twitch.tv/profoundpup/clip/HonorableArtsyHyenaDxCat-c4CBWuUII38HTH0f' },
    { t: '"hey we think u suck"', v: 3, d: '2026-10-03', u: 'https://www.twitch.tv/profoundpup/clip/BreakableHappySwallowUncleNox-hAkOYnn-6vPixGSK' },
    { t: 'Jump, or not xD', v: 3, d: '2026-04-17', u: 'https://www.twitch.tv/profoundpup/clip/EnchantingSincereMonkeyFailFish-YNNPCE8wOJyc2So4' },
    { t: 'say cheese b4 u die', v: 3, d: '2026-05-29', u: 'https://www.twitch.tv/profoundpup/clip/OilyRacyStingrayPlanking-zgnQIMG0zzEMGMrB' },
    { t: 'pup doin pup things AGAIN', v: 3, d: '2026-05-09', u: 'https://www.twitch.tv/profoundpup/clip/VenomousIncredulousQuailKAPOW-H5HtUhnyx7OwW1pU' },
    { t: 'Forbidden area', v: 3, d: '2026-05-15', u: 'https://www.twitch.tv/profoundpup/clip/HealthyBlushingSkunkTBTacoLeft-D-jNjCsbXMUHLUak' },
    { t: '“platforming”', v: 3, d: '2026-09-16', u: 'https://www.twitch.tv/profoundpup/clip/PeppySneakyLemurBrainSlug-FNqkgOkDA6CYfh49' },
    { t: 'ouu shiny a cliff', v: 2, d: '2026-07-16', u: 'https://www.twitch.tv/profoundpup/clip/WimpyCrazyDurianWow-lJQ1IePRs6FHN5ae' },
    { t: 'hes on a strict diet', v: 2, d: '2026-12-06', u: 'https://www.twitch.tv/profoundpup/clip/SavageCooperativeYamWOOP-0n1KyYbI_ak5EEB7' },
    { t: 'Vroom Vroom', v: 2, d: '2026-06-04', u: 'https://www.twitch.tv/profoundpup/clip/RealGlutenFreeEchidnaBCWarrior-OXgXIbvNj-keH3V-' },
    { t: 'finally', v: 2, d: '2026-06-26', u: 'https://www.twitch.tv/profoundpup/clip/VainThankfulCasetteAsianGlow-8tlPvpCHNY_9b36_' },
    { t: 'imbibing nectar goes hard', v: 2, d: '2026-07-03', u: 'https://www.twitch.tv/profoundpup/clip/FairGenerousSalmonTTours-YKWXeiinmgglC6G6' },
    { t: 'she might be onto smthin', v: 2, d: '2026-06-21', u: 'https://www.twitch.tv/profoundpup/clip/GrossClumsyMosquitoGingerPower-DGeBfnZuVZFNdNZA' },
    { t: 'bye see ya', v: 2, d: '2026-06-25', u: 'https://www.twitch.tv/profoundpup/clip/FastCoyGrasshopperCharlietheUnicorn-82AmESDRdr8ZWFer' },
    { t: '"i have a quirky idea"', v: 2, d: '2026-07-09', u: 'https://www.twitch.tv/profoundpup/clip/IncredulousDeliciousRatRiPepperonis-k9v1Y06F2d6ts6wG' },
    { t: 'She locked in fr fr', v: 2, d: '2026-06-12', u: 'https://www.twitch.tv/profoundpup/clip/MoralSuperLlamaNinjaGrumpy-zmzvLS4gDhVbxw03' },
    { t: 'cosplaying riding a horse', v: 2, d: '2026-07-03', u: 'https://www.twitch.tv/profoundpup/clip/SleepyStrangeKittenCclamChamp-VJJc54uz158glieF' },
    { t: 'absolute cinema death', v: 2, d: '2026-06-25', u: 'https://www.twitch.tv/profoundpup/clip/ColorfulTiredDinosaurKappa-cDayIhA7IsxLkNym' },
    { t: 'pupMercy', v: 2, d: '2026-06-05', u: 'https://www.twitch.tv/profoundpup/clip/ViscousCharmingBillFrankerZ-LtImCR_GotJPDzyb' },
    { t: 'bug ring pt2', v: 2, d: '2026-06-26', u: 'https://www.twitch.tv/profoundpup/clip/FineCautiousHornetSquadGoals-HH-X-b0YrTW7CVQ9' },
    { t: 'purple thing beef', v: 1, d: '2026-07-16', u: 'https://www.twitch.tv/profoundpup/clip/BraveWiseMartenTheThing-_eJby9PucwEr2i6K' },
    { t: 'waittt', v: 1, d: '2026-09-14', u: 'https://www.twitch.tv/profoundpup/clip/BlatantPricklyCockroachKappaPride-T8GPahWuD4O70IKU' },
    { t: 'kindly miquella hold ur jaw', v: 1, d: '2026-07-16', u: 'https://www.twitch.tv/profoundpup/clip/RefinedFlaccidReindeerStoneLightning-e645fw53ymojEFSA' },
    { t: 'concensual jump', v: 1, d: '2026-07-16', u: 'https://www.twitch.tv/profoundpup/clip/RoughSecretiveBeanPJSugar-PhJrTPTAv8C0qy72' },
    { t: 'massacre', v: 1, d: '2026-02-15', u: 'https://www.twitch.tv/profoundpup/clip/ExpensiveYawningOkapiPMSTwin-pWED24-1OuwoHig-' },
  ],
  quotes: [
    {
      "quote": "\"life is but a fad\" - LegoFace 2022",
      "created": "Apr 2022",
      "game": "-"
    },
    {
      "quote": "\"oh dang, first quote ever\" - Pup 2022",
      "created": "Apr 2022",
      "game": "-"
    },
    {
      "quote": "\"is there even a second quote?\" - pup 2022",
      "created": "May 2022",
      "game": "-"
    },
    {
      "quote": "\"we should get some more quotes that are not about quotes\" - Pup 2022",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"moonpool, pls\" - pup 2022",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"nomad most rad\" - pup",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"wow i wish cap hadn't passed out\" - pup 2022",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"it's a meta quote library...a quote on a quote...a meta quote if you will\" - blitz 2022",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"no more quotes about quotes \" - pup 2022",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"I picked up the fucking fire extinguisher again\" - pup 2022",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"I do everything just to spite you folks in chat\" - pup 2022",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"..DONT-\" -pup 2022",
      "created": "Jul 2022",
      "game": "-"
    },
    {
      "quote": "\"SHRUG\" - pup 2022",
      "created": "Aug 2022",
      "game": "-"
    },
    {
      "quote": "\"just...don't listen to nomad\" - pup",
      "created": "Aug 2022",
      "game": "-"
    },
    {
      "quote": "\"Is this the fastest I can go? 14 kph?\" - pup",
      "created": "Jul 2023",
      "game": "-"
    },
    {
      "quote": "\"no, you're ugly\"",
      "created": "Jun 2024",
      "game": "-"
    },
    {
      "quote": "be the coffee at midnight you want to see -lovelysugar",
      "created": "Jun 2024",
      "game": "-"
    },
    {
      "quote": "\"am i even still live?\"",
      "created": "Jun 2024",
      "game": "-"
    },
    {
      "quote": "\"naurrr\" - pup 6/28/24",
      "created": "Jun 2024",
      "game": "-"
    },
    {
      "quote": "\"no.\" - pup 7/2024",
      "created": "Jul 2024",
      "game": "-"
    },
    {
      "quote": "\"there's not really any quotes\" - pup 7/20/24",
      "created": "Jul 2024",
      "game": "-"
    },
    {
      "quote": "\"my aim is....buttcheeks today\" - pup 7/20/24",
      "created": "Jul 2024",
      "game": "-"
    },
    {
      "quote": "\"I would like some of your poop, please\" - pup 7/22/24",
      "created": "Jul 2024",
      "game": "-"
    },
    {
      "quote": "\"i'm on so many cold drugs right now that i feel like...floaty\" - pup 7/24",
      "created": "Jul 2024",
      "game": "-"
    },
    {
      "quote": "\"there's nothing wow wow wee wow about this nomad\" - pup",
      "created": "Aug 2024",
      "game": "-"
    },
    {
      "quote": "\"resetti so we can forgetti \"",
      "created": "Oct 2024",
      "game": "-"
    },
    {
      "quote": "\"wheres my nickle, kevin\"",
      "created": "Oct 2024",
      "game": "-"
    },
    {
      "quote": "\"I'm afraid I prematurely shot my wad on what was supposed to be a dry run if you will, so I'm afraid I have something of a mess on my hands\" - cerp 11/28/24",
      "created": "Nov 2024",
      "game": "-"
    },
    {
      "quote": "\"we can have multiple toilet snakes, that's alright\" - vlaf dec 3rd 2024",
      "created": "Dec 2024",
      "game": "-"
    },
    {
      "quote": "\"these spawns are ass\" - pup 12/11/2024",
      "created": "Dec 2024",
      "game": "-"
    },
    {
      "quote": "\"well you get the pipe...sorry i couldn't give you the special choking treatment\" - pup (the last of us part 1) 1/3/25",
      "created": "Jan 2025",
      "game": "-"
    },
    {
      "quote": "\"you might of broken it techball\" - pup 1/8/2025",
      "created": "Jan 2025",
      "game": "-"
    },
    {
      "quote": "\"i dont need a phone to shit talk cap\" - pup 1/8/25",
      "created": "Jan 2025",
      "game": "-"
    },
    {
      "quote": "\"omg i love ass\" -cerp jan 10 25",
      "created": "Jan 2025",
      "game": "-"
    },
    {
      "quote": "\"i care so very little\" - pup 1/17/2025",
      "created": "Jan 2025",
      "game": "-"
    },
    {
      "quote": "\"nooo i want to hardcore fuck\"",
      "created": "Jan 2025",
      "game": "-"
    },
    {
      "quote": "\"Just to loop back to how the stream started, this is probably because of the amount of porn games you have on your computer\" -lovelysugar, 2025",
      "created": "Jan 2025",
      "game": "-"
    },
    {
      "quote": "\"...fuck it I'll just go home\" - pup in slime rancher",
      "created": "Feb 2025",
      "game": "-"
    },
    {
      "quote": "\"shit, I can't carry all this shit\" - pup",
      "created": "Feb 2025",
      "game": "-"
    },
    {
      "quote": "\"i didn't know I would be talking to a real life pickle\" - gabe 2/15/25",
      "created": "Feb 2025",
      "game": "-"
    },
    {
      "quote": "\"you got one of them ass mugs?\" -pup",
      "created": "Feb 2025",
      "game": "-"
    },
    {
      "quote": "\"I fucking hate squirrels\" - pup 3/2/2025",
      "created": "Mar 2025",
      "game": "-"
    },
    {
      "quote": "\"I know, shut up\" - pup playing soma 3/4/25",
      "created": "Mar 2025",
      "game": "-"
    },
    {
      "quote": "\"i'm literally a pot pie expert\" - pup 3/6/25",
      "created": "Mar 2025",
      "game": "-"
    },
    {
      "quote": "\"I'm not a furry\" - pup 4/27/25",
      "created": "Apr 2025",
      "game": "-"
    },
    {
      "quote": "\"do i have to hide? im hiding\" - pup (alien isolation)",
      "created": "Jul 2025",
      "game": "-"
    },
    {
      "quote": "\"i only have 125 flamethrower ammo?\" - pup 7/6/25 alien isolation",
      "created": "Jul 2025",
      "game": "-"
    },
    {
      "quote": "\"did we save the world?\" - pup (alien isolation)",
      "created": "Jul 2025",
      "game": "-"
    },
    {
      "quote": "\"am i about to die?\" - pup 7/20/25",
      "created": "Jul 2025",
      "game": "Still Wakes the Deep"
    },
    {
      "quote": "\"I wouldn't park near you...Actually anywhere\" - pup",
      "created": "Aug 2025",
      "game": "Silent Hill 2"
    },
    {
      "quote": "\"i keep trying to butt slam the treats\" - pup 8/3/25",
      "created": "Aug 2025",
      "game": "KeyWe"
    },
    {
      "quote": "\"that's a really long stick\" - pup darksouls 3",
      "created": "Aug 2025",
      "game": "DARK SOULS III"
    },
    {
      "quote": "\"I'm having so much fucking fun right now\" - pup on marvel rivals 8/19/25",
      "created": "Aug 2025",
      "game": "Marvel Rivals"
    },
    {
      "quote": "\"Its fucked, its all fucked\" - Pup 2k25",
      "created": "Sep 2025",
      "game": "Marvel Rivals"
    },
    {
      "quote": "\"no dying please its literally illegal\" - pup",
      "created": "Sep 2025",
      "game": "Marvel Rivals"
    },
    {
      "quote": "\"the fuck do you want me to do with these flowers?\" - pup playing \"Martha is Dead\"",
      "created": "Oct 2025",
      "game": "Martha Is Dead"
    },
    {
      "quote": "\"ohh......no i don't get it\" - pup",
      "created": "Oct 2025",
      "game": "Escape Academy"
    },
    {
      "quote": "\"what the fuck....i want kills\" - pup on temu apex",
      "created": "Oct 2025",
      "game": "Farlight 84"
    },
    {
      "quote": "\"she literally shot me in the butt!\" - pup on temu apex 10/25",
      "created": "Oct 2025",
      "game": "Farlight 84"
    },
    {
      "quote": "\"fuckin dumbass\" - zanget 10/22 on rivals",
      "created": "Oct 2025",
      "game": "Marvel Rivals"
    },
    {
      "quote": "\"not even in my butt\" -pup 10/24/25",
      "created": "Oct 2025",
      "game": "Overwatch 2"
    },
    {
      "quote": "\"I think I said something along the lines of-AUGHH\" -pup 10/25/2025",
      "created": "Oct 2025",
      "game": "Marvel Rivals"
    },
    {
      "quote": "\"Bacon is the only meat from pigs my body will accept for some reason\" -bonk_op 10/25/25",
      "created": "Oct 2025",
      "game": "Marvel Rivals"
    },
    {
      "quote": "\"that's a lot of reading...we'll do that if we need to later\" - pup 11/1/25 in the mortuary assistant",
      "created": "Nov 2025",
      "game": "The Mortuary Assistant"
    },
    {
      "quote": "\"oh... you haven't solved anything\" - pup to vlaf in escape simulator 2 11/11/25",
      "created": "Nov 2025",
      "game": "Escape Simulator 2"
    },
    {
      "quote": "\"a hot topic?!!?... I do belong here\" - pup 11/14/25",
      "created": "Nov 2025",
      "game": "Marvel Rivals"
    },
    {
      "quote": "\"I think the best waffles are better than the best pancakes. But bad pancakes are better than bad waffles\" - ppears 1/6/26",
      "created": "11 months ago",
      "game": "ARC Raiders"
    },
    {
      "quote": "\"waffles hold the syrup in a way I wanna be held\" -swerethecar 1/6/26",
      "created": "11 months ago",
      "game": "ARC Raiders"
    },
    {
      "quote": "\"I thought you brought the hatch key but you only had the key to my heart -Raiders Rizzilations 4:21\" -centrizzi, 2025",
      "created": "10 months ago",
      "game": "ARC Raiders"
    },
    {
      "quote": "\"can I play the game now?\" - pup in arc",
      "created": "8 months ago",
      "game": "ARC Raiders"
    },
    {
      "quote": "\"I've been working on my napping skills\" - pup 4/5/26",
      "created": "8 months ago",
      "game": "ARC Raiders"
    },
    {
      "quote": "\"no, i dont give a fuck\" - pup in arc raiders",
      "created": "7 months ago",
      "game": "ARC Raiders"
    },
    {
      "quote": "\"no, I'm died\" -pup, 2026",
      "created": "6 months ago",
      "game": "-"
    },
    {
      "quote": "\"Ah yes, thank you for bringing me somebody to bounce on\" -pup, 2026",
      "created": "6 months ago",
      "game": "-"
    },
    {
      "quote": "\"I mean the white monster itself is dinner, obviously\" -pup",
      "created": "6 months ago",
      "game": "-"
    },
    {
      "quote": "\"she's flourishing, she's showing off, very demure, much bitch.\" -hellcrossse, 2026",
      "created": "6 months ago",
      "game": "-"
    },
    {
      "quote": "\"the family friendly name? white strings incant... what is it, a tampon?\" -pup, 2026",
      "created": "5 months ago",
      "game": "-"
    },
    {
      "quote": "\"caps doing great\" - pup 7/8/26",
      "created": "5 months ago",
      "game": "ELDEN RING"
    },
    {
      "quote": "\"I didn't abandon you, i just left you to die\" - Gabe 7/8/26",
      "created": "5 months ago",
      "game": "ELDEN RING"
    },
    {
      "quote": "\"wake up in the morning feeling like 6-7, put my makeup on head out the door to see the imaginary lawn mower\" -swerve, 2026",
      "created": "4 months ago",
      "game": "Mistfall Hunter"
    },
    {
      "quote": "\"shame, so to add a quote type \"Iquote add\" then add quote after. profou20Yuppers \" -hellcrossse 2026",
      "created": "2 months ago",
      "game": "Mortal Shell II"
    },
    {
      "quote": "\"you got the oopie goopies gabe\" -pup, 2026",
      "created": "2 months ago",
      "game": "Mortal Shell II"
    },
    {
      "quote": "\"im locked out, i need a locksmith\" -cap, 2026",
      "created": "2 months ago",
      "game": "Marvel Rivals"
    },
    {
      "quote": "\"I chuckle every time you die, cause you feel my pain\" -kurai 2026",
      "created": "2 months ago",
      "game": "Mortal Shell II"
    }
  ]
};
