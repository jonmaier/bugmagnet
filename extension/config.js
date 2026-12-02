// Menu contents. Edit, then reload the extension on chrome://extensions.
// Item types are described at the top of menu.js.
export default {
  "Counter": {
    "counterstrings": {
      "30": "*3*5*7*9*12*15*18*21*24*27*30*",
      "35": "2*4*6*8*11*14*17*20*23*26*29*32*35*",
      "50": "2*4*6*8*11*14*17*20*23*26*29*32*35*38*41*44*47*50*",
      "100": "*3*5*7*9*12*15*18*21*24*27*30*33*36*39*42*45*48*51*54*57*60*63*66*69*72*75*78*81*84*87*90*93*96*100*",
      "256": "*3*5*7*9*12*15*18*21*24*27*30*33*36*39*42*45*48*51*54*57*60*63*66*69*72*75*78*81*84*87*90*93*96*100*104*108*112*116*120*124*128*132*136*140*144*148*152*156*160*164*168*172*176*180*184*188*192*196*200*204*208*212*216*220*224*228*232*236*240*244*248*252*256*",
      "500": "*3*5*7*9*12*15*18*21*24*27*30*33*36*39*42*45*48*51*54*57*60*63*66*69*72*75*78*81*84*87*90*93*96*100*104*108*112*116*120*124*128*132*136*140*144*148*152*156*160*164*168*172*176*180*184*188*192*196*200*204*208*212*216*220*224*228*232*236*240*244*248*252*256*260*264*268*272*276*280*284*288*292*296*300*304*308*312*316*320*324*328*332*336*340*344*348*352*356*360*364*368*372*376*380*384*388*392*396*400*404*408*412*416*420*424*428*432*436*440*444*448*452*456*460*464*468*472*476*480*484*488*492*496*500*",
      "1000": "*3*5*7*9*12*15*18*21*24*27*30*33*36*39*42*45*48*51*54*57*60*63*66*69*72*75*78*81*84*87*90*93*96*99*103*107*111*115*119*123*127*131*135*139*143*147*151*155*159*163*167*171*175*179*183*187*191*195*199*203*207*211*215*219*223*227*231*235*239*243*247*251*255*259*263*267*271*275*279*283*287*291*295*299*303*307*311*315*319*323*327*331*335*339*343*347*351*355*359*363*367*371*375*379*383*387*391*395*399*403*407*411*415*419*423*427*431*435*439*443*447*451*455*459*463*467*471*475*479*483*487*491*495*499*503*507*511*515*519*523*527*531*535*539*543*547*551*555*559*563*567*571*575*579*583*587*591*595*599*603*607*611*615*619*623*627*631*635*639*643*647*651*655*659*663*667*671*675*679*683*687*691*695*699*703*707*711*715*719*723*727*731*735*739*743*747*751*755*759*763*767*771*775*779*783*787*791*795*799*803*807*811*815*819*823*827*831*835*839*843*847*851*855*859*863*867*871*875*879*883*887*891*895*899*903*907*911*915*919*923*927*931*935*939*943*947*951*955*959*963*967*971*975*979*983*987*991*995*1000*",
      "2000": "*3*5*7*9*12*15*18*21*24*27*30*33*36*39*42*45*48*51*54*57*60*63*66*69*72*75*78*81*84*87*90*93*96*99*103*107*111*115*119*123*127*131*135*139*143*147*151*155*159*163*167*171*175*179*183*187*191*195*199*203*207*211*215*219*223*227*231*235*239*243*247*251*255*259*263*267*271*275*279*283*287*291*295*299*303*307*311*315*319*323*327*331*335*339*343*347*351*355*359*363*367*371*375*379*383*387*391*395*399*403*407*411*415*419*423*427*431*435*439*443*447*451*455*459*463*467*471*475*479*483*487*491*495*499*503*507*511*515*519*523*527*531*535*539*543*547*551*555*559*563*567*571*575*579*583*587*591*595*599*603*607*611*615*619*623*627*631*635*639*643*647*651*655*659*663*667*671*675*679*683*687*691*695*699*703*707*711*715*719*723*727*731*735*739*743*747*751*755*759*763*767*771*775*779*783*787*791*795*799*803*807*811*815*819*823*827*831*835*839*843*847*851*855*859*863*867*871*875*879*883*887*891*895*899*903*907*911*915*919*923*927*931*935*939*943*947*951*955*959*963*967*971*975*979*983*987*991*995*1000*1005*1010*1015*1020*1025*1030*1035*1040*1045*1050*1055*1060*1065*1070*1075*1080*1085*1090*1095*1100*1105*1110*1115*1120*1125*1130*1135*1140*1145*1150*1155*1160*1165*1170*1175*1180*1185*1190*1195*1200*1205*1210*1215*1220*1225*1230*1235*1240*1245*1250*1255*1260*1265*1270*1275*1280*1285*1290*1295*1300*1305*1310*1315*1320*1325*1330*1335*1340*1345*1350*1355*1360*1365*1370*1375*1380*1385*1390*1395*1400*1405*1410*1415*1420*1425*1430*1435*1440*1445*1450*1455*1460*1465*1470*1475*1480*1485*1490*1495*1500*1505*1510*1515*1520*1525*1530*1535*1540*1545*1550*1555*1560*1565*1570*1575*1580*1585*1590*1595*1600*1605*1610*1615*1620*1625*1630*1635*1640*1645*1650*1655*1660*1665*1670*1675*1680*1685*1690*1695*1700*1705*1710*1715*1720*1725*1730*1735*1740*1745*1750*1755*1760*1765*1770*1775*1780*1785*1790*1795*1800*1805*1810*1815*1820*1825*1830*1835*1840*1845*1850*1855*1860*1865*1870*1875*1880*1885*1890*1895*1900*1905*1910*1915*1920*1925*1930*1935*1940*1945*1950*1955*1960*1965*1970*1975*1980*1985*1990*1995*2000*"
    },
    "AlphaNumeric": {
      "30": "a3a5a7a9a12a15a18a21a24a27a30a",
      "35": "2a4a6a8a11a14a17a20a23a26a29a32a35a",
      "50": "2a4a6a8a11a14a17a20a23a26a29a32a35a38a41a44a47a50a",
      "100": "a3a5a7a9a12a15a18a21a24a27a30a33a36a39a42a45a48a51a54a57a60a63a66a69a72a75a78a81a84a87a90a93a96a100a",
      "256": "a3a5a7a9a12a15a18a21a24a27a30a33a36a39a42a45a48a51a54a57a60a63a66a69a72a75a78a81a84a87a90a93a96a100a104a108a112a116a120a124a128a132a136a140a144a148a152a156a160a164a168a172a176a180a184a188a192a196a200a204a208a212a216a220a224a228a232a236a240a244a248a252a256a",
      "500": "a3a5a7a9a12a15a18a21a24a27a30a33a36a39a42a45a48a51a54a57a60a63a66a69a72a75a78a81a84a87a90a93a96a100a104a108a112a116a120a124a128a132a136a140a144a148a152a156a160a164a168a172a176a180a184a188a192a196a200a204a208a212a216a220a224a228a232a236a240a244a248a252a256a260a264a268a272a276a280a284a288a292a296a300a304a308a312a316a320a324a328a332a336a340a344a348a352a356a360a364a368a372a376a380a384a388a392a396a400a404a408a412a416a420a424a428a432a436a440a444a448a452a456a460a464a468a472a476a480a484a488a492a496a500a",
      "1000": "a3a5a7a9a12a15a18a21a24a27a30a33a36a39a42a45a48a51a54a57a60a63a66a69a72a75a78a81a84a87a90a93a96a99a103a107a111a115a119a123a127a131a135a139a143a147a151a155a159a163a167a171a175a179a183a187a191a195a199a203a207a211a215a219a223a227a231a235a239a243a247a251a255a259a263a267a271a275a279a283a287a291a295a299a303a307a311a315a319a323a327a331a335a339a343a347a351a355a359a363a367a371a375a379a383a387a391a395a399a403a407a411a415a419a423a427a431a435a439a443a447a451a455a459a463a467a471a475a479a483a487a491a495a499a503a507a511a515a519a523a527a531a535a539a543a547a551a555a559a563a567a571a575a579a583a587a591a595a599a603a607a611a615a619a623a627a631a635a639a643a647a651a655a659a663a667a671a675a679a683a687a691a695a699a703a707a711a715a719a723a727a731a735a739a743a747a751a755a759a763a767a771a775a779a783a787a791a795a799a803a807a811a815a819a823a827a831a835a839a843a847a851a855a859a863a867a871a875a879a883a887a891a895a899a903a907a911a915a919a923a927a931a935a939a943a947a951a955a959a963a967a971a975a979a983a987a991a995a1000a",
      "2000": "a3a5a7a9a12a15a18a21a24a27a30a33a36a39a42a45a48a51a54a57a60a63a66a69a72a75a78a81a84a87a90a93a96a99a103a107a111a115a119a123a127a131a135a139a143a147a151a155a159a163a167a171a175a179a183a187a191a195a199a203a207a211a215a219a223a227a231a235a239a243a247a251a255a259a263a267a271a275a279a283a287a291a295a299a303a307a311a315a319a323a327a331a335a339a343a347a351a355a359a363a367a371a375a379a383a387a391a395a399a403a407a411a415a419a423a427a431a435a439a443a447a451a455a459a463a467a471a475a479a483a487a491a495a499a503a507a511a515a519a523a527a531a535a539a543a547a551a555a559a563a567a571a575a579a583a587a591a595a599a603a607a611a615a619a623a627a631a635a639a643a647a651a655a659a663a667a671a675a679a683a687a691a695a699a703a707a711a715a719a723a727a731a735a739a743a747a751a755a759a763a767a771a775a779a783a787a791a795a799a803a807a811a815a819a823a827a831a835a839a843a847a851a855a859a863a867a871a875a879a883a887a891a895a899a903a907a911a915a919a923a927a931a935a939a943a947a951a955a959a963a967a971a975a979a983a987a991a995a1000a1005a1010a1015a1020a1025a1030a1035a1040a1045a1050a1055a1060a1065a1070a1075a1080a1085a1090a1095a1100a1105a1110a1115a1120a1125a1130a1135a1140a1145a1150a1155a1160a1165a1170a1175a1180a1185a1190a1195a1200a1205a1210a1215a1220a1225a1230a1235a1240a1245a1250a1255a1260a1265a1270a1275a1280a1285a1290a1295a1300a1305a1310a1315a1320a1325a1330a1335a1340a1345a1350a1355a1360a1365a1370a1375a1380a1385a1390a1395a1400a1405a1410a1415a1420a1425a1430a1435a1440a1445a1450a1455a1460a1465a1470a1475a1480a1485a1490a1495a1500a1505a1510a1515a1520a1525a1530a1535a1540a1545a1550a1555a1560a1565a1570a1575a1580a1585a1590a1595a1600a1605a1610a1615a1620a1625a1630a1635a1640a1645a1650a1655a1660a1665a1670a1675a1680a1685a1690a1695a1700a1705a1710a1715a1720a1725a1730a1735a1740a1745a1750a1755a1760a1765a1770a1775a1780a1785a1790a1795a1800a1805a1810a1815a1820a1825a1830a1835a1840a1845a1850a1855a1860a1865a1870a1875a1880a1885a1890a1895a1900a1905a1910a1915a1920a1925a1930a1935a1940a1945a1950a1955a1960a1965a1970a1975a1980a1985a1990a1995a2000a"
    },
    "spaces": {
      "30": " 3 5 7 9 12 15 18 21 24 27 30 ",
      "35": "2 4 6 8 11 14 17 20 23 26 29 32 35 ",
      "50": "2 4 6 8 11 14 17 20 23 26 29 32 35 38 41 44 47 50 ",
      "100": " 3 5 7 9 12 15 18 21 24 27 30 33 36 39 42 45 48 51 54 57 60 63 66 69 72 75 78 81 84 87 90 93 96 100 ",
      "256": " 3 5 7 9 12 15 18 21 24 27 30 33 36 39 42 45 48 51 54 57 60 63 66 69 72 75 78 81 84 87 90 93 96 100 104 108 112 116 120 124 128 132 136 140 144 148 152 156 160 164 168 172 176 180 184 188 192 196 200 204 208 212 216 220 224 228 232 236 240 244 248 252 256 ",
      "500": " 3 5 7 9 12 15 18 21 24 27 30 33 36 39 42 45 48 51 54 57 60 63 66 69 72 75 78 81 84 87 90 93 96 100 104 108 112 116 120 124 128 132 136 140 144 148 152 156 160 164 168 172 176 180 184 188 192 196 200 204 208 212 216 220 224 228 232 236 240 244 248 252 256 260 264 268 272 276 280 284 288 292 296 300 304 308 312 316 320 324 328 332 336 340 344 348 352 356 360 364 368 372 376 380 384 388 392 396 400 404 408 412 416 420 424 428 432 436 440 444 448 452 456 460 464 468 472 476 480 484 488 492 496 500 ",
      "1000": " 3 5 7 9 12 15 18 21 24 27 30 33 36 39 42 45 48 51 54 57 60 63 66 69 72 75 78 81 84 87 90 93 96 99 103 107 111 115 119 123 127 131 135 139 143 147 151 155 159 163 167 171 175 179 183 187 191 195 199 203 207 211 215 219 223 227 231 235 239 243 247 251 255 259 263 267 271 275 279 283 287 291 295 299 303 307 311 315 319 323 327 331 335 339 343 347 351 355 359 363 367 371 375 379 383 387 391 395 399 403 407 411 415 419 423 427 431 435 439 443 447 451 455 459 463 467 471 475 479 483 487 491 495 499 503 507 511 515 519 523 527 531 535 539 543 547 551 555 559 563 567 571 575 579 583 587 591 595 599 603 607 611 615 619 623 627 631 635 639 643 647 651 655 659 663 667 671 675 679 683 687 691 695 699 703 707 711 715 719 723 727 731 735 739 743 747 751 755 759 763 767 771 775 779 783 787 791 795 799 803 807 811 815 819 823 827 831 835 839 843 847 851 855 859 863 867 871 875 879 883 887 891 895 899 903 907 911 915 919 923 927 931 935 939 943 947 951 955 959 963 967 971 975 979 983 987 991 995 1000 "
    }
  },
  "Payment cards": {
    "Stripe": {
      "Valid": {
        "Visa": "4242424242424242",
        "Visa (debit)": "4000056655665556",
        "MasterCard": "5555555555554444",
        "MasterCard (debit)":"5200828282828210",
        "MasterCard (prepaid)":"5105105105105100",
        "American Express":"378282246310005",
        "Discover":"6011111111111117",
        "Diners Club":"30569309025904",
        "JCB":"3530111333300000"
      },
      "Boundary Workflows": {
        "Successful charge, but...": {
          "funds added directly to available balance (bypassing pending)":"4000000000000077",
          "address_line1_check and address_zip_check fail":"4000000000000010",
          "address_line1_check fail":"4000000000000028",
          "address_zip_check fail":"4000000000000036",
          "address_zip_check and address_line1_check unavailable":"4000000000000044",
          "CVC check will fail (if CVC entered)":"4000000000000101"
        },
        "Charge declined and.." :{
          "Card still added to customer":"4000000000000341",
          "Card declined":"4000000000000002",
          "Fraud":"4100000000000019",
          "Incorrect CVC":"4000000000000127",
          "Expired Card":"4000000000000069",
          "Processing Error":"4000000000000119"
        }
      }
    }
  },
  "Lorems": {
    "Latin": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "Cyrillic": "Римский император Константин I Великий по достоинству оценил выгодное местоположение приморского Византия, расположенного на стыке Европы и Азии. Кроме того, на решение Константина повлияла неспокойная обстановка в самом Риме: недовольство знати и постоянные распри в борьбе за трон. Император хотел увенчать свою реформаторскую деятельность созданием нового административного центра огромной державы. Закладка города состоялась осенью 324 года, и Константин лично решил обозначить его границы.",
    "Arabic (RTL)": "وضع ابن الهيثم تصور واضح للعلاقة بين النموذج الرياضي المثالي ومنظومة الظواهر الملحوظة.",
    "Chinese": "北京位於華北平原的西北边缘，背靠燕山，有永定河流经老城西南，毗邻天津市、河北省，是一座有三千余年建城历史、八百六十余年建都史的历史文化名城，历史上有金、元、明、清、中华民国（北洋政府时期）等五个朝代在此定都，以及数个政权建政于此，荟萃了自元明清以来的中华文化，拥有众多历史名胜古迹和人文景观。《不列颠百科全书》将北京形容为全球最伟大的城市之一，而且断言，“这座城市是中国历史上最重要的组成部分。在中国过去的八个世纪里，不论历史是否悠久，几乎北京所有主要建筑都拥有着不可磨灭的民族和历史意义”。北京古迹众多，著名的有故宫、天坛、颐和园、圆明园、北海公园等。",
    "Mixed charsets": "Lorem ipsum dolor sit amet, Римский император Константин I Великий, 北京位於華北平原的西北边缘",
    "Czech": "Příliš žluťoučký kůň úpěl ďábelské ódy",
    "Thai" : "ทดสอบนะจ๊ะ",
    "Hindi": "एक जल्दी भूरी लोमड़ी आलसी कुत्ते पर कूदता",
    "Unicode symbols (non letters)": "Iñtërnâtiônàlizætiøn☃💪"
  },
  "Names": {
    "Latin charset": [
      "John O'Grady",
      "Peter de Montfort",
      "John James O'Grady",
      "John James \"Jimmy\" O'Grady",
      "José Casal-Giménez",
      "María-Jose Carreño Quiñones",
      "Milan Vojnovič",
      "Chloë Rømer",
      "Björk Guðmundsdóttir",
      "Rosalind Arusha Arkadina Altalune Florence Thurman-Busson",
      "Leone Sextus Denys Oswolf Fraudatifilius Tollemache-Tollemache de Orellana Plantagenet Tollemache-Tollemache",
      "Alasdair Mór Ùisdean GillEasbaig 'ic Iain Mac a' Ghobhainn Fear an t-Srònaich",
      "Abu Karim Muhammad al-Jamil ibn Nidal ibn Abdulaziz al-Filistini",
      "Nguyễn Tấn Dũng"
    ],
    "Name length": [
      "Rhoshandiatellyneshiaunneveshenk",
      "StopFortnumAndMasonFoieGras",
      "Stephen O",
      "A Martinez",
      "They"
    ],
    "Unusual accents/chars": [
      "Keihanaikukauakahihuliheʻekahaunaele",
      "GoVeg.com",
      "Number 16 Bus Shelter",
      "John Blake Cusack 2.0"
    ],
    "Other charsets": {
      "Japanese": "田中太郎",
      "Japanese Tōkairin": "東海林賢蔵",
      "Ze Dong": "泽东",
      "Russian male": "Борис Николаевич Ельцин",
      "Russian female": "Наина Иосифовна Ельцина",
      "Ukrainian female": "Леся Українка",
      "Thai nickname": "แม",
      "Arabic": "ابن خلدون"
    },
    "Commonly thought as invalid": [
      "Null",
      "nil",
      "false",
      "Tom Test",
      "Jeff Sample"
    ],
    "Unicode case folding": "ᴮᴵᴳᴮᴵᴿᴰ",
    "James Bond (with middle names)": "James Dr No From Russia with Love Goldfinger Thunderball You Only Live Twice On Her Majesty’s Secret Service Diamonds Are Forever Live and Let Die The Man with the Golden Gun The Spy Who Loved Me Moonraker For Your Eyes Only Octopussy A View to a Kill The Living Daylights Licence to Kill Golden Eye Tomorrow Never Dies The World Is Not Enough Die Another Day Casino Royale Bond"
  },
  "Post Codes": {
    "Alphanumeric (GB)": "EC11AA",
    "With spaces (GB)": "EC1 1AA",
    "4 digits (Aarau, CH)": "5004",
    "3 digits (Kvivik, FO)":"340",
    "10 digits (Tehran, IR)": "1193653471"
  },
  "Cities": {
    "Scandinavian letters": "Ærøskøbing",
    "Welsh": "Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch",
    "Single letter - Norwegian": "Å",
    "Single letter - France": "Y"
  },
  "E-mail addresses": {
    "Valid" :{
      "Simple": "email@example.com",
      "Dot in the address": "firstname.lastname@example.com",
      "Subdomain": "email@subdomain.example.com",
      "Plus in address": "firstname+lastname@example.com",
      "Numeric domain": "email@123.123.123.123",
      "Square bracket around IP address": "email@[123.123.123.123]",
      "Unnecessary quotes around address": "\"email\"@example.com",
      "Necessary quotes around address": "\"email..email\"@example.com",
      "Numeric address": "1234567890@example.com",
      "Dash in domain": "email@domain-one.com",
      "Underscore": "_______@example.com",
      ">3 char TLD": "email@example.name",
      "2 char TLD": "email@example.co.jp",
      "Dash in address": "firstname-lastname@example.com",
      "Intranet": "name@localhost",
      "Non-ascii Email" : "nathan@学生优惠.com"
    },
    "Invalid": {
      "No @ or domain": "plainaddress",
      "Missing @": "email.example.com",
      "Missing address": "@example.com",
      "Garbage": "#@%^%#$@#$@#.com",
      "Copy/paste from address book with name": "Joe Smith <email@example.com>",
      "Superfluous text": "email@example.com (Joe Smith)",
      "Two @": "email@domain@example.com",
      "Leading dot in address": ".email@example.com",
      "Trailing dot in address": "email.@example.com",
      "Multiple dots": "email..email@example.com",
      "Unicode chars in address": "あいうえお@example.com",
      "Leading dash in domain": "email@-example.com",
      "Leading dot in domain": "email@.example.com",
      "Invalid IP format": "email@111.222.333.44444",
      "Multiple dots in the domain": "email@example..com"
    }
  },
  "URLs": {
    "Valid": [
      "www.example.com",
      "example.com",
      "http://www.example.com",
      "https://www.example.com",
      "http://www.example.com:80",
      "ftp://example.com",
      "https://www.xn--80ak6aa92e.com/"
    ],
    "Invalid": [
      "http//www.example.com",
      "http:/www.example.com",
      "://www.example.com",
      "foo://www.example.com",
      "http://:",
      "example"
    ]
  },
  "Numbers": [
    "0",
    "32767", "32768", "32769",
    "65535", "65536", "65537",
    "2147483647", "2147483648", "2147483649",
    "4294967295", "4294967296", "4294967297",
    "1E-16", "-1", "0.0001",
    "1,234,567", "1.234.567,89"
  ],
  "Amounts": ["5000", "$5,000", "$5 000", "$5,000.00"],
  "Currencies": {
    "No decimals": "JPY",
    "3 Decimals": "KWD"
  },
  "Text size": {
    "With spaces": {
      "128b": { "_type": "size", "size": "128", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "129b": { "_type": "size", "size": "129", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "256b": { "_type": "size", "size": "256", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "257b": { "_type": "size", "size": "257", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "32K - 1": { "_type": "size", "size": "32767", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "32K": { "_type": "size", "size": "32768", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "32K + 1": { "_type": "size", "size": "32769", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "64K - 1": { "_type": "size", "size": "65535", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "64K": { "_type": "size", "size": "65536", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
      "64K + 1": { "_type": "size", "size": "65537", "template": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." }
    },
    "Without spaces": {
      "128b": { "_type": "size", "size": "128", "template": "0123456789" },
      "129b": { "_type": "size", "size": "129", "template": "0123456789" },
      "256b": { "_type": "size", "size": "256", "template": "0123456789" },
      "257b": { "_type": "size", "size": "257", "template": "0123456789" },
      "32K - 1": { "_type": "size", "size": "32767", "template": "0123456789" },
      "32K": { "_type": "size", "size": "32768", "template": "0123456789" },
      "32K + 1": { "_type": "size", "size": "32769", "template": "0123456789" },
      "64K - 1": { "_type": "size", "size": "65535", "template": "0123456789" },
      "64K": { "_type": "size", "size": "65536", "template": "0123456789" },
      "64K + 1": { "_type": "size", "size": "65537", "template": "0123456789" }
    }
  },
  "Whitespace": {
    "Tabs and newlines": "Contains\tTabs\nAnd\tNewlines",
    "Leading spaces": "  leading spaces",
    "Mixing tabs and spaces": "\t leading tabs and spaces",
    "spaces on both sides":" Space on both sides ",
    "Just whitespace": "\t \t\n \n "
  },
  "Format exploits": {
    "SQL Injection": "Robert'); DROP TABLE Students;--",
    "JS Script Injection": "Nice site,  I think I'll take it. <script>alert('Executing JS')</script>",
    "JS String (XSS) Injection - single quote": "'-prompt()-'",
    "JS String (XSS) Injection - double quote": "\"-prompt()-\"",
    "HTML parsing": "<blink>Hello there</blink>",
    "Broken HTML": "<i><b>Bold</i></b>"
  },
  "Unicode": {
    "Direction": {
      "Right-to-left override": "1234\u202E1234",
      "Left-to-right override": "אבגד\u202Dאבגד",
      "RTL without override": "אבגד",
      "curseword with direction switch for profanity filters": "\u202ekcuf\u202D you"
    },
    "Looking like latin": {
      "fake apple.com": "https://аррӏе.com",
      "with cyrilic a": "https://аpple.com",
      "single-charset": "https://еріс.com/"
    },
    "Confusable": {
      "colon": "\uFF1A\u02D0\u02F8\u0589\u1361\u16EC\u205A\u2236\u2806\uFE13\uFE55",
      "semi-colon": "\uFF1B\u037E\uFE14\uFE54",
      "equals": "\uFF1D\u2550\u268C\uFE66",
      "dollar sign": "\uFF04\uFE69",
      "plus": "\uFF0B\u16ED\uFE62",
      "comma": "\uFF0C\u02CF\u16E7\u201A",
      "a": "\u00AA\u1D43\u1D45\u2090\u24D0\uFF41"
    },
    "Case transforms": {
      "Small sharp S": "\u00DF",
      "Turkish Is": "\u0069\u0049\u0130\u0131"
    },
    "Length": {
      "Very long": "\uFDFD",
      "two rows": "N\u036BO\u036C",
      "Letter + Diacritic": "a\u0341",
      "Symbol + Symbol combiner": "\u2190\u20DD",
      "Cantillation marks": "\u059F\u05A8\u05AAA",
      "Nonsense": {
        "Letter + Symbol combiner": "A\u20DD",
        "Symbol + Diacritic": "\u2190\u0341",
        "only diacritic": "\u0341",
        "only symbol combiner": "\u0341",
        "only cantillation mark": "\u059F"
      },
      "Text with invisible spaces": {
        "Mongolian Vowel Separator": "two\u180Ewords",
        "Zero-width joiner": "two\u200Dwords",
        "Zero-width non-joiner": "two\u200Cwords"
      }
    },
    "Emoji": {
      "plain": "\uD83D\uDC69",
      "+variation selector": "\ud83d\udc69\ud83c\udfff",
      "+zws combo": "\uD83D\uDC69\u200d\ud83c\udf73",
      "+zws combo + variation selector": "\ud83d\udc69\ud83c\udfff\u200d\ud83c\udf73"
    },
    "Variations": {
      "regional indicators" :{
        "US Flag": "\ud83c\uddfa\ud83c\uddf8",
        "Chinese Flag": "\ud83c\udde8\ud83c\uddf3",
        "invalid combination": "\ud83c\uddfa\ud83c\uddf3"
      },
      "variation selectors": {
        "VS16 (emoji style)": "\u2764\uFE0F",
        "VS15 (text style)": "\u2764\uFE0E",
        "nonsense": {
          "just the variation selector": "\uFE0F",
          "VS16 + invalid char": "A\uFE0F",
          "VS15 + smiley": "\uD83D\uDE01\uFE0E"
        }
      }
    }
  },
  "Dates and Times": {
    "Valid formats": [
      "2026-02-04",
      "02/04/2026",
      "04/02/2026",
      "2026-02-04T13:45:30Z",
      "2026-02-04T23:59:59+14:00",
      "2026-02-04T00:00:00-12:00"
    ],
    "Leap days": [
      "2024-02-29",
      "2025-02-29"
    ],
    "Invalid dates": [
      "2026-02-30",
      "0000-00-00",
      "99/99/9999"
    ]
  },
  "Phone Numbers": {
    "International": [
      "+1 415 555 2671",
      "+44 20 7946 0958",
      "+81 3-1234-5678"
    ],
    "Local oddities": [
      "(415)555-2671",
      "0044 20 7946 0958",
      "555",
      "0000000000"
    ],
    "Extensions": [
      "+1 415 555 2671 x1234"
    ]
  },
  "Booleans and Nullish": [
    "true",
    "false",
    "True",
    "FALSE",
    "1",
    "0",
    "yes",
    "no",
    "on",
    "off",
    "null",
    "undefined"
  ],
  "JSON Samples": {
    "Valid JSON": [
      "{\"a\":1,\"b\":\"text\"}",
      "[1,2,3]"
    ],
    "Invalid JSON": [
      "{a:1}",
      "{\"a\":}",
      "{\"a\":1,}"
    ]
  },
  "File Paths": {
    "Windows": "C:\\Users\\Alice\\Documents\\file.txt",
    "Unix": "/etc/hosts",
    "Traversal": [
      "../../etc/passwd",
      "..\\\\..\\\\Windows\\\\System32"
    ],
    "Weird filename": "report.final.v1 (copy).pdf"
  },
  "Auth and Passwords": {
    "Length edges": [
      "a",
      "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    ],
    "Complex": [
      "P@ssw0rd!",
      "Tr0ub4dor&3"
    ],
    "Whitespace": [
      " leading",
      "trailing ",
      "in  between"
    ]
  }
};
