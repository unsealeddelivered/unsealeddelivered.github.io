(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={name:`Unsealed & Delivered`,address:`7177 W Broward Blvd, Plantation, FL 33317`,phoneDisplay:`(754) 274-0908`,phoneTel:`+17542740908`,handle:`@unsealedanddeliveredco`,hours:`Mon–Sat 10am–11pm · Sun 12pm–8pm`},t=`2580`,n=`7177`,r=[{name:`Basic`,at:0},{name:`Bronze`,at:500},{name:`Silver`,at:1500},{name:`Gold`,at:3e3},{name:`SIR`,at:5e3}],i={reserve:25,checkin:15,sell:10,want:5,reminder:5},a={pokemon:{label:`Pokémon`,wallTitle:`THE ENERGY WALL`,wallQ:`What's Your Energy?`,rank0:`Trainer`,picks:[{id:`fire`,label:`Fire`,color:`#e3350d`,icon:`🔥`},{id:`water`,label:`Water`,color:`#1479c9`,icon:`💧`},{id:`grass`,label:`Grass`,color:`#4caf50`,icon:`🌿`},{id:`lightning`,label:`Lightning`,color:`#f2c018`,icon:`⚡`},{id:`psychic`,label:`Psychic`,color:`#a040a0`,icon:`🔮`},{id:`fighting`,label:`Fighting`,color:`#b06030`,icon:`🥊`},{id:`darkness`,label:`Darkness`,color:`#3a4a6b`,icon:`🌑`},{id:`metal`,label:`Metal`,color:`#8a97a5`,icon:`⚙️`},{id:`colorless`,label:`Colorless`,color:`#b8b8a8`,icon:`⭐`}]},lorcana:{label:`Lorcana`,wallTitle:`THE INK WALL`,wallQ:`What's Your Ink?`,rank0:`Ink Bearer`,ranks:[`Ink Bearer`,`Ink Bearer`,`Illumineer`,`Illumineer`,`Grand Illumineer`],picks:[{id:`amber`,label:`Amber`,color:`#e8a812`,icon:`🟠`},{id:`amethyst`,label:`Amethyst`,color:`#8e44ad`,icon:`🟣`},{id:`emerald`,label:`Emerald`,color:`#1e9e62`,icon:`🟢`},{id:`ruby`,label:`Ruby`,color:`#d23b3b`,icon:`🔴`},{id:`sapphire`,label:`Sapphire`,color:`#2456c8`,icon:`🔵`},{id:`steel`,label:`Steel`,color:`#7d8ca3`,icon:`⚪`}]},onepiece:{label:`One Piece`,wallTitle:`THE CREW COLORS`,wallQ:`What's Your Color?`,rank0:`Deckhand`,ranks:[`Deckhand`,`Deckhand`,`Crewmate`,`First Mate`,`Pirate King`],picks:[{id:`red`,label:`Red`,color:`#d23b3b`,icon:`🔴`},{id:`green`,label:`Green`,color:`#1e9e62`,icon:`🟢`},{id:`blue`,label:`Blue`,color:`#2456c8`,icon:`🔵`},{id:`purple`,label:`Purple`,color:`#8e44ad`,icon:`🟣`},{id:`black`,label:`Black`,color:`#22262e`,icon:`⚫`},{id:`yellow`,label:`Yellow`,color:`#e8a812`,icon:`🟡`}]}};function o(e){let t=r[0],n=0;return r.forEach((r,i)=>{e>=r.at&&(t=r,n=i)}),{...t,idx:n}}function s(e,t){let n=a[e],{idx:r}=o(t);return n.ranks?n.ranks[r]:r===0?n.rank0:o(t).name}var c=[{id:`p1`,name:`Pokémon 30th Celebration Elite Trainer Box`,game:`pokemon`,cat:`Sealed`,stock:`in`,art:``,market:119.99,ours:null,paid:null},{id:`p2`,name:`Pokémon 30th Celebration Booster Bundle`,game:`pokemon`,cat:`Sealed`,stock:`low`,art:``,market:42.5,ours:null,paid:null},{id:`p3`,name:`Pokémon 151 Ultra-Premium Collection`,game:`pokemon`,cat:`Sealed`,stock:`out`,art:``,market:389.99,ours:null,paid:null},{id:`p4`,name:`Pokémon Mega Evolution Booster Box`,game:`pokemon`,cat:`Sealed`,stock:`in`,art:``,market:164.99,ours:null,paid:null},{id:`p5`,name:`Pokémon Destined Rivals Elite Trainer Box`,game:`pokemon`,cat:`Sealed`,stock:`in`,art:``,market:59.99,ours:null,paid:null},{id:`p6`,name:`Pokémon Booster Pack — Current Set`,game:`pokemon`,cat:`Packs`,stock:`in`,art:``,market:5.49,ours:null,paid:null},{id:`p7`,name:`Disney Lorcana: Archazia's Island Booster Box`,game:`lorcana`,cat:`Sealed`,stock:`in`,art:``,sku:`LOR-AZI-BBX`,market:143.99,ours:null,paid:null},{id:`p8`,name:`Disney Lorcana Booster Pack`,game:`lorcana`,cat:`Packs`,stock:`low`,art:``,market:5.99,ours:null,paid:null},{id:`p9`,name:`One Piece Booster Box — Emperors in the New World`,game:`onepiece`,cat:`Sealed`,stock:`in`,art:``,market:119.99,ours:null,paid:null},{id:`p10`,name:`One Piece Starter Deck`,game:`onepiece`,cat:`Sealed`,stock:`in`,art:``,market:13.99,ours:null,paid:null},{id:`p11`,name:`Topps Chrome Blaster Box`,game:`sports`,cat:`Sports`,stock:`low`,art:``,market:34.99,ours:null,paid:null},{id:`p12`,name:`Pokémon Collector Tin`,game:`pokemon`,cat:`Toys & More`,stock:`out`,art:``,market:24.99,ours:null,paid:null}],l=[{id:`gn-2026-12-21`,kind:`gamenight`,game:`pokemon`,title:`Pokémon Game Night — Launch Night`,when:`Monday, December 21, 2026 · 6–10 PM`,cap:18,entry:`Free`,blurb:`Swiss tournament, 3 rounds, best-of-1. Check-in 6:00–6:30 PM, rounds 6:30–9:30, prizes for the top 4 at 9:45. Run and judged by Leo, our regional-level player.`,openPlay:`Plus one open-play table: Lorcana + One Piece casual, 6 seats, loaner decks available — no registration needed, just show up.`},{id:`lv1`,kind:`live`,title:`TikTok Shop LIVE`,when:`Show nights — announced on our socials`,blurb:`Live breaks, deals and giveaways on TikTok Shop.`},{id:`lv2`,kind:`live`,title:`StockX Live`,when:`Show nights`,blurb:`Slabs and sealed live on StockX with Tony.`}],u={card:`Mega Charizard`,who:`pulled in shop this week`},d={title:`30th Celebration Drop`,note:`The newest Pokémon release is on the shelves now.`},f=`ud-app-v1`;function p(){return{member:null,wants:[],reservations:[],regs:{},rounds:{},eventState:{},notices:[],staffQueue:[],dropLists:[],sellRequests:[]}}function ee(){try{let e=localStorage.getItem(f);if(e)return{...p(),...JSON.parse(e)}}catch{}return p()}function m(e){localStorage.setItem(f,JSON.stringify(e))}function h(e,t){let n=i[t]||0;e.member&&n&&(e.member.points+=n,e.member.lifetime+=n)}function g(e,t){e.notices.unshift({id:`n`+Date.now()+Math.random().toString(36).slice(2,6),text:t,at:Date.now(),read:!1})}function _(e,t,n){let r=e.wants.find(e=>e.productId===t.id);if(r)return r.maxPrice=Math.max(r.maxPrice||0,n||0),r.addedAt=Date.now(),{merged:!0,want:r};let i={id:`w`+Date.now(),productId:t.id,name:t.name,maxPrice:n||0,addedAt:Date.now()};return e.wants.unshift(i),{merged:!1,want:i}}function v(e,t){return(e.regs[t]||[]).filter(e=>e.status!==`cancelled`)}function y(e,t){let n=v(e,t.id).filter(e=>e.status===`registered`).length;return t.cap-n}function b(e,t){let n=e.member,r=e.regs[t.id]||(e.regs[t.id]=[]),i=r.find(e=>e.memberCode===n.code&&e.status!==`cancelled`);if(i)return{already:!0,reg:i};let a=y(e,t),o={memberCode:n.code,name:n.name,phone:n.phone,status:a>0?`registered`:`waitlist`,checkedIn:!1,wins:0,losses:0,draws:0,opp:[]};return r.push(o),o.status===`waitlist`?g(e,`You're on the waitlist for ${t.title} — position ${x(e,t.id,n.code)}. We'll let you know here if a seat opens.`):g(e,`You're registered for ${t.title} — ${t.when}. See you there!`),{reg:o}}function x(e,t,n){return v(e,t).filter(e=>e.status===`waitlist`).findIndex(e=>e.memberCode===n)+1}function S(e,t){let n=e.member,r=(e.regs[t.id]||[]).find(e=>e.memberCode===n.code&&e.status!==`cancelled`);if(!r)return;let i=r.status===`registered`;if(r.status=`cancelled`,i){let r=v(e,t.id).find(e=>e.status===`waitlist`);r&&(r.status=`registered`,r.memberCode,n.code,e.staffQueue.unshift({id:`q`+Date.now(),kind:`confirm`,text:`Waitlist promotion for ${t.title}: ${r.name} moved into a seat. Let them know!`,contact:`${r.name} · ${r.phone||`no phone on file`}`,at:Date.now(),status:`open`}))}}function C(e){return e.wins*3+e.draws}function w(e,t){let n=v(e,t).filter(e=>e.status===`registered`),r=Object.fromEntries(n.map(e=>[e.memberCode,e])),i=e=>{if(!e.opp.length)return 0;let t=e.opp.map(e=>{let t=r[e];if(!t)return 0;let n=t.wins+t.losses+t.draws;return n?Math.max(.33,(t.wins*3+t.draws)/(n*3)):.33});return t.reduce((e,t)=>e+t,0)/t.length};return n.map(e=>({...e,pts:C(e),omw:i(e)})).sort((e,t)=>t.pts-e.pts||t.omw-e.omw||t.wins-e.wins)}function T(e,t,n){let r=w(e,t.id).filter(e=>e.checkedIn),i=new Set;(e.rounds[t.id]||[]).forEach(e=>e.pairs.forEach(e=>{i.add([e.a,e.b].sort().join(`|`))}));let a=[...r],o=[];for(;a.length>1;){let e=a.shift(),t=a.findIndex(t=>!i.has([e.memberCode,t.memberCode].sort().join(`|`)));t===-1&&(t=0);let n=a.splice(t,1)[0];o.push({a:e.memberCode,b:n.memberCode,winner:null})}return a.length===1&&o.push({a:a[0].memberCode,b:null,winner:a[0].memberCode,bye:!0}),(e.rounds[t.id]||(e.rounds[t.id]=[])).push({round:n,pairs:o}),o}function te(e,t,n,r,i){let a=(e.rounds[t.id]||[])[n];if(!a)return;let o=a.pairs[r];if(!o||o.winner)return;o.winner=i;let s=e.regs[t.id]||[],c=s.find(e=>e.memberCode===o.a),l=o.b?s.find(e=>e.memberCode===o.b):null;o.bye?c&&c.wins++:c&&l&&(c.opp.push(l.memberCode),l.opp.push(c.memberCode),i===`draw`?(c.draws++,l.draws++):i===o.a?(c.wins++,l.losses++):(l.wins++,c.losses++))}var E=ee();window.S=E;var D=E.member?`home`:`splash`,O=null,k=null,A=`All`,j=null,M=document.getElementById(`app`),N=e=>document.getElementById(e),P=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),F=e=>c.find(t=>t.id===e),I=e=>l.find(t=>t.id===e),L=e=>e==null?null:`$`+Number(e).toFixed(2);function R(e){let t=document.createElement(`div`);t.className=`toast`,t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),2600)}function z(e,t=null){D=e,O=t,j=null,$(),window.scrollTo(0,0)}function B(){m(E),$()}var V={go:z,enterShop(){z(E.member?`home`:`onboard`)},pickTrack(e){E._track=e,$()},pickWall(e,t){E._pick=t,$()},finishOnboard(){let e=N(`ob-name`).value.trim(),t=N(`ob-email`).value.trim(),n=N(`ob-phone`).value.trim(),r=N(`ob-consent`).checked;if(!e||!t||!n)return R(`Name, email and a cell number are all needed — the cell is how the shop reaches you.`);if(!r)return R(`Please tick the text consent box so the shop can message you.`);if(!E._track||!E._pick)return R(`Pick your game and your color/energy — it goes on your member card.`);E.member={name:e,email:t,phone:n,consent:r,track:E._track,picks:{[E._track]:E._pick},points:25,lifetime:25,memberSince:`Dec 2026`,code:`UD-`+Math.random().toString(36).slice(2,8).toUpperCase()},delete E._track,delete E._pick,delete E._ob,g(E,`Welcome to Unsealed & Delivered, ${e.split(` `)[0]}! Your member card is live — show it at the counter.`),B(),z(`home`),R(`Welcome in! +25 points for joining.`)},joinDropList(){let e=`${d.title} Alerts`;E.dropLists.includes(e)||(E.dropLists.push(e),E.staffQueue.unshift({id:`q`+Date.now(),kind:`confirm`,text:`Send the drop-alert confirmation text for "${e}" — text: "You're on the list for ${d.title} at Unsealed & Delivered. We'll text this number the moment it lands."`,contact:`${E.member.name} · ${E.member.phone}`,at:Date.now(),status:`open`}),h(E,`reminder`)),B(),R(`You're on the list — watch for a confirmation text.`)},setFilter(e){A=e,$()},shopSearch(e){E._shopQ=e;let t=N(`shop-grid`);t&&(t.innerHTML=X())},openProduct(e){z(`product`,e)},textPrice(e){},sendPriceRequest(e){let t=F(e);E.staffQueue.unshift({id:`q`+Date.now(),kind:`price`,text:`Price request: ${t.name} — reply with today's price.`,contact:`${E.member.name} · ${E.member.phone}`,at:Date.now(),status:`open`}),B(),R(`Sent! Staff will reply with today's price.`)},reserve(e){let t=F(e),n=`r`+Date.now();E.reservations.unshift({id:n,productId:e,name:t.name,car:``,lot:``,status:`reserved`,pay:`unpaid`,createdAt:Date.now()}),E.staffQueue.unshift({id:`q`+Date.now(),kind:`reservation`,refId:n,text:`New reservation: ${t.name} — confirm it's on the shelf, then send the payment link.`,contact:`${E.member.name} · ${E.member.phone}`,at:Date.now(),status:`open`}),h(E,`reserve`),B(),R(`Reserved! Find it under Pickup. +25 points.`)},confirmReserve(e){let t=E.staffQueue.find(t=>t.id===e),n=t&&E.reservations.find(e=>e.id===t.refId);n&&(n.pay=`link_sent`,t.text=`Reservation confirmed — payment link sent: ${n.name}.`,g(E,`Good news — ${n.name} is confirmed. We texted your payment link; once it's paid, you can check in for curbside pickup.`),B(),R(`Confirmed — payment link marked sent.`))},markPaid(e){let t=E.reservations.find(t=>t.id===e);t&&(t.pay=`paid`,E.staffQueue.unshift({id:`q`+Date.now(),kind:`payment`,text:`Paid and ready for curbside pickup: ${t.name}.`,contact:`${E.member.name} · ${E.member.phone}`,at:Date.now(),status:`open`}),B(),R(`Paid — you're all set. Check in here when you pull in.`))},notifyRestock(e){let t=F(e);E.staffQueue.unshift({id:`q`+Date.now(),kind:`confirm`,text:`Restock alert signup: ${t.name} — text them the moment it's back on the shelf.`,contact:`${E.member.name} · ${E.member.phone}`,at:Date.now(),status:`open`}),B(),R(`You're on the restock list for that one.`)},addWantFromProduct(e){if(!E.member.phone)return R(`Add your cell number on the Rewards tab first — that's how staff reach you about your wants.`);let t=F(e),n=N(`want-max`),{merged:r}=_(E,t,n&&parseFloat(n.value)||0);h(E,`want`),B(),R(r?`Updated your existing want — no duplicate.`:`Want recorded — we'll check the shelves and let you know.`)},removeWant(e){E.wants=E.wants.filter(t=>t.id!==e),B()},imHere(e){let t=E.reservations.find(t=>t.id===e);t.car=N(`car-`+e).value.trim(),t.lot=N(`lot-`+e).value,t.status=`here`,E.staffQueue.unshift({id:`q`+Date.now(),kind:`pickup`,text:`Curbside arrival: ${t.name} — car: ${t.car||`not given`}, spot: ${t.lot||`not given`}.`,contact:`${E.member.name} · ${E.member.phone}`,at:Date.now(),status:`open`}),B(),R(`Checked in — now send the shop the text below so they know you're here.`)},remindLive(e){g(E,`Reminder set for ${I(e).title}. We'll flag it here before it starts.`),h(E,`reminder`),B(),R(`Reminder set.`)},register(e){let t=b(E,I(e));B(),R(t.already?`You're already on the list.`:t.reg.status===`waitlist`?`You're on the waitlist.`:`Seat locked in!`)},cancelReg(e){S(E,I(e)),B(),R(`Registration cancelled.`)},setCardTrack(e){E.member.track=e,B()},setPick(e,t){E.member.picks[e]=t,B(),R(`Saved — it's on your card now.`)},saveContact(){let e=N(`ct-phone`).value.trim();if(!e)return R(`A cell number is needed so the shop can reach you.`);E.member.phone=e,E.member.consent=N(`ct-consent`).checked,B(),R(`Contact saved.`)},submitSell(){let e=N(`sell-what`).value.trim();if(!e)return R(`Tell us what you're selling first.`);let t=N(`sell-cond`).value;E.sellRequests.unshift({id:`s`+Date.now(),what:e,cond:t,at:Date.now()}),E.staffQueue.unshift({id:`q`+Date.now(),kind:`sell`,text:`Sell request: ${e} (${t}). No percentage games — negotiate piece by piece.`,contact:`${E.member.name} · ${E.member.phone}`,at:Date.now(),status:`open`}),h(E,`sell`),B(),R(`Sell request in! Staff will take a look. +10 points.`)},ask(){let e=N(`ask-q`).value.trim().toLowerCase();if(!e)return;let t=new Set(`booster.bundle.pack.packs.box.etb.elite.trainer.collection.tin.blister.deck.case.display.premium.ultra.special.edition.pokemon.pokémon.the.you.have.with.for.and`.split(`.`)),n=e.split(/[^a-z0-9]+/).filter(e=>e&&!t.has(e)&&(e.length>=3||/\d/.test(e))),r=null,i=0,a=-1;for(let o of c){let s=o.name.toLowerCase(),c=n.filter(e=>s.includes(e)).length,l=e.split(/[^a-z0-9]+/).filter(e=>t.has(e)&&s.includes(e)).length;(c>i||c===i&&c>0&&l>a)&&(r=o,i=c,a=l)}i===0&&(r=null),j=r?{html:`<p><b>${P(r.name)}</b> is a product line we stock at the Plantation shop. I can't verify today's shelf from here — add it to your Want List and staff will check for real, or reach the shop directly:</p>`,productId:r.id}:{html:`<p>I don't have that one in the catalog I can see. The shop team can check for real — text or call us, or add a Want List entry from the Shop tab and staff will check the shelves.</p>`,productId:null},$()},staffLogin(){let e=N(`staff-pin`).value.trim();if(e===`7177`)k=`manager`;else if(e===`2580`)k=`staff`;else return R(`That PIN isn't right.`);$()},staffOut(){k=null,$()},queueDone(e){let t=E.staffQueue.find(t=>t.id===e);t&&(t.status=`done`),B()},toggleCheckin(e,t){let n=(E.regs[e]||[]).find(e=>e.memberCode===t);n&&(n.checkedIn=!n.checkedIn,n.checkedIn&&E.member&&t===E.member.code&&h(E,`checkin`)),B()},startRound(e){let t=I(e),n=E.rounds[e]||[];T(E,t,n.length+1),E.eventState[e]=`running`,g(E,`Game Night round ${n.length+1} pairings are posted — check your table in Events.`),B(),R(`Round ${n.length+1} paired.`)},setResult(e,t,n,r){te(E,I(e),t,n,r),B()},completeEvent(e){E.eventState[e]=`complete`,g(E,`Game Night is complete — final standings are up in Events. Thanks for playing!`),B()},priceCheck(){let e=N(`pc-q`).value.trim().toLowerCase();E._pcQ=N(`pc-q`).value,E._pcResults=c.filter(t=>t.name.toLowerCase().includes(e)||t.sku&&t.sku.toLowerCase()===e),$()},async scanBarcode(){if(!(`BarcodeDetector`in window))return R(`This device can't scan in the browser — type the SKU instead.`);try{let e=new window.BarcodeDetector({formats:[`upc_a`,`upc_e`,`ean_13`,`code_128`]}),t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`}}),n=document.createElement(`video`);n.srcObject=t,await n.play();let r=async()=>{let i=await e.detect(n).catch(()=>[]);i.length?(t.getTracks().forEach(e=>e.stop()),N(`pc-q`).value=i[0].rawValue,V.priceCheck()):setTimeout(r,400)};r(),R(`Camera on — point it at the barcode.`)}catch{R(`Camera didn't open — type the SKU instead.`)}},requestPriceChange(e){let t=parseFloat(N(`pc-new-`+e).value);if(!t)return R(`Enter the new price first.`);E.staffQueue.unshift({id:`q`+Date.now(),kind:`pricechange`,productId:e,text:`Price change request: ${F(e).name} → ${L(t)} (needs manager approval).`,contact:`Staff request`,at:Date.now(),status:`open`,newPrice:t}),B(),R(`Sent to the manager queue.`)},approvePriceChange(e){let t=E.staffQueue.find(t=>t.id===e);t&&t.productId&&(F(t.productId).ours=t.newPrice,t.status=`done`),B(),R(`Price updated.`)},readNotices(){E.notices.forEach(e=>e.read=!0),B()},resetDemo(){localStorage.removeItem(`ud-app-v1`),location.reload()}};window.A=V;function H(e,t=!1){return e.art?`<img src="${P(e.art)}" alt="" onerror="this.parentNode.innerHTML='<div class=&quot;noart&quot;>${P(e.name)}<br/>No art yet</div>'" />`:`<div class="noart">${P(e.name)}<br/>No art yet</div>`}function U(e){return e.stock===`in`?`<span class="chip ok">In stock</span>`:e.stock===`low`?`<span class="chip warn">Low stock</span>`:`<span class="chip bad">Out of stock</span>`}function W(e){let t=[[`home`,`🏠`,`Home`],[`shop`,`🛍️`,`Shop`],[`pickup`,`🚗`,`Pickup`],[`events`,`🎉`,`Events`],[`rewards`,`⭐`,`Rewards`]],n=E.notices.filter(e=>!e.read).length;return`<nav class="tabbar">${t.map(([t,n,r])=>`<button class="${e===t?`on`:``}" onclick="A.go('${t}')"><span class="ic">${n}</span>${r}</button>`).join(``)}
  <button class="${e===`notices`?`on`:``}" onclick="A.go('notices')"><span class="ic">🔔${n?`•`:``}</span>Alerts</button></nav>`}function G(e,t){return`<div class="toprow"><div><div class="h-title">${e}</div>${t?`<p class="h-sub">${t}</p>`:``}</div>
  <button class="iconbtn" onclick="A.go('staff')">Staff</button></div>`}function K(){return`<div class="splash">
    <div class="logo">UNSEALED <span>&amp;</span> DELIVERED</div>
    <p class="tag">Trading cards · toys · collectibles — Plantation, FL</p>
    <div class="energy-q">What's Your Energy?</div>
    <p class="sub">Pick your game, claim your color, carry your card.</p>
    <button class="btn" onclick="A.enterShop()">Enter the shop</button>
    <p class="sub" style="margin-top:18px">${e.address}<br/>${e.hours}</p>
  </div>`}function q(){let e=E._track||`pokemon`,t=a[e],n=E._ob||{};return`<div class="screen">
    <div class="h-title">Join Unsealed &amp; Delivered</div>
    <p class="h-sub">Your account runs your member card, reservations, Want List and Game Night seats.</p>
    <label class="f">Your name</label><input class="t" id="ob-name" placeholder="Full name" value="${P(n.name||``)}" oninput="S._ob=S._ob||{};S._ob.name=this.value" />
    <label class="f">Email</label><input class="t" id="ob-email" type="email" placeholder="you@email.com" value="${P(n.email||``)}" oninput="S._ob=S._ob||{};S._ob.email=this.value" />
    <label class="f">Cell number — how the shop reaches you</label><input class="t" id="ob-phone" type="tel" placeholder="(555) 555-5555" value="${P(n.phone||``)}" oninput="S._ob=S._ob||{};S._ob.phone=this.value" />
    <label class="check"><input type="checkbox" id="ob-consent" ${n.consent?`checked`:``} onchange="S._ob=S._ob||{};S._ob.consent=this.checked" /><span>Text me about my wants, reservations, restocks and Game Night. (The shop's promises — "we'll let you know" — only work if we can reach you.)</span></label>
    <label class="f">Your game</label>
    <div class="wall">${Object.entries(a).map(([e,t])=>`<button class="${E._track===e?`mine`:``}" onclick="A.pickTrack('${e}')"><span class="dot" style="background:var(--navy)">🎴</span>${t.label}</button>`).join(``)}</div>
    <label class="f">${t.wallTitle} — ${t.wallQ}</label>
    <div class="wall">${t.picks.map(t=>`<button class="${E._pick===t.id?`mine`:``}" onclick="A.pickWall('${e}','${t.id}')"><span class="dot" style="background:${t.color}">${t.icon}</span>${t.label}</button>`).join(``)}</div>
    <p class="mut" style="font-size:13px;color:var(--mut)">One pick per game — it lives on your member card.</p>
    <button class="btn block" onclick="A.finishOnboard()" style="margin-top:14px">Create my account</button>
  </div>`}function J(){let t=l.find(e=>e.kind===`gamenight`),n=y(E,t),r=E.dropLists.includes(`${d.title} Alerts`);return`<div class="screen">
    ${G(`Unsealed & Delivered`,`${e.handle} · ${e.hours}`)}
    <div class="card" style="background:var(--navy);color:#fff">
      <span class="chip gold">NEW DROP</span>
      <h3 style="color:#fff;margin-top:8px">${P(d.title)}</h3>
      <p style="color:var(--peri)">${P(d.note)}</p>
      ${r?`<p><b>🔔 You're on the ${d.title} Alerts list.</b><br/><span style="color:var(--peri)">We'll text ${P(E.member.phone)} the moment it lands.</span></p>`:`<p style="color:var(--peri)">Join the <b style="color:#fff">${d.title} Alerts</b> list — we'll text ${P(E.member.phone)} the moment it lands.</p>
           <button class="btn" onclick="A.joinDropList()">Notify me</button>`}
    </div>
    <div class="card">
      <h3>🎉 Game Night — Pokémon</h3>
      <p>${P(t.when)} · ${n>0?`<span class="seats"><span class="left">${n} of ${t.cap} seats left</span></span>`:`<b>Full — waitlist open</b>`}</p>
      <button class="btn small" onclick="A.go('gamenight','${t.id}')">See Game Night</button>
    </div>
    <div class="card">
      <h3>🚗 Curbside Pickup</h3>
      <p>Reserve in the Shop — the shop confirms it, texts you a payment link, you pay from your phone, then tap "I'm here" when you pull in and we bring it out. Under 21? Stay in your car, we'll come to you.</p>
      <button class="btn small ghost" onclick="A.go('pickup')">My pickups</button>
    </div>
    <div class="card">
      <h3>💬 Text Us</h3>
      <p>Questions, prices, holds — the shop answers.</p>
      <div class="btnrow">
        <a class="btn small" href="sms:${e.phoneTel}">Text the shop</a>
        <a class="btn small ghost" href="tel:${e.phoneTel}">Call ${e.phoneDisplay}</a>
      </div>
    </div>
    <div class="askbar">
      <b>ASK UNSEALED</b> — ask about a product and get a real route to an answer.
      <div class="row"><input id="ask-q" placeholder="Try: do you have the 151 collection?" /><button class="btn small" onclick="A.ask()">Ask</button></div>
      ${j?`<div style="margin-top:10px">${j.html}
        <div class="btnrow">
          ${j.productId?`<button class="btn small" onclick="A.openProduct('${j.productId}')">View</button>
          <button class="btn small" onclick="A.addWantFromProduct('${j.productId}')">Add to Want List</button>`:``}
          <a class="btn small" href="sms:${e.phoneTel}">Text the shop</a>
          <a class="btn small ghost" style="color:#fff;border-color:#fff" href="tel:${e.phoneTel}">Call</a>
        </div></div>`:``}
    </div>
    <div class="card">
      <h3>🔥 Pull of the Week</h3>
      <p><b>${P(u.card)}</b> — ${P(u.who)}.</p>
    </div>
    <div class="btnrow">
      <button class="btn small navy" onclick="A.go('sell')">Sell to Us</button>
      <button class="btn small navy" onclick="A.go('wants')">Want List (${E.wants.length})</button>
    </div>
    <p class="foot">${e.address}</p>
  </div>${W(`home`)}`}function Y(){let e={Pokémon:`pokemon`,"One Piece":`onepiece`,Lorcana:`lorcana`,Sports:`sports`},t=c;A===`Toys & More`?t=t.filter(e=>e.cat===`Toys & More`):A!==`All`&&(t=t.filter(t=>t.game===e[A]));let n=(E._shopQ||``).toLowerCase();return n&&(t=t.filter(e=>e.name.toLowerCase().includes(n))),t}function X(){return Y().map(e=>`
      <div class="prod" onclick="A.openProduct('${e.id}')">
        <div class="art">${H(e)}</div>
        <div class="nm">${P(e.name)}</div>
        <div class="meta">${P(e.cat)}</div>
        <div style="margin-top:6px">${U(e)}</div>
      </div>`).join(``)||`<p>No matches — try the Want List and staff will hunt it down.</p>`}function Z(){return`<div class="screen">
    ${G(`Shop`,`Plantation — one shop, everything on these shelves.`)}
    <input class="searchbar" id="shop-q" placeholder="Search the shop…" value="${P(E._shopQ||``)}" oninput="A.shopSearch(this.value)" />
    <div class="btnrow" style="margin-bottom:12px">${[`All`,`Pokémon`,`One Piece`,`Lorcana`,`Sports`,`Toys & More`].map(e=>`<button class="chip ${A===e?`gold`:``}" style="border:none;padding:8px 13px" onclick="A.setFilter('${e}')">${e}</button>`).join(``)}</div>
    <div class="grid" id="shop-grid">${X()}</div>
    <p class="foot">Prices move daily — every product page has a live route to today's price.</p>
  </div>${W(`shop`)}`}function ne(){let t=F(O);if(!t)return`<div class="screen">${G(`Not found`,``)}<button class="btn" onclick="A.go('shop')">Back to Shop</button></div>${W(`shop`)}`;let n=encodeURIComponent(`Hi Unsealed & Delivered — what's today's price on the ${t.name}?`);return`<div class="screen">
    <button class="iconbtn" onclick="A.go('shop')">← Shop</button>
    <div class="card" style="margin-top:12px">
      <div class="art" style="height:200px;border-radius:12px;background:var(--peri);display:flex;align-items:center;justify-content:center;overflow:hidden">${H(t,!0)}</div>
      <h3 style="margin-top:12px">${P(t.name)}</h3>
      <p>${U(t)} <span class="mut">${P(t.cat)} · Plantation</span></p>
      <p class="mut">Priced daily — prices move with the market, so we quote them live instead of printing a number that goes stale.</p>
      <div class="btnrow">
        <a class="btn small" href="sms:${e.phoneTel}?&body=${n}">Text the shop for today's price</a>
        <a class="btn small ghost" href="tel:${e.phoneTel}">Call</a>
        <button class="btn small navy" onclick="A.sendPriceRequest('${t.id}')">Send price request in the app</button>
      </div>
      ${t.stock===`out`?`<button class="btn block" style="margin-top:12px" onclick="A.notifyRestock('${t.id}')">Notify me when it's back</button>`:`<button class="btn block" style="margin-top:12px" onclick="A.reserve('${t.id}')">Reserve for curbside pickup</button>`}
      <label class="f">Want it? Set a max price (optional)</label>
      <input class="t" id="want-max" type="number" placeholder="Up to $" />
      <button class="btn block ghost" style="margin-top:10px" onclick="A.addWantFromProduct('${t.id}')">Add to my Want List</button>
    </div>
    <p class="foot">${e.address} · ${e.hours}</p>
  </div>${W(`shop`)}`}function re(){return`<div class="screen">
    ${G(`Curbside Pickup`,`${e.address} · ${e.hours}`)}
    ${E.reservations.length===0?`<div class="card"><h3>Nothing reserved yet</h3><p>Reserve anything from the Shop and it'll wait for you here.</p><button class="btn small" onclick="A.go('shop')">Browse the Shop</button></div>`:``}
    ${E.reservations.map(t=>{let n=t.pay||`unpaid`,r=encodeURIComponent(`Curbside — I'm here! ${E.member.name}, picking up: ${t.name}. Car: ${t.car||``} · ${t.lot||`Front — Spot 1`}.`),i=t.status===`here`?`<span class="chip ok">You're checked in</span>`:n===`paid`?`<span class="chip ok">Paid — ready for pickup</span>`:n===`link_sent`?`<span class="chip">Confirmed — payment link sent</span>`:`<span class="chip">Reserved — waiting for shop confirmation</span>`;return`<div class="card">
      <h3>${P(t.name)}</h3>
      <p>${i}</p>
      ${t.status===`here`?`
      <p style="margin-top:10px">One last tap — send the shop this text so they know you're outside:</p>
      <a class="btn block" style="text-decoration:none;text-align:center" href="sms:${e.phoneTel}?&body=${r}">Text the shop: I'm here</a>`:n===`unpaid`?`
      <p class="mut" style="margin-top:8px">How this works: the shop confirms the item is really on the shelf, then texts you a payment link. You pay from your phone — no card ever leaves your hand — and check-in opens here once it's paid.</p>`:n===`link_sent`?`
      <p style="margin-top:8px">The shop confirmed your item and texted your payment link. Paid already? Tap below and check-in opens.</p>
      <button class="btn block" style="margin-top:10px" onclick="A.markPaid('${t.id}')">I've paid</button>`:`
      <label class="f">Your car (color + model)</label><input class="t" id="car-${t.id}" placeholder="e.g. White Range Rover" value="${P(t.car||``)}" />
      <label class="f">Pickup spot</label>
      <select class="t" id="lot-${t.id}"><option>Front — Spot 1</option><option>Front — Spot 2</option><option>Side lot</option></select>
      <button class="btn block" style="margin-top:12px" onclick="A.imHere('${t.id}')">I'm here</button>
      <p class="mut" style="margin-top:8px">Checking in gives you a pre-filled text to send the shop — that's how they know you've pulled in. Under 21? Stay in your car — we'll bring your order out.</p>`}
    </div>`}).join(``)}
  </div>${W(`pickup`)}`}function Q(){let e=l.find(e=>e.kind===`gamenight`),t=y(E,e);return`<div class="screen">
    ${G(`Events`,`Live shows and in-store nights.`)}
    <div class="card">
      <span class="chip gold">IN-STORE</span>
      <h3 style="margin-top:8px">${P(e.title)}</h3>
      <p>${P(e.when)} · Entry: ${P(e.entry)}<br/>${t>0?`<b>${t} of ${e.cap} seats left</b>`:`<b>Full — waitlist open</b>`}</p>
      <button class="btn small" onclick="A.go('gamenight','${e.id}')">Details + register</button>
    </div>
    ${l.filter(e=>e.kind===`live`).map(e=>`<div class="card">
      <span class="chip">LIVE SHOW</span>
      <h3 style="margin-top:8px">${P(e.title)}</h3>
      <p>${P(e.when)} — ${P(e.blurb)}</p>
      <button class="btn small ghost" onclick="A.remindLive('${e.id}')">Remind me</button>
    </div>`).join(``)}
    <div class="card"><h3>🔥 Pull of the Week</h3><p><b>${P(u.card)}</b> — ${P(u.who)}.</p></div>
  </div>${W(`events`)}`}function ie(){let t=I(O)||l.find(e=>e.kind===`gamenight`),n=y(E,t),r=v(E,t.id).find(e=>e.memberCode===E.member.code),i=E.eventState[t.id]||`open`,a=w(E,t.id),o=r?a.findIndex(e=>e.memberCode===r.memberCode)+1:0,s=(()=>{let e=E.rounds[t.id]||[],n=e[e.length-1];if(!n||!r)return null;let i=n.pairs.findIndex(e=>e.a===r.memberCode||e.b===r.memberCode);if(i===-1)return null;let a=n.pairs[i],o=a.a===r.memberCode?a.b:a.a,s=o?v(E,t.id).find(e=>e.memberCode===o):null;return{round:n.round,table:i+1,opp:s?s.name:`BYE`}})();return`<div class="screen">
    <button class="iconbtn" onclick="A.go('events')">← Events</button>
    <div class="card" style="margin-top:12px">
      <span class="chip gold">GAME NIGHT</span>
      <h3 style="margin-top:8px">${P(t.title)}</h3>
      <p>${P(t.when)}<br/>${P(t.blurb)}</p>
      <p class="seats">${n>0?`<span class="left">${n} of ${t.cap} seats left</span>`:`Tournament full — waitlist is open`}</p>
      <p class="mut">${P(t.openPlay)}</p>
      ${r?r.status===`waitlist`?`<div class="notice">You're on the waitlist — position <b>${x(E,t.id,r.memberCode)}</b>. If a seat opens it's yours, and we'll flag it here.</div><button class="btn block ghost" onclick="A.cancelReg('${t.id}')">Leave the waitlist</button>`:`<div class="notice">✅ You're registered. ${r.checkedIn?`Checked in — good luck!`:`Check in at the counter between 6:00 and 6:30 PM.`}</div><button class="btn block ghost" onclick="A.cancelReg('${t.id}')">Cancel my seat</button>`:`<button class="btn block" onclick="A.register('${t.id}')">${n>0?`Register — save my seat`:`Join the waitlist`}</button>`}
    </div>
    ${r&&i!==`open`?`<div class="card"><h3>Your night</h3>
      <p class="kv">Record: <b>${r.wins}W – ${r.losses}L${r.draws?` – ${r.draws}D`:``}</b> · Standing: <b>${o?`#`+o:`—`}</b></p>
      ${s?`<p class="kv">Round ${s.round}: <b>Table ${s.table}</b> vs <b>${P(s.opp)}</b></p>`:`<p class="kv">Pairings for the next round post here.</p>`}
    </div>`:``}
    ${i===`open`?``:`<div class="card"><h3>Standings ${i===`complete`?`(final)`:``}</h3>
      <table class="stand"><tr><th>#</th><th>Player</th><th>W–L</th><th>Pts</th><th></th></tr>
      ${a.map((e,t)=>`<tr><td>${t+1}</td><td>${P(e.name)}${i===`complete`&&t<4?` 🏆`:``}</td><td>${e.wins}–${e.losses}</td><td>${e.pts}</td><td>${i===`complete`&&t<4?`<span class="chip gold">Prize</span>`:``}</td></tr>`).join(``)}
      </table></div>`}
    <p class="foot">${e.address}</p>
  </div>${W(`events`)}`}function ae(){let e=E.member,t=a[e.track],n=t.picks.find(t=>t.id===e.picks[e.track])||t.picks[0],c=o(e.lifetime),l=500-e.points%500,u=Math.round(e.points%500/500*100);return`<div class="screen">
    ${G(`Rewards`,`Your member card — show it at the counter.`)}
    <div class="btnrow" style="margin-bottom:12px">${Object.entries(a).map(([t,n])=>`<button class="chip ${e.track===t?`gold`:``}" style="border:none;padding:8px 13px" onclick="A.setCardTrack('${t}')">${n.label}</button>`).join(``)}</div>
    <div class="mcard">
      <div class="wm">UNSEALED <span>&amp;</span> DELIVERED</div>
      <div class="emblem" style="background:${n.color}">${n.icon}</div>
      <div class="who">${P(e.name)}</div>
      <div class="tierline">${c.name.toUpperCase()} · ${P(s(e.track,e.lifetime)).toUpperCase()} · ${P(t.label).toUpperCase()} TRACK</div>
      <div class="tierline">Member since ${P(e.memberSince)} · Your pick: ${P(n.label)}</div>
      <div class="pts">${e.points} pts</div>
      <div class="bar"><i style="width:${u}%"></i></div>
      <div class="tierline" style="margin-top:6px">${l} pts to your next free pack · Lifetime earned: ${e.lifetime} (status never drops)</div>
      <div class="barcode">${P(e.code)}</div>
    </div>
    <div class="card">
      <h3>${t.wallTitle} · ${P(t.label)} — ${t.wallQ}</h3>
      <div class="wall">${t.picks.map(t=>`<button class="${e.picks[e.track]===t.id?`mine`:``}" onclick="A.setPick('${e.track}','${t.id}')"><span class="dot" style="background:${t.color}">${t.icon}</span>${t.label}${e.picks[e.track]===t.id?` · YOU`:``}</button>`).join(``)}</div>
      <p class="mut" style="margin-top:10px">Your pick for each game lives on your card for that game's track.</p>
    </div>
    <div class="card">
      <h3>How points work</h3>
      <p class="kv">Reserve a pickup <b>+${i.reserve}</b> · Game Night check-in <b>+${i.checkin}</b> · Sell to us <b>+${i.sell}</b> · Want List &amp; reminders <b>+${i.want}</b><br/>Every 500 points = a free pack. Status tiers run on lifetime points: ${r.map(e=>`${e.name} ${e.at}`).join(` · `)}.</p>
    </div>
    <div class="card">
      <h3>Your contact — how the shop reaches you</h3>
      <label class="f">Cell number</label><input class="t" id="ct-phone" type="tel" value="${P(e.phone)}" />
      <label class="check"><input type="checkbox" id="ct-consent" ${e.consent?`checked`:``} /><span>Text me about my wants, reservations, restocks and Game Night.</span></label>
      <button class="btn small" onclick="A.saveContact()">Save contact</button>
    </div>
  </div>${W(`rewards`)}`}function oe(){return`<div class="screen">
    ${G(`Sell to Us`,`Cards, sealed, slabs — bring it by or start here.`)}
    <div class="card">
      <label class="f">What are you selling?</label><input class="t" id="sell-what" placeholder="e.g. Singles / slabs, a sealed box…" />
      <label class="f">Condition</label>
      <select class="t" id="sell-cond"><option>Near mint</option><option>Lightly played</option><option>Moderately played</option><option>Sealed</option><option>Graded slab</option></select>
      <button class="btn block" style="margin-top:14px" onclick="A.submitSell()">Send sell request</button>
      <p class="mut" style="margin-top:8px">No percentage games: we negotiate piece by piece. Staff reply on ${e.phoneDisplay} or in shop.</p>
    </div>
    ${E.sellRequests.map(e=>`<div class="card"><h3>${P(e.what)}</h3><p class="mut">${P(e.cond)} · sent — staff have it in their queue.</p></div>`).join(``)}
    <button class="btn ghost" onclick="A.go('home')">← Home</button>
  </div>${W(`home`)}`}function se(){return`<div class="screen">
    ${G(`Want List`,`Tell us what you're hunting — staff check the real shelves.`)}
    ${E.member.phone?``:`<div class="notice">Add your cell number on the Rewards tab first — a want without a way to reach you goes nowhere.</div>`}
    ${E.wants.length===0?`<div class="card"><p>Nothing here yet. Add wants from any product page, or ask UNSEALED on Home.</p></div>`:``}
    ${E.wants.map(e=>`<div class="card">
      <h3>${P(e.name)}</h3>
      <p class="mut">${e.maxPrice?`Up to ${L(e.maxPrice)} · `:``}Want recorded — we'll check the shelves and let you know at ${P(E.member.phone)}.</p>
      <button class="btn small ghost" onclick="A.removeWant('${e.id}')">Remove</button>
    </div>`).join(``)}
    <button class="btn ghost" onclick="A.go('shop')">Browse the Shop to add more</button>
  </div>${W(`home`)}`}function ce(){return`<div class="screen">
    ${G(`Alerts`,`Everything the shop has flagged for you.`)}
    ${E.notices.length===0?`<div class="card"><p>No alerts yet.</p></div>`:``}
    ${E.notices.map(e=>`<div class="card"><p>${P(e.text)}</p><p class="mut">${new Date(e.at).toLocaleString()}</p></div>`).join(``)}
    ${E.notices.some(e=>!e.read)?`<button class="btn" onclick="A.readNotices()">Mark all read</button>`:``}
  </div>${W(`notices`)}`}function le(e){let t=(e,t)=>`<div style="flex:1;background:var(--peri-l);border-radius:10px;padding:8px;text-align:center"><div style="font-size:11px;color:var(--mut);font-weight:700">${e}</div><div style="font-weight:900">${t==null?`No price on file`:L(t)}</div></div>`;return`<div style="display:flex;gap:8px;margin-top:8px">${t(`Your price`,e.ours)}${t(`Market (recent sales)`,e.market)}${t(`Paid`,e.paid)}</div>`}function ue(){if(!k)return`<div class="screen navy">
      <div class="h-title" style="color:#fff">Staff Mode</div>
      <p class="h-sub">Shop team only — enter your PIN.</p>
      <input class="t" id="staff-pin" type="password" inputmode="numeric" placeholder="PIN" />
      <button class="btn block" style="margin-top:14px" onclick="A.staffLogin()">Unlock</button>
      <button class="btn block ghost" style="margin-top:10px;color:#fff;border-color:#fff" onclick="A.go('home')">Back to the shop</button>
      <p class="foot" style="color:var(--peri)">Test build PINs — staff ${t} · manager ${n}. Change before launch.</p>
    </div>`;let e=l.find(e=>e.kind===`gamenight`),r=v(E,e.id),i=E.rounds[e.id]||[],a=E.eventState[e.id]||`open`,o=E.staffQueue.filter(e=>e.status===`open`),s=E._pcResults||[];return`<div class="screen">
    <div class="toprow"><div><div class="h-title">Staff ${k===`manager`?`· Manager`:``}</div></div>
    <button class="iconbtn" onclick="A.staffOut()">Lock</button></div>

    <div class="card">
      <h3>🏆 Tournament Control — ${P(e.title)}</h3>
      <p class="mut">State: ${a} · Registered: ${r.filter(e=>e.status===`registered`).length}/${e.cap} · Waitlist: ${r.filter(e=>e.status===`waitlist`).length} · Rounds played: ${i.length}/3</p>
      ${r.map(t=>`<div class="rowitem"><span>${P(t.name)} <span class="mut">(${t.status}${t.checkedIn?`, in`:``} · ${t.wins}W–${t.losses}L)</span></span>
        <button class="btn small ${t.checkedIn?`ghost`:``}" onclick="A.toggleCheckin('${e.id}','${t.memberCode}')">${t.checkedIn?`Checked in ✓`:`Check in`}</button></div>`).join(``)||`<p class="mut">No registrations yet.</p>`}
      ${i.map((t,n)=>`<p style="margin:12px 0 4px"><b>Round ${t.round}</b></p>
        ${t.pairs.map((t,i)=>{let a=r.find(e=>e.memberCode===t.a)?.name||t.a,o=t.b?r.find(e=>e.memberCode===t.b)?.name||t.b:`BYE`;return`<div class="rowitem"><span>Table ${i+1}: ${P(a)} vs ${P(o)}${t.bye?` — <b>bye (auto-win)</b>`:t.winner?` — <b>${t.winner===`draw`?`Draw`:P(r.find(e=>e.memberCode===t.winner)?.name||``)}</b>`:``}</span>
          ${t.winner?``:`<span class="btnrow"><button class="btn small" onclick="A.setResult('${e.id}',${n},${i},'${t.a}')">${P(a.split(` `)[0])}</button><button class="btn small" onclick="A.setResult('${e.id}',${n},${i},'${t.b}')">${P(o.split(` `)[0])}</button><button class="btn small ghost" onclick="A.setResult('${e.id}',${n},${i},'draw')">Draw</button></span>`}</div>`}).join(``)}`).join(``)}
      <div class="btnrow">
        ${a!==`complete`&&i.length<3?`<button class="btn" onclick="A.startRound('${e.id}')">${i.length===0?`Start round 1`:`Pair round ${i.length+1}`}</button>`:``}
        ${a===`running`?`<button class="btn ghost" onclick="A.completeEvent('${e.id}')">Complete event</button>`:``}
      </div>
      ${a===`complete`?`<p><b>Top 4 (prizes):</b> ${w(E,e.id).slice(0,4).map(e=>P(e.name)).join(` · `)}</p>`:``}
    </div>

    <div class="card">
      <h3>🔎 Price check</h3>
      <p class="mut">Type a product name or SKU — or scan a barcode on devices that support it. Scanning happens on the shop's camera devices; this panel never guesses a price.</p>
      <div class="btnrow"><input class="t" id="pc-q" style="flex:1" placeholder="Name or SKU (try LOR-AZI-BBX)" value="${P(E._pcQ||``)}" /><button class="btn small" onclick="A.priceCheck()">Look up</button><button class="btn small ghost" onclick="A.scanBarcode()">Scan</button></div>
      ${s.map(e=>`<div style="margin-top:10px"><b>${P(e.name)}</b> <span class="mut">${P(e.sku||``)}</span>${le(e)}
        <div class="btnrow"><input class="t" id="pc-new-${e.id}" type="number" placeholder="New your-price" style="flex:1" /><button class="btn small navy" onclick="A.requestPriceChange('${e.id}')">Request change</button></div></div>`).join(``)}
    </div>

    <div class="card">
      <h3>📥 Customer requests (${o.length} open)</h3>
      ${o.length===0?`<p class="mut">Queue is clear.</p>`:``}
      ${o.map(e=>`<div class="rowitem"><span><b>[${P(e.kind)}]</b> ${P(e.text)}<br/><span class="mut">${P(e.contact||``)}</span></span>
        <span class="btnrow">${e.kind===`pricechange`&&k===`manager`?`<button class="btn small" onclick="A.approvePriceChange('${e.id}')">Approve</button>`:``}${e.kind===`reservation`&&(E.reservations.find(t=>t.id===e.refId)||{}).pay===`unpaid`?`<button class="btn small" onclick="A.confirmReserve('${e.id}')">Confirm & send payment link</button>`:``}<button class="btn small ghost" onclick="A.queueDone('${e.id}')">Done</button></span></div>`).join(``)}
    </div>

    <div class="card">
      <h3>🗂️ Want List shelf-check queue</h3>
      ${E.wants.length===0?`<p class="mut">No open wants.</p>`:E.wants.map(e=>`<div class="rowitem"><span>${P(e.name)}${e.maxPrice?` — up to ${L(e.maxPrice)}`:``}<br/><span class="mut">${P(E.member.name)} · ${P(E.member.phone)}</span></span></div>`).join(``)}
    </div>
    <button class="btn ghost" onclick="A.resetDemo()">Reset test data</button>
  </div>${W(`home`)}`}function $(){M.innerHTML=D===`splash`?K():D===`onboard`?q():E.member?D===`home`?J():D===`shop`?Z():D===`product`?ne():D===`pickup`?re():D===`events`?Q():D===`gamenight`?ie():D===`rewards`?ae():D===`sell`?oe():D===`wants`?se():D===`notices`?ce():D===`staff`?ue():J():K()}$();