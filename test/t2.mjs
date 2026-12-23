import {boot,xy,clk,mine,hist,ok} from './lib.mjs';
// promotion, then forced mate, from a legal move list
const {b,p}=await boot(760,900,{moves:'a2a4 b7b5 a4b5 a7a6 b5a6 c8b7 a6b7 h7h6'.split(' '),me:"w",level:0,coach:false});
await clk(p,'b7'); let [x,y]=await xy(p,'a8'); await p.mouse.click(x,y); await p.waitForTimeout(300); await p.screenshot({path:'/tmp/promo.png'}); ok('promo dialog',await p.locator('#promo').isVisible());
await p.click('#promo button:has-text("Knight")'); await mine(p); ok('promoted',(await hist(p)).includes('bxa8=N'),await hist(p)); await p.waitForTimeout(500); await p.screenshot({path:'/tmp/pane.png',fullPage:true}); await b.close();
const m=await boot(390,844,{moves:'e2e4 e7e5 f1c4 b8c6 d1h5 g8f6'.split(' '),me:'w',level:2}); await m.p.fill('#say','Qxf7'); await m.p.press('#say','Enter'); await m.p.waitForTimeout(2500); ok('mate',/you win/.test(await m.p.innerText('#turn')),await m.p.innerText('#turn'));
ok('no sideways scroll',await m.p.evaluate('document.documentElement.scrollWidth<=390')); await m.p.evaluate('scrollTo(0,0)'); await m.p.screenshot({path:'/tmp/phone.png',fullPage:true}); await m.b.close();
