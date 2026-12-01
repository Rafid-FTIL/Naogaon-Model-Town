const P=[['index','Home'],['about','About Us'],['projects','Our Projects'],['facilities','Facilities'],['blog','Blog'],['gallery','Gallery'],['contact','Contact']];
const cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
document.body.insertAdjacentHTML('afterbegin',`<div class="top"><div class="wrap"><span>📞 +880 1234 567890</span><span>✉ info@yourcompany.com</span><span>📍 123 Business Avenue, Dhaka</span></div></div>
<header><div class="wrap"><a class="logo" href="index.html">🏙 Naogaon Model Town<small>Build Your Better Tomorrow</small></a>
<nav id="nv">${P.map(([f,n])=>`<a href="${f}.html" class="${cur==f?'on':''}">${n}</a>`).join('')}</nav>
<a class="btn hd" href="book-plot.html">Book a Plot →</a><button id="mb" aria-label="Menu">☰</button></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><div class="grid"><div><div class="logo" style="color:#fff">Dream Land</div><p>Trusted real estate developer creating modern residential and commercial plots with world-class facilities.</p></div>
<div><h4>Pages</h4>${P.map(([f,n])=>`<a href="${f}.html">${n}</a>`).join('')}<a href="book-plot.html">Book a Plot</a></div>
<div><h4>Plots</h4><a href="projects.html">Residential</a><a href="projects.html">Commercial</a><a href="facilities.html">Infrastructure</a></div>
<div><h4>Contact</h4><p>123 Business Avenue, Dhaka<br>+880 1234 567890<br>info@yourcompany.com</p></div></div><div class="cp">© ${new Date().getFullYear()} Dream Land. All rights reserved.</div></div></footer>`);
document.getElementById('mb').onclick=()=>document.getElementById('nv').classList.toggle('open');
document.querySelectorAll('form[data-f]').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('.ok').textContent='Thank you! Our team will call you within 24 hours.';f.reset();window.tr&&tr()});
document.querySelectorAll('.fl button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.fl button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const c=b.dataset.c;document.querySelectorAll('[data-k]').forEach(i=>i.style.display=(c=='all'||i.dataset.k==c)?'':'none')});
document.querySelectorAll('[data-n]').forEach(el=>{const t=+el.dataset.n,io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();let v=0;const s=setInterval(()=>{v+=Math.ceil(t/50);if(v>=t){v=t;clearInterval(s)}el.textContent=v.toLocaleString()+(el.dataset.s||'')},30)});io.observe(el)});
/* ===== AUTO IMAGES: drop files into /images with the names listed in images/README.txt ===== */
(()=>{const n=(p,c)=>Array.from({length:c},(_,i)=>p+(i+1));
const MAP={index:{b:'home-banner',ph:['about'],im:['residential','commercial','infrastructure','investment']},
about:{b:'about-banner',ph:['story'],im:n('team',4)},projects:{b:'projects-banner',im:n('project',6)},
facilities:{b:'facilities-banner',im:['road','water','power','park','security','mosque','school','drainage']},
blog:{b:'blog-banner',im:n('blog',6)},gallery:{b:'gallery-banner',im:n('gallery',8)},
contact:{b:'contact-banner',ph:['map']},'book-plot':{b:'book-plot-banner'}};
const EX=['jpg','jpeg','png','webp','JPG','JPEG','PNG','WEBP'];
const find=(names,ok)=>{const list=[].concat(names);(function nx(){if(!list.length)return;const nm=list.shift();let i=0;(function t(){if(i>=EX.length)return nx();const im=new Image(),u=`images/${nm}.${EX[i++]}`;im.onload=()=>ok(u);im.onerror=t;im.src=u})()})()};
const m=MAP[cur]||{};
const ban=document.querySelector('.hero,.pg');
if(ban)find([m.b,'hero'],u=>{const o=ban.classList.contains('hero')?'linear-gradient(90deg,#082a5cee 25%,#082a5c33)':'linear-gradient(90deg,#082a5cf0,#082a5ca0)';ban.style.background=`${o},url("${u}") center/cover no-repeat`});
(m.im||[]).forEach((nm,i)=>{const el=document.querySelectorAll('.card .im')[i];if(el)find(nm,u=>{el.innerHTML=`<img src="${u}" alt="${nm}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">`;el.style.padding=0})});
(m.ph||[]).forEach((nm,i)=>{const el=document.querySelectorAll('.ph')[i];if(el)find(nm,u=>{el.textContent='';el.style.background=`url("${u}") center/cover no-repeat`})});
const lg=document.querySelector('header .logo');if(lg)find('logo',u=>{lg.innerHTML=`<img src="${u}" alt="Dream Land" style="height:46px;display:block">`});
})();
/* ===== THEME (light/dark) + LANGUAGE (EN/বাংলা) ===== */
(()=>{
const ld=k=>{try{return localStorage.getItem(k)}catch(e){return null}},sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let lang=ld('dl-lang')||'en';
const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&display=swap';document.head.appendChild(f);
const D={};`Home=হোম
About Us=আমাদের সম্পর্কে
Our Projects=আমাদের প্রজেক্ট
Facilities=সুবিধাসমূহ
Blog=ব্লগ
Gallery=গ্যালারি
Contact=যোগাযোগ
Book a Plot →=প্লট বুক করুন →
📍 123 Business Avenue, Dhaka=📍 ১২৩ বিজনেস অ্যাভিনিউ, ঢাকা
123 Business Avenue, Dhaka=১২৩ বিজনেস অ্যাভিনিউ, ঢাকা
🏙 Dream Land=🏙 ড্রিম ল্যান্ড
Dream Land=ড্রিম ল্যান্ড
Build Your Better Tomorrow=গড়ুন আপনার উজ্জ্বল আগামী
Trusted real estate developer creating modern residential and commercial plots with world-class facilities.=বিশ্বমানের সুবিধাসহ আধুনিক আবাসিক ও বাণিজ্যিক প্লট তৈরিতে একটি বিশ্বস্ত রিয়েল এস্টেট ডেভেলপার।
Pages=পেজ
Plots=প্লট
Residential=আবাসিক
Commercial=বাণিজ্যিক
Infrastructure=অবকাঠামো
Book a Plot=প্লট বুক করুন
Premium Residential & Commercial Plots=প্রিমিয়াম আবাসিক ও বাণিজ্যিক প্লট
Your=আপনার
Our Commitment=আমাদের অঙ্গীকার
Invest in a better future! We provide modern infrastructure, secure environment and prime location for your dream home or business.=উন্নত ভবিষ্যতে বিনিয়োগ করুন! আপনার স্বপ্নের বাড়ি বা ব্যবসার জন্য আমরা দিচ্ছি আধুনিক অবকাঠামো, নিরাপদ পরিবেশ ও সেরা অবস্থান।
Explore Our Projects →=আমাদের প্রজেক্ট দেখুন →
▶ Watch Video=▶ ভিডিও দেখুন
100% Secure Investment=১০০% নিরাপদ বিনিয়োগ
Prime Location & Easy Access=সেরা অবস্থান ও সহজ যাতায়াত
Modern Road & Infrastructure=আধুনিক রাস্তা ও অবকাঠামো
Green & Peaceful Environment=সবুজ ও শান্ত পরিবেশ
Reliable & Transparent Service=বিশ্বস্ত ও স্বচ্ছ সেবা
About Our Company=আমাদের কোম্পানি সম্পর্কে
Building a Better Tomorrow Together=একসাথে গড়ি উন্নত আগামী
Dream Land is a trusted real estate development company, dedicated to creating modern living and investment opportunities. We develop well-planned residential and commercial plots with world-class facilities for a better and brighter future.=ড্রিম ল্যান্ড একটি বিশ্বস্ত রিয়েল এস্টেট ডেভেলপমেন্ট কোম্পানি, যারা আধুনিক বসবাস ও বিনিয়োগের সুযোগ তৈরিতে নিবেদিত। আমরা উজ্জ্বল ভবিষ্যতের জন্য বিশ্বমানের সুবিধাসহ পরিকল্পিত আবাসিক ও বাণিজ্যিক প্লট তৈরি করি।
Strategic location near major city & highways=বড় শহর ও হাইওয়ের কাছে কৌশলগত অবস্থান
Modern facilities: road, water, electricity=আধুনিক সুবিধা: রাস্তা, পানি, বিদ্যুৎ
Guaranteed peace of mind=নিশ্চিন্ত মনের নিশ্চয়তা
Customer support always by your side=গ্রাহক সহায়তা সবসময় আপনার পাশে
Learn More →=আরও জানুন →
Years of Experience=বছরের অভিজ্ঞতা
Happy Families=সন্তুষ্ট পরিবার
Completed Projects=সম্পন্ন প্রজেক্ট
Plots Delivered=হস্তান্তরিত প্লট
Our Services=আমাদের সেবা
What We Offer=আমরা যা দিই
We provide complete real estate solutions with modern amenities and long-term value.=আমরা আধুনিক সুযোগ-সুবিধা ও দীর্ঘমেয়াদি মূল্যসহ সম্পূর্ণ রিয়েল এস্টেট সমাধান দিই।
Residential Plots=আবাসিক প্লট
Your dream home starts here=আপনার স্বপ্নের বাড়ি শুরু হয় এখানে
Commercial Plots=বাণিজ্যিক প্লট
Grow your business=বাড়ান আপনার ব্যবসা
Smart Infrastructure=স্মার্ট অবকাঠামো
Modern living experience=আধুনিক জীবনযাত্রার অভিজ্ঞতা
Investment Opportunity=বিনিয়োগের সুযোগ
Secure your future=নিরাপদ করুন আপনার ভবিষ্যৎ
Get In Touch=যোগাযোগ করুন
Reserve your plot before it's gone=শেষ হওয়ার আগেই আপনার প্লট রিজার্ভ করুন
Share your details and our team will call you with available plots, pricing and installment plans.=আপনার তথ্য দিন, আমাদের টিম ফোন করে খালি প্লট, দাম ও কিস্তির পরিকল্পনা জানাবে।
Book a Plot Today=আজই প্লট বুক করুন
Your Name=আপনার নাম
Phone Number=ফোন নম্বর
Your Message=আপনার বার্তা
Select Plot Type=প্লটের ধরন বাছুন
Send Request=অনুরোধ পাঠান
Thank you! Our team will call you within 24 hours.=ধন্যবাদ! আমাদের টিম ২৪ ঘণ্টার মধ্যে আপনাকে ফোন করবে।
Who we are and what drives us=আমরা কারা এবং কী আমাদের চালিত করে
Our Story=আমাদের গল্প
Over a decade of trusted land development=এক দশকেরও বেশি বিশ্বস্ত ভূমি উন্নয়ন
Dream Land began with a simple belief: everyone deserves a safe, legal and well-planned place to build their future. Since then we have developed planned communities with paved roads, drainage, electricity and green spaces, always with clear documents and transparent pricing.=ড্রিম ল্যান্ডের যাত্রা একটি সহজ বিশ্বাস থেকে: প্রত্যেকের ভবিষ্যৎ গড়ার জন্য একটি নিরাপদ, বৈধ ও পরিকল্পিত জায়গা প্রাপ্য। তখন থেকে আমরা পাকা রাস্তা, ড্রেনেজ, বিদ্যুৎ ও সবুজ স্থানসহ পরিকল্পিত কমিউনিটি গড়েছি, সবসময় স্পষ্ট কাগজপত্র ও স্বচ্ছ দামে।
Mission, Vision & Values=মিশন, ভিশন ও মূল্যবোধ
🎯 Mission=🎯 মিশন
Deliver legally clear, well-developed plots at fair prices.=ন্যায্য দামে আইনগতভাবে পরিষ্কার ও উন্নত প্লট দেওয়া।
👁 Vision=👁 ভিশন
Be the most trusted real estate name in Bangladesh.=বাংলাদেশের সবচেয়ে বিশ্বস্ত রিয়েল এস্টেট নাম হওয়া।
💎 Values=💎 মূল্যবোধ
Honesty, transparency, quality and customer care.=সততা, স্বচ্ছতা, মান ও গ্রাহকসেবা।
Our Leadership Team=আমাদের নেতৃত্ব টিম
Managing Director=ব্যবস্থাপনা পরিচালক
Leads strategy and partnerships.=কৌশল ও অংশীদারিত্বের নেতৃত্ব দেন।
Head of Projects=প্রজেক্ট প্রধান
Oversees planning and construction.=পরিকল্পনা ও নির্মাণ তদারকি করেন।
Legal Advisor=আইন উপদেষ্টা
Ensures clear titles and documents.=পরিষ্কার মালিকানা ও কাগজপত্র নিশ্চিত করেন।
Customer Relations=গ্রাহক সম্পর্ক
Supports buyers after purchase.=কেনার পরেও ক্রেতাদের সহায়তা করেন।
Years=বছর
Families=পরিবার
Projects=প্রজেক্ট
Legal Clearance=আইনি ছাড়পত্র
Residential and commercial plots in prime locations=সেরা অবস্থানে আবাসিক ও বাণিজ্যিক প্লট
All=সব
Dream Land Residency=ড্রিম ল্যান্ড রেসিডেন্সি
Green Valley=গ্রিন ভ্যালি
Dream Business Hub=ড্রিম বিজনেস হাব
Lakeview Town=লেকভিউ টাউন
City Gate Commercial=সিটি গেট কমার্শিয়াল
Sunrise Garden=সানরাইজ গার্ডেন
📍 Savar, Dhaka=📍 সাভার, ঢাকা
📍 Purbachal, Dhaka=📍 পূর্বাচল, ঢাকা
📍 Gazipur=📍 গাজীপুর
📍 Keraniganj=📍 কেরানীগঞ্জ
📍 Narayanganj=📍 নারায়ণগঞ্জ
📍 Tongi=📍 টঙ্গী
Price on request=দাম জানতে যোগাযোগ করুন
Book Now=এখনই বুক করুন
Everything you need for modern, comfortable living=আধুনিক ও আরামদায়ক জীবনের সবকিছু
Paved Roads=পাকা রাস্তা
Wide, well-lit internal roads=প্রশস্ত ও আলোকিত অভ্যন্তরীণ রাস্তা
Water Supply=পানি সরবরাহ
Safe 24/7 water connection=নিরাপদ ২৪/৭ পানির সংযোগ
Electricity=বিদ্যুৎ
Underground power lines=ভূগর্ভস্থ বিদ্যুৎ লাইন
Green Parks=সবুজ পার্ক
Playgrounds and walking tracks=খেলার মাঠ ও হাঁটার পথ
24/7 Security=২৪/৭ নিরাপত্তা
Gated entry, CCTV and guards=গেটেড প্রবেশপথ, সিসিটিভি ও গার্ড
Mosque and Community=মসজিদ ও কমিউনিটি
Prayer and meeting spaces=নামাজ ও সভার স্থান
School Access=স্কুলে যাতায়াত
Nearby schools and clinics=কাছেই স্কুল ও ক্লিনিক
Drainage=ড্রেনেজ
Planned flood-free drainage=পরিকল্পিত জলাবদ্ধতামুক্ত ড্রেনেজ
Frequently Asked Questions=সাধারণ জিজ্ঞাসা
Are the plots legally verified?=প্লটগুলো কি আইনগতভাবে যাচাই করা?
Yes. All plots have clear titles and complete documents.=হ্যাঁ। সব প্লটের মালিকানা পরিষ্কার এবং কাগজপত্র সম্পূর্ণ।
Can I pay in installments?=আমি কি কিস্তিতে টাকা দিতে পারব?
Yes, flexible installment plans are available.=হ্যাঁ, নমনীয় কিস্তির সুবিধা আছে।
Can I visit the site?=আমি কি সাইট দেখতে যেতে পারি?
Book a free site visit from the Contact page.=যোগাযোগ পেজ থেকে বিনামূল্যে সাইট ভিজিট বুক করুন।
News, guides and market insights=খবর, গাইড ও বাজার বিশ্লেষণ
5 Tips Before Buying Land=জমি কেনার আগে ৫টি পরামর্শ
Check title, mutation, location, access and price.=মালিকানা, নামজারি, অবস্থান, যাতায়াত ও দাম যাচাই করুন।
Why Planned Communities Win=কেন পরিকল্পিত কমিউনিটি এগিয়ে
Better roads, safety and resale value.=ভালো রাস্তা, নিরাপত্তা ও পুনঃবিক্রয় মূল্য।
Land Documents Explained=জমির কাগজপত্র সহজ ভাষায়
Deed, khatian, porcha and tax receipts.=দলিল, খতিয়ান, পর্চা ও খাজনার রসিদ।
Is Land a Good Investment?=জমি কি ভালো বিনিয়োগ?
How plots grow in value over time.=সময়ের সাথে প্লটের মূল্য কীভাবে বাড়ে।
Living Green=সবুজে বসবাস
Why parks and open space matter.=পার্ক ও খোলা জায়গা কেন গুরুত্বপূর্ণ।
Installment Guide=কিস্তি গাইড
Plan payments with confidence.=আত্মবিশ্বাসে পেমেন্ট পরিকল্পনা করুন।
Read more=আরও পড়ুন
A look at our projects and developments=আমাদের প্রজেক্ট ও উন্নয়নের এক ঝলক
Sites=সাইট
Homes=বাড়ি
Events=ইভেন্ট
We would love to hear from you=আপনার কথা শুনতে আমরা আগ্রহী
Visit or call our office=আমাদের অফিসে আসুন বা ফোন করুন
Sat–Thu, 9:00 AM – 6:00 PM=শনি–বৃহস্পতি, সকাল ৯:০০ – সন্ধ্যা ৬:০০
Reserve your dream land in three simple steps=তিনটি সহজ ধাপে আপনার স্বপ্নের জমি রিজার্ভ করুন
How booking works=বুকিং যেভাবে হয়
Choose your project and plot size=প্রজেক্ট ও প্লটের আকার বাছুন
Visit the site and verify documents=সাইট দেখুন ও কাগজপত্র যাচাই করুন
Pay the booking amount and sign the agreement=বুকিং মানি দিন ও চুক্তি সই করুন
Installment and cash-discount plans are available.=কিস্তি ও নগদ ছাড়ের সুবিধা আছে।`.split('\n').forEach(l=>{const i=l.indexOf('=');D[l.slice(0,i)]=l.slice(i+1)});
const PART=[['Plot size:','প্লটের আকার:'],['katha','কাঠা'],['All rights reserved.','সর্বস্বত্ব সংরক্ষিত।']];
window.tr=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentNode.closest('script,style'))continue;if(n._o===undefined)n._o=n.nodeValue;const o=n._o,t=o.trim();let v=o;if(lang=='bn'){if(D[t])v=o.replace(t,D[t]);else PART.forEach(([a,b])=>{v=v.replace(a,b)})}n.nodeValue=v}
document.querySelectorAll('[placeholder]').forEach(e=>{e._p=e._p||e.placeholder;e.placeholder=lang=='bn'?(D[e._p]||e._p):e._p})};
const tg=document.createElement('div');tg.className='tgs';
tg.innerHTML='<button class="lbtn" id="lg"></button>';
document.querySelector('header .btn.hd').before(tg);
const apply=()=>{document.documentElement.lang=lang;document.body.classList.toggle('bn',lang=='bn');const b=document.getElementById('lg');b.textContent=lang=='bn'?'English':'বাংলা';b.setAttribute('aria-label',lang=='bn'?'Switch to English':'বাংলায় দেখুন');tr()};
tg.onclick=e=>{if(!e.target.closest('button'))return;lang=lang=='bn'?'en':'bn';sv('dl-lang',lang);apply()};
apply();
})();
