// The 18 sample works in the Upwork Profile Master (30 Dec 2026). area: outreach, operations, management
const WORKS=[
{id:'life',area:'outreach',t:'Product lifestyle images',q:'Shoppers cannot picture my product in use',d:'Six images of one product in real settings, planned as one series for the shop page, a carousel or an ad.',tall:1},
{id:'studio',area:'outreach',t:'Product studio images',q:'My listing photos look uneven',d:'Eight shots of one product on the same background and light: every side, plus two close-ups.'},
{id:'series',area:'outreach',t:'Product photo series',q:'I need a photo carousel for social media',d:'Seven vertical images: the product in use first, then six studio angles.',tall:1},
{id:'set',area:'outreach',t:'Full product photo set',q:'I need photos for the shop, the listing and social posts',d:'Fourteen images of one product: six lifestyle and eight studio.',tall:1},
{id:'demo',area:'outreach',t:'Product demo video',q:'Shoppers do not see how my product works',d:'Fifteen seconds of the product in use, one clear action from start to finish.',tall:1,v:1,snd:1},
{id:'explain',area:'outreach',t:'Product explainer video',q:'Customers keep asking what my product is for',d:'A presenter explains the everyday problem and how the product solves it, with English subtitles.',tall:1,v:1,snd:1},
{id:'story',area:'outreach',t:'Product story video',q:'I want people to remember my product',d:'A 30-second scene where the product plays its part in the ending.',tall:1,v:1,snd:1},
{id:'jade',area:'operations',t:'AI Customer Service Agent',q:'Bookings come in from everywhere',d:'Takes private room bookings for a restaurant by form, by chat and from customers\' own AI agents. The customer confirms with a 6-digit code.',v:1,test:'Tested on 20 booking cases written before the build.'},
{id:'happy',area:'operations',t:'AI Triage and Routing Agent',q:'We answer the same customer questions all day',d:'Checks the order for an online electronics store, sends each question to the right department\'s specialist and returns one reply. Refunds and claims stay with staff.',v:1,test:'Tested on 26 customer cases, three times each.'},
{id:'fire',area:'operations',t:'AI Document Processing Agent',q:'Checking documents takes hours',d:'Reads an insurance claim file, finds the policy clause that governs and works out the figure. The claims examiner decides.',v:1,test:'Tested on 22 claims across 11 perils.'},
{id:'poly',area:'operations',t:'AI Business Workflow Agent',q:'Work gets stuck between people',d:'Passes each clinic visit from the front desk to the doctor to the pharmacist, and holds a prescription that fails a check.',v:1,test:'Tested in 27 runs covering handovers, permissions and failures.'},
{id:'comel',area:'operations',t:'AI Research and Reporting Agent',q:'I run ads on five platforms by myself',d:'Reviews a retailer\'s adverts on five platforms the same way each month and proposes changes within set limits. The owner approves each one.',v:1,test:'23 of 24 test cases passed, and every figure compared matched the answer key.'},
{id:'dash1',area:'management',t:'Sales and Orders Dashboard',q:'My sales and orders are in different places',d:'Revenue, orders, customers and the orders that need attention, in one web app.',v:1},
{id:'dash2',area:'management',t:'Product Profit Dashboard',q:'I do not know which products make money',d:'Ranks products by profit and shows what a price change could do.',v:1},
{id:'dash3',area:'management',t:'Customer Value Dashboard',q:'I do not know which customers matter most',d:'Finds high-value customers and lists those who have stopped buying.',v:1},
{id:'rep1',area:'management',t:'Inventory and Demand Analysis',q:'Some items run out while others sit in the store',d:'Shows a bookshop what sells and when demand peaks across 385 products, with a reorder point, safety stock and order quantity for each title.'},
{id:'rep2',area:'management',t:'Rental Pricing Analysis',q:'I am not sure what to charge',d:'Suggests a nightly rate for 15 short-stay listings, month by month, from how bookings respond to price.'},
{id:'rep3',area:'management',t:'Live Selling Performance Analysis',q:'I cannot tell who really brings in the sales',d:'Compares 10 live-selling presenters with equal airtime, so a toy retailer can decide who gets more slots.'}];
const A='assets/',by=id=>WORKS.find(w=>w.id===id);
const still=w=>`<img src="${A+w.id}.webp" alt="${w.t}" loading="lazy">`;
// auto: silent looping recording; otherwise a player with controls
const media=(w,auto)=>w.v?`<video src="${A+w.id}.mp4" poster="${A+w.id}.webp" playsinline ${auto&&!w.snd?'muted loop data-auto':'controls preload="none"'} aria-label="${w.t} in use"></video>`:still(w);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function autoplay(root=document){const io=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()}),{threshold:.3});root.querySelectorAll('video[data-auto]').forEach(v=>{if(calm)v.controls=true;io.observe(v)})}
