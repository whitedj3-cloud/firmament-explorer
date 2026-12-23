/* Church History Timeline data. Edit freely, then run: node tools/check-data.js
   One item per line, with fields separated by | . Dates are years AD.
   A range is written 1545..1563. Decimals order things inside a year (1517.83 = end of October 1517). */
window.HISTORY = {

/* id|Name */
themes: `
councils|Councils and creeds
mission|Mission and growth
trial|Persecution and martyrs
renewal|Reform and revival
word|Scripture and books
power|Church and state
division|Division and reunion
worship|Worship and service
`,

/* id|Name|Start|End|Summary */
eras: `
apostles|The Apostles|30|100|From Pentecost to the death of the last apostles.
persecuted|The Persecuted Church|100|312|Growth under suspicion and, at times, violence.
empire|Church and Empire|313|475|Freedom, great councils and the church fathers.
monks|Monks and Missions|476|1053|Rome falls in the west; monks and missionaries carry the faith.
medieval|The High Middle Ages|1054|1302|East and west part; cathedrals, crusades, friars and scholars.
dawn|Before the Reformation|1303|1516|Rival popes, early reformers and the printing press.
reformation|The Reformation|1517|1648|Western Christendom divides and is renewed.
awakening|Awakenings|1649|1791|Pietists, evangelical revival and new freedoms.
missions|The Missionary Century|1792|1913|The gospel goes out in hundreds of languages.
global|The Global Church|1914|2030|War, persecution, renewal and a new centre of gravity in the south.
`,

/* id|Title|Date|Theme|Place|Basis|Key event (*)|What happened|Why it matters|Name to look up, if not the title|Bible passage
   Basis: D = well documented   A = approximate or worked out   T = traditional or disputed */
events: `
pentecost|Pentecost|30.4|mission|jerusalem|A|*|The Holy Spirit came on the disciples in Jerusalem. Peter preached the risen Jesus, and about 3,000 people were baptised.|The church's public life begins here. AD 30 is used to match the Bible Timeline; AD 33 is the other common date.||Acts 2
stephen|The death of Stephen|34|trial|jerusalem|A||Stephen was stoned after speaking before the Jewish council. A young man named Saul looked on.|He is the first Christian martyr. Believers scattered by the persecution took the message with them.|Saint Stephen|Acts 7-8
paul|The conversion of Paul|34.5|mission|damascus|A|*|Saul met the risen Jesus on the road to Damascus, where he had meant to arrest believers.|The persecutor became the apostle to the Gentiles and wrote much of the New Testament.|Conversion of Paul the Apostle|Acts 9
cornelius|Cornelius the centurion|39|mission|caesarea|A||Peter visited a Roman officer, and the Holy Spirit came on his Gentile household.|It showed the Jerusalem believers that Gentiles were welcome without first becoming Jews.|Cornelius the Centurion|Acts 10-11
antioch|First called Christians|43|mission|antioch|A||A mixed church of Jews and Gentiles grew up at Antioch, taught by Barnabas and Saul.|The name 'Christian' was first used here, and this church sent out Paul's missions.|Early centers of Christianity|Acts 11:19-30
apostolic-council|The Jerusalem council|49|councils|jerusalem|A|*|Apostles and elders met to decide whether Gentile believers must be circumcised. They agreed that they need not be.|It guarded the message of salvation by grace, and set a pattern of settling disputes by meeting together.|Council of Jerusalem|Acts 15
philippi|The gospel enters Europe|50|mission|philippi|A||Paul crossed to Macedonia. Lydia, a cloth trader, and the town's jailer believed and were baptised.|This is the first church in Europe whose beginning the New Testament describes.|Philippi|Acts 16
nero|Nero's persecution|64|trial|rome|D|*|After a great fire in Rome, Nero blamed the Christians and had many cruelly killed. The Roman historian Tacitus describes it.|It was the first persecution of Christians by a Roman emperor.|Neronian persecution|
peter-paul|The deaths of Peter and Paul|66|trial|rome|T||Early tradition says both apostles died in Rome under Nero: Peter crucified and Paul beheaded.|The church lost two of its leading witnesses. The New Testament does not record either death.|Saint Peter|2 Timothy 4:6-8; 2 Peter 1:13-15
temple|The temple is destroyed|70|power|jerusalem|D|*|Roman armies under Titus took Jerusalem and burned the temple.|Sacrifice ceased, and the Jewish and Christian communities increasingly went separate ways.|Siege of Jerusalem (70 CE)|Mark 13:1-2
patmos|John's Revelation|95|word|patmos|T||John, exiled on the island of Patmos, wrote down his visions for seven churches in Asia.|It is the last book of the New Testament. Irenaeus places it under Domitian; some argue for the 60s.|Book of Revelation|Revelation 1
clement|Clement writes to Corinth|96|word|corinth|A||The church in Rome wrote to calm a quarrel in Corinth, where elders had been removed. Tradition names Clement as the author.|It is among the earliest Christian writings outside the New Testament.|First Epistle of Clement|
didache|The Didache|100|word|antioch|T||A short handbook set out the 'way of life' and gave directions for baptism, fasting and the Lord's Supper.|It gives a rare look at early church life. Its date and place are uncertain; Syria is a common guess.|Didache|
ignatius|Ignatius goes to his death|110|trial|rome|A||Ignatius, bishop of Antioch, wrote seven letters while soldiers took him to Rome to be killed.|The letters stress the true humanity of Christ and unity around the bishop. Dates from about 107 to 140 are proposed.|Ignatius of Antioch|
pliny|Pliny asks about Christians|112|trial|pontus|A||The governor Pliny wrote to Trajan that Christians met before dawn and sang 'to Christ as to a god'.|It is one of the earliest descriptions of Christian worship by an outsider.|Pliny the Younger on Christians|
marcion|Marcion is rejected|144|division|rome|A||Marcion taught that the God of the Old Testament was not the Father of Jesus. The Roman church expelled him.|His cut-down Bible pushed churches to say which books they received.|Marcion of Sinope|
polycarp|The martyrdom of Polycarp|156|trial|smyrna|T|*|The aged bishop of Smyrna refused to curse Christ: 'Eighty-six years have I served him, and he has done me no wrong.'|The account of his death is the earliest of its kind outside the New Testament. Dates from 155 to 167 are argued.|Polycarp|Revelation 2:8-11
justin|Justin defends the faith|155|word|rome|A||Justin, a philosopher turned Christian, wrote an open defence to the emperor and described a Sunday service.|He showed that the faith could be argued in public. He was beheaded about 165.|Justin Martyr|
montanism|The Montanist movement|170|division|phrygia|A||Montanus, Prisca and Maximilla claimed new prophecy and called for a stricter church.|It forced churches to weigh prophecy against the teaching of the apostles.|Montanism|
lyon-martyrs|The martyrs of Lyon|177|trial|lyon|D||A mob attack led to the torture and death of many believers, among them the slave Blandina.|A letter from the survivors gives the first clear evidence of churches in Gaul.|Persecution in Lyon|
irenaeus|Irenaeus answers the Gnostics|180|word|lyon|A||Irenaeus, bishop of Lyon, wrote 'Against Heresies' to answer teachers who claimed secret knowledge.|He appealed to the four Gospels and to the faith taught openly since the apostles.|Against Heresies|
perpetua|Perpetua and Felicity|203|trial|carthage|D||A young mother and an enslaved woman died in the arena at Carthage. Perpetua's prison diary survives.|It is one of the earliest surviving writings by a Christian woman.|Passion of Saints Perpetua and Felicity|
dura|A house becomes a church|240|worship|dura|A||A home in a Roman border town was altered for worship, with a meeting hall and a painted baptistery.|It is the oldest Christian building that can be clearly identified.|Dura-Europos church|
decius|Decius demands sacrifice|250|trial|rome|D||Everyone in the empire was ordered to sacrifice to the gods and obtain a certificate.|It was the first persecution across the whole empire. Churches then divided over how to treat those who gave way.|Decian persecution|
antony|Antony goes to the desert|285|worship|egypt-desert|A|*|Antony withdrew to the Egyptian desert to pray. Many others followed his example.|His life story, written by Athanasius, spread the monastic life east and west.|Anthony the Great|Matthew 19:21
armenia|Armenia becomes Christian|301|mission|armenia|T||King Tiridates III was converted through Gregory the Illuminator, and his kingdom followed.|Armenia is often called the first Christian nation. Many historians prefer a date near 314.|Christianization of Armenia|
great-persecution|The Great Persecution|303..311|trial|nicomedia|D|*|Diocletian and his colleagues ordered churches pulled down, Scriptures burned and clergy arrested.|It was Rome's last and harshest attempt to break the church, and it failed.|Diocletianic Persecution|
milvian|Constantine at the Milvian Bridge|312.8|power|rome|D||Constantine won control of Rome after a vision or dream that he linked with Christ.|An emperor now favoured the church. How far he was converted at this point is debated.|Battle of the Milvian Bridge|
donatists|The Donatist division|312.9|division|carthage|A||Many African Christians rejected a bishop because, they said, a bishop who helped consecrate him had given up Scriptures under persecution.|It raised a lasting question: does ministry depend on the holiness of the minister?|Donatism|
milan|The Edict of Milan|313|power|milan|D|*|Constantine and Licinius agreed to let Christians and all others worship freely, and returned church property.|Persecution by Rome was largely over, and church and state began a long partnership.|Edict of Milan|
arius|Arius is condemned|318|division|alexandria|A||Arius, a presbyter in Alexandria, taught that the Son was created and had a beginning. His bishop, Alexander, opposed him.|The dispute spread through the east and led to the Council of Nicaea.|Arius|
nicaea|The Council of Nicaea|325|councils|nicaea|D|*|About 300 bishops met at Constantine's call. They confessed the Son as 'of one being with the Father'.|It was the first council of the whole church, and it gave us the core of the Nicene Creed.|First Council of Nicaea|John 1:1-18
ethiopia|The gospel in Aksum|330|mission|aksum|A||Frumentius, once a captive at court, became Ethiopia's first bishop. King Ezana put the cross on his coins.|Ethiopia has one of the oldest continuous churches in the world.|Frumentius|
sepulchre|The Church of the Holy Sepulchre|335|worship|jerusalem|D||Constantine's great church was dedicated at the place honoured as the site of the cross and tomb.|Jerusalem became the chief goal of Christian pilgrims.|Church of the Holy Sepulchre|
canon|A list of 27 books|367|word|alexandria|D|*|In his Easter letter, Athanasius named the same 27 New Testament books that we have today.|It is the earliest surviving list to match our New Testament exactly. The books had long been in use.|Easter letter|2 Timothy 3:16-17
basil|Basil's hospital|372|worship|cappadocia|A||Basil of Caesarea built a complex to care for the sick, the poor and travellers.|It is often counted among the first hospitals. He and his friends also defended the deity of the Spirit.|Basil of Caesarea|
gothic|The Gothic Bible|375|word|nicopolis|A||Ulfilas, a missionary bishop, made an alphabet for the Goths and translated most of the Bible.|It is an early example of giving a people both writing and Scripture. Ulfilas himself held Arian views.|Gothic Bible|
thessalonica|Christianity becomes Rome's religion|380|power|thessalonica|D|*|Theodosius I ordered his subjects to hold the faith of Nicaea.|In under 70 years the church went from hunted to official, with gains and dangers that are still debated.|Edict of Thessalonica|
constantinople1|The Council of Constantinople|381|councils|constantinople|D|*|The council upheld Nicaea and confessed the Holy Spirit as 'the Lord, the giver of life'.|The creed most churches call 'Nicene' is linked with this council.|First Council of Constantinople|John 15:26
augustine|Augustine is converted|386|renewal|milan|D|*|In a garden in Milan, Augustine heard a child's voice say 'take up and read', and opened Paul's letter to the Romans.|He became the most influential teacher of the western church, for Catholics and Protestants alike.|Augustine of Hippo|Romans 13:13-14
vulgate|Jerome's Latin Bible|405|word|bethlehem|A|*|Jerome finished a Latin translation, working on most of the Old Testament from the Hebrew.|The Vulgate was the Bible of western Europe for about a thousand years.|Vulgate|
city-of-god|Augustine's 'City of God'|413..426|word|hippo|D||After the Goths sacked Rome, Augustine contrasted the city built on love of self with the city built on love of God.|It taught Christians not to tie God's kingdom to any empire.|The City of God|Hebrews 11:10
pelagius|Pelagius is condemned|418|councils|carthage|D||African bishops rejected the teaching that people can obey God without inward grace.|The questions of sin, grace and free will returned at the Reformation.|Pelagianism|Ephesians 2:1-10
ephesus|The Council of Ephesus|431|councils|ephesus|D||The council condemned Nestorius and affirmed Mary as 'God-bearer', to protect the unity of Christ's person.|The Church of the East, in Persia, did not accept it.|Council of Ephesus|
patrick|Patrick goes to Ireland|432|mission|armagh|T|*|Patrick, once a slave in Ireland, went back to preach there. His own 'Confession' survives.|Irish monks later carried the gospel to Scotland, England and Europe. The traditional year is uncertain.|Saint Patrick|
chalcedon|The Council of Chalcedon|451|councils|chalcedon|D|*|The council confessed one Christ in two natures, fully God and fully man, 'without confusion, without separation'.|It is the classic statement of who Jesus is. Coptic, Ethiopian, Syriac and Armenian churches did not accept its wording.|Council of Chalcedon|Colossians 2:9
clovis|Clovis is baptised|500|mission|reims|T||The king of the Franks was baptised with many of his warriors. Dates from 496 to 508 are given.|The Franks took the Nicene faith when most Germanic kingdoms were Arian, and joined their future to Rome's.|Clovis I|
benedict|Benedict's Rule|530|worship|cassino|A|*|Benedict of Nursia founded Monte Cassino and wrote a rule that balances prayer, work and reading.|It shaped monastic life in the west, and monasteries kept learning alive.|Rule of Saint Benedict|
hagia-sophia|Hagia Sophia opens|537|worship|constantinople|D|*|Justinian's great domed church was completed in less than six years.|It was the world's largest cathedral for centuries and the heart of eastern worship.|Hagia Sophia|
iona|Columba lands on Iona|563|mission|iona|D||Columba left Ireland and founded a monastery on a small Scottish island.|Iona became the base for missions to the Picts and to northern England.|Columba|
gregory|Gregory the Great|590|power|rome|D||Gregory, a monk, became pope. He fed Rome, reformed its worship and sent out missionaries.|He showed how much a pope could do once the empire had faded in the west.|Pope Gregory I|
canterbury|Augustine reaches Kent|597|mission|canterbury|D|*|Gregory's missionary, another Augustine, was welcomed by King Ethelbert and founded a church at Canterbury.|It began the Roman mission to the English and the line of archbishops of Canterbury.|Gregorian mission|
lindisfarne|Aidan at Lindisfarne|635|mission|lindisfarne|D||King Oswald asked Iona for help, and Aidan founded a monastery on a tidal island.|His gentle, travelling ministry won much of northern England.|Aidan of Lindisfarne|
alopen|The gospel reaches China|635.5|mission|xian|D||Alopen, a missionary of the Church of the East, was received at the Tang court in Chang'an.|A stone set up in 781 tells the story. Christianity reached China more than 900 years before the Jesuits.|Alopen|
jerusalem-falls|Jerusalem surrenders|638|power|jerusalem|A||Patriarch Sophronius surrendered Jerusalem to the armies of Caliph Umar. Sources give 637 or 638.|Within a century many of the oldest Christian lands were under Muslim rule.|Siege of Jerusalem (636–637)|
whitby|The Synod of Whitby|664|councils|whitby|D||King Oswiu chose the Roman date for Easter over the custom of Iona, at Hilda's monastery.|It drew the English church closer to Rome and the continent.|Synod of Whitby|
boniface|Boniface fells the oak|723|mission|fritzlar|A||The English missionary Boniface is said to have cut down an oak sacred to the god Donar, and built a chapel from the wood.|He organised the church across Germany and was killed on a mission in 754.|Saint Boniface|
bede|Bede's history|731|word|jarrow|D||Bede, a monk at Jarrow, finished his 'Ecclesiastical History of the English People'.|It is our main source for how the English became Christian, and it helped spread AD dating.|Ecclesiastical History of the English People|
nicaea2|Images are restored|787|councils|nicaea|D||After decades of destroying icons, a second council at Nicaea allowed them to be honoured but not worshipped.|Images became central to Orthodox devotion; Reformation churches later disagreed. Icons were finally restored in 843.|Second Council of Nicaea|
viking|Vikings raid Lindisfarne|793|trial|lindisfarne|D||Raiders from the sea plundered the monastery and killed monks.|It shocked Europe and opened two centuries of raids, though the raiders' peoples later became Christian.|Lindisfarne|
charlemagne|Charlemagne is crowned|800|power|rome|D|*|Pope Leo III crowned the Frankish king as emperor on Christmas Day.|It bound the papacy to western rulers, and raised the question of which stood higher.|Charlemagne|
kells|The Book of Kells|800.5|word|kells|A||Monks from Iona made a richly painted copy of the four Gospels, probably finished at Kells.|It shows the love that was poured into copying Scripture by hand.|Book of Kells|
cyril|Cyril and Methodius|863|mission|moravia|D|*|Two brothers from Thessalonica took the gospel to the Slavs, and made an alphabet and translations for them.|Worship in the people's own language shaped the whole Slavic world.|Saints Cyril and Methodius|
cluny|Cluny is founded|910|renewal|cluny|D||Duke William of Aquitaine founded a monastery free from control by local lords.|Hundreds of houses joined its movement for prayer and reform.|Cluny Abbey|
kyiv|The baptism of Kyiv|988|mission|kyiv|D|*|Prince Vladimir was baptised and brought his people into the faith of Constantinople.|It is the root of the Ukrainian, Russian and Belarusian churches.|Christianization of Kievan Rus'|
schism|The Great Schism|1054|division|constantinople|D|*|Papal envoys laid a bull of excommunication on the altar of Hagia Sophia, and the patriarch replied in kind.|It marks the split of Catholic west and Orthodox east. In fact they drifted apart over centuries.|East–West Schism|
canossa|Henry IV at Canossa|1077|power|canossa|D||The emperor stood as a penitent in the snow to have Pope Gregory VII lift his excommunication.|It is the best-known scene in the long struggle over who appoints bishops.|Road to Canossa|
crusade|The First Crusade is called|1095|power|clermont|D|*|Pope Urban II called western knights to march east. They took Jerusalem in 1099 with great slaughter.|The Crusades left deep wounds between Christians, Muslims and Jews.|First Crusade|
anselm|Anselm asks why God became man|1098|word|canterbury|D||Anselm, archbishop of Canterbury, finished 'Cur Deus Homo' while in exile in Italy.|He explained the cross as satisfaction for sin, which later shaped Reformation teaching.|Cur Deus Homo|Hebrews 2:14-17
bernard|Bernard founds Clairvaux|1115|renewal|clairvaux|D||Bernard led a new Cistercian house that sought a simpler, stricter life. He preached the love of God, and also the Second Crusade.|The order spread across Europe. Luther and Calvin both quoted Bernard with respect.|Bernard of Clairvaux|
gothic-church|The first Gothic choir|1144|worship|st-denis|D||Abbot Suger rebuilt the choir of Saint-Denis with pointed arches and large coloured windows.|The style spread to Chartres, Canterbury, Cologne and beyond.|Basilica of Saint-Denis|
becket|Becket is murdered|1170|power|canterbury|D||Four knights killed Archbishop Thomas Becket in his own cathedral after his quarrel with Henry II.|Canterbury became one of Europe's great pilgrim shrines.|Thomas Becket|
waldo|The Waldensians|1173|renewal|lyon|A||Peter Waldo, a merchant, gave away his wealth, had Scripture put into the local language and sent out lay preachers.|The movement survived centuries of persecution, joined the Reformation and still exists.|Waldensians|
sack|Crusaders sack Constantinople|1204|division|constantinople|D||The Fourth Crusade turned aside and plundered the greatest Christian city in the east.|For many Orthodox this, more than 1054, sealed the break with Rome.|Sack of Constantinople|
francis|Francis and his brothers|1209|renewal|assisi|A|*|Francis of Assisi gained the pope's spoken approval for a life of poverty and preaching.|The friars took the faith to the growing towns. The Dominicans followed in 1216.|Francis of Assisi|Matthew 10:7-10
lateran4|The Fourth Lateran Council|1215|councils|rome|D||The council defined transubstantiation, required yearly confession and passed harsh rules against Jews and heretics.|It set the pattern of late medieval church life that the Reformers would challenge.|Fourth Council of the Lateran|
aquinas|Aquinas writes the Summa|1265..1274|word|rome|D||Thomas Aquinas began his great summary of theology in Rome. He left it unfinished when he died.|It joined Christian teaching with Aristotle's reasoning, and it still shapes Catholic thought.|Summa Theologica|
unam|Boniface claims supremacy|1302|power|rome|D||The bull 'Unam Sanctam' said that submission to the pope was necessary for salvation.|It was the high point of papal claims. Agents of the French king seized Boniface the next year.|Unam sanctam|
avignon|The popes move to Avignon|1309|power|avignon|D||Clement V settled at Avignon, and the popes stayed there until 1377.|Many felt the papacy had become a tool of France.|Avignon Papacy|
western-schism|Rival popes|1378..1417|division|avignon|D||Two and then three men claimed to be pope at once, each backed by different nations.|The scandal weakened trust in the papacy and strengthened calls for reform.|Western Schism|
wycliffe|Wycliffe's English Bible|1382|word|lutterworth|A|*|John Wycliffe held that Scripture stands over popes and councils. His followers translated the Latin Bible into English.|His ideas reached Jan Hus in Prague. His bones were later dug up and burned.|Wycliffe's Bible|Psalm 119:105
hus|Jan Hus is burned|1415|trial|constance|D|*|The Council of Constance condemned the Czech preacher, though he had been promised safe conduct.|His followers fought on in Bohemia, and Luther later said 'we are all Hussites'.|Jan Hus|
constance-ends|One pope again|1417|councils|constance|D||The Council of Constance removed the rival claimants and elected Martin V.|It ended the western schism, but reform was largely put off.|Council of Constance|
florence|Reunion attempted at Florence|1439|division|florence|D||Greek leaders, desperate for help against the Ottomans, signed a union with Rome.|Most Orthodox people rejected it, and it did not last.|Council of Florence|
fall|Constantinople falls|1453|power|constantinople|D|*|Ottoman forces took the city, and Hagia Sophia became a mosque.|The Byzantine empire ended. Greek scholars and manuscripts strengthened learning in the west, and Moscow rose in importance.|Fall of Constantinople|
gutenberg|Gutenberg prints the Bible|1455|word|mainz|A|*|Johannes Gutenberg printed the Latin Bible with movable metal type. About 180 copies were made.|Printing made books cheaper and carried the Reformation across Europe.|Gutenberg Bible|
inquisition|The Spanish Inquisition|1478|trial|seville|D||A papal bull let the Spanish crown appoint inquisitors. They hunted converts suspected of keeping Jewish or Muslim practice, and later Protestants.|It remains a warning about faith enforced by the state.|Spanish Inquisition|
kongo|The king of Kongo is baptised|1491|mission|kongo|D||King Nzinga a Nkuwu was baptised as João I. His son Afonso made the faith lasting.|A Christian kingdom in central Africa had its own schools and clergy, even as the slave trade grew.|Kingdom of Kongo|
erasmus|Erasmus prints the Greek New Testament|1516|word|basel|D||Erasmus published the Greek text beside his own fresh Latin translation.|Luther and Tyndale both used his editions to translate from the original language.|Novum Instrumentum omne|
theses|Luther's Ninety-five Theses|1517.83|renewal|wittenberg|D|*|Martin Luther challenged the sale of indulgences. Whether he nailed the theses to the church door is debated.|Printed copies spread within weeks. This is the usual starting point of the Reformation.|Ninety-five Theses|Romans 1:16-17
worms|Luther at Worms|1521|renewal|worms|D|*|Before the emperor, Luther refused to take back his writings: 'My conscience is captive to the Word of God.'|He set Scripture above popes and councils, and was declared an outlaw.|Diet of Worms|
luther-bible|Luther's German New Testament|1522|word|wartburg|D||Hidden in the Wartburg castle, Luther translated the New Testament in about eleven weeks.|Ordinary people could read it, and it helped shape the German language.|Luther Bible|
zwingli|Zurich turns to reform|1523|renewal|zurich|D||After a public debate, the city council backed Ulrich Zwingli's preaching from Scripture.|It began the Reformed branch of Protestantism.|Huldrych Zwingli|
anabaptists|The first Anabaptist baptisms|1525|renewal|zurich|D|*|Conrad Grebel, Felix Manz, George Blaurock and others were baptised as believers, against the city's orders.|They stood for believers' baptism and a church free from the state. Mennonites and Amish descend from the movement.|Anabaptism|
tyndale|Tyndale's New Testament|1526|word|worms|D|*|William Tyndale's English translation from the Greek was printed at Worms and smuggled into England.|Much of its wording lives on in the King James Version.|Tyndale Bible|
marburg|Luther and Zwingli disagree|1529|division|marburg|D||They agreed on 14 points at Marburg, but not on how Christ is present in the Lord's Supper.|Lutheran and Reformed churches went separate ways. In the same year the name 'Protestant' arose at Speyer.|Marburg Colloquy|1 Corinthians 11:23-26
augsburg|The Augsburg Confession|1530|councils|augsburg|D||Philip Melanchthon drew up a statement of Lutheran belief, which was read to the emperor.|It is still the chief confession of Lutheran churches.|Augsburg Confession|
supremacy|Henry VIII heads the English church|1534|power|london|D|*|Parliament's Act of Supremacy declared the king head of the Church of England.|The break came from politics and a marriage; reform of teaching followed under Edward VI.|Acts of Supremacy|
institutes|Calvin's 'Institutes'|1536|word|basel|D|*|John Calvin, aged 26, published the first edition of his summary of Christian teaching.|It grew through later editions into the leading textbook of Reformed belief.|Institutes of the Christian Religion|
tyndale-death|Tyndale is executed|1536.75|trial|vilvoorde|D||Betrayed near Brussels, Tyndale was strangled and burned. His reported last prayer was 'Lord, open the King of England's eyes.'|Within three years an English Bible, largely his work, was ordered for every parish church.|William Tyndale|
jesuits|The Jesuits are approved|1540|mission|rome|D||Pope Paul III recognised Ignatius Loyola's Society of Jesus.|They led Catholic renewal, education and missions from Brazil to Japan.|Society of Jesus|
geneva|Calvin returns to Geneva|1541|renewal|geneva|D||Geneva called Calvin back, and he reordered its church, preaching and schools.|Refugees trained there and planted churches in France, Scotland, the Netherlands and beyond.|John Calvin|
trent|The Council of Trent|1545..1563|councils|trent|D|*|Over 18 years the council answered Protestant teaching on Scripture, justification and the sacraments, and corrected abuses.|It defined Roman Catholic belief and practice for the next 400 years.|Council of Trent|
xavier|Xavier lands in Japan|1549|mission|kagoshima|D||The Jesuit Francis Xavier brought Christianity to Japan after years of work in India.|A large church grew within decades, before fierce persecution.|Francis Xavier|
prayer-book|The Book of Common Prayer|1549.4|worship|london|D||Thomas Cranmer's English services replaced the Latin ones. A more Protestant version came in 1552.|Its words shaped worship in English for centuries.|Book of Common Prayer|
peace-augsburg|The Peace of Augsburg|1555|power|augsburg|D||Each German prince could choose Catholic or Lutheran faith for his land.|It brought peace for a time but left out Reformed and Anabaptist believers.|Peace of Augsburg|
oxford-martyrs|The Oxford Martyrs|1555.8|trial|oxford|D||Bishops Latimer and Ridley were burned under Mary I, and Archbishop Cranmer followed in 1556.|About 280 Protestants died in her reign. Catholics were executed under other Tudor rulers.|Oxford Martyrs|
scots|The Scottish Reformation|1560|renewal|edinburgh|D||John Knox and others led Scotland's parliament to reject papal authority and adopt a Reformed confession.|Presbyterian churches around the world trace their roots here.|Scottish Reformation|
geneva-bible|The Geneva Bible|1560.5|word|geneva|D||English exiles produced a Bible with numbered verses, study notes and maps.|It was the Bible of Shakespeare, the Puritans and the Mayflower.|Geneva Bible|
heidelberg|The Heidelberg Catechism|1563|councils|heidelberg|D||It opens: 'What is your only comfort in life and in death?'|It is one of the warmest and most widely used Reformed statements of faith.|Heidelberg Catechism|Romans 14:7-9
bartholomew|St Bartholomew's Day|1572|trial|paris|D||Thousands of French Protestants, the Huguenots, were killed in Paris and other towns.|It hardened the French wars of religion and sent refugees abroad.|St. Bartholomew's Day massacre|
moscow|Moscow gains a patriarch|1589|power|moscow|D||The Russian church received its own patriarch, with the agreement of Constantinople.|Russia became the largest Orthodox church and saw itself as heir to Constantinople.|Moscow Patriarchate|
nagasaki|The martyrs of Nagasaki|1597|trial|nagasaki|D||Twenty-six Christians, Japanese and foreign, were crucified on a hill at Nagasaki.|Harsher bans followed, yet hidden Christians kept the faith without clergy for over 200 years.|26 Martyrs of Japan|
nantes|The Edict of Nantes|1598|power|nantes|D||Henry IV of France granted Protestants limited freedom to worship.|It was an early step towards toleration. Louis XIV cancelled it in 1685.|Edict of Nantes|
baptists|The first Baptist church|1609|renewal|amsterdam|A||John Smyth and Thomas Helwys, English exiles, formed a church on believers' baptism. Helwys brought it to London about 1612.|Helwys was one of the first in England to call for religious freedom for all.|John Smyth (English theologian)|
kjv|The King James Version|1611|word|london|D|*|About 50 scholars, building on Tyndale and others, made a new English translation at the king's order.|It became the best-known English Bible and shaped the language itself.|King James Version|
dort|The Synod of Dort|1618.9..1619|councils|dort|D||Reformed churches rejected the views of the followers of Arminius on grace and election.|Its canons are the source of the 'five points of Calvinism'. The debate continues among evangelicals.|Synod of Dort|
mayflower|The Mayflower|1620|mission|plymouth|D||English Separatists, later called the Pilgrims, crossed the Atlantic to worship freely.|Puritan settlers followed and shaped American Christianity. The settlement also brought loss to native peoples.|Pilgrims (Plymouth Colony)|
westminster|The Westminster Confession|1646|councils|london|D|*|An assembly called by Parliament wrote a confession, two catechisms and a guide for worship.|It became the standard for Presbyterians, and was adapted by Congregationalists and Baptists.|Westminster Confession of Faith|
westphalia|The Peace of Westphalia|1648|power|munster|D|*|Treaties ended the Thirty Years' War, which had killed millions in central Europe.|Rulers largely stopped fighting wars to restore a single church in the west.|Peace of Westphalia|
ejection|The Great Ejection|1662|trial|london|D||About 2,000 ministers left the Church of England rather than accept everything in the new Prayer Book.|It gave lasting shape to the English Nonconformist churches.|Great Ejection|
pietism|Spener's 'Pia Desideria'|1675|renewal|frankfurt|D||Philipp Spener called for small-group Bible study, lay ministry and heartfelt faith.|Pietism prepared the ground for the Moravians and the evangelical revival.|Pia Desideria|
pilgrim|'The Pilgrim's Progress'|1678|word|bedford|D|*|John Bunyan, jailed for preaching without a licence, published his dream of Christian's journey.|It is among the most widely translated books after the Bible.|The Pilgrim's Progress|Hebrews 11:13-16
toleration|The Toleration Act|1689|power|london|D||English Protestant dissenters could worship in their own licensed buildings.|Catholics and non-Trinitarians were left out, and dissenters still could not hold most public offices.|Toleration Act 1688|
tranquebar|Protestant mission to India|1706|mission|tranquebar|D||Bartholomäus Ziegenbalg and Heinrich Plütschau arrived at a Danish port. Ziegenbalg translated the New Testament into Tamil.|They were among the first Protestant missionaries in India, nearly 90 years before Carey.|Bartholomäus Ziegenbalg|
herrnhut|Revival at Herrnhut|1727|renewal|herrnhut|D|*|Refugees on Count Zinzendorf's estate were reconciled at a communion service. A prayer watch began that lasted about 100 years.|This small Moravian community sent missionaries across the world from 1732.|Herrnhut|
northampton|The Great Awakening|1734.9|renewal|northampton|D|*|Revival came to Jonathan Edwards's church in Massachusetts. George Whitefield's preaching later spread it through the colonies.|It shaped evangelical faith in America, and Edwards's careful account was read in Britain.|First Great Awakening|
aldersgate|John Wesley's heart is warmed|1738.4|renewal|london|D|*|At a meeting in Aldersgate Street, hearing Luther on Romans read aloud, Wesley felt his heart 'strangely warmed'.|He rode and preached for 50 years, and the Methodist movement grew from his societies.|John Wesley|Romans 3:21-26
kingswood|Preaching in the open air|1739|renewal|bristol|D||George Whitefield preached to coal miners at Kingswood, and persuaded Wesley to do the same.|The gospel reached working people whom the parish churches had missed.|George Whitefield|
messiah|Handel's 'Messiah'|1742|worship|dublin|D||The first performance, in Dublin, raised money for prisoners and hospitals.|Its words are taken straight from Scripture, and it is still sung worldwide.|Messiah (Handel)|Isaiah 40:1-5
amazing-grace|'Amazing Grace'|1773|worship|olney|D||John Newton, a former slave-ship captain, wrote the hymn for his congregation at Olney.|It became one of the best-loved hymns in English. Newton later spoke out against the slave trade.|Amazing Grace|1 Chronicles 17:16-17
sunday-school|Sunday schools spread|1780|worship|gloucester|D||Robert Raikes helped start a school for poor children on their one day off.|The movement taught millions to read the Bible.|Sunday school|
paris-reason|Revolution against the church|1793.8|trial|paris|D||Revolutionary France closed churches, and Notre-Dame was used for a 'Festival of Reason'.|It was an early modern attempt by a state to remove Christianity from public life.|Dechristianization of France during the French Revolution|
sierra-leone|A free church in Sierra Leone|1792.2|mission|freetown|D||Nearly 1,200 Black settlers, many once enslaved, came from Nova Scotia with their own preachers and churches.|African Christians led the first lasting Protestant churches in tropical Africa.|Nova Scotian Settlers|
carey|William Carey sails for India|1793.5|mission|serampore|D|*|Carey, a shoemaker and Baptist pastor, had urged Christians to 'attempt great things'. From 1800 his team at Serampore translated and printed Scripture.|His example helped launch the modern Protestant missionary movement.|William Carey (missionary)|Matthew 28:18-20
cane-ridge|Cane Ridge|1801|renewal|cane-ridge|D||Thousands camped in Kentucky for days of preaching and communion.|It was a high point of the Second Great Awakening and made the camp meeting popular.|Cane Ridge, Kentucky|
bible-society|The Bible Society|1804|word|london|D||The British and Foreign Bible Society was formed to supply Bibles at prices people could afford. Mary Jones's long walk to buy one helped inspire it.|Its work spread to hundreds of languages.|British and Foreign Bible Society|
abolition|Britain ends its slave trade|1807|power|london|D|*|William Wilberforce and his friends, with Black campaigners such as Olaudah Equiano, had pressed Parliament for 20 years.|Christians had defended slavery as well as fought it. Slavery itself was abolished in most of the empire from 1834.|Slave Trade Act 1807|Philemon 15-16
morrison|Robert Morrison in China|1807.7|mission|guangzhou|D||The first Protestant missionary to China arrived in secret circumstances. His full Chinese Bible appeared in 1823.|Few converts were seen in his lifetime, but his Bible and dictionary served all who followed.|Robert Morrison (missionary)|
judson|The Judsons reach Burma|1813|mission|yangon|D||Adoniram and Ann Judson, sent from America, waited six years for their first convert.|His Burmese Bible is still in use, and the Karen and other peoples have large churches today.|Adoniram Judson|
ame|Richard Allen's church|1816|division|philadelphia|D||Black Methodists, tired of being segregated at worship, formed the African Methodist Episcopal Church.|It is among the oldest independent Black denominations in the United States.|African Methodist Episcopal Church|
tractarians|The Oxford Movement|1833|renewal|oxford|D||John Keble's sermon began a movement that stressed the Church of England's Catholic heritage.|It changed Anglican worship. John Henry Newman became a Catholic in 1845.|Oxford Movement|
muller|George Müller's orphan homes|1836|worship|bristol|D||Müller opened a home for orphans and made his needs known to God in prayer, not by public appeals for money.|He cared for about 10,000 children and encouraged others to trust God.|George Müller|Psalm 68:5
disruption|The Disruption|1843|division|edinburgh|D||About 450 ministers left the Church of Scotland over the right of patrons to impose ministers on congregations.|They gave up homes and income to form the Free Church of Scotland.|Disruption of 1843|
ulster|The 1857-59 revivals|1857.7..1859|renewal|new-york|D||Jeremiah Lanphier's lunchtime prayer meeting in New York spread through America. Revival in Ulster and Wales followed in 1859.|Many thousands joined churches, and lay people took the lead.|Businessmen's Revival|
tabernacle|Spurgeon's Tabernacle opens|1861|worship|london|D||The Metropolitan Tabernacle was built for the crowds who came to hear Charles Haddon Spurgeon.|His printed sermons sold in millions and are still read.|Metropolitan Tabernacle|
crowther|Bishop Samuel Crowther|1864|mission|canterbury|D||Crowther, freed from a slave ship as a boy, became the first African Anglican bishop.|He led the Niger mission and helped translate the Bible into Yoruba.|Samuel Ajayi Crowther|
cim|The China Inland Mission|1865|mission|brighton|D|*|Hudson Taylor prayed on Brighton beach for 24 workers and founded a new mission.|Its workers wore Chinese dress and went to the unreached interior. It is now OMF International.|OMF International|
salvation-army|The Salvation Army begins|1865.6|worship|london|D||William and Catherine Booth began a mission in London's East End. It took its present name in 1878.|It joined preaching with practical help for the poor, and women preached from the start.|The Salvation Army|
vatican1|The First Vatican Council|1869.9..1870|councils|rome|D|*|The council declared the pope infallible when he formally defines doctrine for the whole church.|Some Catholics left over it. War cut the council short, and Italy took Rome from the pope.|First Vatican Council|
moody|Moody and Sankey in Britain|1873|renewal|edinburgh|D||The American preacher D. L. Moody and singer Ira Sankey drew great crowds for two years.|They set the pattern for modern evangelistic campaigns and gospel songs.|Dwight L. Moody|
keswick|The Keswick Convention|1875|renewal|keswick|D||A tent meeting in the Lake District sought practical holiness, under the banner 'All One in Christ Jesus'.|It became a yearly gathering across denominations and sent many into missions.|Keswick Convention|Galatians 3:28
revised|The Revised Version|1881|word|london|D||British scholars published a revision of the King James New Testament, using older manuscripts.|It opened the way for the many modern English versions.|Revised Version|
uganda|The Uganda Martyrs|1886|trial|namugongo|D||The king of Buganda had young Anglican and Catholic converts killed, many of them burned at Namugongo.|The church grew quickly afterwards, and pilgrims gather there each June.|Uganda Martyrs|
boxer|The Boxer Uprising|1900|trial|taiyuan|D||Boxers and officials killed tens of thousands of Chinese Christians and nearly 200 missionaries and family members.|Anger at foreign powers fell on the church, yet it grew strongly in the years after.|Boxer Rebellion|
welsh|The Welsh Revival|1904.8|renewal|loughor|D|*|Prayer meetings led by Evan Roberts at Moriah Chapel spread across Wales.|About 100,000 people professed faith, and news of it stirred revival on several continents.|1904–1905 Welsh revival|
azusa|The Azusa Street Revival|1906|renewal|los-angeles|D|*|William J. Seymour, son of former slaves, led a mixed-race mission known for healing and speaking in tongues.|Pentecostalism spread from here and other centres to become a worldwide movement.|Azusa Street Revival|
pyongyang|The Pyongyang revival|1907|renewal|pyongyang|D||Open confession of sin at a Bible conference moved hundreds, then thousands.|Korea's churches grew greatly, and South Korea became a leading sender of missionaries.|Pyongyang revival|
edinburgh1910|The Edinburgh Missionary Conference|1910|mission|edinburgh|D|*|About 1,200 Protestant delegates met to plan the evangelisation of the world. Fewer than 20 came from Asia, and Africa was hardly heard.|It gave rise to the modern movement for church unity.|1910 World Missionary Conference|John 17:20-21
armenian|The Armenian Genocide|1915|trial|constantinople|D|*|Arrests in Constantinople on 24 April began it. The Ottoman government deported and killed Armenians, up to 1.5 million by many estimates. Assyrian and Greek Christians also suffered. Turkey disputes the term.|Some of the oldest Christian communities in the world were destroyed.|Armenian genocide|
bolsheviks|The Soviet war on religion|1918|trial|moscow|D|*|The Bolsheviks took church property. In the years that followed they closed most churches and killed thousands of clergy.|It was one of the largest persecutions in history, and the church outlived it.|Persecution of Christians in the Soviet Union|
barth|Barth's 'Romans'|1919|word|safenwil|D||Karl Barth, a Swiss village pastor, published a commentary that broke with the easy optimism of liberal theology.|It turned attention back to God's word and grace. Evangelicals have both used and criticised him.|The Epistle to the Romans (Barth)|
barmen|The Barmen Declaration|1934|councils|barmen|D||German pastors and lay people declared that Jesus Christ is the one Word of God the church must obey.|It refused to let Nazi ideology shape the church.|Barmen Declaration|John 14:6
translators|Bible translators are trained|1934.5|word|arkansas|D||Cameron Townsend began a summer school for Bible translators with a handful of students. Wycliffe Bible Translators followed in 1942.|By 2025 work was under way or planned in over 4,000 languages.|William Cameron Townsend|Revelation 7:9-10
bonhoeffer|Dietrich Bonhoeffer is executed|1945|trial|flossenburg|D|*|The pastor who wrote 'The Cost of Discipleship' was hanged for his part in resistance to Hitler.|His life and letters still speak to Christians facing unjust power.|Dietrich Bonhoeffer|
south-india|The Church of South India|1947.7|division|chennai|D||Anglicans, Methodists, Presbyterians and Congregationalists became one church.|It was the first union to bring together churches with and without bishops since the Reformation.|Church of South India|
scrolls|The Dead Sea Scrolls|1947|word|qumran|A|*|Bedouin shepherds found ancient scrolls in caves by the Dead Sea.|They include Old Testament copies about 1,000 years older than those known before, and show how carefully the text was kept.|Dead Sea Scrolls|
wcc|The World Council of Churches|1948|division|amsterdam|D||Representatives of 147 churches met in Amsterdam to form a fellowship of churches.|It is the best-known body of the movement for unity. Many evangelicals and the Roman Catholic Church stayed outside.|World Council of Churches|
china1950|China's churches cut off|1950|trial|beijing|D||The new government pressed churches to break foreign ties and back the state. Missionaries left, and many believers were jailed.|Unregistered house churches grew, and the church became fully Chinese.|Three-Self Patriotic Movement|
harringay|Billy Graham at Harringay|1954|renewal|london|D||The American evangelist preached for about 12 weeks. Total attendance was counted at close to two million.|Many future British church leaders came to faith or were called to ministry.|Billy Graham|
ecuador|Five missionaries die in Ecuador|1956|trial|ecuador|D||Jim Elliot and four friends were killed by Waorani men they hoped to reach.|Relatives went to live among the Waorani, some of whom came to faith. The story moved many to serve.|Operation Auca|
vatican2|The Second Vatican Council|1962.8..1965|councils|rome|D|*|Over 2,000 bishops approved worship in local languages, encouraged Bible reading and called other Christians 'separated brethren'.|It brought the greatest change to Catholic life since Trent.|Second Vatican Council|
birmingham|King's letter from jail|1963|power|birmingham|D|*|Martin Luther King Jr., a Baptist pastor, answered church leaders who told him to wait.|The Black church stood at the heart of the American civil rights movement.|Letter from Birmingham Jail|Amos 5:24
anathemas|The anathemas of 1054 are lifted|1965.9|division|constantinople|D||Pope Paul VI and Patriarch Athenagoras withdrew the excommunications of 1054.|It did not restore communion, but opened a new friendship between east and west.|Catholic–Orthodox Joint Declaration of 1965|
lloyd-jones|Lloyd-Jones and Stott differ|1966|division|london|D||Martyn Lloyd-Jones urged evangelicals to stand together rather than stay divided among mixed denominations. John Stott, in the chair, publicly disagreed.|British evangelicals still discuss when to stay in a denomination and when to leave.|Martyn Lloyd-Jones|
lausanne|The Lausanne Congress|1974|mission|lausanne|D|*|More than 2,400 evangelical leaders from 150 nations met. John Stott led the drafting of the Lausanne Covenant.|It joined evangelism with social concern, and turned attention to unreached peoples.|First International Congress on World Evangelization|Acts 1:8
niv|The New International Version|1978|word|new-york|D||Evangelical scholars from several countries completed a new translation in current English.|It became one of the most widely sold English Bibles.|New International Version|
ningbo|Churches reopen in China|1979.3|worship|ningbo|D|*|After the Cultural Revolution had closed every church, one in Ningbo opened its doors in April.|The church in China had grown under pressure. Estimates of its size today run to tens of millions.|Ningbo Centennial Church|
warsaw|John Paul II in Poland|1979.4|power|warsaw|D||The first Polish pope preached to vast crowds under a communist government.|Many see the visit as a spark for the Solidarity movement.|Pope John Paul II's visits to Poland|
romero|Oscar Romero is shot|1980|trial|san-salvador|D||The archbishop was killed at the altar after telling soldiers to stop killing civilians.|He became a symbol of the church's care for the poor. Rome declared him a saint in 2018.|Óscar Romero|
leipzig|Prayers for peace in Leipzig|1989.8|power|leipzig|D|*|Monday prayer meetings at St Nicholas Church grew into huge, peaceful marches.|The Berlin Wall opened a month later, and churches across eastern Europe regained their freedom.|Monday demonstrations in East Germany|
bristol1994|Women priests in England|1994|division|bristol|D||The Church of England ordained its first 32 women priests in Bristol Cathedral.|Churches remain divided on the question, and people on both sides appeal to Scripture.|Ordination of women in the Anglican Communion|
jddj|A joint statement on justification|1999|division|augsburg|D||Lutheran and Catholic leaders declared a shared understanding of justification by grace through faith.|It addressed the central dispute of the Reformation. Some on both sides think that it left real differences open.|Joint Declaration on the Doctrine of Justification|Romans 3:28
youversion|The Bible on a phone|2008|word|edmond|D||A church in Oklahoma released the free YouVersion Bible app.|Scripture in many languages now fits in a pocket.|YouVersion|
cape-town|Lausanne in Cape Town|2010|mission|cape-town|D||About 4,000 leaders from 198 countries met for the third Lausanne Congress.|It reflected the new shape of the church. By 2020 sub-Saharan Africa had more Christians than any other region: 31% of the total.|Third Lausanne Congress on World Evangelization|
libya|The 21 martyrs of Libya|2015|trial|sirte|D|*|Islamic State killed 20 Egyptian Copts and a Ghanaian on a beach. Some called on Jesus as they died.|Persecution is still a present reality. Coptic and Roman Catholic churches both honour them.|21 Martyrs|
covid|Churches close and go online|2020|worship|worldwide|D||During the COVID-19 pandemic most of the world's churches stopped meeting and streamed their services.|It changed how many churches reach people, and reminded them of the worth of gathering.|Impact of the COVID-19 pandemic on religion|Hebrews 10:24-25
leo14|Pope Leo XIV|2025.35|power|rome|D||Robert Prevost, who had long served in Peru, was elected on 8 May.|He is the first pope from the United States. Francis, before him, was the first from Latin America.|Pope Leo XIV|
nicaea1700|Nicaea, 1,700 years on|2025.9|division|nicaea|D|*|Pope Leo XIV, Patriarch Bartholomew and other church leaders said the Nicene Creed together beside the ruins at İznik.|Churches that are still divided confessed the faith they share, 1,700 years after the council.|First Council of Nicaea|Ephesians 4:4-6
anglican2026|Anglicans divide over leadership|2026.2|division|abuja|D||Sarah Mullally was installed as the first woman archbishop of Canterbury. Weeks earlier the conservative Gafcon churches met in Abuja and formed their own council.|Gafcon says it is not leaving but continuing the Anglican Communion. The outcome is still unfolding.|Global Fellowship of Confessing Anglicans|
econe|Bishops consecrated at Écône|2026.5|division|econe|D||The traditionalist Society of St Pius X consecrated four bishops without the pope's approval, and Rome declared them excommunicated.|The society denies that it is in schism and has appealed. It objects to parts of Vatican II.|2026 Écône consecrations|
`,

/* id|Place, with today's country|What is there today */
places: `
jerusalem|Jerusalem|The Church of the Holy Sepulchre, the Western Wall and the Mount of Olives.
damascus|Damascus, Syria|The old 'Street called Straight' and the Chapel of Ananias.
caesarea|Caesarea Maritima, Israel|Herod's harbour, theatre and aqueduct, in a national park.
antioch|Antioch (Antakya, Türkiye)|A cave church named after Peter. The 2023 earthquake badly damaged the city.
philippi|Philippi, Greece|Ruins of the Roman town and its early churches, and a stream linked with Lydia.
rome|Rome, Italy|The Colosseum, the catacombs, St Peter's Basilica and St Paul Outside the Walls.
patmos|Patmos, Greece|The Cave of the Apocalypse and the Monastery of St John.
corinth|Corinth, Greece|The ruins of the old city, with the judgement seat where Paul stood before Gallio.
pontus|Bithynia-Pontus (northern Türkiye)|A Roman province on the Black Sea coast, known to readers of 1 Peter.
smyrna|Smyrna (İzmir, Türkiye)|The Roman marketplace, and a church named after Polycarp.
phrygia|Phrygia (western Türkiye)|The movement's centre, Pepuza, is thought to lie near Uşak.
lyon|Lyon, France|The Amphitheatre of the Three Gauls, where the martyrs of 177 died.
carthage|Carthage, Tunisia|Remains of the amphitheatre and of early basilicas.
dura|Dura-Europos, Syria|The ruins were badly looted during the Syrian war. The baptistery paintings are at Yale.
egypt-desert|Monastery of St Anthony, Egypt|A working Coptic monastery near the Red Sea, with Antony's cave above it.
armenia|Etchmiadzin, Armenia|The mother cathedral of the Armenian church, founded in the early 300s.
nicomedia|Nicomedia (İzmit, Türkiye)|A few traces of Diocletian's capital lie under the modern city.
milan|Milan, Italy|The Basilica of St Ambrose, and the baptistery under the cathedral where Augustine was baptised.
alexandria|Alexandria, Egypt|St Mark's Coptic Cathedral, on a site linked with Mark the evangelist.
nicaea|Nicaea (İznik, Türkiye)|City walls, a church of Hagia Sophia that is now a mosque, and a ruined basilica at the lake's edge.
aksum|Aksum, Ethiopia|Tall carved stones and the Church of St Mary of Zion.
cappadocia|Caesarea (Kayseri, Türkiye)|The nearby valleys of Cappadocia have many churches cut into the rock.
nicopolis|Nicopolis ad Istrum, Bulgaria|Ruins near Veliko Tarnovo, close to where Ulfilas settled with his people.
thessalonica|Thessalonica, Greece|The Rotunda and other early Christian buildings with mosaics.
constantinople|Constantinople (Istanbul, Türkiye)|Hagia Sophia, now a mosque, and the Ecumenical Patriarchate in the Fener district.
bethlehem|Bethlehem, West Bank|The Church of the Nativity, with a cave linked with Jerome beneath it.
hippo|Hippo (Annaba, Algeria)|Roman ruins, with the modern Basilica of St Augustine on the hill above.
ephesus|Ephesus, Türkiye|The ruined Church of Mary, where the council met, and the great theatre of Acts 19.
armagh|Armagh, Northern Ireland|Two cathedrals named after Patrick, one Anglican and one Catholic.
chalcedon|Chalcedon (Kadıköy, Istanbul)|A busy district across the water from old Istanbul. The council's church is gone.
reims|Reims, France|The cathedral where French kings were later crowned.
cassino|Monte Cassino, Italy|The abbey, rebuilt after it was bombed in 1944.
iona|Iona, Scotland|The restored abbey, high crosses and the home of today's Iona Community.
canterbury|Canterbury, England|The cathedral, St Augustine's Abbey ruins and St Martin's, England's oldest church still in use.
lindisfarne|Lindisfarne (Holy Island), England|Priory ruins, reached by a causeway at low tide.
xian|Chang'an (Xi'an, China)|The stone of 781 stands in the Forest of Stelae museum.
whitby|Whitby, England|The later abbey's ruins stand on the cliff above the town.
fritzlar|Fritzlar, Germany|The cathedral, with a statue of Boniface nearby.
jarrow|Jarrow, England|St Paul's Church, with a dedication stone from 685, and a museum of Bede's world.
kells|Kells, Ireland|A round tower and high crosses. The book itself is at Trinity College Dublin.
moravia|Great Moravia (Velehrad, Czechia)|A basilica and place of pilgrimage honouring the two brothers.
cluny|Cluny, France|One tower and part of the transept of what was once the largest church in Christendom.
kyiv|Kyiv, Ukraine|St Sophia's Cathedral, from the 1000s, and the Monastery of the Caves.
canossa|Canossa, Italy|The ruined castle in the hills of Emilia.
clermont|Clermont-Ferrand, France|The church of Notre-Dame-du-Port, and a statue of Urban II.
clairvaux|Clairvaux, France|Parts of the abbey survive on a site that was later used as a prison.
st-denis|Saint-Denis, near Paris|The basilica, with Suger's choir and the tombs of French kings.
assisi|Assisi, Italy|The Basilica of St Francis, and the tiny Porziuncola chapel in the plain below.
avignon|Avignon, France|The huge Palace of the Popes.
lutterworth|Lutterworth, England|St Mary's Church, where Wycliffe was rector until he died in 1384.
constance|Konstanz, Germany|The council building, the Hus house and a stone marking where he died.
florence|Florence, Italy|The cathedral, where the union was proclaimed beneath Brunelleschi's new dome.
mainz|Mainz, Germany|The Gutenberg Museum, with original copies of the Bible.
seville|Seville, Spain|Remains of the castle of San Jorge, the Inquisition's seat, now a museum.
kongo|Mbanza Kongo, Angola|Ruins of a cathedral from the 1500s, in a World Heritage Site.
basel|Basel, Switzerland|The Minster, where Erasmus is buried.
wittenberg|Wittenberg, Germany|The Castle Church, with the theses in bronze on its doors, and Luther's house.
worms|Worms, Germany|The large Luther Monument, near where the diet met.
wartburg|Wartburg Castle, Germany|The small room where Luther worked can be visited.
zurich|Zurich, Switzerland|The Grossmünster, Zwingli's church. A plaque by the river remembers the drowned Anabaptists.
marburg|Marburg, Germany|The castle where the two Reformers met.
augsburg|Augsburg, Germany|St Anne's Church, linked with both Luther and the 1999 declaration.
london|London, England|Westminster Abbey, Wesley's Chapel, Bunhill Fields and the Metropolitan Tabernacle.
vilvoorde|Vilvoorde, Belgium|A memorial and a small museum to Tyndale.
geneva|Geneva, Switzerland|St Peter's Cathedral, Calvin's church, and the Reformation Wall.
trent|Trento, Italy|The cathedral where the council's decrees were announced.
kagoshima|Kagoshima, Japan|A park and church in memory of Xavier.
oxford|Oxford, England|The Martyrs' Memorial, a cross in Broad Street, and St Mary's, where Cranmer was tried.
edinburgh|Edinburgh, Scotland|St Giles' Cathedral, John Knox House and New College, on the Mound.
heidelberg|Heidelberg, Germany|The castle and the Church of the Holy Spirit.
paris|Paris, France|Notre-Dame, reopened in December 2024 after the fire of 2019.
moscow|Moscow, Russia|The Kremlin cathedrals and the rebuilt Cathedral of Christ the Saviour.
nagasaki|Nagasaki, Japan|The Twenty-Six Martyrs Museum on the hill where they died, and Oura Church.
nantes|Nantes, France|The castle of the dukes of Brittany, now the city's museum.
amsterdam|Amsterdam, Netherlands|The Old Church and the New Church, where the World Council first met, and the English Reformed Church.
dort|Dordrecht, Netherlands|The Great Church still stands in the old city where the synod met.
plymouth|Plymouth, Massachusetts, USA|Plymouth Rock and a replica of the Mayflower.
munster|Münster and Osnabrück, Germany|The Hall of Peace in each town hall.
frankfurt|Frankfurt, Germany|St Paul's Church stands where Spener's church once stood.
bedford|Bedford, England|The Bunyan Museum and Meeting, with doors showing scenes from the book.
tranquebar|Tharangambadi (Tranquebar), India|The New Jerusalem Church, built by Ziegenbalg in 1718.
herrnhut|Herrnhut, Germany|The Moravian church hall and 'God's Acre', a hillside of matching graves.
northampton|Northampton, Massachusetts, USA|First Churches, on the site of Edwards's meeting house.
bristol|Bristol, England|Wesley's New Room, the oldest Methodist building, and the Müller museum.
dublin|Dublin, Ireland|A plaque in Fishamble Street marks the site of the music hall.
olney|Olney, England|The Cowper and Newton Museum, and Newton's church and grave.
gloucester|Gloucester, England|The cathedral, and a statue of Raikes in the park.
freetown|Freetown, Sierra Leone|The old settler churches, among them St John's Maroon Church.
serampore|Serampore, India|Serampore College, founded by Carey's team in 1818, still teaches theology.
cane-ridge|Cane Ridge, Kentucky, USA|The log meeting house of 1791, kept inside a stone building.
guangzhou|Guangzhou (Canton), China|Morrison is buried in the Old Protestant Cemetery in nearby Macau.
yangon|Yangon (Rangoon), Myanmar|Judson's name lives on in churches and schools. The country has a large Baptist community.
philadelphia|Philadelphia, USA|Mother Bethel church, on land bought by Richard Allen in the 1790s.
new-york|New York, USA|A statue of Lanphier. The New York Bible Society sponsored the New International Version.
brighton|Brighton, England|The beach where Hudson Taylor prayed on 25 June 1865.
keswick|Keswick, England|The convention still meets each July.
namugongo|Namugongo, Uganda|Catholic and Anglican shrines, crowded each year on 3 June.
taiyuan|Taiyuan, China|The capital of Shanxi, where many missionaries and Chinese believers died.
loughor|Loughor, Wales|Moriah Chapel, with a memorial to Evan Roberts.
los-angeles|Los Angeles, USA|A plaque marks the Azusa Street site, and the Bonnie Brae house is preserved.
pyongyang|Pyongyang, North Korea|Once called the 'Jerusalem of the East'. Open church life there is now tightly controlled.
safenwil|Safenwil, Switzerland|The village church where Barth was pastor from 1911 to 1921.
barmen|Barmen (Wuppertal), Germany|A bronze memorial near the Gemarke Church.
arkansas|Sulphur Springs, Arkansas, USA|The first Camp Wycliffe met near this small Ozark town.
flossenburg|Flossenbürg, Germany|The camp is now a memorial with a plaque to Bonhoeffer.
chennai|Chennai (Madras), India|St George's Cathedral, where the union was celebrated.
qumran|Qumran, West Bank|The caves and ruins are open to visitors. Major scrolls are kept at the Israel Museum.
beijing|Beijing, China|Registered churches such as Chongwenmen, one of the city's oldest.
ecuador|Curaray River, Ecuador|The sandbar, called 'Palm Beach' by the missionaries, lay deep in the rainforest.
birmingham|Birmingham, Alabama, USA|The Sixteenth Street Baptist Church and a civil rights museum.
lausanne|Lausanne, Switzerland|The congress met at the Palais de Beaulieu. The city also has a fine Gothic cathedral.
ningbo|Ningbo, China|The Centennial Church is still in use.
warsaw|Warsaw, Poland|A cross in the main square marks the place of the 1979 mass.
san-salvador|San Salvador, El Salvador|The hospital chapel where Romero died, and his tomb in the cathedral.
leipzig|Leipzig, Germany|St Nicholas Church, and St Thomas's, where Bach led the music.
edmond|Edmond, Oklahoma, USA|The home of Life.Church, which makes the app.
cape-town|Cape Town, South Africa|St George's Cathedral, linked with the struggle against apartheid.
sirte|Sirte, Libya|The martyrs' church is in their home village of Al-Our, Egypt.
worldwide|Worldwide|No single place.
abuja|Abuja, Nigeria|The National Christian Centre. Nigeria has one of the largest Anglican churches.
econe|Écône, Switzerland|The society's seminary, in the canton of Valais.
`,

/* Stories: events linked by one thread. id|Name|Summary|event ids, in date order */
stories: `
first|The first Christians|The book of Acts and the years just after it.|pentecost stephen paul cornelius antioch apostolic-council philippi nero temple clement didache
trinity|Who is Jesus?|How the church learned to say that Jesus is truly God and truly man.|arius nicaea constantinople1 ephesus chalcedon nicaea1700
canon-story|How we got the Bible|From the apostles' writings to the printed page.|patmos marcion irenaeus canon vulgate gutenberg erasmus scrolls
english|The Bible in English|From hand-copied pages to a phone.|wycliffe tyndale tyndale-death geneva-bible kjv bible-society revised niv youversion
languages|Every language|Giving peoples the Scriptures in their own words.|gothic cyril wycliffe luther-bible tranquebar carey morrison judson crowther translators youversion
martyrs|The martyrs|Believers who died for their faith.|stephen nero peter-paul ignatius polycarp lyon-martyrs perpetua great-persecution hus tyndale-death oxford-martyrs nagasaki uganda bonhoeffer ecuador romero libya
rome-church|From hunted to official|How the Roman empire changed its mind about the church.|nero pliny decius great-persecution milvian milan thessalonica
east-west|East and west|How Catholic and Orthodox parted, and began to talk again.|chalcedon schism sack florence fall anathemas nicaea1700
orthodox|The Orthodox story|Worship, icons, empire and survival in the east.|hagia-sophia nicaea2 cyril kyiv schism sack fall moscow bolsheviks
thinkers|Great teachers|Christians who explained and defended the faith.|justin irenaeus augustine city-of-god anselm aquinas institutes barth
confessions|Creeds and confessions|Short statements that churches still use.|nicaea constantinople1 augsburg heidelberg dort westminster barmen
nations|When rulers believed|Kingdoms that turned to Christianity with their kings.|armenia ethiopia clovis canterbury charlemagne kyiv kongo
sword|Faith and violence|Violence done to Christians, and in the name of Christ.|jerusalem-falls viking crusade sack inquisition bartholomew westphalia boxer armenian
america|The church in North America|From the first settlers to civil rights.|mayflower northampton cane-ridge ame ulster azusa birmingham
monastic|Monks and friars|Lives given to prayer, work and preaching.|antony benedict iona cluny bernard francis jesuits
britain|The gospel in Britain and Ireland|From Patrick to the present day.|patrick iona canterbury lindisfarne whitby bede wycliffe supremacy oxford-martyrs scots ejection aldersgate tabernacle welsh harringay lloyd-jones
grace|Sin and grace|The long debate about how God saves.|pelagius theses trent dort aldersgate jddj
forerunners|The road to reform|Calls for change before Luther, and what followed.|waldo wycliffe hus erasmus theses worms zwingli institutes geneva scots
free|Free churches|Believers who met without the state's leave.|donatists waldo anabaptists baptists mayflower ejection pilgrim toleration herrnhut disruption
revivals|Awakenings|Times when many came alive to God.|pietism herrnhut northampton aldersgate kingswood cane-ridge ulster moody keswick welsh azusa pyongyang harringay
world-mission|To the ends of the earth|The gospel crosses cultures, from Antioch to today.|antioch philippi patrick boniface xavier tranquebar herrnhut carey judson cim edinburgh1910 lausanne cape-town
africa|The church in Africa|One of the oldest church families, and now the largest.|antony ethiopia canon augustine kongo sierra-leone crowther uganda cape-town
china-story|The church in China|Fourteen centuries of coming, closing and growing.|alopen morrison cim boxer china1950 ningbo
catholic|The Roman Catholic story|Popes and councils that shaped the Catholic Church.|gregory charlemagne canossa lateran4 unam avignon western-schism constance-ends trent vatican1 vatican2 leo14 econe
unity|Seeking unity|Attempts to heal divisions, and how far they went.|florence marburg edinburgh1910 south-india wcc anathemas jddj nicaea1700
state|Faith and freedom|When rulers controlled the church, and when it stood up to them.|milan becket worms peace-augsburg nantes westphalia toleration paris-reason bolsheviks barmen birmingham warsaw leipzig
mercy|Mercy in action|Care for the sick, the poor, the child and the slave.|basil francis amazing-grace sunday-school abolition muller salvation-army birmingham
song|Beauty and song|Buildings, books and music made for worship.|dura sepulchre hagia-sophia kells gothic-church prayer-book messiah amazing-grace
anglican-story|The Anglican story|From Henry VIII to a divided communion.|supremacy prayer-book oxford-martyrs ejection tractarians bristol1994 anglican2026
`,

/* Name|Start|End|Row (church, ruler)|Known for|Note */
people: `
Peter|28|66|church|Apostle|Years of ministry; death by tradition under Nero.
Paul|34|66|church|Apostle and letter writer|From conversion to death, by tradition under Nero.
John the apostle|28|98|church|Apostle|Years of ministry; end by tradition in old age.
Polycarp|69|156|church|Bishop of Smyrna|Said to have been taught by John. Dates approximate.
Irenaeus|130|202|church|Bishop of Lyon|Dates approximate.
Tertullian|155|220|church|First great Latin Christian writer|From Carthage. He coined the Latin word for 'Trinity'. Dates approximate.
Origen|185|253|church|Bible scholar of Alexandria|Some of his ideas were later condemned.
Cyprian|210|258|church|Bishop of Carthage|Martyred under Valerian.
Antony|251|356|church|Father of monks|Said to have lived 105 years.
Constantine|306|337|ruler|Roman emperor|Years of rule.
Athanasius|296|373|church|Bishop of Alexandria|Exiled five times for the faith of Nicaea.
Basil of Caesarea|330|379|church|Cappadocian father|With his brother Gregory of Nyssa and friend Gregory of Nazianzus.
Ambrose|339|397|church|Bishop of Milan|He baptised Augustine.
John Chrysostom|347|407|church|Preacher|His name means 'golden mouth'.
Jerome|342|420|church|Bible translator|Birth year approximate.
Augustine of Hippo|354|430|church|Bishop and theologian|Author of 'Confessions' and 'City of God'.
Patrick|390|461|church|Missionary to Ireland|Dates uncertain.
Benedict|480|547|church|Author of the Rule|Dates approximate.
Justinian|527|565|ruler|Byzantine emperor|Years of rule. He built Hagia Sophia.
Columba|521|597|church|Founder of Iona|
Gregory the Great|540|604|church|Pope from 590|
Bede|673|735|church|Monk and historian|
Boniface|675|754|church|Missionary to Germany|
Charlemagne|768|814|ruler|King of the Franks and emperor|Years of rule.
Alfred the Great|871|899|ruler|King of Wessex|Years of rule. He had Christian books put into English.
Anselm|1033|1109|church|Archbishop of Canterbury|
Bernard of Clairvaux|1090|1153|church|Abbot and preacher|
Hildegard of Bingen|1098|1179|church|Abbess, writer and composer|
Francis of Assisi|1181|1226|church|Founder of the Franciscans|
Thomas Aquinas|1225|1274|church|Theologian|
Julian of Norwich|1343|1416|church|Author of 'Revelations of Divine Love'|Dates approximate.
John Wycliffe|1328|1384|church|Reformer at Oxford|Birth year approximate.
Jan Hus|1370|1415|church|Reformer in Prague|Birth year approximate.
Erasmus|1466|1536|church|Scholar|
Martin Luther|1483|1546|church|Reformer|
Ulrich Zwingli|1484|1531|church|Reformer in Zurich|
Thomas Cranmer|1489|1556|church|Archbishop of Canterbury|
Ignatius Loyola|1491|1556|church|Founder of the Jesuits|
William Tyndale|1494|1536|church|Bible translator|Birth year approximate.
John Calvin|1509|1564|church|Reformer in Geneva|
Henry VIII|1509|1547|ruler|King of England|Years of rule.
John Knox|1514|1572|church|Reformer in Scotland|Birth year approximate.
Teresa of Ávila|1515|1582|church|Carmelite reformer and writer|
Elizabeth I|1558|1603|ruler|Queen of England|Years of rule.
James VI and I|1603|1625|ruler|King of England|Years of rule in England; king of Scots from 1567.
John Owen|1616|1683|church|Puritan theologian|
John Bunyan|1628|1688|church|Author of 'The Pilgrim's Progress'|
Isaac Watts|1674|1748|church|Hymn writer|Author of 'When I Survey the Wondrous Cross'.
Nikolaus von Zinzendorf|1700|1760|church|Moravian leader|
Jonathan Edwards|1703|1758|church|Preacher and theologian|
John Wesley|1703|1791|church|Founder of Methodism|His brother Charles wrote thousands of hymns.
George Whitefield|1714|1770|church|Evangelist|
John Newton|1725|1807|church|Pastor and hymn writer|
William Wilberforce|1759|1833|church|Campaigner against slavery|
William Carey|1761|1834|church|Missionary to India|
Samuel Crowther|1809|1891|church|Bishop in West Africa|Birth year approximate.
Hudson Taylor|1832|1905|church|Missionary to China|
Charles Spurgeon|1834|1892|church|Preacher|
Victoria|1837|1901|ruler|British queen|Years of rule.
D. L. Moody|1837|1899|church|Evangelist|
Amy Carmichael|1867|1951|church|Missionary to India|She rescued children at Dohnavur.
C. S. Lewis|1898|1963|church|Author|Author of 'Mere Christianity'.
Martyn Lloyd-Jones|1899|1981|church|Preacher at Westminster Chapel|
Dietrich Bonhoeffer|1906|1945|church|Pastor and theologian|
Corrie ten Boom|1892|1983|church|Author of 'The Hiding Place'|She hid Jews and survived Ravensbrück.
Billy Graham|1918|2018|church|Evangelist|
John Stott|1921|2011|church|Pastor and author|Rector of All Souls, Langham Place, London.
John Paul II|1978|2005|church|Pope|Years as pope.
`,

/* Year|Event in the wider world. Dates are the usual rounded ones. */
world: `
79|Vesuvius buries Pompeii
122|Hadrian's Wall is begun
132|Bar Kokhba revolt in Judea
212|Roman citizenship is widely extended
330|Constantinople becomes the capital
410|Goths sack Rome; Roman rule in Britain ends
476|The last western Roman emperor falls
541|Plague strikes the Byzantine empire
622|Muhammad moves to Medina
732|Battle of Tours
871|Alfred becomes king of Wessex
1066|Normans conquer England
1187|Saladin takes Jerusalem
1206|Genghis Khan unites the Mongols
1215|Magna Carta
1271|Marco Polo sets out for China
1347|The Black Death reaches Europe
1431|Joan of Arc is executed
1492|Columbus reaches the Americas
1543|Copernicus puts the sun at the centre
1588|The Spanish Armada
1603|The crowns of England and Scotland unite
1618|The Thirty Years' War begins
1649|Charles I is executed
1687|Newton's 'Principia'
1707|Act of Union creates Great Britain
1776|American independence
1789|The French Revolution begins
1815|Battle of Waterloo
1845|Famine in Ireland
1859|Darwin's 'Origin of Species'
1861|The American Civil War begins
1914|The First World War begins
1917|The Russian Revolution
1939|The Second World War begins
1948|The State of Israel is founded
1949|The People's Republic of China is founded
1969|People walk on the moon
1989|The Berlin Wall opens
1991|The Soviet Union ends
2001|Attacks of 11 September
2020|The COVID-19 pandemic
2022|Russia invades Ukraine
`
};
