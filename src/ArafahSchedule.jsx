import { useState } from "react";
import { useNavigate } from "react-router-dom";

const schedule = [
  {
    id: "fajr",
    time: "FAJR",
    timeAr: "الفجر",
    subtitle: "Dawn Prayer & Morning Adhkar",
    color: "#1a1a2e",
    accent: "#c9a84c",
    icon: "🌙",
    fact: "The Prophet ﷺ said: 'Whoever prays Fajr in congregation and then sits remembering Allah until the sun rises, then prays 2 rakʿah — receives the reward of a complete Hajj and Umrah.' (Tirmidhi) — Don't waste a single minute after salah today.",
    sections: [
      {
        title: "✦ In the Masjid — After Salah",
        items: [
          {
            label: "Ayat al-Kursi",
            repeat: "1×",
            arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...",
            transliteration: "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm...",
            translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence...",
            source: "Surah Al-Baqarah 2:255",
            benefit: "Whoever recites this after every obligatory prayer, nothing stands between them and Jannah except death. (Nasa'i)"
          },
          {
            label: "Surah Al-Ikhlas + Al-Falaq + An-Nas",
            repeat: "3× each",
            arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ / قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ / قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
            transliteration: "Qul huwa Allāhu aḥad / Qul aʿūdhu bi-rabbil-falaq / Qul aʿūdhu bi-rabbin-nās",
            translation: "Say: He is Allah, the One / Say: I seek refuge in the Lord of daybreak / Say: I seek refuge in the Lord of mankind",
            source: "Abu Dawud, Tirmidhi",
            benefit: "These three surahs suffice a person for everything. Al-Ikhlas alone equals one-third of the Quran in reward."
          }
        ]
      },
      {
        title: "✦ Sit in Your Place — Core Morning Adhkar",
        items: [
          {
            label: "Sayyid al-Istighfar (Master of Forgiveness)",
            repeat: "1× with full heart",
            arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
            transliteration: "Allāhumma anta rabbī lā ilāha illā ant, khalaqtanī wa anā ʿabduk, wa anā ʿalā ʿahdika wa waʿdika mastaṭaʿtu. Aʿūdhu bika min sharri mā ṣanaʿtu. Abūʾu laka biniʿmatika ʿalayya wa abūʾu bidhanbī faghfirlī fa-innahū lā yaghfiru dh-dhunūba illā ant",
            translation: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I uphold Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin — so forgive me, for none forgives sins but You.",
            source: "Sahih al-Bukhari",
            benefit: "Whoever says this in the morning with conviction and dies that day enters Jannah. (Bukhari)"
          },
          {
            label: "The #1 Dhikr of Arafah",
            repeat: "10× — then keep repeating ALL DAY",
            arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
            transliteration: "Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr",
            translation: "There is no god but Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things competent.",
            source: "Tirmidhi — Hadith of Arafah",
            benefit: "The Prophet ﷺ said: 'This is the best thing I and every prophet before me ever said.' 10× in the morning = reward of freeing 4 slaves, 100 good deeds written, 100 sins erased, protected from Shaytan till evening. (Bukhari, Muslim)"
          },
          {
            label: "Tasbeeh + Tahmeed + Takbeer",
            repeat: "33× each, then seal with Tahleel",
            arabic: "سُبْحَانَ اللَّهِ × ٣٣ | الْحَمْدُ لِلَّهِ × ٣٣ | اللَّهُ أَكْبَرُ × ٣٣\nثم: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
            transliteration: "Subḥānallāh ×33 | Alḥamdulillāh ×33 | Allāhu akbar ×33\nThen: Lā ilāha illallāhu waḥdahu lā sharīka lah...",
            translation: "Glory be to Allah / All praise to Allah / Allah is Greatest (33 each)\nThen: There is no god but Allah alone, no partner...",
            source: "Sahih Muslim",
            benefit: "Sins forgiven even if they were like the foam of the sea. (Muslim)"
          },
          {
            label: "Protection Dua",
            repeat: "3×",
            arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
            transliteration: "Bismillāhil-ladhī lā yaḍurru maʿas-mihi shayʾun fil-arḍi wa lā fis-samāʾ, wa huwas-samīʿul-ʿalīm",
            translation: "In the name of Allah, with Whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.",
            source: "Abu Dawud, Tirmidhi",
            benefit: "Nothing will harm you for the rest of that day. (Abu Dawud)"
          },
          {
            label: "Dua for Wellbeing",
            repeat: "3×",
            arabic: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ",
            transliteration: "Allāhumma ʿāfinī fī badanī, Allāhumma ʿāfinī fī samʿī, Allāhumma ʿāfinī fī baṣarī, lā ilāha illā ant",
            translation: "O Allah, grant me health in my body. O Allah, grant me health in my hearing. O Allah, grant me health in my sight. There is no god but You.",
            source: "Abu Dawud",
            benefit: "Physical and spiritual health is the foundation of everything else you want to achieve."
          },
          {
            label: "Gratitude Dua",
            repeat: "1×",
            arabic: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
            transliteration: "Allāhumma mā aṣbaḥa bī min niʿmatin aw bi-aḥadin min khalqik, fa-minka waḥdaka lā sharīka lak, falakal-ḥamdu wa lakash-shukr",
            translation: "O Allah, whatever blessing I or any of Your creation have received this morning is from You alone, no partner do You have. To You belongs all praise and thanks.",
            source: "Abu Dawud",
            benefit: "Whoever says this in the morning has given thanks for that entire day. (Abu Dawud) — Gratitude opens the doors of rizq: 'If you are grateful, I will surely increase you.' (Quran 14:7)"
          },
          {
            label: "Tawakkul Dua",
            repeat: "7×",
            arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
            transliteration: "Ḥasbiyallāhu lā ilāha illā huw, ʿalayhi tawakkaltu wa huwa rabbul-ʿarshil-ʿaẓīm",
            translation: "Allah is sufficient for me; there is no god but Him. Upon Him I rely, and He is the Lord of the Magnificent Throne.",
            source: "Abu Dawud",
            benefit: "Allah will take care of your concerns of this world and the next for whoever says this 7× morning and evening. (Abu Dawud)"
          }
        ]
      }
    ]
  },
  {
    id: "ishraq",
    time: "ISHRAQ",
    timeAr: "الإشراق",
    subtitle: "~20 mins after sunrise — Pray 2 Rakʿah",
    color: "#2d1b00",
    accent: "#f4a261",
    icon: "🌅",
    fact: "The Prophet ﷺ said: 'Whoever prays Fajr in congregation, sits remembering Allah until the sun rises, then prays 2 rakʿah — receives the reward of a complete Hajj AND Umrah.' (Tirmidhi) — This is your chance to earn that without leaving home.",
    sections: [
      {
        title: "✦ Pray 2 Rakʿah Ishraq",
        items: [
          {
            label: "After Ishraq — Quran Recitation Block",
            repeat: "As much as you can",
            arabic: "تلاوة القرآن الكريم",
            transliteration: "—",
            translation: "Read Quran freely — start with Al-Fatiha, then Al-Baqarah or wherever you are in your recitation. Every letter = 10 rewards, and on Arafah those rewards are multiplied.",
            source: "Tirmidhi on rewards of Quran",
            benefit: "This is quiet time before the day gets busy. Use it for long recitation."
          },
          {
            label: "SubhanAllahi wa bihamdihi, SubhanAllahil Adheem",
            repeat: "100×",
            arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
            transliteration: "Subḥānallāhi wa biḥamdih, subḥānallāhil-ʿaẓīm",
            translation: "Glory be to Allah and all praise is due to Him; Glory be to Allah, the Magnificent.",
            source: "Bukhari, Muslim",
            benefit: "'Two words light on the tongue, heavy on the scale, beloved to the Most Merciful.' (Bukhari, Muslim) — 100× wipes sins like the foam of the sea."
          }
        ]
      }
    ]
  },
  {
    id: "duha",
    time: "DUHA",
    timeAr: "الضحى",
    subtitle: "Mid-morning — Dhikr, Istighfar & Quran",
    color: "#1a2744",
    accent: "#90caf9",
    icon: "☀️",
    fact: "Today is the Day Allah boasts to the angels about YOU. He says: 'Look at My servants — they have come seeking My mercy even though they have not seen My punishment.' You are included in this even from your home. Keep your tongue moist.",
    sections: [
      {
        title: "✦ Continuous Dhikr — Keep on your tongue all morning",
        items: [
          {
            label: "The Arafah Dhikr — Main Tasbeeh of the Day",
            repeat: "As many times as possible — hundreds of times",
            arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
            transliteration: "Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr",
            translation: "There is no god but Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things competent.",
            source: "Tirmidhi",
            benefit: "The Prophet ﷺ said this is the BEST thing any prophet has ever said. Say it while cooking, walking, resting — never stop."
          },
          {
            label: "Tahleel + Takbeer + Tahmeed + Tasbeeh",
            repeat: "Freely — as much as possible",
            arabic: "لَا إِلَهَ إِلَّا اللَّه | اللَّهُ أَكْبَر | الْحَمْدُ لِلَّه | سُبْحَانَ اللَّه",
            transliteration: "Lā ilāha illallāh | Allāhu akbar | Alḥamdulillāh | Subḥānallāh",
            translation: "There is no god but Allah | Allah is Greatest | All praise to Allah | Glory be to Allah",
            source: "Ahmad — Sahih",
            benefit: "'There are no days greater in sight of Allah than the first 10 of Dhul Hijjah, so increase in Tahleel, Takbeer, and Tahmeed.' (Ahmad)"
          },
          {
            label: "Istighfar",
            repeat: "100× minimum",
            arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
            transliteration: "Astaghfirullāha wa atūbu ilayh",
            translation: "I seek forgiveness from Allah and I turn to Him in repentance.",
            source: "Bukhari, Muslim",
            benefit: "The Prophet ﷺ made istighfar 100x every single day despite being sinless. On Arafah — this opens the floodgates of mercy."
          }
        ]
      },
      {
        title: "✦ Duha Prayer (Optional but highly rewarding)",
        items: [
          {
            label: "Pray 2–8 rakʿah Duha",
            repeat: "Minimum 2 rakʿah",
            arabic: "صلاة الضحى",
            transliteration: "—",
            translation: "Pray between sunrise and midday. 2 rakʿah minimum, up to 8. The Prophet ﷺ said this gives the reward of 360 acts of charity (once for every joint in your body). (Muslim)",
            source: "Sahih Muslim",
            benefit: "Charity for all 360 joints in your body every single morning."
          }
        ]
      }
    ]
  },
  {
    id: "zuhr",
    time: "ZUHR",
    timeAr: "الظهر",
    subtitle: "The Dua window OPENS — Zuhr to Maghrib",
    color: "#1a0a2e",
    accent: "#b39ddb",
    icon: "🕌",
    fact: "The Prophet ﷺ spent the entire period from Zuhr to Maghrib in continuous supplication on Arafah. This is your most important window of the entire year. The Prophet ﷺ said: 'There is an hour on Arafah in which no believing servant asks Allah for good except that Allah answers it.' (Tirmidhi)",
    sections: [
      {
        title: "✦ After Zuhr Salah — Takbeer al-Tashreeq",
        items: [
          {
            label: "Takbeer al-Tashreeq (after every fardh salah today)",
            repeat: "1× after each fardh salah — from Fajr of Arafah until Asr of 13th Dhul Hijjah",
            arabic: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ",
            transliteration: "Allāhu akbar, Allāhu akbar, lā ilāha illallāh, wallāhu akbar, Allāhu akbar, wa lillāhil-ḥamd",
            translation: "Allah is the Greatest, Allah is the Greatest, there is no god but Allah. Allah is the Greatest, Allah is the Greatest, and to Allah belongs all praise.",
            source: "Umar, Ali & Ibn Abbas (RA) — Tafseer Qurtubi",
            benefit: "Umar (RA) used to say Takbeer so loud in his tent that all of Mina echoed with it. Say it loudly and proudly."
          }
        ]
      },
      {
        title: "✦ Zuhr to Asr — Dua Block (Part 1)",
        items: [
          {
            label: "The Greatest Dua of All — Rabbana atina",
            repeat: "Many times",
            arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
            transliteration: "Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāban-nār",
            translation: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
            source: "Surah Al-Baqarah 2:201",
            benefit: "Ibn Abbas (RA) said the Prophet ﷺ recited this dua more than any other on the Day of Arafah. It covers everything — this dunya and akhirah in one sentence."
          },
          {
            label: "For Parents — The Quranic Dua",
            repeat: "Many times — say their names in your heart",
            arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
            transliteration: "Rabbir ḥamhumā kamā rabbayānī ṣaghīrā",
            translation: "My Lord, have mercy on them both as they raised me when I was small.",
            source: "Surah Al-Isra 17:24",
            benefit: "This is the most powerful dua for parents in the entire Quran. Your parents raised you — now you raise your hands for them on the greatest day of the year."
          },
          {
            label: "For Parents — Forgiveness in Both Worlds",
            repeat: "Multiple times",
            arabic: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
            transliteration: "Rabbanāghfir lī wa liwālidayya wa lil-muʾminīna yawma yaqūmul-ḥisāb",
            translation: "Our Lord, forgive me and my parents and the believers on the Day when the account is established.",
            source: "Surah Ibrahim 14:41",
            benefit: "Ask for their forgiveness on the Day sins are wiped — the Day of Arafah — so they face the Day of Judgement with a clean slate."
          },
          {
            label: "For Your Brother & Sister",
            repeat: "Say each name",
            arabic: "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ",
            transliteration: "Rabbanāghfir lanā wa li-ikhwāninallladhīna sabaqūnā bil-īmān",
            translation: "Our Lord, forgive us and our brothers and sisters who came before us in faith.",
            source: "Surah Al-Hashr 59:10",
            benefit: "Include your siblings by name. They are your people in this dunya — ask for them as you would ask for yourself."
          }
        ]
      }
    ]
  },
  {
    id: "asr_maghrib",
    time: "ASR → MAGHRIB",
    timeAr: "العصر إلى المغرب",
    subtitle: "⚡ THE GOLDEN WINDOW — Pour your entire heart out",
    color: "#1a0000",
    accent: "#ff6b6b",
    icon: "🔥",
    fact: "THIS IS IT. This is the most powerful hour of the most powerful day of the year. The Prophet ﷺ spent this entire window in non-stop dua on Arafah. Face the Qibla. Raise your hands. Cry if you can. Ask for absolutely everything. Do not stop until Maghrib adhan.",
    sections: [
      {
        title: "✦ Sit facing Qibla — Hands raised — Don't stop until Maghrib",
        items: [
          {
            label: "The #1 Dua of Arafah — Repeat constantly",
            repeat: "Hundreds of times — keep it on your tongue throughout",
            arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
            transliteration: "Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr",
            translation: "There is no god but Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things competent.",
            source: "Tirmidhi",
            benefit: "The best words ever said by any prophet. Make this the heartbeat of your Arafah."
          },
          {
            label: "Sayyid al-Istighfar — Deep Forgiveness",
            repeat: "Many times with presence of heart",
            arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ...",
            transliteration: "Allāhumma anta rabbī lā ilāha illā ant, khalaqtanī wa anā ʿabduk...",
            translation: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant...",
            source: "Sahih al-Bukhari",
            benefit: "Today is THE day of forgiveness. Allah frees more necks from the Fire today than any other day. Ask sincerely."
          },
          {
            label: "Dua of Ali ibn Abi Talib (RA) on Arafah",
            repeat: "Multiple times",
            arabic: "اللَّهُمَّ أَعْتِقْ رَقَبَتِي مِنَ النَّارِ، وَأَوْسِعْ لِي مِنَ الرِّزْقِ الْحَلَالِ، وَاصْرِفْ عَنِّي فَسَقَةَ الْجِنِّ وَالْإِنسِ",
            transliteration: "Allāhumma aʿtiq raqabatī minan-nār, wa awsiʿ lī minar-rizqil-ḥalāl, waṣrif ʿannī fasaqatal-jinni wal-ins",
            translation: "O Allah, free my neck from the Fire, expand my provision with what is permissible, and keep away from me the wicked ones among the jinn and humankind.",
            source: "Yaqeen Institute — from companion narrations",
            benefit: "Ali (RA) said this dua specifically on Arafah. It combines the 3 greatest requests: salvation, rizq, and protection."
          },
          {
            label: "Dua for Jannah & Protection from Jahannam",
            repeat: "Many times",
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ، وَأَعُوذُ بِكَ مِنَ النَّارِ",
            transliteration: "Allāhumma innī asʾalukal-jannah, wa aʿūdhu bika minan-nār",
            translation: "O Allah, I ask You for Paradise, and I seek refuge with You from the Fire.",
            source: "Abu Dawud",
            benefit: "Today is the day Allah frees the most people from the Fire. Ask specifically for this freedom."
          },
          {
            label: "Dua for Steadfastness on the Deen",
            repeat: "Multiple times",
            arabic: "يَا مُقَلِّبَ الْقُلُوبِ، ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
            transliteration: "Yā Muqallibal-qulūb, thabbit qalbī ʿalā dīnik",
            translation: "O Turner of the hearts, keep my heart steadfast upon Your religion.",
            source: "Tirmidhi",
            benefit: "The Prophet ﷺ made this dua abundantly. Staying on deen is the foundation of every other blessing."
          }
        ]
      },
      {
        title: "✦ Personal Duas — Say by name, out loud or in your heart",
        items: [
          {
            label: "For Mum & Dad — Mercy, Health & Happiness",
            repeat: "Say their names — be specific and personal",
            arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا | اللَّهُمَّ اغْفِرْ لَهُمَا وَارْحَمْهُمَا وَعَافِهِمَا وَاعْفُ عَنْهُمَا",
            transliteration: "Rabbir ḥamhumā kamā rabbayānī ṣaghīrā | Allāhumma ighfir lahumā, warḥamhumā, wa ʿāfihimā, waʿfu ʿanhumā",
            translation: "My Lord, have mercy on them both as they raised me when I was small. | O Allah, forgive them both, have mercy on them, grant them wellbeing, and pardon them.",
            source: "Surah Al-Isra 17:24 + Hisn al-Muslim",
            benefit: "The Prophet ﷺ said: 'When a person dies, all deeds stop except three — one of which is a righteous child who prays for them.' You being alive and raising your hands for them today is one of the greatest gifts you can give your parents."
          },
          {
            label: "For Brother & Sister — Guidance, Success & Jannah",
            repeat: "Say each name separately",
            arabic: "اللَّهُمَّ اهْدِهِمْ وَسَدِّدْهُمْ وَأَصْلِحْ لَهُمْ دِينَهُمْ وَدُنْيَاهُمْ وَآخِرَتَهُمْ",
            transliteration: "Allāhumma ahdi him wa saddid hum wa aṣliḥ lahum dīnahum wa dunyāhum wa ākhiratahum",
            translation: "O Allah, guide them, keep them upright, and set right for them their religion, their worldly life, and their Hereafter.",
            source: "Based on prophetic duas — Hisn al-Muslim",
            benefit: "Ask for them what you'd want for yourself. Ask for their health, their deen, a good spouse for them, their career — be specific."
          },
          {
            label: "For Your Future Wife — The Complete Dua",
            repeat: "Say it with full certainty",
            arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
            transliteration: "Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata aʿyun wajʿalnā lil-muttaqīna imāmā",
            translation: "Our Lord, grant us from our spouses and offspring joy and comfort to our eyes, and make us a leader for the righteous.",
            source: "Surah Al-Furqan 25:74",
            benefit: "Qurrata aʿyun means someone whose sight brings your heart absolute peace and joy — beauty, care, love, all in one. This is the dua of the servants of Ar-Rahman."
          },
          {
            label: "Dua of Zakariyya (AS) — For what feels impossible",
            repeat: "Say it from the depths of your heart",
            arabic: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ",
            transliteration: "Rabbi lā tadharni fardan wa anta khayrul-wārithīn",
            translation: "My Lord, do not leave me alone, and You are the best of inheritors.",
            source: "Surah Al-Anbiya 21:89",
            benefit: "Zakariyya (AS) was old, his wife barren, and he felt completely alone — then Allah gave him Yahya (AS). Nothing is impossible today."
          }
        ]
      },
      {
        title: "✦ Dua for Rizq, Success & Making Your Parents Proud",
        items: [
          {
            label: "The Master Dua for Rizq, Knowledge & Accepted Deeds",
            repeat: "Many times — this is your daily career dua",
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
            transliteration: "Allāhumma innī asʾaluka ʿilman nāfiʿā, wa rizqan ṭayyibā, wa ʿamalan mutaqabbalā",
            translation: "O Allah, I ask You for beneficial knowledge, a good and pure provision, and deeds that are accepted.",
            source: "Sunan Ibn Majah 925 — Sahih",
            benefit: "Three things in one: the knowledge to succeed (your degree + CFA), the halal rizq to share with your family, and deeds accepted by Allah. Recite this every morning after Fajr."
          },
          {
            label: "Dua for Halal Rizq — Free from Haram",
            repeat: "Multiple times",
            arabic: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
            transliteration: "Allāhumma akfinī bi-ḥalālika ʿan ḥarāmik, wa aghnini bi-faḍlika ʿamman siwāk",
            translation: "O Allah, make Your lawful provision sufficient for me so I have no need for what is forbidden, and make me independent through Your grace from everyone other than You.",
            source: "Tirmidhi — Ali ibn Abi Talib (RA) narration",
            benefit: "Ali (RA) was taught this by the Prophet ﷺ. He said: 'If you had debt like the mountain of Seer, Allah will pay it off for you.' This is a dua for total financial freedom."
          },
          {
            label: "Dua for Wealth & Barakah in Provision",
            repeat: "Multiple times",
            arabic: "اللَّهُمَّ أَكْثِرْ مَالِي وَوَلَدِي، وَبَارِكْ لِي فِيمَا أَعْطَيْتَنِي",
            transliteration: "Allāhumma akthir mālī wa waladī, wa bārik lī fīmā aʿṭaytanī",
            translation: "O Allah, increase my wealth and my offspring, and bless me in whatever You have given me.",
            source: "Bukhari — Dua of the Prophet ﷺ for Anas (RA)",
            benefit: "The Prophet ﷺ made this dua for Anas (RA) and he lived to see over 100 descendants. Ask for wealth WITH barakah — not just money, but money that is blessed and lasting."
          },
          {
            label: "Dua of Musa (AS) — For ease, eloquence & open doors",
            repeat: "Multiple times — especially for exams, career, interviews",
            arabic: "رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي، يَفْقَهُوا قَوْلِي",
            transliteration: "Rabbi ishraḥ lī ṣadrī, wa yassir lī amrī, waḥlul ʿuqdatan min lisānī, yafqahū qawlī",
            translation: "My Lord, expand for me my chest, ease for me my task, and untie the knot from my tongue so they may understand my speech.",
            source: "Surah Ta-Ha 20:25-28",
            benefit: "Musa (AS) said this before facing Pharaoh — one of the greatest challenges in history. Say it before every exam, interview, presentation. It opens doors."
          },
          {
            label: "Dua for Ease When Things Feel Hard",
            repeat: "3× before any difficult task",
            arabic: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا",
            transliteration: "Allāhumma lā sahla illā mā jaʿaltahu sahlā, wa anta tajʿalul-ḥazna idhā shiʾta sahlā",
            translation: "O Allah, there is no ease except what You make easy, and You make hardship easy when You will.",
            source: "Sahih Ibn Hibban",
            benefit: "No difficulty in your degree, your CFA, your career or your life is beyond Allah making it easy. He just has to will it."
          },
          {
            label: "Dua for Your Family's Collective Success",
            repeat: "With all of them in your mind",
            arabic: "اللَّهُمَّ أَصْلِحْنَا وَأَصْلِحْ لَنَا، وَبَارِكْ لَنَا فِي أَهْلِنَا وَأَمْوَالِنَا",
            transliteration: "Allāhumma aṣliḥnā wa aṣliḥ lanā, wa bārik lanā fī ahlinā wa amwālinā",
            translation: "O Allah, set us right and set right for us, and bless us in our family and our wealth.",
            source: "Based on prophetic duas",
            benefit: "You want to make your parents proud, share your rizq, be a source of joy for your family — this dua asks Allah to make you and your household flourishing together."
          },
          {
            label: "Dua of Zakariyya — Asking Allah When You Want Everything",
            repeat: "Multiple times",
            arabic: "رَبِّ زِدْنِي عِلْمًا",
            transliteration: "Rabbi zidnī ʿilmā",
            translation: "My Lord, increase me in knowledge.",
            source: "Surah Ta-Ha 20:114",
            benefit: "The ONLY thing the Prophet ﷺ was commanded in the Quran to ask for MORE of. Knowledge is the root of your degree, your CFA, your career, your future. Ask for it on the greatest day."
          }
        ]
      },
      {
        title: "✦ Personal Open Dua — Just talk to Allah",
        items: [
          {
            label: "Your personal dua — no Arabic needed",
            repeat: "As long as you can — until Maghrib adhan",
            arabic: "—",
            transliteration: "Speak in Urdu, English, Arabic — whatever is in your heart",
            translation: "Tell Allah: You want to make your parents proud. You want halal rizq to share without worry. You want to marry a beautiful, righteous woman. You want your family protected. You want success in your degree and CFA. You want to be a source of khair for everyone around you. You want Jannah — for yourself and everyone you love.",
            source: "Tirmidhi — 'In it there is an hour in which no believing servant asks Allah for good except that Allah answers it.'",
            benefit: "You don't need perfect Arabic. You need a sincere heart. Allah knows what you're going to say before you say it — He just wants to hear you ask."
          }
        ]
      }
    ]
  },
  {
    id: "maghrib",
    time: "MAGHRIB & ISHA",
    timeAr: "المغرب والعشاء",
    subtitle: "Evening Adhkar, Gratitude & Close the day",
    color: "#0a1a0a",
    accent: "#a5d6a7",
    icon: "🌙",
    fact: "The day of Arafah ends at Maghrib for non-pilgrims. You made it. Whatever you asked for — believe with certainty that Allah heard every word. The Prophet ﷺ said dua is not rejected on this day. End it in a state of gratitude and hope.",
    sections: [
      {
        title: "✦ Evening Adhkar (after Maghrib)",
        items: [
          {
            label: "Ayat al-Kursi",
            repeat: "1×",
            arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...",
            transliteration: "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm...",
            translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer...",
            source: "Al-Baqarah 2:255",
            benefit: "Protection through the night."
          },
          {
            label: "Al-Ikhlas, Al-Falaq, An-Nas",
            repeat: "3× each",
            arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ...",
            transliteration: "Qul huwa Allāhu aḥad...",
            translation: "Say: He is Allah, the One...",
            source: "Abu Dawud, Tirmidhi",
            benefit: "The Prophet ﷺ recited these 3× every morning and evening for complete protection."
          },
          {
            label: "Evening Gratitude Dua",
            repeat: "1×",
            arabic: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
            transliteration: "Allāhumma mā amsā bī min niʿmatin aw bi-aḥadin min khalqik, fa-minka waḥdaka lā sharīka lak, falakal-ḥamdu wa lakash-shukr",
            translation: "O Allah, whatever blessing I or any of Your creation have received this evening is from You alone, no partner do You have. All praise and thanks belong to You.",
            source: "Abu Dawud",
            benefit: "End the greatest day of the year in a state of gratitude — this closes the day on the best possible note."
          },
          {
            label: "Tawakkul — End of Day",
            repeat: "7×",
            arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
            transliteration: "Ḥasbiyallāhu lā ilāha illā huw, ʿalayhi tawakkaltu wa huwa rabbul-ʿarshil-ʿaẓīm",
            translation: "Allah is sufficient for me; there is no god but Him. Upon Him I rely, and He is the Lord of the Magnificent Throne.",
            source: "Abu Dawud",
            benefit: "Go to sleep knowing Allah is handling everything you asked for today. That is tawakkul."
          }
        ]
      },
      {
        title: "✦ Surahs for Tonight",
        items: [
          {
            label: "Surah Al-Mulk (before sleeping)",
            repeat: "1×",
            arabic: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ...",
            transliteration: "Tabārakal-ladhī bi-yadihil-mulk...",
            translation: "Blessed is He in whose hand is dominion...",
            source: "Tirmidhi, Abu Dawud",
            benefit: "Protects from the punishment of the grave. The Prophet ﷺ never slept without reciting it. End your Arafah night with this."
          }
        ]
      }
    ]
  }
];

const surahs = [
  { name: "Al-Fatiha", desc: "The opening — recite before everything", when: "All day" },
  { name: "Al-Baqarah", desc: "Greatest Surah — repels Shaytan, brings barakah", when: "Morning block" },
  { name: "Ayat al-Kursi", desc: "Greatest single ayah — after every salah", when: "After every salah" },
  { name: "Al-Ikhlas", desc: "= ⅓ of Quran in reward each recitation", when: "3× morning & evening" },
  { name: "Al-Falaq & An-Nas", desc: "Complete protection from all evil", when: "3× morning & evening" },
  { name: "Al-Kahf", desc: "Light between two Fridays — blessed day", when: "Morning or midday" },
  { name: "Al-Burooj", desc: "Allah SWORE by Yawm Arafah in this surah (85:3)", when: "Anytime — very fitting today" },
  { name: "Al-Mulk", desc: "Protection from punishment of the grave", when: "Before sleeping" },
];

export default function ArafahSchedule() {
  const [activeSection, setActiveSection] = useState("fajr");
  const [expandedItems, setExpandedItems] = useState({});
  const navigate = useNavigate();

  const toggleItem = (key) => {
    setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const activeData = schedule.find(s => s.id === activeSection);

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0d0d0d",
      minHeight: "100vh",
      color: "#e8dcc8",
      maxWidth: "100%", overflowX: "hidden",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(180deg, #1a1200 0%, #0d0d0d 100%)",
        padding: "max(32px, env(safe-area-inset-top)) 20px 24px",
        textAlign: "center",
        borderBottom: "1px solid #c9a84c33",
        className: "sticky-header", position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(10px)",
      }}>
        <button onClick={() => navigate("/")} style={{
          background: "none", border: "none", color: "#c9a84c",
          fontSize: "12px", fontFamily: "sans-serif", letterSpacing: "1px",
          cursor: "pointer", marginBottom: "8px", opacity: 0.7,
        }}>← Back</button>
        <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#c9a84c", marginBottom: "6px", fontFamily: "sans-serif" }}>
          ٩ ذو الحجة
        </div>
        <div style={{ fontSize: "26px", fontWeight: "bold", color: "#f5e6c8", marginBottom: "4px" }}>
          Yawm al-Arafah
        </div>
        <div style={{ fontSize: "13px", color: "#8a7a5a", fontFamily: "sans-serif" }}>
          يوم عرفة — Complete Day Schedule
        </div>
        <div style={{ fontSize: "11px", color: "#c9a84c", marginTop: "8px", fontFamily: "sans-serif" }}>
          ✦ Fast today · Face Qibla · Raise your hands · Don't stop ✦
        </div>
      </div>

      {/* Time Navigation */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        padding: "0",
        borderBottom: "1px solid #2a2a2a",
        scrollbarWidth: "none", WebkitOverflowScrolling: "touch",
        background: "#111",
      }}>
        {schedule.map(s => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            style={{
              padding: "14px 16px",
              background: activeSection === s.id ? s.accent + "22" : "transparent",
              border: "none",
              borderBottom: activeSection === s.id ? `2px solid ${s.accent}` : "2px solid transparent",
              color: activeSection === s.id ? s.accent : "#555",
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontSize: "11px",
              fontFamily: "sans-serif",
              fontWeight: activeSection === s.id ? "bold" : "normal",
              letterSpacing: "1px",
              transition: "all 0.2s",
              flexShrink: 0,
            }}
          >
            {s.icon} {s.time}
          </button>
        ))}
      </div>

      {/* Active Section */}
      {activeData && (
        <div style={{ padding: "0 0 40px" }}>

          {/* Section Header */}
          <div style={{
            background: `linear-gradient(135deg, ${activeData.color} 0%, #0d0d0d 100%)`,
            padding: "28px 20px 24px",
            borderBottom: `1px solid ${activeData.accent}33`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
              <span style={{ fontSize: "28px" }}>{activeData.icon}</span>
              <div>
                <div style={{ fontSize: "22px", fontWeight: "bold", color: activeData.accent }}>
                  {activeData.time}
                </div>
                <div style={{ fontSize: "13px", color: "#8a7a5a", fontFamily: "sans-serif" }}>
                  {activeData.subtitle}
                </div>
              </div>
            </div>

            {/* Fact Box */}
            <div style={{
              background: activeData.accent + "15",
              border: `1px solid ${activeData.accent}44`,
              borderRadius: "8px",
              padding: "14px",
              marginTop: "16px",
              fontSize: "13px",
              lineHeight: "1.7",
              color: "#d4c4a0",
              fontFamily: "sans-serif",
              fontStyle: "italic",
            }}>
              📖 {activeData.fact}
            </div>
          </div>

          {/* Sections */}
          {activeData.sections.map((section, sIdx) => (
            <div key={sIdx} style={{ padding: "0 16px" }}>
              <div style={{
                fontSize: "11px",
                letterSpacing: "2px",
                color: activeData.accent,
                fontFamily: "sans-serif",
                fontWeight: "bold",
                padding: "20px 0 12px",
                borderBottom: `1px solid ${activeData.accent}22`,
                marginBottom: "4px",
              }}>
                {section.title}
              </div>

              {section.items.map((item, iIdx) => {
                const key = `${sIdx}-${iIdx}`;
                const isOpen = expandedItems[key];
                return (
                  <div
                    key={iIdx}
                    style={{
                      borderBottom: "1px solid #1f1f1f",
                      overflow: "hidden",
                    }}
                  >
                    {/* Item Header */}
                    <button
                      onClick={() => toggleItem(key)}
                      style={{
                        width: "100%",
                        background: isOpen ? activeData.accent + "10" : "transparent",
                        border: "none",
                        padding: "16px 4px", minHeight: "56px",
                        textAlign: "left",
                        cursor: "pointer",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "12px",
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "15px", color: "#f0e6d0", fontWeight: "bold", marginBottom: "4px" }}>
                          {item.label}
                        </div>
                        <div style={{
                          display: "inline-block",
                          background: activeData.accent + "25",
                          color: activeData.accent,
                          fontSize: "10px",
                          padding: "2px 8px",
                          borderRadius: "20px",
                          fontFamily: "sans-serif",
                          letterSpacing: "1px",
                        }}>
                          {item.repeat}
                        </div>
                      </div>
                      <span style={{ color: activeData.accent, fontSize: "18px", flexShrink: 0, marginTop: "2px" }}>
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {/* Item Body */}
                    {isOpen && (
                      <div style={{ padding: "0 4px 20px" }}>
                        {/* Arabic */}
                        <div style={{
                          background: "#111",
                          borderRadius: "8px",
                          padding: "16px",
                          textAlign: "right",
                          fontSize: "20px",
                          lineHeight: "2.0",
                          color: "#f5e6c8",
                          marginBottom: "12px",
                          direction: "rtl", wordBreak: "break-word", overflowWrap: "break-word",
                          fontFamily: "'Traditional Arabic', 'Arial Unicode MS', Georgia, serif",
                        }}>
                          {item.arabic}
                        </div>

                        {/* Transliteration */}
                        {item.transliteration !== "—" && (
                          <div style={{
                            fontSize: "13px",
                            color: "#a09070",
                            fontStyle: "italic",
                            marginBottom: "10px",
                            lineHeight: "1.6",
                            fontFamily: "sans-serif",
                            padding: "0 2px",
                          }}>
                            {item.transliteration}
                          </div>
                        )}

                        {/* Translation */}
                        <div style={{
                          fontSize: "14px",
                          color: "#d4c4a0",
                          lineHeight: "1.7",
                          marginBottom: "12px",
                          fontFamily: "sans-serif",
                          padding: "0 2px",
                        }}>
                          "{item.translation}"
                        </div>

                        {/* Source */}
                        <div style={{
                          fontSize: "11px",
                          color: activeData.accent,
                          fontFamily: "sans-serif",
                          marginBottom: "10px",
                          letterSpacing: "0.5px",
                        }}>
                          📚 {item.source}
                        </div>

                        {/* Benefit */}
                        <div style={{
                          background: activeData.accent + "12",
                          borderLeft: `3px solid ${activeData.accent}`,
                          padding: "10px 12px",
                          borderRadius: "0 6px 6px 0",
                          fontSize: "12px",
                          color: "#c0b090",
                          lineHeight: "1.7",
                          fontFamily: "sans-serif",
                          fontStyle: "italic",
                        }}>
                          ✦ {item.benefit}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* Surahs Tab — always accessible */}
      <div style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#111",
        borderTop: "1px solid #2a2a2a",
        padding: "12px max(16px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left))",
        zIndex: 50,
      }}>
        <details>
          <summary style={{
            color: "#c9a84c",
            fontSize: "12px",
            fontFamily: "sans-serif",
            letterSpacing: "2px",
            cursor: "pointer",
            listStyle: "none",
            textAlign: "center",
          }}>
            ☰ SURAHS TO READ ALL DAY ▲
          </summary>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            marginTop: "12px",
            maxHeight: "260px",
            overflowY: "auto",
          }}>
            {surahs.map((s, i) => (
              <div key={i} style={{
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: "8px",
                padding: "10px",
              }}>
                <div style={{ color: "#f0e6d0", fontSize: "13px", fontWeight: "bold", marginBottom: "4px" }}>
                  {s.name}
                </div>
                <div style={{ color: "#7a6a4a", fontSize: "11px", fontFamily: "sans-serif", marginBottom: "4px" }}>
                  {s.desc}
                </div>
                <div style={{
                  color: "#c9a84c",
                  fontSize: "10px",
                  fontFamily: "sans-serif",
                  background: "#c9a84c15",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  display: "inline-block",
                }}>
                  {s.when}
                </div>
              </div>
            ))}
          </div>
        </details>
      </div>

      <div style={{ height: "max(80px, calc(80px + env(safe-area-inset-bottom)))" }} />
    </div>
  );
}
