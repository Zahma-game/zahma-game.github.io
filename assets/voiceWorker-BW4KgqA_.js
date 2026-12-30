const e=/* @__PURE__ */ new Map,t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map,r=e=>e.replace(/[\u0640\u064b-\u065f]/g,``).replace(/[إأآ]/g,`ا`).replace(/[^ء-ي٠-٩0-9 ]/g,` `).trim().replace(/ +/g,` `);function i(i,a,o,s){let c={text:[a,o],phones:s};if(e.set(i,c),t.set(r(a),c),i.startsWith(`en.`))return;let l=r(a).split(` `),u=s.replace(/[!,?^']/g,``).split(` `);l.length===u.length&&l.forEach((e,t)=>{n.has(e)||n.set(e,u[t].replace(/:/g,``))})}for(let e of`hello|السلام عليكم|Peace be with you|essalAm 3alEkom
reply|وعليكم السلام|And peace be with you|we3alEkom essalAm
welcome|أهلاً وسهلاً|Welcome|ahlan wesahlan
ahlan|أهلاً|Hello|ahlan
how|إزيّك؟|How are you?|ezzayyak?
good|الحمد لله|All good, thank God|elHamdo lellAh
morning|صباح الخير|Good morning|SabAH elxEr
light|صباح النور|Morning to you too|SabAH ennUr
full|صباح الفل|Morning!|SabAH elfol!
evening|مساء الخير|Good evening|masA2 elxEr
roses|مساء الورد|Lovely evening|masa2 elward
news|إيه الأخبار؟|What’s new?|Eh elaxbAr?
friend|إزيّك يا صاحبي؟|How are you, friend?|ezzayyak ya SAHbi?
bright|منوّر الحتّة!|Good to see you around!|menawwar elHetta!
return|أهلاً يا أسطى، منوّر تاني!|Good to see you again, driver!|ahlan ya 2osTa, menawwar tAni!
boss|إزيّك يا أسطى؟|How’s it going, driver?|ezzayyak ya 2osTa?
fine|كله تمام|All good|kollo tamAm
best|زي الفل|Just great|zayy elfol
bye|مع السلامة|Goodbye|ma3a ssalAma
later|أشوفك على خير يا أسطى|See you around, boss|aJUfak 3ala xEr ya 2osTa
safe|بالسلامة، خلّي بالك من نفسك|Drive safe. Take care|bessalAma, xalli bAlak men nafsak
thanks|شكراً|Thanks|Jokran
million|ألف شكر|Thanks a million|alf Jokr
thank|متشكر أوي|Thanks so much|motJakkir awi
hands|تسلم إيدك يا أسطى|Thanks, driver|teslam Idak ya 2osTa
cheers|تسلم|Cheers|teslam
kind|ربنا يخليك|Bless you|rabbena yxallIk
welcome2|العفو|You’re welcome|el3afw
sorry|معلش|Sorry|ma3leJ
excuse|بعد إذنك|Excuse me|ba3d eznak
please|لو سمحت|Please|law samaHt
here|اتفضّل|Here you go|etfaDDal
wait|ثانية واحدة|One moment|sanya waHda
osta|يا أسطى!|Driver!|ya 2osTa!
taxi|تاكسي!|Taxi!|tAksi:!
stop|على جنب|Pull over|3ala gamb
side|على جنب يا أسطى|Pull over, driver|3ala gamb ya 2osTa
herePlease|هنا لو سمحت|Here, please|hena law samaHt
hereBoss|هنا يا أسطى|Here, boss|hena ya 2osTa
over|أهو هنا|Right here|aho hena
getOff|نزّلني هنا، الباقي خطوتين|Here’s great. Two steps from here|nazzelni hena, elbA2i xaTwetEn
perfect|هنا زي الفل. تسلم|Perfect spot. Cheers|hena zayy elfol, teslam
straight|على طول|Straight ahead|3ala TUl
right|يمين|Right|yemIn
left|شمال|Left|JemAl
first|أول يمين|First right|awwel yemIn
next|تاني شمال|Second left|tAni JemAl
forward|قدّام شوية|A bit further|2oddAm Jewayya
back|ارجع ورا|Back up|erga3 wara
corner|عند الناصية|At the corner|3and ennASya
lights|بعد الإشارة|After the lights|ba3d el2eJAra
bridge|من فوق الكوبري|Over the bridge|men fO2 elkobri
square|عند الميدان|At the square|3and elmedAn
station|عند المحطة|At the station|3and elmaHaTTa
school|قدّام المدرسة|Outside the school|2oddAm elmadrasah
meter|شغّل العدّاد|Start the meter|JaGGal el3addAd
slow|على مهلك|Take it easy|3ala mahlak
easy|براحة شوية!|Slow down a little!|berAHa Jewayya!
hurry|بسرعة لو سمحت|Quickly, please|besor3a law samaHt
late|خلاص اتأخرت|I’m late already|xalAS et2axxart
go|يلا بينا يا أسطى|Let’s go, boss|yalla bIna ya 2osTa
off|توكل على الله|Off we go, God willing|etwakkel 3ala llAh
road|ربنا يسهل الطريق|May the road be easy|rabbena yesahhel eTTarI2
ready|أهو كده تمام|Right, all set|aho keda tamAm
stopped|شكراً إنك وقفت|Thanks for stopping|Jokran ennak we2eft
sit|أنا هقعد ورا، معلش|I’ll sit in the back if that’s OK|ana ha23od wara, ma3leJ
door|الباب قفل كويس كده؟|Did that door catch?|elbAb 2afal kowayyes keda?
window|زرار الإزاز فين لو سمحت؟|Where’s the window switch, please?|zorAr el2ezAz fEn law samaHt?
ac|في تكييف؟|Is there AC?|fI takyIf?
warm|الجو نار، مفيش تكييف؟|It’s boiling. No AC?|elgaww nAr, mafIJ takyIf?
melt|أنا بسيح|I’m melting|ana basIH
bossLate|يا أسطى! عندي ميعاد وهتأخر|Boss! I have an appointment and I’m late|ya 2osTa, 3andi me3Ad wahat2axxar!
discount|ممكن بسعر الطلبة؟ والنبي|Student price? Please?|momken bese3r eTTalaba, wennabi?
grandma|يا ابني خدني معاك، رجلي مش شايلاني|Take me along, son. My legs are giving out|yabni xodni ma3Ak, regli meJ JaylAni
groom|أنا العريس! القاعة مليانة وأنا لسه هنا!|I’m the groom! The hall’s full and I’m still here!|ana el3arIs, el2A3a malyAna wana lessa hena!
baby|على المستشفى بسرعة! أنا بولد!|To the hospital, now! The baby’s coming!|3ala elmostaJfa besor3a, ana bawled!
cat|القط في البوكس، ما تخافش|The cat’s in the carrier, don’t worry|el2oTT felboks, ma txAfJ
arrival|وصلنا الحمد لله|We arrived, thank God|weSelna elHamdo lellAh
tip|خد دول علشانك|Here, a little extra|xod dOl 3aJAnak
bestCab|أحسن سواق في القاهرة|Best driver in Cairo|aHsan sawwA2 fel2Ahira
howMuch|بكام؟|How much?|bekAm?
fare|الأجرة كام؟|What’s the fare?|el2ogra kAm?
change|معاك فكة؟|Got change?|ma3Ak fakka?
keep|خلّي الباقي|Keep the change|xalli elbA2i
expensive|غالي أوي|Too expensive|GAli awi
last|آخر كلام؟|Final offer?|Axer kalAm?
enough|كفاية كده|That’s enough|kefAya keda
deal|اتفقنا|Deal|ettafa2na
yes|أيوه|Yes|aywa
no|لأ|No|la2
ok|ماشي|OK|mAJi
sir|حاضر يا سيدي|As you wish, sir|HADer ya sIdi
fineGo|ماشي، ماشي، بس يلا|Fine, fine, just go|mAJi, mAJi, bas yalla
pay|غالي بس هركب|Expensive, but I’ll get in|GAli bas harkab
tooMuch|لا يا عم، ده كتير|No way, that’s too much|la2 ya 3amm, da ketIr
abroad|ليه هو أنا مسافر؟|Why, am I going abroad?|lEh howwa ana mesAfer?
limit|آخري اللي قلته|What I said is my limit|Axri elli 2olto
metro|خلاص، هاخد المترو|I’ll take the metro|xalAS, hAxod elmetro
fair|طالما لحد هناك، ماشي|All the way there? Fair enough|TAlama leHadd henAk, mAJi
budget|لأ، على قدّنا لو سمحت|Let’s keep it within budget|la2, 3ala 2addena law samaHt
agreed|بلاش نضيّع وقت. موافقين|Let’s save time. Agreed|balAJ neDayya3 wa2t, mewaf2In
lower|طب ما تيجي إنت تنزّل شوية؟|Could you come down a little?|Tab ma tIgi enta tenazzel Jewayya?
walk|شكراً، هتمشّى شوية|Thanks anyway. I’ll walk a bit|Jokran, hatmaJJa Jewayya
watch|حاسب يا أسطى!|Watch it, driver!|HAseb ya 2osTa!
look|فتّح يا أسطى!|Open your eyes, driver!|fattaH ya 2osTa!
what|إيه ده يا عم!|What was that, man!|Eh da ya 3amm!
blind|مش شايف؟!|Can’t you see?!|meJ JAyeff?!
paint|العربية! ده لسه دهان جديد|My car! That was new paint|el3arabeyya, da lessa dahAn gedId!
care|خد بالك من الجنب!|Watch the side!|xod bAlak men elgamb!
safeHit|معلش معلش، جت سليمة|Never mind, no harm done|ma3leJ ma3leJ, gat salIma
mirror|طب بص في المراية!|Check your mirror!|Tab boSS felmerAya!
double|حاسب! حاسب!|Careful! Careful!|HAseb, HAseb!
crash|إيه ده؟ خبطنا!|What was that? We hit something!|Eh da, xabaTna!
protect|يا ساتر يا رب|Lord protect us|ya sAter ya rabb
bumper|ده صوت الإكصدام؟|Was that the bumper?|da SOt el2eksedAm?
heart|وقّف! قلبي وقف!|Stop! My heart stopped!|wa22af, 2albi we2ef!
okThere|إنت كويس؟|You OK?|enta kowayyes?
licence|وقّف يا أسطى! رخصك!|Stop, boss! Your licence!|wa22af ya 2osTa, roxaSak!
found|لقيت الموبايل يا أسطى!|Found the phone, boss!|la2Et elmobAyl ya 2osTa!
mobile|الموبايل معايا، هنا!|Over here! Got the phone!|elmobAyl ma3Aya, hena!
ring|التليفون ده بيرنّ من الصبح!|This phone’s been ringing all morning!|ettelefOn da beyerenn men eSSobH!
potato|يا عم يا بطاطس!|You potato!|ya 3amm ya baTATes!
pilot|على فين يا طيّار؟|Where to, hotshot?|3ala fEn ya TayyAr?
licence2|جبت الرخصة منين؟|Where’d you get that licence?|gebt erroxSa menEn?
garage|هو الشارع بتاعك؟|Is this your private road?|howwa eJJAri3 betA3ak?
sleep|اصحى يا عم!|Wake up, man!|eSHa ya 3amm!
onions|ناقل بصل؟|Hauling onions?|nA2el baSal?
horn|كفاية كلاكسات، دماغي|Enough honking, my head|kefAya kalaksAt, demAGi
formula|إحنا مش في فورميلا|This isn’t Formula One|eHna meJ fi fOrmila
jam|يا دي الزحمة|Oh, this traffic|ya di zzaHma
ahead|هو في إيه قدام؟|What’s going on up ahead?|howwa fI Eh 2oddAm?
accident|أكيد في حد عمل حادثة|Someone must have crashed|akId fI Hadd 3amal Hadsa
clear|أهو كده، الطريق فتح|There we go, the road’s clear|aho keda, eTTarI2 fataH
stuck|إحنا واقفين من ساعة|We’ve been here an hour|eHna wa2fIn men sA3a
bump|يا ساتر! ده مطب ولا جبل؟|Was that a bump or a mountain?|ya sAter, da maTabb walla gabal?
fly|إحنا طرنا يا عمّ!|We just took off!|eHna Torna ya 3amm!
ouch|آه يا ضهري! واحدة واحدة يا أسطى|Ow, my back! Easy, driver|Ah ya Dahri, waHda waHda ya 2osTa!
again|مش راكب معاك تاني|Never riding with you again|meJ rAkeb ma3Ak tAni
nerves|حرام عليك أعصابي|My poor nerves|HarAm 3alEk a3SAbi
letMe|نزّلني هنا! همشي أحسن|Let me out here! I’ll walk|nazzelni hena, hamJi aHsan!
enoughNow|خلاص خلاص، نزّلني|Enough, let me out|xalAS xalAS, nazzelni
laugh|[ضحك]|[Laughter]|ha ha ha hA!
chuckle|[ضحكة خفيفة]|[Chuckles]|he he he
sigh|[تنهيدة]|[Sigh]|h:a::hh
phew|أوف!|Phew!|2U:ff
ah|آه!|Ow!|2A:h!
hmm|[همهمة]|[Humming]|mm: hm:
wow|يا سلام!|Wonderful!|ya salA:m!
nice|يا حلاوة! عدّينا بالشعرة|Beautiful! We made it by a hair|ya HalAwa, 3addEna beJJa3ra!
artist|الله عليك يا فنان|Brilliant, maestro|allAh 3alEk ya fannAn
thread|سلكت يا معلم|Threaded it, boss|seleket ya m3allem
howDid|إزاي؟! إزاي؟!|How?! How?!|ezzAy, ezzAy?!
park|ارجع يا باشا، ارجع، بس كده!|Back it up, boss. There!|erga3 ya bAJa, erga3, bas keda!
space|سيب لي مطرح للعربية اللي وراك|Leave a spot for the car behind you|sIb li maTraH lel3arabeyya elli warAk
clearRight|يمينك فاضي يا أسطى|You’re clear on the right, boss|yemInak fADi ya 2osTa
seller.scrap|روبابيكيا!|Old things for sale?|^rOba bEkya:::!
seller.old|بيكيا! أي حاجة قديمة!|Buying anything old!|^bE:kya:, ayyi HAga 2adI:ma!
seller.tomato|مجنونة يا طماطم!|Tomatoes! Crazy prices!|^magnU:na ya TamATe:m!
seller.greens|خضار يا هانم!|Fresh greens, madam!|^xoDA:r ya hA:nem!
seller.cucumber|خيار يا بلدي!|Local cucumbers!|^xeyA:r ya baladi:!
seller.potato|بطاطس يا عسل!|Lovely potatoes!|^baTA:Tes ya 3asa:l!
seller.orange|برتقان يا سكّر!|Sweet oranges!|^borto2A:n ya sokka:r!
seller.melon|عالسكين يا بطيخ!|Watermelon! Cut to order!|^3assekkI:n ya baTTI::x!
seller.gas|أنابيب! أنابيب!|Gas cylinders!|^anabI:b, anabI::b!
seller.gas2|الأنبوبة يا ستّ الكل!|Gas refills, madam!|^el2anbU:ba ya sett elkoll!
seller.juice|عرقسوس يا عطشان!|Thirsty? Liquorice juice!|^3er2esU:s ya 3aTJA:n!
seller.cold|بارد يا عرقسوس!|Cold liquorice juice!|^bA:red ya 3er2esU::s!
seller.corn|درة مشوي!|Roast corn!|^dora maJwi:::!
seller.hot|سخنة يا درة!|Hot corn!|^soxna ya do:ra:!
seller.yam|بطاطا سخنة!|Hot sweet potatoes!|^baTA:Ta soxna:!
seller.bread|عيش سخن!|Hot bread!|^3E:J soxan!
seller.tea|شاي! قهوة!|Tea! Coffee!|^JA:y, 2ahwa:!
seller.water|ميّة ساقعة!|Cold water!|^mayya sa23a:!
bus.ramses|رمسيس رمسيس!|Ramses! Ramses!|^ramsIs ramsI:s!
bus.giza|جيزة! جيزة!|Giza! Giza!|^gIza gI:za!
bus.haram|هرم! مشعل!|Haram! Meshaal!|^haram, meJ3a:l!
bus.faisal|فيصل! آخر فيصل!|Faisal! End of Faisal!|^fESal, Axer fE:Sal!
bus.ataba|عتبة! موسكي!|Ataba! Muski!|^3ataba mU:ski!
bus.shubra|شبرا الخيمة!|Shubra El Kheima!|^Jobra lxE:ma!
bus.helwan|حلوان! حلوان!|Helwan! Helwan!|^HelwAn HelwA:n!
bus.marg|المرج! المرج!|El Marg! El Marg!|^elmarg elma:rg!
bus.tahrir|تحرير! تحرير!|Tahrir! Tahrir!|^taHrIr taHrI:r!
bus.moneeb|منيب! منيب!|Moneeb! Moneeb!|^monIb monI:b!
bus.nasr|مدينة نصر! الحي العاشر!|Nasr City! Tenth District!|^madInet naSr, elHayy el3A:Jer!
bus.abbas|عباسية! عباسية!|Abbasseya! Abbasseya!|^3abbasEyya 3abbasE:ya!
bus.october|أكتوبر! حُصري!|October! Hosary!|^oktObar, HoSa:ri!
bus.maadi|معادي! معادي!|Maadi! Maadi!|^ma3Adi ma3A:di!
bus.one|واحد ونطلع!|One more and we leave!|^wAHed wneTla3!
bus.two|اتنين ورا يا جماعة!|Two in the back, folks!|^etnEn wara ya gamA3a!
bus.last|آخر كرسي!|Last seat!|^Axer korsi:!
bus.fare|الأجرة قدّام يا جماعة|Pass the fare up front, folks|el2ogra 2oddAm ya gamA3a
metro.next|المحطة القادمة|Next station|elmaHaTTa elqAdema
metro.sadat|محطة السادات|Sadat station|maHaTTet essadAt
metro.dokki|محطة الدقي|Dokki station|maHaTTet eddo22i
metro.opera|محطة الأوبرا|Opera station|maHaTTet el2obera
metro.shohada|الشهداء، محطة تبادلية|Al Shohadaa, interchange station|eJJohadA2, maHaTTa tabAdoleyya
metro.ataba|المحطة القادمة، العتبة|Next station, Ataba|elmaHaTTa elqAdema, el3ataba
metro.doors|برجاء الابتعاد عن الأبواب|Please stand clear of the doors|beragA2 elebte3Ad 3an el2abwAb
metro.platform|برجاء الوقوف خلف الخط الأصفر|Please stand behind the yellow line|beragA2 elwoqUf xalf elxaTT el2aSfar
metro.transfer|تغيير للخط التاني|Change for Line Two|taGyIr lelxaTT ettAni
train.cairo|محطة مصر، القاهرة|Misr station, Cairo|maHaTTet maSr, elqAhira
train.alex|قطار إسكندرية|Alexandria train|qeTAr eskendereyya
train.aswan|القطار المتجه إلى أسوان|Train to Aswan|elqeTAr elmottageh ila aswAn
train.one|رصيف رقم واحد|Platform one|raSIf raqam wAHed
train.arrival|انتبه، قطار داخل المحطة|Attention, train approaching|entabeh, qeTAr dAxel elmaHaTTa
train.bags|من فضلك، راجع أمتعتك|Please check your belongings|men faDlak, rAge3 amte3tak
news.cairo|هنا القاهرة|This is Cairo|honA elqAhira
news.traffic|وإليكم النشرة المرورية|And now the traffic report|wa2elEkom ennaJra elmorUreyya
news.roads|نتابع حركة المرور على الدائري|We’re following traffic on the Ring Road|notAbe3 Haraket elmorUr 3ala eddA2eri
news.weather|والآن مع أحوال الطقس|And now the weather|wal2An ma3a aHwAl eTTaqs
news.rain|أمطار على القاهرة الكبرى|Rain over Greater Cairo|amTAr 3ala elqAhira elkobra
news.close|شكراً لحسن استماعكم|Thank you for listening|Jokran leHosn estemA3ekom
race.ready|جاهزين؟|Ready?|gahzIn?
race.3|تلاتة!|Three!|talAta!
race.2|اتنين!|Two!|etnEn!
race.1|واحد!|One!|wAHed!
race.go|انطلق!|Go!|enTale2!
race.final|آخر لفة!|Final lap!|Axer laffa!
race.win|المركز الأول!|First place!|elmarkaz el2awwel!
race.finish|خط النهاية!|Finish line!|xaTT ennehAya!
rival.next|الجاي عليّا!|Next one’s mine!|elgAy 3alayya!
rival.catch|ورّيني هتلحقني إزاي!|Let’s see you catch me!|warrIni hatelHa2ni ezzAy!
rival.pass|استنى يا نجم!|Wait up, superstar!|estanna ya negm!
rival.well|حلوة منك!|Nice move!|Helwa mennak!
rival.close|لسه مخلصناش!|It’s not over yet!|lessa maxallaSnAJ!
rival.see|أشوفك عند النهاية!|See you at the finish!|aJUfak 3and ennehAya!
rival.clean|سواقة نضيفة!|Clean driving!|sewA2a neDIfa!
rival.congrats|مبروك يا بطل!|Congrats, champ!|mabrUk ya baTal!
crowd.goal|جووول!|Goal!|^gO:::::l!
crowd.yalla|يلا! يلا!|Come on! Come on!|^yalla, yalla!
crowd.bravo|برافو!|Bravo!|^brA:vo!
crowd.more|كمان! كمان!|One more! One more!|^kamAn, kamA:n!
crowd.oh|ياااه!|Whoa!|^yA::::h!
kid.pass|باصي هنا!|Pass it here!|bASi hena!
kid.ball|الكورة يا كابتن!|The ball, captain!|elkOra ya kabten!
kid.shoot|شوط! شوط!|Shoot! Shoot!|JUT JUT!
kid.tag|مسكتك!|Got you!|mesektak!
kid.wait|استنّوني!|Wait for me!|estannU:ni!
kid.turn|دوري أنا!|My turn!|dOri ana!
kid.out|برّه!|Out!|barra!
kid.run|اجري!|Run!|egri!
kid.hide|غمّض عينك!|Close your eyes!|GammaD 3Enak!
talk.tea|واحد شاي مظبوط|One tea, medium sugar|wAHed JAy maZbUT
talk.hi|إيه يا عم، عامل إيه؟|Hey, how are you doing?|Eh ya 3amm, 3Amel Eh?
talk.good|تمام والله|Really good|tamAm wallAhi
talk.tomorrow|بكرة إن شاء الله|Tomorrow, God willing|bokra en JA2 allAh
talk.call|هبقى أكلمك|I’ll call you|hab2a akallemak
talk.yeah|آه، فاهمك|Yeah, I get you|Ah, fAhmak
talk.soon|أنا جاي أهو|I’m on my way|ana gAy aho
talk.where|إنت فين دلوقتي؟|Where are you now?|enta fEn delwa2ti?
talk.really|بجد؟|Really?|begadd?
en.taxi|هالو! تاكسي! كم؟|Hello! Taxi! How much?|h@lOw, taksi, haw mVtJ?
en.cairo|شكرًا! عايز أشوف القاهرة على حقيقتها|Thanks! I want to see the real Cairo|Fanks, ay wont t@ sI W@ RIl kayROw
en.lines|هو الخط الأبيض ده معناه إيه؟|What do these white lines on the road mean?|wVt du WIz wayt laynz on W@ ROwd mIn?
en.parking|في بلدنا ده اسمه حادثة، هنا اسمه ركنة|Back home we call that an accident. Here it is parking|bak hOwm wi kOl Wat an aksid@nt, hiR it iz pARkiN
en.wow|واو! عدّينا من هنا إزاي؟|Wow! How did we fit through there?|waw, haw did wi fit FRU WeR?
en.thanks|شكراً جزيلاً|Thank you very much|FaNk yu veRi mVtJ
en.stop|ممكن نقف هنا؟|Can we stop here?|kan wi stop hiR?
en.please|هنا من فضلك|Here, please|hiR plIz
en.airport|المطار من فضلك|Airport, please|eRpORt plIz
en.hotel|على الفندق|To the hotel|tu W@ hOwtel
en.pyramids|على الأهرامات|The pyramids, please|W@ piR@midz plIz
en.slower|ممكن أبطأ شوية؟|A bit slower please|@ bit slOw@R plIz
en.beauty|يا سلام على المنظر!|What a beautiful view!|wVt @ byUtif@l vyU!
en.great|ممتاز!|Great!|gREyt!
en.bye|أشوفك قريب|See you soon|sI yu sUn`.split(`
`)){let[t,n,r,a]=e.split(`|`);i(t,n,r,a)}const a={0:`Sefr`,1:`wAHed`,2:`etnEn`,3:`talAta`,4:`arba3a`,5:`xamsa`,6:`setta`,7:`sab3a`,8:`tamanya`,9:`tes3a`,10:`3aJara`,11:`HedAJar`,12:`etnAJar`,13:`talattAJar`,14:`arba3tAJar`,15:`xamastAJar`,16:`settAJar`,17:`saba3tAJar`,18:`tamantAJar`,19:`tesa3tAJar`,20:`3eJrIn`,30:`talatIn`,40:`arba3In`,50:`xamsIn`,60:`settIn`,70:`sab3In`,80:`tamanIn`,90:`tes3In`,100:`meyya`,200:`metEn`,300:`toltomeyya`,400:`rob3omeyya`,500:`xomsomeyya`,600:`sottomeyya`,700:`sob3omeyya`,800:`tomnomeyya`,900:`tos3omeyya`,1e3:`alf`};function o(e){if(a[e])return a[e];if(e>1e3)return``;let t=e%10,n=e%100;return e<100?a[t]+` we`+a[e-t]:a[e-n]+` we`+o(n)}for(let e of[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,120,150,200,250,300,500,1e3]){let t=String(e).replace(/\d/g,e=>`٠١٢٣٤٥٦٧٨٩`[+e]);i(`number.`+e,t,``+e,o(e)),e>=3&&i(`price.`+e,t+` ج`,e+` EGP`,(e<=10?o(e).slice(0,-1):o(e))+` genEh`)}const s={ا:`A`,ب:`b`,ت:`t`,ث:`s`,ج:`g`,ح:`H`,خ:`x`,د:`d`,ذ:`z`,ر:`r`,ز:`z`,س:`s`,ش:`J`,ص:`S`,ض:`D`,ط:`T`,ظ:`Z`,ع:`3`,غ:`G`,ف:`f`,ق:`2`,ك:`k`,ل:`l`,م:`m`,ن:`n`,ه:`h`,و:`U`,ي:`I`,ى:`a`,ة:`a`,ء:`2`,ؤ:`2`,ئ:`2`};function c(e){let t=n.get(e);if(t)return t;if(/^[٠-٩0-9]+$/.test(e))return o(+e.replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)));if(e.startsWith(`و`)&&e.length>2)return`we`+c(e.slice(1));if(e.startsWith(`ال`)&&e.length>3){let t=s[e[2]];return`e`+(`tdrzsJSDTZnl`.includes(t)?t:`l`)+c(e.slice(2))}let r=``,i=0;for(let t=0;t<e.length;t++){let n=s[e[t]];n&&(t?`IaA`.includes(r.at(-1))&&(n=n===`I`?`y`:n===`U`?`w`:n):n=n===`A`?`e`:n===`I`?`ya`:n===`U`?`wa`:n,/[aeiAUI]/.test(n)?i=0:((i===2||i===1&&t===1&&!/[ايوىة]/.test(e[t+1]??``))&&(r+=t===1?`a`:`e`,i=0),i++),r+=n)}return r}const l={neighbour:[122,1,1,.09,1,.009],driver:[96,.93,1.05,.06,.78,.015],elder:[115,.965,.83,.18,.77,.038],young:[214,1.15,1.12,.14,1.15,.009],grandma:[173,1.06,.86,.2,.9,.033],boy:[247,1.28,1.14,.075,1.17,.017],girl:[279,1.34,1.09,.14,1.31,.012],tourist:[142,1.025,.94,.12,1.14,.011],announcer:[119,.99,.96,.045,.67,.004],loudspeaker:[189,1.095,.93,.075,.74,.006],caller:[168,1.02,1.18,.06,1.12,.025],seller:[151,.98,.92,.09,1.21,.021],aunt:[191,1.08,1,.09,.94,.017],student:[154,1.07,1.13,.105,1.2,.012],rival:[133,1.04,1.18,.055,1.06,.008],friend:[203,1.12,1.03,.19,1.05,.01]},u=16e3,d=2*Math.PI,f=e=>Math.max(0,Math.min(1,e)),p=e=>e*e*(3-2*e),m={I:[240,2150,2900,.88,0,0,161],E:[388,2207,2781,.96,0,0,156],A:[650,1930,2496,1,0,0,161],O:[419,896,2473,.97,0,0,164],U:[350,670,2350,.88,0,0,165],e:[426,1894,2618,.88,0,0,79],a:[618,1568,2642,.98,0,0,86],o:[429,1163,2476,.92,0,0,82],i:[356,2025,2740,.85,0,0,73],u:[375,890,2410,.86,0,0,76],"@":[492,1490,2510,.74,0,0,65],V:[695,1230,2490,.97,0,0,93],w:[275,700,2250,.64,0,0,64],y:[260,2430,3080,.67,0,0,60],l:[350,1200,2650,.67,0,0,66],r:[405,1490,2280,.68,0,0,45],R:[410,1260,1600,.72,0,0,77],m:[255,1070,2260,.52,0,0,80],n:[275,1620,2660,.54,0,0,72],N:[284,1900,2350,.52,0,0,78],3:[755,1230,2420,.62,.08,1350,93],H:[730,1220,2460,0,.48,1350,110],x:[531,1190,2310,0,.54,1800,98],G:[535,1240,2340,.52,.29,1540,83],h:[540,1550,2440,0,.32,1360,75],s:[342,1810,2920,0,.68,5780,107],z:[342,1810,2920,.38,.47,5250,90],S:[437,1240,2540,0,.65,4670,105],Z:[438,1240,2540,.44,.46,4300,96],J:[388,1880,2540,0,.68,3210,109],j:[388,1880,2540,.42,.47,3110,87],f:[327,1130,2290,0,.34,4360,91],v:[327,1130,2290,.53,.24,4250,76],F:[342,1620,2630,0,.3,4920,81],W:[342,1620,2630,.44,.18,3970,63],p:[273,940,2070,0,.48,1460,85],b:[269,915,2080,.21,.38,1260,69],t:[300,1770,2820,0,.67,4920,72],d:[300,1770,2820,.2,.48,4180,61],T:[396,1190,2530,0,.61,3400,81],D:[396,1190,2530,.23,.46,3120,74],k:[330,2e3,2370,0,.72,2300,90],g:[330,2e3,2370,.22,.49,2150,74],q:[480,1150,2350,0,.62,1710,87],2:[550,1460,2500,0,.11,1160,54]," ":[490,1490,2500,0,0,0,23],",":[490,1490,2500,0,0,0,144]},h=`aAeEiIoOuU@V`;var g=class{a=0;b=0;k=0;y=0;z=0;tune(e,t){let n=d*e/u,r=Math.exp(-Math.PI*t/u);this.a=2*r*Math.cos(n),this.b=-r*r,this.k=Math.sin(n)}tick(e){let t=this.k*e+this.a*this.y+this.b*this.z;return this.z=this.y,this.y=t}};function _(e,t,n=7){let[r,i,a,o,s,c]=l[t],_=()=>((n=Math.imul(1664525,n)+0x3c6ef35f)>>>0)/0x80000000-1,v=e.includes(`^`),y=e.includes(`!`),ee=e.includes(`?`),b=function(e,t){let n=[],r=!1;for(let i of e.slice(0,120)){let e=n.at(-1);i===`'`?r=!0:e&&(i===`:`||e.c===i&&!` ,`.includes(i))?e.d+=Math.round(m[e.c][6]*u*84e-5/t):m[i]&&(n.push({c:i,d:Math.round(m[i][6]*u*.001/t),accent:r,end:0}),r=!1)}let i=0,a=0;for(let e=0;e<=n.length;e++){if(e<n.length&&!` ,`.includes(n[e].c))continue;let r=[];for(let t=i;t<e;t++)h.includes(n[t].c)&&r.push(t);if(r.length&&!r.some(e=>n[e].accent)){let i=r.at(-1),a=r.at(-2),o=e=>n[e].d*t>u*.13,s=a===void 0||o(i)&&i<e-1||i<e-2?i:o(a)||i-a>2?a:r.at(-3)??a;n[s].accent=!0}for(let t=i;t<=e&&t<n.length;t++){let e=n[t];e.accent&&(e.d=Math.round(e.d*1.16)),e.end=a+=e.d}i=e+1}return n}(e,a*(y&&!v?1.05:1)),x=Math.min(u*6,b.at(-1)?.end??0),S=new Float32Array(x+480),C=new g,w=new g,T=new g,E=new g,D=new g;E.tune(3520*i,340);let O=.73,k=0,A=r,j=1,M=1,N=0,P=0,F=0,I=0,L=0,R=0;for(let e=0;e<b.length&&I<x;e++){let{c:n,d:a,accent:l}=b[e],g=b[e-1]?.c??n,z=b[e+1]?.c??n,B=m[n],V=m[g],H=m[z],U=h.includes(n),te=`pbtdTDkgq2`.includes(n),W=`mnN`.includes(n),G=/[STDZq]/.test(g+z),K=n===`h`&&h.includes(z)?H:B,q=U&&G?(B[1]-920)*.53:0,ne=_()*.036,J=0,Y=0,X=0,Z=0,Q=0;for(let e=0;e<a&&I<x;e++,I++){if(!(e&15)){let t=e/a,o=I/x,c=p(f(1-e/(`3H`.includes(g)?920:485))),m=p(f(1-(a-e)/(`3H`.includes(z)?760:410))),h=c*(U?.64:.36),_=m*(U?.48:.52),b=(e,t)=>i*(t+(V[e]-t)*h+(H[e]-t)*_);C.tune(b(0,K[0]+(G&&U?47:0)),W?89:68),w.tune(b(1,K[1]-q),108),T.tune(b(2,K[2]-q*.33),166),D.tune(Math.min(6550,(B[5]||1600)*Math.sqrt(i)),n===`H`?960:1370);let S=(a-e)/u,E=n===`2`?.007:`bdDg`.includes(n)?.014:.027,O=te?S>E?0:Math.exp(88*(S-E)):f(e/165)*f((a-e)/135);Y=B[4]*O;let k=n===`r`?1-.91*Math.sin(Math.PI*t*(a>940?2:1))**4:1;J=B[3]*k*(l?1.08:.92)*(1-.18*o)*(1-.16*c*(V[3]===0)),X=W?.12:n===`l`?.56:n===`3`?.42:1,Z=(1+ne)*(1+s*((l?.157:.046)*Math.sin(Math.PI*t)-.12*o+.045));let A=p(f((o-.73)/.27));Q=r*Z*(1+(ee?.265:-.09)*A+(y?.12:0)+(v?.085+.131*Math.sin(o*d*1.36):0)+.009*Math.sin(I*.0021)+.008*Math.sin(I*.0047)-(n===`3`?.18:0))}A+=(Q-A)*.0032,P+=(J-P)*.021,F+=(Y-F)*.065,O+=A*j/u;let m=k;if(k=0,O>=1){--O;let e=f(O*u/(A*j));m+=e,k=1-e,j=1+_()*(c+(n===`3`?.047:0)),M=1+_()*(.034+c*2)}let h=_(),b=P*(m*M+h*o*.115*(1-Math.cos(O*d)))*Math.sqrt(124/A),$=C.tick(b)+X*(-.61*w.tick(b)+.386*T.tick(b)-.196*E.tick(b))+F*(D.tick(h)*.32+h*.15);(t===`loudspeaker`||t===`announcer`)&&(L+=.105*($-L),R+=(t===`loudspeaker`?.64:.85)*($-L-R),$=R+(t===`loudspeaker`&&I>1392?.216*S[I-1392]:0)),$*=f(I/202)*f((x-I)/330),S[I]=$,N+=$*$}}let z=Math.min(3,.207/Math.sqrt(N/Math.max(1,x)+1e-8));for(let e=0;e<x;e++)S[e]=.93*Math.tanh(z*S[e]);return S}self.onmessage=({data:n})=>{let{key:i,line:a,voice:o}=n,s=function(n){if(typeof n==`string`){let t=e.get(n);if(t)return t;let r=n.trim().slice(0,96);return/^[A-Za-z32@!?,: '^]+$/.test(r)?{text:[r,r],phones:r}:void 0}let i=n[0].split(`·`).at(-1).trim(),a=r(i),o=t.get(a);if(o)return{text:n,phones:o.phones};let s=i.split(/[،,.!؟]/).map(r).filter(Boolean),l=``;for(let e of s){let n=t.get(e)?.phones??e.split(` `).map(c).join(` `);if(l.length+n.length>49&&l)break;l+=(l?`, `:``)+n}if(l)return l.length>52&&(l=l.slice(0,52).replace(/ [^ ]*$/,``)),{text:n,phones:l+(/[؟?]/.test(i)?`?`:i.includes(`!`)?`!`:``)}}(a);if(!s||!Object.hasOwn(l,o)){self.postMessage({key:i});return}let d=_(s.phones,o);if(typeof a==`string`&&a.startsWith(`crowd.`)){let e=new Float32Array(d.length+u*.55);e.set(d);let t=[`young`,`driver`,`student`,`aunt`,`rival`,`boy`];for(let n=0;n<t.length;n++){let r=_(s.phones,t[n],17+n),i=Math.floor((.035+n*.047)*u);for(let t=0;t<r.length&&t+i<e.length;t++)e[t+i]+=r[t]*.52}for(let t=0;t<e.length;t++)e[t]=.93*Math.tanh(.74*e[t]);v(i,s.text,e)}else v(i,s.text,d)};function v(e,t,n){let r=new Uint8Array(Math.ceil(n.length/320));for(let e=0;e<r.length;e++){let t=0;for(let r=e*320;r<Math.min(n.length,e*320+320);r++)t+=n[r]**2;r[e]=Math.min(255,Math.sqrt(t/320)*923)}let i={key:e,text:t,data:n,levels:r,rate:u};self.postMessage(i,{transfer:[n.buffer,r.buffer]})}