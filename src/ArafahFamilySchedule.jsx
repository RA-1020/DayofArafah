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
            arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
            transliteration: "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm. Lā taʾkhudhuhū sinatun wa lā nawm. Lahū mā fis-samāwāti wa mā fil-arḍ. Man dhalladhī yashfaʿu ʿindahū illā bi-idhnih. Yaʿlamu mā bayna aydīhim wa mā khalfahum. Wa lā yuḥīṭūna bi-shayʾin min ʿilmihī illā bimā shāʾ. Wasiʿa kursiyyuhus-samāwāti wal-arḍ. Wa lā yaʾūduhū ḥifẓuhumā. Wa huwal-ʿaliyyul-ʿaẓīm.",
            translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.",
            source: "Surah Al-Baqarah 2:255",
            benefit: "Whoever recites this after every obligatory prayer, nothing stands between them and Jannah except death. (Nasa'i)"
          },
          {
            label: "Surah Al-Ikhlas",
            repeat: "3×",
            arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۞ اللَّهُ الصَّمَدُ ۞ لَمْ يَلِدْ وَلَمْ يُولَدْ ۞ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
            transliteration: "Qul huwa Allāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahū kufuwan aḥad.",
            translation: "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born. Nor is there to Him any equivalent.",
            source: "Surah Al-Ikhlas 112",
            benefit: "Equals one-third of the Quran in reward each time. 3× = the reward of reciting the whole Quran. (Bukhari)"
          },
          {
            label: "Surah Al-Falaq",
            repeat: "3×",
            arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۞ مِن شَرِّ مَا خَلَقَ ۞ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۞ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۞ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
            transliteration: "Qul aʿūdhu bi-rabbil-falaq. Min sharri mā khalaq. Wa min sharri ghāsiqin idhā waqab. Wa min sharrin-naffāthāti fil-ʿuqad. Wa min sharri ḥāsidin idhā ḥasad.",
            translation: "Say: I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of those who blow on knots, and from the evil of an envier when he envies.",
            source: "Surah Al-Falaq 113",
            benefit: "Complete protection from all external evil and harm. The Prophet ﷺ recited this every morning and evening. (Abu Dawud)"
          },
          {
            label: "Surah An-Nas",
            repeat: "3×",
            arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۞ مَلِكِ النَّاسِ ۞ إِلَٰهِ النَّاسِ ۞ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۞ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۞ مِنَ الْجِنَّةِ وَالنَّاسِ",
            transliteration: "Qul aʿūdhu bi-rabbin-nās. Malikin-nās. Ilāhin-nās. Min sharril-waswāsil-khannās. Alladhī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.",
            translation: "Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers in the breasts of mankind, from among the jinn and mankind.",
            source: "Surah An-Nas 114",
            benefit: "Protection from Shaytan and all internal whispers and doubts. Together Al-Falaq and An-Nas are the Muʿawwidhatain — the two shields. (Tirmidhi)"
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
            benefit: "The Prophet ﷺ said this is the BEST thing any prophet has ever said. 10× in the morning = reward of freeing 4 slaves, 100 good deeds written, 100 sins erased, protected from Shaytan till evening. (Bukhari, Muslim)"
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
            benefit: "Health is the foundation of every other blessing you could ask for."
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
    fact: "Today is the Day Allah boasts to the angels about YOU and your family. He says: 'Look at My servants — they have come seeking My mercy even though they have not seen My punishment.' You are all included in this even from your homes.",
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
            translation: "Pray between sunrise and midday. 2 rakʿah minimum, up to 8. The Prophet ﷺ said this gives the reward of 360 acts of charity — once for every joint in your body. (Muslim)",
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
            label: "The Greatest Dua — Rabbana atina",
            repeat: "Many times",
            arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
            transliteration: "Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāban-nār",
            translation: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
            source: "Surah Al-Baqarah 2:201",
            benefit: "Ibn Abbas (RA) said the Prophet ﷺ recited this dua more than any other on the Day of Arafah. It covers everything — dunya and akhirah in one sentence."
          },
          {
            label: "For Mum & Dad — Mercy (The Quranic Dua)",
            repeat: "Many times — say their names in your heart",
            arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
            transliteration: "Rabbir ḥamhumā kamā rabbayānī ṣaghīrā",
            translation: "My Lord, have mercy on them both as they raised me when I was small.",
            source: "Surah Al-Isra 17:24",
            benefit: "The most powerful dua for parents in the entire Quran. Your parents raised you — now you raise your hands for them on the greatest day of the year."
          },
          {
            label: "For Mum & Dad — Forgiveness on the Day of Judgement",
            repeat: "Multiple times",
            arabic: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
            transliteration: "Rabbanāghfir lī wa liwālidayya wa lil-muʾminīna yawma yaqūmul-ḥisāb",
            translation: "Our Lord, forgive me and my parents and the believers on the Day when the account is established.",
            source: "Surah Ibrahim 14:41",
            benefit: "Ask for their forgiveness on the Day sins are wiped — the Day of Arafah — so they face the Day of Judgement with a clean slate."
          },
          {
            label: "For Mum — Long Life, Health & Happiness",
            repeat: "Multiple times with her in your heart",
            arabic: "اللَّهُمَّ اغْفِرْ لَهَا وَارْحَمْهَا وَعَافِهَا وَاعْفُ عَنْهَا، وَأَكْرِمْ نُزُلَهَا، وَأَطِلْ عُمُرَهَا فِي طَاعَتِكَ وَرِضَاكَ",
            transliteration: "Allāhumma ighfir lahā, warḥamhā, wa ʿāfihā, waʿfu ʿanhā, wa akrim nuzulahā, wa aṭil ʿumurahā fī ṭāʿatika wa riḍāk",
            translation: "O Allah, forgive her, have mercy on her, grant her wellbeing, pardon her, honour her, and extend her life in Your obedience and in Your pleasure.",
            source: "Based on Hisn al-Muslim funeral & health duas",
            benefit: "Ask for your mother's long life specifically — in obedience to Allah, in health, in joy. She deserves every minute of happiness you can ask for her."
          },
          {
            label: "For Brother & Sister — Guidance & Success",
            repeat: "Say each name separately",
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
    fact: "THIS IS IT. The most powerful hour of the most powerful day of the year. The Prophet ﷺ spent this entire window in non-stop dua on Arafah. Face the Qibla. Raise your hands. Cry if you can. Ask for absolutely everything — for yourself and your entire family. Do not stop until Maghrib adhan.",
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
            benefit: "Ali (RA) said this dua specifically on Arafah. Three greatest requests in one: salvation, rizq, and protection."
          },
          {
            label: "Dua for Jannah & Protection from Jahannam",
            repeat: "Many times",
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ، وَأَعُوذُ بِكَ مِنَ النَّارِ",
            transliteration: "Allāhumma innī asʾalukal-jannah, wa aʿūdhu bika minan-nār",
            translation: "O Allah, I ask You for Paradise, and I seek refuge with You from the Fire.",
            source: "Abu Dawud",
            benefit: "Today is the day Allah frees the most people from the Fire. Ask specifically for this freedom — for yourself AND your family."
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
        title: "✦ Family Duas — Say each name, out loud or in your heart",
        items: [
          {
            label: "For Mum — Long Health, Joy & Jannah",
            repeat: "Say her name — be specific and personal",
            arabic: "اللَّهُمَّ اغْفِرْ لَهَا وَارْحَمْهَا وَعَافِهَا وَاعْفُ عَنْهَا، وَأَطِلْ عُمُرَهَا فِي طَاعَتِكَ، وَاجْعَلْ آخِرَ أَيَّامِهَا خَيْرَ أَيَّامِهَا",
            transliteration: "Allāhumma ighfir lahā warḥamhā wa ʿāfihā waʿfu ʿanhā, wa aṭil ʿumurahā fī ṭāʿatik, wajʿal ākhira ayyāmihā khayra ayyāmihā",
            translation: "O Allah, forgive her, have mercy on her, grant her wellbeing, pardon her, extend her life in Your obedience, and make the last of her days the best of her days.",
            source: "Hisn al-Muslim + prophetic dua structure",
            benefit: "'The best of her days' — ask that her old age is full of peace, health, and closeness to Allah. There is no greater gift you can ask for your mother."
          },
          {
            label: "For Dad — Health, Strength & Honour",
            repeat: "Say his name — with full sincerity",
            arabic: "رَّبِّ ارْحَمْهُ كَمَا رَبَّانِي صَغِيرًا، اللَّهُمَّ اغْفِرْ لَهُ وَعَافِهِ وَاعْفُ عَنْهُ وَأَكْرِمْ نُزُلَهُ",
            transliteration: "Rabbir ḥamhu kamā rabbānī ṣaghīrā. Allāhumma ighfir lahu wa ʿāfihi waʿfu ʿanhu wa akrim nuzulah",
            translation: "My Lord, have mercy on him as he raised me when I was small. O Allah, forgive him, grant him wellbeing, pardon him, and honour him.",
            source: "Surah Al-Isra 17:24 + Hisn al-Muslim",
            benefit: "Your father worked hard to give you everything you have. Raise your hands for him today and ask Allah to honour him the way he honoured you."
          },
          {
            label: "For Brother & Sister — Deen, Dunya & Akhirah",
            repeat: "Say each name separately",
            arabic: "اللَّهُمَّ اهْدِهِمْ وَسَدِّدْهُمْ وَأَصْلِحْ لَهُمْ دِينَهُمْ وَدُنْيَاهُمْ وَآخِرَتَهُمْ",
            transliteration: "Allāhumma ahdi him wa saddid hum wa aṣliḥ lahum dīnahum wa dunyāhum wa ākhiratahum",
            translation: "O Allah, guide them, keep them upright, and set right for them their religion, their worldly life, and their Hereafter.",
            source: "Based on prophetic duas — Hisn al-Muslim",
            benefit: "Ask for their health, their deen, their future — be specific. They share your blood. Ask for them like you'd ask for yourself."
          },
          {
            label: "For the Whole Family Together",
            repeat: "With all of them in your mind at once",
            arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
            transliteration: "Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata aʿyun wajʿalnā lil-muttaqīna imāmā",
            translation: "Our Lord, grant us from our spouses and offspring comfort and joy to our eyes, and make us a leader for the righteous.",
            source: "Surah Al-Furqan 25:74",
            benefit: "The dua of the servants of Ar-Rahman. Ask for your entire household to be a source of joy, light, and leadership in goodness."
          },
          {
            label: "For Family's Collective Success & Barakah",
            repeat: "With full certainty",
            arabic: "اللَّهُمَّ أَصْلِحْنَا وَأَصْلِحْ لَنَا، وَبَارِكْ لَنَا فِي أَهْلِنَا وَأَمْوَالِنَا",
            transliteration: "Allāhumma aṣliḥnā wa aṣliḥ lanā, wa bārik lanā fī ahlinā wa amwālinā",
            translation: "O Allah, set us right and set right for us, and bless us in our family and our wealth.",
            source: "Based on prophetic duas",
            benefit: "One dua that covers the whole household — their health, their wealth, their relationships, their future. Say it for all of them."
          }
        ]
      },
      {
        title: "✦ Rizq & Success Duas",
        items: [
          {
            label: "Master Dua — Knowledge, Rizq & Accepted Deeds",
            repeat: "Many times",
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
            transliteration: "Allāhumma innī asʾaluka ʿilman nāfiʿā, wa rizqan ṭayyibā, wa ʿamalan mutaqabbalā",
            translation: "O Allah, I ask You for beneficial knowledge, a good and pure provision, and deeds that are accepted.",
            source: "Sunan Ibn Majah 925 — Sahih",
            benefit: "Three things in one: the knowledge to succeed, the halal rizq to share with family, and deeds accepted by Allah. Recite this every morning after Fajr."
          },
          {
            label: "Dua for Halal Rizq — Free from Haram",
            repeat: "Multiple times",
            arabic: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
            transliteration: "Allāhumma akfinī bi-ḥalālika ʿan ḥarāmik, wa aghnini bi-faḍlika ʿamman siwāk",
            translation: "O Allah, make Your lawful provision sufficient for me so I have no need for what is forbidden, and make me independent through Your grace from everyone other than You.",
            source: "Tirmidhi — Ali ibn Abi Talib (RA) narration",
            benefit: "The Prophet ﷺ said: 'If you had debt like the mountain of Seer, Allah will pay it off for you.' This is a dua for total financial freedom — halal and independent."
          },
          {
            label: "Dua for Ease in All Affairs",
            repeat: "3× before any difficult task",
            arabic: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا",
            transliteration: "Allāhumma lā sahla illā mā jaʿaltahu sahlā, wa anta tajʿalul-ḥazna idhā shiʾta sahlā",
            translation: "O Allah, there is no ease except what You make easy, and You make hardship easy when You will.",
            source: "Sahih Ibn Hibban",
            benefit: "No difficulty in this life is beyond Allah making it easy. He just has to will it — and today He is more generous than any other day."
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
            translation: "Tell Allah everything. Ask for your mum's health and long life. Ask for your dad's strength and honour. Ask for your siblings' success. Ask for your family's rizq and protection. Ask for Jannah — together, all of you. Ask Him to keep your family united, loved, and close to Him.",
            source: "Tirmidhi — 'In it there is an hour in which no believing servant asks for good except that Allah answers it.'",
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
    fact: "The day of Arafah ends at Maghrib. You made it — and so did your family. Whatever you asked for, believe with certainty that Allah heard every word. End this blessed day in gratitude and hope.",
    sections: [
      {
        title: "✦ Evening Adhkar (after Maghrib)",
        items: [
          {
            label: "Ayat al-Kursi",
            repeat: "1×",
            arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
            transliteration: "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm. Lā taʾkhudhuhū sinatun wa lā nawm. Lahū mā fis-samāwāti wa mā fil-arḍ. Man dhalladhī yashfaʿu ʿindahū illā bi-idhnih. Yaʿlamu mā bayna aydīhim wa mā khalfahum. Wa lā yuḥīṭūna bi-shayʾin min ʿilmihī illā bimā shāʾ. Wasiʿa kursiyyuhus-samāwāti wal-arḍ. Wa lā yaʾūduhū ḥifẓuhumā. Wa huwal-ʿaliyyul-ʿaẓīm.",
            translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.",
            source: "Al-Baqarah 2:255",
            benefit: "Protection through the night for you and your entire household."
          },
          {
            label: "Surah Al-Ikhlas",
            repeat: "3×",
            arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۞ اللَّهُ الصَّمَدُ ۞ لَمْ يَلِدْ وَلَمْ يُولَدْ ۞ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
            transliteration: "Qul huwa Allāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahū kufuwan aḥad.",
            translation: "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born. Nor is there to Him any equivalent.",
            source: "Surah Al-Ikhlas 112",
            benefit: "Equals one-third of the Quran in reward. 3× = full Quran reward."
          },
          {
            label: "Surah Al-Falaq",
            repeat: "3×",
            arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۞ مِن شَرِّ مَا خَلَقَ ۞ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۞ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۞ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
            transliteration: "Qul aʿūdhu bi-rabbil-falaq. Min sharri mā khalaq. Wa min sharri ghāsiqin idhā waqab. Wa min sharrin-naffāthāti fil-ʿuqad. Wa min sharri ḥāsidin idhā ḥasad.",
            translation: "Say: I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of those who blow on knots, and from the evil of an envier when he envies.",
            source: "Surah Al-Falaq 113",
            benefit: "Protection from all external evil through the night."
          },
          {
            label: "Surah An-Nas",
            repeat: "3×",
            arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۞ مَلِكِ النَّاسِ ۞ إِلَٰهِ النَّاسِ ۞ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۞ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۞ مِنَ الْجِنَّةِ وَالنَّاسِ",
            transliteration: "Qul aʿūdhu bi-rabbin-nās. Malikin-nās. Ilāhin-nās. Min sharril-waswāsil-khannās. Alladhī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.",
            translation: "Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers in the breasts of mankind, from among the jinn and mankind.",
            source: "Surah An-Nas 114",
            benefit: "The Prophet ﷺ never slept without reciting Al-Ikhlas, Al-Falaq and An-Nas. Together they are the two shields of the believer. (Abu Dawud)"
          },
          {
            label: "Evening Gratitude Dua",
            repeat: "1×",
            arabic: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
            transliteration: "Allāhumma mā amsā bī min niʿmatin aw bi-aḥadin min khalqik, fa-minka waḥdaka lā sharīka lak, falakal-ḥamdu wa lakash-shukr",
            translation: "O Allah, whatever blessing I or any of Your creation have received this evening is from You alone. All praise and thanks belong to You.",
            source: "Abu Dawud",
            benefit: "End the greatest day of the year in a state of gratitude. This is how you seal a day of Arafah."
          },
          {
            label: "Tawakkul — End of Day",
            repeat: "7×",
            arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
            transliteration: "Ḥasbiyallāhu lā ilāha illā huw, ʿalayhi tawakkaltu wa huwa rabbul-ʿarshil-ʿaẓīm",
            translation: "Allah is sufficient for me; there is no god but Him. Upon Him I rely, and He is the Lord of the Magnificent Throne.",
            source: "Abu Dawud",
            benefit: "Go to sleep knowing Allah is handling everything you asked for today — for you and your entire family. That is tawakkul."
          }
        ]
      },
      {
        title: "✦ Surah Before Sleeping",
        items: [
          {
            label: "Surah Al-Mulk",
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
  { name: "Al-Burooj (85)", desc: "Allah SWORE by Yawm Arafah in this surah", when: "Anytime — very fitting" },
  { name: "Al-Mulk", desc: "Protection from punishment of the grave", when: "Before sleeping" },
];

export default function ArafahFamilySchedule() {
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
      maxWidth: "100%",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(180deg, #001a0a 0%, #0d0d0d 100%)",
        padding: "32px 20px 24px",
        textAlign: "center",
        borderBottom: "1px solid #4caf5033",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(10px)",
      }}>
        <button onClick={() => navigate("/")} style={{
          background: "none", border: "none", color: "#4caf50",
          fontSize: "12px", fontFamily: "sans-serif", letterSpacing: "1px",
          cursor: "pointer", marginBottom: "8px", opacity: 0.7,
        }}>← Back</button>
        <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#4caf50", marginBottom: "6px", fontFamily: "sans-serif" }}>
          ٩ ذو الحجة
        </div>
        <div style={{ fontSize: "26px", fontWeight: "bold", color: "#f5e6c8", marginBottom: "4px" }}>
          Yawm al-Arafah
        </div>

      </div>

      {/* Time Navigation */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        padding: "0",
        borderBottom: "1px solid #2a2a2a",
        scrollbarWidth: "none",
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
                <div style={{ fontSize: "13px", color: "#6a8a6a", fontFamily: "sans-serif" }}>
                  {activeData.subtitle}
                </div>
              </div>
            </div>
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
                  <div key={iIdx} style={{ borderBottom: "1px solid #1f1f1f", overflow: "hidden" }}>
                    <button
                      onClick={() => toggleItem(key)}
                      style={{
                        width: "100%",
                        background: isOpen ? activeData.accent + "10" : "transparent",
                        border: "none",
                        padding: "16px 4px",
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

                    {isOpen && (
                      <div style={{ padding: "0 4px 20px" }}>
                        <div style={{
                          background: "#111",
                          borderRadius: "8px",
                          padding: "16px",
                          textAlign: "right",
                          fontSize: "20px",
                          lineHeight: "2.0",
                          color: "#f5e6c8",
                          marginBottom: "12px",
                          direction: "rtl",
                          fontFamily: "'Traditional Arabic', 'Arial Unicode MS', Georgia, serif",
                        }}>
                          {item.arabic}
                        </div>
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
                        <div style={{
                          fontSize: "11px",
                          color: activeData.accent,
                          fontFamily: "sans-serif",
                          marginBottom: "10px",
                          letterSpacing: "0.5px",
                        }}>
                          📚 {item.source}
                        </div>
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

      {/* Surahs Footer */}
      <div style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#111",
        borderTop: "1px solid #2a2a2a",
        padding: "12px 16px",
        zIndex: 50,
      }}>
        <details>
          <summary style={{
            color: "#4caf50",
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
                <div style={{ color: "#5a7a5a", fontSize: "11px", fontFamily: "sans-serif", marginBottom: "4px" }}>
                  {s.desc}
                </div>
                <div style={{
                  color: "#4caf50",
                  fontSize: "10px",
                  fontFamily: "sans-serif",
                  background: "#4caf5015",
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
      <div style={{ height: "80px" }} />
    </div>
  );
}
