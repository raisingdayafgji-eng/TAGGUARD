gsap.registerPlugin(ScrollTrigger);
gsap.from(".g",{y:50,opacity:0,duration:1,stagger:.15,ease:"power3.out"});
gsap.from(".stage",{scale:.85,opacity:0,duration:1.2,delay:.3,ease:"back.out(1.4)"});
gsap.utils.toArray(".chip").forEach((c,i)=>gsap.to(c,{y:i%2?14:-14,x:i%2?-8:8,duration:2.5+i,repeat:-1,yoyo:true,ease:"sine.inOut"}));
gsap.to(".b1",{x:200,y:150,duration:12,repeat:-1,yoyo:true,ease:"sine.inOut"});
gsap.to(".b2",{x:-200,y:-120,duration:14,repeat:-1,yoyo:true,ease:"sine.inOut"});
gsap.utils.toArray(".r").forEach(e=>gsap.from(e,{y:60,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 88%"}}));
document.querySelectorAll(".cnt").forEach(el=>{const n=+el.dataset.n,o={v:0};ScrollTrigger.create({trigger:el,start:"top 90%",once:true,onEnter:()=>gsap.to(o,{v:n,duration:2,ease:"power2.out",onUpdate:()=>el.textContent=Math.round(o.v).toLocaleString("en-IN")})})});

const w=document.getElementById("cbw"),m=document.getElementById("cbm"),inp=document.getElementById("cbi");
const KB=[[/price|cost|₹|mrp|pack/,"Student Pack is ₹249 and the Commuter & Traveler Pro Pack is ₹499. The optional Pro plan is ₹99/year."],
[/privacy|number|safe|mask/,"Your phone number is never shown. Finders share a GPS pin on WhatsApp or use masked calling."],
[/battery|charge/,"No batteries! Passive NFC and laser-etched QR work for years."],
[/app|download/,"No app needed for owners or finders — everything opens in the browser."],
[/how|work|scan|tap/,"Activate once with your 6-digit PIN, then a finder taps or scans, shares a live GPS pin, and you connect privately."],
[/airtag|jiotag|tracker|compet/,"AirTags cost ₹1,000–₹3,500 and need batteries. We’re about a tenth of the price and stick flat."],
[/team|who|founder/,"We’re four students: Ayush Jha, Dharwik Singh, Ansh Kumar and Adwita."],
[/market|tam|sam/,"We target India’s 350M+ urban commuters and students. Year 1–2 goal: 325,000+ packs."],
[/product|sticker|keychain|luggage/,"We make Anti-Metal Smart Stickers, Epoxy NFC Keychains and Silicone Luggage Tags."],
[/ask|invest|shark/,"Our ask is at the bottom of the page — scroll to “The Ask”."],
[/hi|hello|hey/,"Hi! Ask me about pricing, privacy, how it works or our team."]];
function add(t,c){const d=document.createElement("div");d.className="m "+c;d.textContent=t;m.appendChild(d);m.scrollTop=m.scrollHeight}
function send(){const q=inp.value.trim();if(!q)return;add(q,"u");inp.value="";const l=q.toLowerCase();const h=KB.find(k=>k[0].test(l));setTimeout(()=>add(h?h[1]:"I can help with pricing, privacy, products, market or the team. Try one of those!","b"),400)}
add("Hi! I’m the TagGuard assistant. Ask me anything simple.","b");
document.getElementById("cbt").onclick=()=>w.classList.toggle("on");
document.getElementById("cbs").onclick=send;
inp.addEventListener("keydown",e=>{if(e.key==="Enter")send()});

/* 3D model: embedded base64 (model-data.js) -> blob, else load the .glb file next to index.html */
(function(){
  const mv=document.getElementById("mv");if(!mv)return;
  if(window.GLB_B64){
    const bin=atob(window.GLB_B64),a=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
    mv.src=URL.createObjectURL(new Blob([a],{type:"model/gltf-binary"}));
  }else{mv.src="TagGuard_Keychain.glb";}
  mv.addEventListener("error",()=>{mv.outerHTML='<img class="fallback" src="assets/keychain.svg" alt="TagGuard keychain">'});
})();
