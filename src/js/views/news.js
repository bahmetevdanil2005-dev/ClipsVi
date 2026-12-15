const WORKER='https://video-radar-api.bahmetevdanil2005.workers.dev';
const KEY='clipsvi.news.v1';
const SOURCES=[
 {id:"bbc-world",name:"BBC · Мир",category:"Мир",url:"https://feeds.bbci.co.uk/news/world/rss.xml"},
 {id:"guardian-world",name:"The Guardian · Мир",category:"Мир",url:"https://www.theguardian.com/world/rss"},
 {id:"aljazeera",name:"Al Jazeera",category:"Мир",url:"https://www.aljazeera.com/xml/rss/all.xml"},
 {id:"nyt-world",name:"The New York Times · Мир",category:"Мир",url:"https://rss.nytimes.com/services/xml/rss/nyt/World.xml"},
 {id:"washpost-world",name:"The Washington Post · Мир",category:"Мир",url:"https://feeds.washingtonpost.com/rss/world"},
 {id:"wsj-world",name:"WSJ · Мир",category:"Мир",url:"https://feeds.content.dowjones.io/public/rss/RSSWorldNews"},
 {id:"economist-world",name:"The Economist · Мир",category:"Мир",url:"https://www.economist.com/the-world-this-week/rss.xml"},
 {id:"sky-world",name:"Sky News · Мир",category:"Мир",url:"https://feeds.skynews.com/feeds/rss/world.xml"},
 {id:"dw",name:"Deutsche Welle",category:"Мир",url:"https://rss.dw.com/rdf/rss-en-all"},
 {id:"france24",name:"France 24",category:"Мир",url:"https://www.france24.com/en/rss"},
 {id:"scmp",name:"South China Morning Post",category:"Мир",url:"https://www.scmp.com/rss/91/feed/"},
 {id:"toi",name:"The Times of India",category:"Мир",url:"https://timesofindia.indiatimes.com/rssfeedstopstories.cms"},
 {id:"abc-au",name:"ABC Australia",category:"Мир",url:"https://www.abc.net.au/news/feed/45910/rss.xml"},
 {id:"cbc",name:"CBC News",category:"Мир",url:"https://www.cbc.ca/webfeed/rss/rss-topstories"},
 {id:"ndtv",name:"NDTV",category:"Мир",url:"https://feeds.feedburner.com/ndtvnews-top-stories"},
 {id:"nyt-home",name:"NYT · Главное",category:"Мир",url:"https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml"},
 {id:"npr",name:"NPR News",category:"Мир",url:"https://feeds.npr.org/1001/rss.xml"},
 {id:"cbs",name:"CBS News",category:"Мир",url:"https://www.cbsnews.com/latest/rss/main"},
 {id:"nbc",name:"NBC News",category:"Мир",url:"https://feeds.nbcnews.com/nbcnews/public/news"},
 {id:"fox",name:"Fox News",category:"Мир",url:"https://moxie.foxnews.com/google-publisher/latest.xml"},
 {id:"pbs",name:"PBS NewsHour",category:"Мир",url:"https://www.pbs.org/newshour/feeds/rss/headlines"},
 {id:"latimes",name:"Los Angeles Times",category:"Мир",url:"https://www.latimes.com/index.rss"},
 {id:"axios",name:"Axios",category:"Мир",url:"https://api.axios.com/feed/"},
 {id:"time",name:"TIME",category:"Мир",url:"https://time.com/feed/"},
 {id:"yahoo-news",name:"Yahoo News",category:"Мир",url:"https://news.yahoo.com/rss/topstories"},
 {id:"propublica",name:"ProPublica",category:"Мир",url:"https://www.propublica.org/feeds/propublica/main"},
 {id:"atlantic",name:"The Atlantic",category:"Мир",url:"https://www.theatlantic.com/feed/all/"},
 {id:"newyorker",name:"The New Yorker",category:"Мир",url:"https://www.newyorker.com/feed/everything"},
 {id:"vox",name:"Vox",category:"Мир",url:"https://www.vox.com/rss/index.xml"},
 {id:"independent",name:"The Independent",category:"Мир",url:"https://www.independent.co.uk/rss"},
 {id:"telegraph",name:"The Telegraph",category:"Мир",url:"https://www.telegraph.co.uk/rss.xml"},
 {id:"euronews",name:"Euronews",category:"Мир",url:"https://www.euronews.com/rss"},
 {id:"lemonde",name:"Le Monde",category:"Мир",url:"https://www.lemonde.fr/en/rss/une.xml"},
 {id:"spiegel",name:"Der Spiegel",category:"Мир",url:"https://www.spiegel.de/international/index.rss"},
 {id:"politico-eu",name:"Politico Europe",category:"Мир",url:"https://www.politico.eu/feed/"},
 {id:"wsj-markets",name:"WSJ · Рынки",category:"Бизнес",url:"https://feeds.content.dowjones.io/public/rss/RSSMarketsMain"},
 {id:"marketwatch",name:"MarketWatch",category:"Бизнес",url:"https://feeds.content.dowjones.io/public/rss/mw_topstories"},
 {id:"cnbc",name:"CNBC",category:"Бизнес",url:"https://www.cnbc.com/id/100003114/device/rss/rss.html"},
 {id:"bloomberg",name:"Bloomberg · Рынки",category:"Бизнес",url:"https://www.bloomberg.com/feeds/markets/news.rss"},
 {id:"ft",name:"Financial Times",category:"Бизнес",url:"https://www.ft.com/rss/home/international"},
 {id:"economist-finance",name:"The Economist · Экономика",category:"Бизнес",url:"https://www.economist.com/finance-and-economics/rss.xml"},
 {id:"fortune",name:"Fortune",category:"Бизнес",url:"https://fortune.com/feed/fortune-feeds/?id=3230629"},
 {id:"businessinsider",name:"Business Insider",category:"Бизнес",url:"https://feeds.businessinsider.com/custom/all"},
 {id:"bbc-business",name:"BBC · Бизнес",category:"Бизнес",url:"https://feeds.bbci.co.uk/news/business/rss.xml"},
 {id:"fastcompany",name:"Fast Company",category:"Бизнес",url:"https://www.fastcompany.com/latest/rss"},
 {id:"techcrunch",name:"TechCrunch",category:"Технологии",url:"https://techcrunch.com/feed/"},
 {id:"verge",name:"The Verge",category:"Технологии",url:"https://www.theverge.com/rss/index.xml"},
 {id:"wired",name:"WIRED",category:"Технологии",url:"https://www.wired.com/feed/rss"},
 {id:"ars",name:"Ars Technica",category:"Технологии",url:"https://feeds.arstechnica.com/arstechnica/index"},
 {id:"engadget",name:"Engadget",category:"Технологии",url:"https://www.engadget.com/rss.xml"},
 {id:"hackernews",name:"Hacker News",category:"Технологии",url:"https://news.ycombinator.com/rss"},
 {id:"techmeme",name:"Techmeme",category:"Технологии",url:"https://www.techmeme.com/feed.xml"},
 {id:"techradar",name:"TechRadar",category:"Технологии",url:"https://www.techradar.com/feeds.xml"},
 {id:"gizmodo",name:"Gizmodo",category:"Технологии",url:"https://gizmodo.com/feed"},
 {id:"mashable",name:"Mashable",category:"Технологии",url:"https://mashable.com/feeds/rss/all"},
 {id:"cnet",name:"CNET",category:"Технологии",url:"https://www.cnet.com/rss/news/"},
 {id:"mittech",name:"MIT Technology Review",category:"Технологии",url:"https://www.technologyreview.com/feed/"},
 {id:"bleeping",name:"BleepingComputer",category:"Технологии",url:"https://www.bleepingcomputer.com/feed/"},
 {id:"3dnews",name:"3DNews",category:"Технологии",url:"https://3dnews.ru/news/rss/"},
 {id:"habr",name:"Хабр",category:"Технологии",url:"https://habr.com/ru/rss/news/?fl=ru"},
 {id:"nasa",name:"NASA",category:"Наука",url:"https://www.nasa.gov/news-release/feed/"},
 {id:"sciencedaily",name:"ScienceDaily",category:"Наука",url:"https://www.sciencedaily.com/rss/all.xml"},
 {id:"sciam",name:"Scientific American",category:"Наука",url:"https://www.scientificamerican.com/platform/syndication/rss/"},
 {id:"nature",name:"Nature",category:"Наука",url:"https://www.nature.com/nature.rss"},
 {id:"science",name:"Science Magazine",category:"Наука",url:"https://www.science.org/rss/news_current.xml"},
 {id:"newscientist",name:"New Scientist",category:"Наука",url:"https://www.newscientist.com/feed/"},
 {id:"phys",name:"Phys.org",category:"Наука",url:"https://phys.org/rss-feed/"},
 {id:"quanta",name:"Quanta Magazine",category:"Наука",url:"https://www.quantamagazine.org/feed/"},
 {id:"bbc-science",name:"BBC · Наука",category:"Наука",url:"https://feeds.bbci.co.uk/news/science_and_environment/rss.xml"},
 {id:"bbc-sport",name:"BBC Sport",category:"Спорт",url:"https://feeds.bbci.co.uk/sport/rss.xml"},
 {id:"bbc-football",name:"BBC · Футбол",category:"Спорт",url:"https://feeds.bbci.co.uk/sport/football/rss.xml"},
 {id:"guardian-sport",name:"The Guardian · Спорт",category:"Спорт",url:"https://www.theguardian.com/uk/sport/rss"},
 {id:"sky-sport",name:"Sky Sports",category:"Спорт",url:"https://www.skysports.com/rss/12040"},
 {id:"cbs-sport",name:"CBS Sports",category:"Спорт",url:"https://www.cbssports.com/rss/headlines/"},
 {id:"yahoo-sport",name:"Yahoo Sports",category:"Спорт",url:"https://sports.yahoo.com/rss/"},
 {id:"athletic",name:"The Athletic",category:"Спорт",url:"https://www.nytimes.com/athletic/rss/news/"},
 {id:"si",name:"Sports Illustrated",category:"Спорт",url:"https://www.si.com/feed"},
 {id:"formula1",name:"Formula 1",category:"Спорт",url:"https://www.formula1.com/en/latest/all.xml"},
 {id:"ign",name:"IGN",category:"Игры",url:"https://www.ign.com/rss/articles/feed"},
 {id:"gamespot",name:"GameSpot",category:"Игры",url:"https://www.gamespot.com/feeds/mashup/"},
 {id:"kotaku",name:"Kotaku",category:"Игры",url:"https://kotaku.com/feed"},
 {id:"pcgamer",name:"PC Gamer",category:"Игры",url:"https://www.pcgamer.com/rss/"},
 {id:"rockpapershotgun",name:"Rock Paper Shotgun",category:"Игры",url:"https://www.rockpapershotgun.com/feed"},
 {id:"eurogamer",name:"Eurogamer",category:"Игры",url:"https://www.eurogamer.net/feed"},
 {id:"nintendolife",name:"Nintendo Life",category:"Игры",url:"https://www.nintendolife.com/feeds/latest"},
 {id:"xbox",name:"Xbox Wire",category:"Игры",url:"https://news.xbox.com/en-us/feed/"},
 {id:"playstation",name:"PlayStation Blog",category:"Игры",url:"https://blog.playstation.com/feed/"},
 {id:"cointelegraph",name:"Cointelegraph",category:"Крипто",url:"https://cointelegraph.com/rss"},
 {id:"decrypt",name:"Decrypt",category:"Крипто",url:"https://decrypt.co/feed"},
 {id:"bitcoinmag",name:"Bitcoin Magazine",category:"Крипто",url:"https://bitcoinmagazine.com/.rss/full/"},
 {id:"coindesk",name:"CoinDesk",category:"Крипто",url:"https://www.coindesk.com/arc/outboundfeeds/rss/"},
 {id:"cryptoslate",name:"CryptoSlate",category:"Крипто",url:"https://cryptoslate.com/feed/"},
 {id:"nasa-space",name:"NASA · Космос",category:"Наука",url:"https://www.nasa.gov/feed/"},
 {id:"google-ai",name:"Google AI Blog",category:"ИИ",url:"https://blog.google/technology/ai/rss/"},
 {id:"deepmind",name:"Google DeepMind",category:"ИИ",url:"https://deepmind.google/blog/rss.xml"},
 {id:"openai",name:"OpenAI News",category:"ИИ",url:"https://openai.com/news/rss.xml"},
 {id:"huggingface",name:"Hugging Face",category:"ИИ",url:"https://huggingface.co/blog/feed.xml"},
 {id:"venturebeat",name:"VentureBeat",category:"ИИ",url:"https://venturebeat.com/category/ai/feed/"},
 {id:"techcrunch-ai",name:"TechCrunch · AI",category:"ИИ",url:"https://techcrunch.com/category/artificial-intelligence/feed/"},
 {id:"wired-ai",name:"WIRED · AI",category:"ИИ",url:"https://www.wired.com/tag/artificial-intelligence/feed/"},
 {id:"techcrunch-startups",name:"TechCrunch · Стартапы",category:"Бизнес",url:"https://techcrunch.com/category/startups/feed/"},
 {id:"guardian-tech",name:"The Guardian · Технологии",category:"Технологии",url:"https://www.theguardian.com/technology/rss"},
 {id:"guardian-business",name:"The Guardian · Бизнес",category:"Бизнес",url:"https://www.theguardian.com/business/rss"},
 {id:"bbc-tech",name:"BBC · Технологии",category:"Технологии",url:"https://feeds.bbci.co.uk/news/technology/rss.xml"},
 {id:"bbc-world",name:"BBC · Главное",category:"Мир",url:"https://feeds.bbci.co.uk/news/rss.xml"},
 {id:"nyt-tech",name:"NYT · Технологии",category:"Технологии",url:"https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml"},
 {id:"nyt-business",name:"NYT · Бизнес",category:"Бизнес",url:"https://rss.nytimes.com/services/xml/rss/nyt/Business.xml"},
 {id:"nyt-science",name:"NYT · Наука",category:"Наука",url:"https://rss.nytimes.com/services/xml/rss/nyt/Science.xml"},
 {id:"sky-home",name:"Sky News · Главное",category:"Мир",url:"https://feeds.skynews.com/feeds/rss/home.xml"},
 {id:"guardian-us",name:"The Guardian · США",category:"Мир",url:"https://www.theguardian.com/us-news/rss"},
 {id:"guardian-europe",name:"The Guardian · Европа",category:"Мир",url:"https://www.theguardian.com/world/europe-news/rss"},
 {id:"guardian-science",name:"The Guardian · Наука",category:"Наука",url:"https://www.theguardian.com/science/rss"},
 {id:"wired-science",name:"WIRED · Наука",category:"Наука",url:"https://www.wired.com/feed/category/science/latest/rss"},
 {id:"wired-business",name:"WIRED · Бизнес",category:"Бизнес",url:"https://www.wired.com/feed/category/business/latest/rss"},
 {id:"ars-science",name:"Ars Technica · Наука",category:"Наука",url:"https://feeds.arstechnica.com/arstechnica/science"},
 {id:"ars-policy",name:"Ars Technica · Политика IT",category:"Технологии",url:"https://feeds.arstechnica.com/arstechnica/tech-policy"},
 {id:"npr-world",name:"NPR · Мир",category:"Мир",url:"https://feeds.npr.org/1004/rss.xml"},
 {id:"npr-business",name:"NPR · Бизнес",category:"Бизнес",url:"https://feeds.npr.org/1006/rss.xml"},
 {id:"npr-science",name:"NPR · Наука",category:"Наука",url:"https://feeds.npr.org/1007/rss.xml"},
 {id:"science-news",name:"Google News · Научные открытия",category:"Наука",url:"https://news.google.com/rss/search?q=science%20research%20discovery&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"ai-russia",name:"Google News · ИИ в России",category:"ИИ",url:"https://news.google.com/rss/search?q=%D0%98%D0%98%20OR%20%D0%BD%D0%B5%D0%B9%D1%80%D0%BE%D1%81%D0%B5%D1%82%D0%B8%20%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D1%8F&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"russia",name:"Google News · Россия",category:"Россия",url:"https://news.google.com/rss/search?q=%D0%BD%D0%BE%D0%B2%D0%BE%D1%81%D1%82%D0%B8%20%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"russia-economy",name:"Google News · Экономика России",category:"Россия",url:"https://news.google.com/rss/search?q=%D1%8D%D0%BA%D0%BE%D0%BD%D0%BE%D0%BC%D0%B8%D0%BA%D0%B0%20%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"russia-law",name:"Google News · Законы России",category:"Россия",url:"https://news.google.com/rss/search?q=%D0%B7%D0%B0%D0%BA%D0%BE%D0%BD%D1%8B%20%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"russia-regions",name:"Google News · Регионы России",category:"Россия",url:"https://news.google.com/rss/search?q=%D1%80%D0%B5%D0%B3%D0%B8%D0%BE%D0%BD%D1%8B%20%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"vpn",name:"Google News · VPN",category:"VPN",url:"https://news.google.com/rss/search?q=VPN%20OR%20%D0%92%D0%9F%D0%9D&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"vpn-blocks",name:"Google News · Блокировки",category:"VPN",url:"https://news.google.com/rss/search?q=VPN%20%D0%B1%D0%BB%D0%BE%D0%BA%D0%B8%D1%80%D0%BE%D0%B2%D0%BA%D0%B8&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"vpn-security",name:"Google News · Интернет-доступ",category:"VPN",url:"https://news.google.com/rss/search?q=%D0%BE%D0%B3%D1%80%D0%B0%D0%BD%D0%B8%D1%87%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B5%D1%82%D0%B0%20VPN&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"cyber",name:"Google News · Кибербезопасность",category:"Технологии",url:"https://news.google.com/rss/search?q=cybersecurity%20OR%20%D0%BA%D0%B8%D0%B1%D0%B5%D1%80%D0%B1%D0%B5%D0%B7%D0%BE%D0%BF%D0%B0%D1%81%D0%BD%D0%BE%D1%81%D1%82%D1%8C&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"startups",name:"Google News · Стартапы",category:"Бизнес",url:"https://news.google.com/rss/search?q=startups%20OR%20%D1%81%D1%82%D0%B0%D1%80%D1%82%D0%B0%D0%BF%D1%8B&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"crypto",name:"Google News · Криптовалюты",category:"Крипто",url:"https://news.google.com/rss/search?q=cryptocurrency%20OR%20bitcoin%20OR%20%D0%BA%D1%80%D0%B8%D0%BF%D1%82%D0%BE%D0%B2%D0%B0%D0%BB%D1%8E%D1%82%D0%B0&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"games-russia",name:"Google News · Игры в России",category:"Игры",url:"https://news.google.com/rss/search?q=%D0%B2%D0%B8%D0%B4%D0%B5%D0%BE%D0%B8%D0%B3%D1%80%D1%8B%20OR%20%D0%B8%D0%B3%D1%80%D1%8B%20OR%20%D0%B8%D0%B3%D1%80%D0%BE%D0%B2%D0%B0%D1%8F%20%D0%B8%D0%BD%D0%B4%D1%83%D1%81%D1%82%D1%80%D0%B8%D1%8F&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"games-world",name:"Google News · Мировая игровая индустрия",category:"Игры",url:"https://news.google.com/rss/search?q=video%20games%20OR%20gaming%20industry%20OR%20PlayStation%20OR%20Xbox%20OR%20Nintendo&hl=ru&gl=RU&ceid=RU:ru"},
 {id:"games-pc",name:"Google News · ПК и консоли",category:"Игры",url:"https://news.google.com/rss/search?q=PC%20gaming%20OR%20Steam%20OR%20gaming%20hardware&hl=ru&gl=RU&ceid=RU:ru"}
];
const CATS=['Все','ИИ','Россия','VPN','Технологии','Бизнес','Наука','Мир','Спорт','Игры','Крипто'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
const ago=t=>{const m=Math.max(0,Math.floor((Date.now()-t)/60000));return m<60?m+' мин назад':m<1440?Math.floor(m/60)+' ч назад':Math.floor(m/1440)+' дн. назад'};
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h).toString(36)};
let state={items:[],saved:{},translations:{},updated:0,category:'Все',query:'',tab:'feed',selected:null,loading:false,translating:false,error:''};
try{state={...state,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch{}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify({...state,loading:false,selected:null}));}catch{}};
const display=item=>({...item,...(state.translations?.[item.id]||{})});
const isRussian=value=>{const letters=String(value||'').match(/[\p{L}]/gu)||[];if(!letters.length)return true;const cyr=(String(value||'').match(/[А-Яа-яЁё]/g)||[]).length;return cyr/letters.length>=.35;};
async function translateNews(items){const pending=items.filter(x=>!state.translations?.[x.id]&&(!isRussian(x.title)||!isRussian(x.description))).slice(0,100);if(!pending.length)return;state.translating=true;paint();try{for(let i=0;i<pending.length;i+=50){const batch=pending.slice(i,i+50);const response=await fetch(WORKER.replace(/\/+$/,'')+'/translate-news',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({articles:batch.map(x=>({id:x.id,title:x.title,description:(x.description||'').slice(0,500)}))})});if(!response.ok)throw Error('HTTP '+response.status);const data=await response.json();for(const item of data.translations||[])if(item.id&&item.title)state.translations[item.id]={title:item.title,description:item.description||''};persist();paint();}}catch(error){state.error='Не удалось перевести часть новостей. Оригиналы сохранены; попробуй обновить ленту позже.';}finally{state.translating=false;persist();paint();}}
const proxy=u=>WORKER.replace(/\/+$/,'')+'/?url='+encodeURIComponent(u);
async function getText(url){const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),14000);try{const r=await fetch(url,{signal:ctl.signal,cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return await r.text();}finally{clearTimeout(timer)}}
function parseFeed(xml,source){const doc=new DOMParser().parseFromString(xml,'text/xml');if(doc.querySelector('parsererror'))throw Error('Некорректная RSS-лента');return [...doc.querySelectorAll('item,entry')].map(node=>{const pick=(...names)=>{for(const name of names){const el=[...node.children].find(x=>x.localName===name);if(el)return el.textContent.trim();}return '';};const linkEl=[...node.children].find(x=>x.localName==='link'&&x.getAttribute('href'));const url=pick('link')||linkEl?.getAttribute('href')||'';const title=clean(pick('title'));const desc=clean(pick('description','summary','content'));const date=Date.parse(pick('pubDate','published','updated'))||Date.now();if(!title||!/^https?:\/\//i.test(url))return null;return{id:hash(url),title,url,description:desc.slice(0,420),source:source.name,sourceId:source.id,category:source.category,date};}).filter(Boolean);}
function normalizeUrl(value){try{const u=new URL(value);u.hash='';['utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid','gclid','ref','ref_src'].forEach(k=>u.searchParams.delete(k));return u.toString().replace(/\/$/,'').toLowerCase();}catch{return String(value||'').toLowerCase();}}
function normalizeTitle(value){return clean(value).toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
function titleSimilarity(a,b){const aa=new Set(normalizeTitle(a).split(' ').filter(x=>x.length>2)),bb=new Set(normalizeTitle(b).split(' ').filter(x=>x.length>2));if(!aa.size||!bb.size)return 0;let hit=0;aa.forEach(x=>{if(bb.has(x))hit++;});return hit/Math.max(aa.size,bb.size);}
function deduplicate(items){const urlMap=new Map(),groups=[];for(const item of items){const url=normalizeUrl(item.url);if(urlMap.has(url)){const existing=urlMap.get(url);existing.sources=[...new Set([...(existing.sources||[existing.source]),item.source])];continue;}const title=normalizeTitle(item.title);let match=groups.find(x=>Math.abs(x.date-item.date)<72*3600000&&titleSimilarity(x.title,title)>=.82);if(match){match.sources=[...new Set([...(match.sources||[match.source]),item.source])];if(item.description&&item.description.length>(match.description||'').length)match.description=item.description;if(item.date>match.date){match.date=item.date;match.url=item.url;match.source=item.source;match.sourceId=item.sourceId;}urlMap.set(url,match);continue;}const copy={...item,sources:[item.source]};groups.push(copy);urlMap.set(url,copy);}return groups;}
async function refresh(){if(state.loading)return;state.loading=true;state.error='';paint();const all=[];let failed=0,active=0;const queue=[...SOURCES];await Promise.all(Array.from({length:10},async()=>{while(queue.length){const source=queue.shift();if(!source)break;active++;try{let xml;try{xml=await getText(proxy(source.url));}catch{xml=await getText('https://api.allorigins.win/raw?url='+encodeURIComponent(source.url));}all.push(...parseFeed(xml,source));}catch{failed++;}finally{active--;}}}));const merged=deduplicate([...state.items,...all]);state.items=merged.sort((a,b)=>b.date-a.date).slice(0,500);state.saved=Object.fromEntries(Object.entries(state.saved||{}).map(([id,item])=>{const current=state.items.find(x=>x.id===id)||item;return[id,current];}));state.updated=Date.now();state.loading=false;if(!all.length)state.error='Не удалось получить новости. Проверь подключение к источникам и попробуй ещё раз.';else if(failed)state.error='Получено '+all.length+' публикаций; временно недоступны '+failed+' из '+SOURCES.length+' лент.';else state.error='Получено '+all.length+' публикаций из '+SOURCES.length+' RSS-лент.';persist();paint();translateNews(state.items).catch(()=>{});}
function visible(){const q=state.query.trim().toLowerCase();return state.items.filter(x=>(state.category==='Все'||x.category===state.category)&&(!q||(x.title+' '+x.description+' '+x.source).toLowerCase().includes(q))).filter(x=>state.tab==='feed'||state.saved[x.id]);}
function icon(name){const paths={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/>',bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',external:'<path d="M14 3h7v7M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',spark:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>'};return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||'')+'</svg>';}
function card(item){item=display(item);const saved=!!state.saved[item.id];const sources=(item.sources||[item.source]).filter(Boolean);return '<article class="news-card"><div class="news-card-meta"><span>'+esc(sources.length>1?sources.length+' источника':item.source)+'</span><i></i><time>'+esc(ago(item.date))+'</time><span class="news-card-category">'+esc(item.category)+'</span></div><h3>'+esc(item.title)+'</h3>'+(item.description?'<p>'+esc(item.description)+'</p>':'')+'<div class="news-card-actions"><button class="news-action news-idea" data-action="ideas" data-id="'+item.id+'">'+icon('spark')+'Разобрать новость</button><button class="news-icon-action'+(saved?' is-saved':'')+'" data-action="save" data-id="'+item.id+'" aria-label="Сохранить">'+icon('bookmark')+'</button><a class="news-icon-action" href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Открыть источник">'+icon('external')+'</a></div></article>';}
function detail(item){if(!item)return '';item=display(item);const saved=!!state.saved[item.id];const text=esc(item.title);const summary=esc(item.description||'Открой первоисточник, чтобы изучить подробности.');return '<section class="news-detail"><button class="news-back" data-action="back">← Назад к ленте</button><div class="news-detail-meta">'+esc(item.source)+' · '+esc(ago(item.date))+'</div><h2>'+text+'</h2><p>'+summary+'</p><div class="news-detail-source"><a href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer">Читать оригинал '+icon('external')+'</a><button class="news-action" data-action="save" data-id="'+item.id+'">'+icon('bookmark')+(saved?'Сохранено':'Сохранить')+'</button></div><div class="news-idea-panel"><div class="news-idea-kicker">СТУДИЯ ИДЕЙ</div><h3>Как превратить эту новость в контент</h3><div class="news-idea-grid"><article><span>01 · ОБЪЯСНЕНИЕ</span><b>Что произошло и почему это важно?</b><p>Коротко объяснить событие, контекст и последствия простым языком.</p></article><article><span>02 · РАЗБОР</span><b>Что стоит за этой новостью?</b><p>Разобрать детали, сравнить с прошлым и показать неожиданный факт.</p></article><article><span>03 · МНЕНИЕ</span><b>Что будет дальше?</b><p>Показать возможные сценарии, отделяя факты от предположений.</p></article></div><button class="news-create-video" data-action="create" data-id="'+item.id+'">Создать видео по этой новости '+icon('arrow')+'</button></div></section>';}
function paint(){const root=document.querySelector('.news-view');if(!root)return;const item=state.items.find(x=>x.id===state.selected)||state.saved[state.selected];root.innerHTML='<div class="news-heading"><div><div class="news-eyebrow">CLIPSVI · NEWS RADAR</div><h1>Новости, из которых<br><span>рождаются идеи.</span></h1><p>Следи за событиями, находи интересные темы и превращай их в контент.</p></div><button class="news-refresh" data-action="refresh" '+(state.loading?'disabled':'')+'>'+icon('refresh')+(state.loading?'Обновляем…':'Обновить ленту')+'</button></div>'+(state.selected&&item?detail(item):'<div class="news-toolbar"><div class="news-tabs"><button data-action="tab" data-tab="feed" class="'+(state.tab==='feed'?'active':'')+'">Лента</button><button data-action="tab" data-tab="saved" class="'+(state.tab==='saved'?'active':'')+'">Сохранённое <span>'+Object.keys(state.saved).length+'</span></button></div><label class="news-search">'+icon('search')+'<input data-search placeholder="Найти новость или тему…" value="'+esc(state.query)+'"></label></div><nav class="news-categories">'+CATS.map(c=>'<button data-action="category" data-category="'+esc(c)+'" class="'+(state.category===c?'active':'')+'">'+esc(c)+'</button>').join('')+'</nav><div class="news-feed-top"><span>'+(state.tab==='saved'?'СОХРАНЁННЫЕ НОВОСТИ':'ПОСЛЕДНИЕ СОБЫТИЯ')+'</span><small>'+(state.updated?'Обновлено '+new Date(state.updated).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}):'Лента ещё не обновлялась')+'</small></div>'+(state.translating?'<div class="news-notice">Переводим зарубежные публикации на русский…</div>':'')+(state.error?'<div class="news-notice">'+esc(state.error)+'</div>':'')+'<div class="news-grid">'+(visible().length?visible().map(card).join(''):'<div class="news-empty"><span>'+icon('spark')+'</span><b>'+(state.loading?'Собираем новости…':'Здесь пока пусто')+'</b><p>'+(state.tab==='saved'?'Сохраняй интересные публикации, чтобы вернуться к ним позже.':'Измени фильтр или обнови ленту.')+'</p></div>')+'</div>');}
export function render(){const section=document.createElement('section');section.className='view news-view';paintAfterMount(section);return section;}
function paintAfterMount(section){section.innerHTML='<div class="news-loading"><span></span><p>Подготавливаем новостную ленту</p></div>';requestAnimationFrame(()=>{if(!section.isConnected)return;paint();if(state.items.length)translateNews(state.items).catch(()=>{});if(!state.items.length)refresh();});}
document.addEventListener('click',event=>{const b=event.target.closest('.news-view [data-action]');if(!b)return;const action=b.dataset.action;if(action==='refresh')refresh();if(action==='category'){state.category=b.dataset.category;paint();persist();}if(action==='tab'){state.tab=b.dataset.tab;state.selected=null;paint();persist();}if(action==='ideas'){state.selected=b.dataset.id;paint();persist();}if(action==='back'){state.selected=null;paint();}if(action==='save'){const id=b.dataset.id,item=state.items.find(x=>x.id===id);if(state.saved[id])delete state.saved[id];else if(item)state.saved[id]=item;paint();persist();}if(action==='create'){const raw=state.items.find(x=>x.id===b.dataset.id)||state.saved[b.dataset.id];if(!raw)return;const item=display(raw);window.dispatchEvent(new CustomEvent('clipsvi:news-to-video',{detail:{title:item.title,url:item.url,source:item.source,description:item.description}}));}});
document.addEventListener('input',event=>{if(event.target.matches('.news-view [data-search]')){state.query=event.target.value;const pos=event.target.selectionStart;paint();const input=document.querySelector('.news-view [data-search]');input?.focus();input?.setSelectionRange(pos,pos);}});
