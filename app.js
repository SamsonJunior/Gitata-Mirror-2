const Q=new URLSearchParams(location.search);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=d=>new Date(d+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
const sorted=[...ARTICLES].sort((a,b)=>b.date.localeCompare(a.date));
const CATS=[...new Set(sorted.map(a=>a.cat))];
const page=document.body.dataset.page;
const catUrl=c=>"category.html?c="+encodeURIComponent(c);
const artUrl=a=>"article.html?id="+encodeURIComponent(a.id);
const mins=a=>Math.max(1,Math.round(a.body.join(" ").split(/\s+/).length/200));
const thumb=a=>a.img?`<a href="${artUrl(a)}" class="thumb-link" tabindex="-1" aria-hidden="true"><img class="thumb" src="${esc(a.img)}" alt="" loading="lazy"></a>`:"";
const card=a=>`<article class="card">${thumb(a)}<div class="cb"><a class="kicker" href="${catUrl(a.cat)}">${esc(a.cat)}</a><h3><a href="${artUrl(a)}">${esc(a.title)}</a></h3><p>${esc(a.sum)}</p><div class="meta">${fmt(a.date)} · ${mins(a)} min read</div></div></article>`;
const mark=`<svg class="mark" viewBox="0 0 64 64" aria-hidden="true"><rect class="mk-bg" width="64" height="64" rx="14"/><path class="mk-m" d="M14 46V18h12l6 14 6-14h12v28h-8V31l-6 13h-8l-6-13v15z"/></svg>`;
const wa=SITE.whatsapp;
const base=()=>(SITE.url?SITE.url.replace(/\/$/,"")+"/":location.origin+location.pathname.replace(/[^/]*$/,""));
const adLink=`https://wa.me/${wa}?text=${encodeURIComponent("Hello, I would like to advertise on "+SITE.name)}`;
const topics=[["Community","Local events, development projects and the issues that matter to residents."],["Education","Schools, results, admissions and news from our students and teachers."],["Business","Markets, new shops, jobs and opportunities for local traders."],["Sports","Football, youth tournaments and the people who make our teams."],["Politics","Local government, community leaders and what they decide."],["Announcements","Weddings, burials, church and mosque notices and community meetings."]];
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const upcoming=(typeof EVENTS!=="undefined"?EVENTS:[]).filter(e=>e.date>=todayStr()).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);

const aboutTeaser=()=>`<section class="teaser"><div><span class="kicker">About us</span><h2>Local news, run by people from the community</h2><p>${esc(SITE.name)} was founded by ${esc(SITE.editor)} to give Gitata, Angwan Alura and Karu one reliable place for local news.</p></div><a class="btn alt" href="about.html">Read our story</a></section>`;
const eventsBlock=()=>upcoming.length?`<h2 class="sec">Upcoming events</h2><div class="events">${upcoming.map(e=>{const d=new Date(e.date+"T12:00:00");return `<div class="event"><div class="edate"><b>${d.getDate()}</b><span>${d.toLocaleDateString("en-GB",{month:"short"})}</span></div><div><h3>${esc(e.title)}</h3><p>${[e.time,e.place].filter(Boolean).map(esc).join(" · ")}</p></div></div>`}).join("")}</div>`:"";
const subscribe=()=>`<section class="subscribe"><div><h2>Get our news on your phone</h2><p>Leave your email and we will send you the biggest local stories. No spam.</p></div><form class="subf" id="sub"><label class="sr" for="se">Email address</label><input id="se" type="email" required placeholder="Your email address" autocomplete="email"><input type="checkbox" id="sbc" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true"><button class="btn" type="submit">Subscribe</button></form><p id="snote" role="status" aria-live="polite"></p></section>`;
const adsBlock=()=>`<section class="ads"><div><h3>Advertise with ${esc(SITE.name)}</h3><p>Promote your shop, school, event or service to local readers in Gitata and Karu.</p></div><a class="btn alt" href="${adLink}" target="_blank" rel="noopener">Ask about advertising</a></section>`;
const cta=(t,p)=>`<section class="cta"><div><h2>${t}</h2><p>${p}</p></div><a class="btn" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">Send us a message</a></section>`;

function header(){
  const cur=(p,c)=>page===p&&(!c||Q.get("c")===c)?' aria-current="page"':"";
  const w=SITE.name.split(" ");
  const today=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const br=(typeof BREAKING!=="undefined"?BREAKING:[]).filter(Boolean);
    return `<a class="skip" href="#main">Skip to content</a>
  ${br.length?`<div class="ticker" role="region" aria-label="Breaking news"><div class="wrap"><strong class="tk-l">Breaking</strong><div class="tk-w"><div class="tk-t">${br.map(b=>`<span>${esc(b)}</span>`).join("")}</div></div></div></div>`:""}
  <header class="mast"><div class="wrap top"><a class="brand" href="index.html">${mark}<span><span class="logo">${esc(w[0])} <span>${esc(w.slice(1).join(" "))}</span></span><span class="tag">${esc(SITE.tagline)}</span></span></a>
  <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav">Menu</button></div></header>
  <nav class="main" id="nav" aria-label="Main"><div class="navin"><ul>
  <li><a href="index.html"${cur("home")}>Home</a></li>
  ${CATS.map(c=>`<li><a href="${catUrl(c)}"${cur("category",c)}>${esc(c)}</a></li>`).join("")}
  <li><a href="about.html"${cur("about")}>About</a></li><li><a href="contact.html"${cur("contact")}>Contact</a></li></ul>
  <div class="navr"><form class="search" action="category.html" role="search"><label class="sr" for="q">Search news</label><input id="q" name="q" type="search" placeholder="Search news" value="${esc(Q.get("q")||"")}"><button type="submit" aria-label="Search">Search</button></form></div></div></nav>`;
}
function footer(){
  return `<footer><div class="wrap"><div class="cols">
  <div><h4>${esc(SITE.name)}</h4><p>${esc(SITE.tagline)}. Send us your tips and community announcements.</p>
  <p><a class="wabtn" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">Chat with us on WhatsApp</a></p></div>
  <div><h4>Sections</h4><ul>${CATS.length?CATS.map(c=>`<li><a href="${catUrl(c)}">${esc(c)}</a></li>`).join(""):"<li>Coming soon</li>"}</ul></div>
  <div><h4>Contact</h4><ul><li><a href="tel:${esc(SITE.phone)}">${esc(SITE.phone)}</a></li><li><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></li><li><a href="${esc(SITE.facebook)}" target="_blank" rel="noopener">Facebook</a></li><li><a href="${adLink}" target="_blank" rel="noopener">Advertise with us</a></li><li><a href="about.html">About us</a></li></ul></div>
  </div><div class="copy">© ${new Date().getFullYear()} ${esc(SITE.name)}. Gitata, Angwan Alura, Karu, Nasarawa State, Nigeria. All rights reserved.</div></div></footer>
  <button class="totop" id="toTop" aria-label="Back to top" hidden>↑</button>`;
}
function shareBar(a){
  const link=base()+artUrl(a);
  const t=encodeURIComponent(a.title+" – "+SITE.name+"\n"+link);
  return `<div class="share"><span>Share this story:</span>
  <a class="sh wa" href="https://wa.me/?text=${t}" target="_blank" rel="noopener">WhatsApp</a>
  <a class="sh fb" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}" target="_blank" rel="noopener">Facebook</a>
  <button class="sh cp" type="button" data-copy="${esc(link)}">Copy link</button></div>`;
}
const views={
  home(){
    if(!sorted.length)return `<section class="herob"><div class="herob-in"><span class="pill">Local news · Gitata · Karu · Nasarawa State</span><h1>The news of our community, in one place.</h1><p>${esc(SITE.name)} brings you reliable reports from Gitata, Angwan Alura, Karu and around Nasarawa State. Our first stories are on the way.</p><div class="herob-btns"><a class="btn gold" href="contact.html">Send a news tip</a><a class="btn ghost" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">Chat on WhatsApp</a><a class="btn ghost" href="${esc(SITE.facebook)}" target="_blank" rel="noopener">Follow on Facebook</a></div></div></section>
    <h2 class="sec">What we will cover</h2><div class="topics">${topics.map(t=>`<div class="topic"><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join("")}</div>
    ${eventsBlock()}
    <section class="steps"><h2 class="sec">How to get your news on ${esc(SITE.name)}</h2><ol><li><strong>Send it.</strong> Message us on WhatsApp or use the contact page.</li><li><strong>We check it.</strong> We confirm the facts, the place and the time.</li><li><strong>We publish it.</strong> Your story reaches the whole community.</li></ol></section>
    ${aboutTeaser()}${subscribe()}${cta("Have news from your area?","Events, achievements, notices or problems. Tell us what is happening.")}${adsBlock()}`;
    const [top,...rest]=sorted;
    const hero=top.img?`<a href="${artUrl(top)}"><img class="hero" src="${esc(top.img)}" alt="${esc(top.cap||top.title)}"></a>`:`<div class="hero ph" role="img" aria-label="${esc(SITE.name)}">${mark}</div>`;
    return `<section class="lead"><div>${hero}<a class="kicker" href="${catUrl(top.cat)}">${esc(top.cat)}</a><h2><a href="${artUrl(top)}">${esc(top.title)}</a></h2><p>${esc(top.sum)}</p><div class="meta">${fmt(top.date)} · ${mins(top)} min read</div></div>
    <aside class="side"><h3>Also in the news</h3>${rest.slice(0,3).map(a=>`<article><a class="kicker" href="${catUrl(a.cat)}">${esc(a.cat)}</a><h4><a href="${artUrl(a)}">${esc(a.title)}</a></h4><div class="meta">${fmt(a.date)}</div></article>`).join("")||"<p class='meta'>More stories soon.</p>"}</aside></section>
    ${rest.length?`<h2 class="sec">Latest news</h2><div class="grid">${rest.map(card).join("")}</div>`:""}
    ${eventsBlock()}
    <h2 class="sec">Browse sections</h2><div class="chips">${CATS.map(c=>`<a class="chip" href="${catUrl(c)}">${esc(c)}</a>`).join("")}</div>
    ${aboutTeaser()}${subscribe()}${cta("Have a story or an announcement?","Tell us what is happening in your area. We will check it and publish it.")}${adsBlock()}`;
  },
  category(){
    const c=Q.get("c"),q=(Q.get("q")||"").trim().toLowerCase();
    let list=sorted,title="All news";
    if(c){list=sorted.filter(a=>a.cat===c);title=c}
    if(q){list=sorted.filter(a=>(a.title+" "+a.sum+" "+a.body.join(" ")+" "+a.cat).toLowerCase().includes(q));title='Search results for “'+Q.get("q").trim()+'”'}
    document.title=title+" – "+SITE.name;
    return `<h1 class="pt">${esc(title)}</h1>`+(list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<p>${q?"No stories match your search.":"No stories in this section yet."} <a href="index.html">Go to the homepage</a>.</p>`);
  },
  article(){
    const a=ARTICLES.find(x=>x.id===Q.get("id"));
    if(!a)return `<h1 class="pt">Story not found</h1><p>This link may be old. <a href="index.html">Go to the homepage</a> to find the latest news.</p>`;
    document.title=a.title+" – "+SITE.name;
    const set=(sel,attr,v)=>{const m=document.querySelector(sel);if(m)m.setAttribute(attr,v)};
    set('meta[name="description"]',"content",a.sum);set('meta[property="og:title"]',"content",a.title);set('meta[property="og:description"]',"content",a.sum);
    const ld=document.createElement("script");ld.type="application/ld+json";
    ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"NewsArticle",headline:a.title,description:a.sum,datePublished:a.date,author:{"@type":"Person",name:a.author},publisher:{"@type":"Organization",name:SITE.name},image:a.img?[base()+a.img]:undefined,mainEntityOfPage:base()+artUrl(a)});
    document.head.appendChild(ld);
    const more=sorted.filter(x=>x.id!==a.id&&x.cat===a.cat).slice(0,3);
    return `<div class="article"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> › <a href="${catUrl(a.cat)}">${esc(a.cat)}</a></nav><h1 class="pt">${esc(a.title)}</h1><p class="lede">${esc(a.sum)}</p><p class="meta byline">By <strong>${esc(a.author)}</strong> · ${fmt(a.date)} · ${mins(a)} min read</p>
    ${a.img?`<figure><img src="${esc(a.img)}" alt="${esc(a.cap||a.title)}">${a.cap?`<figcaption>${esc(a.cap)}</figcaption>`:""}</figure>`:""}
    ${shareBar(a)}<div class="body">${a.body.map(p=>`<p>${esc(p)}</p>`).join("")}</div>${shareBar(a)}</div>`
    +(more.length?`<h2 class="sec">More in ${esc(a.cat)}</h2><div class="grid">${more.map(card).join("")}</div>`:"")+subscribe();
  },
  about(){
    const ph=SITE.editorPhoto?`<img src="${esc(SITE.editorPhoto)}" alt="${esc(SITE.editor)}, founder of ${esc(SITE.name)}">`:`<div class="avatar-ph">${esc(SITE.editor.charAt(0))}</div>`;
    return `<section class="abouthero"><span class="pill">About us</span><h1>${esc(SITE.name)}</h1><p>${esc(SITE.tagline)}</p></section>
    <div class="aboutgrid">
      <aside class="profile"><div class="avatar">${ph}</div><h2>${esc(SITE.editor)}</h2><p class="role">Founder, ${esc(SITE.name)}</p><p class="bio">Computer Science graduate of Nasarawa State University, Keffi. Based in Gitata, Angwan Alura, Karu LGA, Nasarawa State.</p>
        <div class="pbtns"><a class="btn" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn alt" href="mailto:${esc(SITE.email)}">Email</a></div></aside>
      <div class="story">
        <h2>Our story</h2><p>${esc(SITE.name)} reports local news from Gitata, Angwan Alura, Karu and the wider Nasarawa State. It was founded by ${esc(SITE.editor)}, who lives in Gitata, to give residents one reliable place to read what is happening in their community.</p>
        <h2>What we cover</h2><ul class="ticks">${topics.map(t=>`<li><strong>${t[0]}.</strong> ${t[1]}</li>`).join("")}</ul>
        <h2>Our standards</h2><p>We name our sources, check facts before we publish and correct mistakes quickly. If you see an error, tell us through the <a href="contact.html">contact page</a> and we will fix it.</p>
        <h2>Send us a story</h2><p>Have a news tip, an event notice or an announcement? Use the <a href="contact.html">contact page</a> or <a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">message us on WhatsApp</a>. Please include the place and time so we can check it.</p>
        <h2>Advertise with us</h2><p>Local businesses, schools and organisations can reach readers in Gitata and Karu through ${esc(SITE.name)}. <a href="${adLink}" target="_blank" rel="noopener">Message us on WhatsApp</a> to ask about advertising.</p>
      </div>
    </div>`;
  },
  contact(){
    return `<h1 class="pt">Contact us</h1><p class="prose">Send a news tip, an event notice or an advert enquiry. Include the place and time so we can check it.</p>
    <div class="cwrap"><div class="ways">
      <a class="way" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener"><strong>WhatsApp</strong><span>${esc(SITE.phone)}</span></a>
      <a class="way" href="tel:${esc(SITE.phone)}"><strong>Call us</strong><span>${esc(SITE.phone)}</span></a>
      <a class="way" href="mailto:${esc(SITE.email)}"><strong>Email</strong><span>${esc(SITE.email)}</span></a>
      <a class="way" href="${esc(SITE.facebook)}" target="_blank" rel="noopener"><strong>Facebook</strong><span>Follow our page</span></a>
      <a class="way" href="${adLink}" target="_blank" rel="noopener"><strong>Advertise with us</strong><span>Promote your business locally</span></a>
    </div>
    <form class="f" id="cf"><label for="n">Your name</label><input id="n" autocomplete="name" required>
    <label for="e">Your email or phone</label><input id="e" required>
    <label for="m">Message</label><textarea id="m" required></textarea>
    <input type="checkbox" id="bc" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true">
    <button class="btn" type="submit">Send message</button><p id="fnote" role="status" aria-live="polite"></p><p class="meta">For a faster reply, message us on WhatsApp.</p></form></div>`;
  }
};
document.getElementById("app").innerHTML=header()+`<main class="wrap" id="main">${views[page]()}</main>`+footer();

document.getElementById("menuBtn").addEventListener("click",e=>{
  const open=document.getElementById("nav").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded",open);
});

async function send(fields){
  const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.assign({access_key:SITE.formKey,from_name:SITE.name},fields))});
  const d=await r.json();if(!d.success)throw new Error(d.message||"failed");
}
function wire(form,note,btnText,build,okMsg,mailto){
  if(!form)return;
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const btn=form.querySelector("button[type=submit]"),n=document.getElementById(note);
    if(!SITE.formKey){location.href=mailto();return}
    btn.disabled=true;btn.textContent="Sending...";
    try{await send(build());form.reset();n.className="fok";n.textContent=okMsg}
    catch(err){n.className="ferr";n.innerHTML='Sorry, that could not be sent. Please <a href="https://wa.me/'+esc(wa)+'" target="_blank" rel="noopener">message us on WhatsApp</a> or <a href="mailto:'+esc(SITE.email)+'">email us</a>.'}
    btn.disabled=false;btn.textContent=btnText;
  });
}
const gv=id=>document.getElementById(id).value;
wire(document.getElementById("cf"),"fnote","Send message",
  ()=>({subject:"New message from "+SITE.name+" website",name:gv("n"),email:gv("e"),message:gv("m"),botcheck:document.getElementById("bc").checked}),
  "Thank you. Your message has been sent. We will reply soon.",
  ()=>`mailto:${SITE.email}?subject=${encodeURIComponent("Message from the website")}&body=${encodeURIComponent(`Name: ${gv("n")}\nContact: ${gv("e")}\n\n${gv("m")}`)}`);
wire(document.getElementById("sub"),"snote","Subscribe",
  ()=>({subject:"New subscriber – "+SITE.name,name:"Subscriber",email:gv("se"),message:"Please add this email address to the "+SITE.name+" mailing list.",botcheck:document.getElementById("sbc").checked}),
  "Thank you. You are on the list.",
  ()=>`mailto:${SITE.email}?subject=${encodeURIComponent("Please add me to the mailing list")}&body=${encodeURIComponent("My email: "+gv("se"))}`);

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-copy]");if(!b)return;
  const done=()=>{b.textContent="Link copied";setTimeout(()=>b.textContent="Copy link",2000)};
  if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.copy).then(done,()=>prompt("Copy this link:",b.dataset.copy));else prompt("Copy this link:",b.dataset.copy);
});
const tt=document.getElementById("toTop");
if(tt){addEventListener("scroll",()=>{tt.hidden=scrollY<600},{passive:true});tt.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}))}
