/* ===== DADOS DA EMPRESA: trocar aqui ===== */
const WHATS='';   // número com DDI e DDD; vazio = o WhatsApp pergunta para quem enviar
const PLANO={
 tv:[['Sem TV','só internet',0],['Essencial','60 canais',79.9],['Família','120 canais',119.9],['Completo','180 canais',169.9]],
 net:[['Sem internet','só TV',0],['300 mega','até 5 aparelhos',89.9],['500 mega','até 10 aparelhos',109.9],['700 mega','casa cheia',139.9]],
 fone:[['Sem','não incluir',0],['Fixo','um número',29.9]],ponto:24.9};
const CANAIS=[ // id, nome, imagem, luz da sala, cor, programas [nome, minutos, descrição]
 ['futebol','Esportes','Futebol ao vivo','#b4efbd','#0f9a43',[['Futebol ao vivo',120,'Partida completa, com pré-jogo e melhores momentos.'],['Mesa da rodada',60,'Comentários e entrevistas depois do jogo.'],['Reprise do jogo',90,'A partida de ontem, sem intervalo.'],['Melhores lances',30,'Os gols e as defesas da semana.']]],
 ['filme','Filmes','Suspense','#ff6a5c','#cf2823',[['Suspense',110,'Um motorista para na estrada e percebe que não está sozinho.'],['A última curva',90,'Um piloto aposentado volta à estrada por uma noite.'],['Céu vermelho',120,'Uma tempestade fecha a única saída da cidade.'],['Fim de tarde',100,'Dois irmãos cruzam o litoral no carro do pai.']]],
 ['infantil','Infantil','A capivara do rio','#86ecec','#c21c8e',[['A capivara do rio',30,'Animação sobre uma capivara que atravessa o rio num barco de papel.'],['Hora da história',30,'A capivara conta um caso antes de dormir.'],['Barco de papel',60,'Dois episódios seguidos da turma do rio.'],['Capa de chuva',30,'Choveu na mata, e a capivara saiu para ver.']]],
 ['natureza','Natureza','Baleias em rota','#4fa6ff','#2446d8',[['Baleias em rota',60,'Documentário sobre a viagem das jubartes com os filhotes.'],['Mar aberto',60,'O que vive longe da costa, onde quase ninguém mergulha.'],['O canto da jubarte',45,'Como as baleias conversam a quilômetros de distância.'],['Vida no azul',75,'Um ano de filmagens embaixo d’água.']]],
 ['musica','Shows','Festival ao vivo','#ffc04a','#ffd400',[['Festival ao vivo',150,'O palco principal, do primeiro ao último show.'],['Acústico',60,'Voz e violão em estúdio.'],['Clipes',30,'Meia hora de música sem intervalo.'],['Bastidores',60,'O que acontece antes de a banda subir.']]]];
const SUP=[
 ['Sem sinal','A tela diz “sem sinal”',['Confira se a TV está na entrada certa, como HDMI 1 ou HDMI 2.','Veja se o decodificador está com a luz acesa.','Aperte com a mão o cabo atrás do aparelho.','Tire o decodificador da tomada por 30 segundos e ligue de novo.'],'sem sinal'],
 ['Chiado','A imagem está com chiado',['Aperte com a mão a rosca do cabo na parede e no aparelho.','Veja se o cabo está dobrado ou preso atrás do móvel.','Troque de canal. Se for em um só, anote o nome dele.','Se houver divisor no cabo, ligue a TV direto, sem ele.'],'chiado'],
 ['Travando','A imagem trava ou quebra',['Tire o decodificador da tomada por 30 segundos.','Aperte os conectores dos dois lados do cabo.','Deixe espaço em volta do aparelho para ele não esquentar.','Repare se acontece em todos os canais ou em um só.'],'imagem travando'],
 ['Internet lenta','A internet está lenta',['Desligue o roteador da tomada por 30 segundos.','Teste perto do roteador, no mesmo cômodo.','Tire o roteador de dentro de armário ou de trás da TV.','Teste com um cabo de rede. Se ficar rápido, o problema é o Wi‑Fi.'],'internet lenta']];
/* ========================================= */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const zap=t=>open(`https://wa.me/${WHATS}?text=${encodeURIComponent(t)}`,'_blank','noopener');
$$('[data-zap]').forEach(a=>a.onclick=e=>{e.preventDefault();zap(a.dataset.zap)});
const topo=$('.topo'),rol=()=>topo.classList.toggle('solido',scrollY>innerHeight*.12);addEventListener('scroll',rol,{passive:true});rol();

/* ---- chiado: ruído de TV fora do ar ---- */
const ruido=c=>{const x=c.getContext('2d'),d=x.createImageData(c.width,c.height),p=new Uint32Array(d.data.buffer);
 return(y0=0)=>{for(let i=0;i<p.length;i++){const v=Math.random()*(Math.floor(i/c.width+y0)%48<7?255:170)|0;p[i]=0xff000000|v<<16|v<<8|v}x.putImageData(d,0,0)}};

/* ---- hero ---- */
const hero=$('.hero'),caixa=$('.canais'),chi=$('.chiado'),neve=ruido(chi);let atual=-1,timer,parado=calmo,vis=true,quadro,ant=0;
caixa.innerHTML=CANAIS.map(c=>`<img src="img/c-${c[0]}.webp" alt="" width="1536" height="864">`).join('');
$('.zap').innerHTML=CANAIS.map((c,i)=>`<button data-i="${i}" aria-pressed="false">${c[1]}</button>`).join('');
const imgs=$$('img',caixa),bts=$$('.zap button');
function nevar(ms){if(calmo)return;const fim=performance.now()+ms;chi.classList.add('on');cancelAnimationFrame(quadro);
 const f=t=>{if(t-ant>38){neve(t/9);ant=t}if(t<fim)quadro=requestAnimationFrame(f);else chi.classList.remove('on')};neve();quadro=requestAnimationFrame(f)}
function canal(i,ms=230){nevar(ms);atual=i;setTimeout(()=>{if(atual!==i)return;imgs.forEach((m,k)=>m.classList.toggle('on',k===i));hero.style.setProperty('--luz',CANAIS[i][3]);$('.osd b').textContent=CANAIS[i][1];$('.osd span').textContent=CANAIS[i][2]},calmo?0:ms*.7);
 bts.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))}
const roda=()=>{clearInterval(timer);if(!parado&&vis)timer=setInterval(()=>canal((atual+1)%CANAIS.length),5000)};
const pausa=$('.pausa'),marcaP=()=>{pausa.classList.toggle('parado',parado);pausa.setAttribute('aria-label',parado?'Retomar a troca de canais':'Pausar a troca de canais')};
pausa.onclick=()=>{parado=!parado;marcaP();if(!parado)canal((atual+1)%CANAIS.length);roda()};
bts.forEach(b=>b.onclick=()=>{parado=true;marcaP();roda();canal(+b.dataset.i)});
canal(0,520);marcaP();new IntersectionObserver(([e])=>{vis=e.isIntersecting;roda()},{threshold:.15}).observe(hero);

/* ---- grade: calculada pela hora do visitante ---- */
const MEIA=18e5,JAN=6*MEIA,agora=Date.now(),t0=Math.floor(agora/MEIA)*MEIA-MEIA;
const hm=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const dia0=new Date(agora);dia0.setHours(0,0,0,0);
const lista=CANAIS.map(c=>{const r=[];let t=+dia0-864e5,k=0;while(t<t0+JAN){const p=c[5][k++%c[5].length],f=t+p[1]*6e4;if(f>t0)r.push({n:p[0],d:p[2],a:t,f});t=f}return r});
const pc=t=>(t-t0)/JAN*100;
$('.grade').innerHTML=`<div class="horas"><div></div><div>${[0,1,2,3,4,5].map(i=>`<span style="left:${i/6*100}%">${hm(t0+i*MEIA)}</span>`).join('')}</div></div>`+CANAIS.map((c,i)=>`<div class="fila" style="--g:${c[4]}${i===4?';--k:#101215':''}"><b>${c[1]}</b><div>${lista[i].map((p,k)=>{const a=Math.max(0,pc(p.a)),b=Math.min(100,pc(p.f));return`<button class="prog${b-a<11?' curto':''}" data-c="${i}" data-k="${k}" aria-pressed="false" title="${p.n}" aria-label="${p.n}, ${hm(p.a)}" style="left:${a}%;width:${b-a}%"><strong>${p.n}</strong><small>${hm(p.a)}</small></button>`}).join('')}</div></div>`).join('')+`<div class="agora" style="left:calc(var(--c) + (100% - var(--c))*${pc(agora)/100})"></div>`;
function mostra(i,k){const p=lista[i][k],im=$('.dt-img img'),no=p.a<=agora&&p.f>agora;im.src=`img/c-${CANAIS[i][0]}-p.webp`;im.alt='Imagem do canal '+CANAIS[i][1];im.classList.remove('troca');void im.offsetWidth;im.classList.add('troca');
 $('.dt-h').textContent=`${CANAIS[i][1]}, ${no?'no ar até '+hm(p.f):'das '+hm(p.a)+' às '+hm(p.f)}`;$('.dt-txt h3').textContent=p.n;$('.dt-d').textContent=p.d;
 $$('.prog').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.c===i&&+b.dataset.k===k)))}
$('.grade').onclick=e=>{const b=e.target.closest('.prog');if(b)mostra(+b.dataset.c,+b.dataset.k)};
mostra(3,lista[3].findIndex(p=>p.a<=agora&&p.f>agora));

/* ---- montador ---- */
const rs=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),S={tv:2,net:2,fone:0,n:1};
for(const g of['tv','net','fone'])$(`[data-g=${g}]`).innerHTML=PLANO[g].map((o,i)=>`<label><input type="radio" name="${g}" value="${i}"${S[g]===i?' checked':''}><span><b>${o[0]}</b><small>${o[1]}</small></span></label>`).join('');
const itens=()=>{const r=[];if(S.tv)r.push([`TV ${PLANO.tv[S.tv][0]}`,PLANO.tv[S.tv][2]]);if(S.tv&&S.n>1)r.push([S.n===2?'1 TV a mais':`${S.n-1} TVs a mais`,(S.n-1)*PLANO.ponto]);if(S.net)r.push([`Internet ${PLANO.net[S.net][0]}`,PLANO.net[S.net][2]]);if(S.fone)r.push(['Telefone fixo',PLANO.fone[1][2]]);return r};
const soma=()=>itens().reduce((s,i)=>s+i[1],0),erro=$('.erro');
function conta(){$('.resumo ul').innerHTML=itens().map(i=>`<li><span>${i[0]}</span><span>${rs(i[1])}</span></li>`).join('')||'<li>Marque pelo menos um serviço.</li>';$('.total b').textContent=rs(soma());
 $('.passo output').textContent=S.tv?S.n+(S.n>1?' TVs':' TV'):'Sem TV';$('[data-n="-1"]').disabled=!S.tv||S.n<2;$('[data-n="1"]').disabled=!S.tv||S.n>5}
$('.opcoes').onchange=e=>{S[e.target.name]=+e.target.value;erro.hidden=true;conta()};
$$('.passo button').forEach(b=>b.onclick=()=>{S.n+=+b.dataset.n;conta()});conta();
$('.monta').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),n=f.get('nome').trim(),b=f.get('bairro').trim();
 erro.textContent=!itens().length?'Marque pelo menos um serviço.':!n?'Escreva o seu nome.':!b?'Escreva o bairro ou o CEP para conferirmos a rede.':'';erro.hidden=!erro.textContent;if(!erro.hidden)return;
 zap(`Olá! Sou *${n}* e quero este plano:\n\n${itens().map(i=>`• ${i[0]}: ${rs(i[1])}`).join('\n')}\n\n*Total por mês:* ${rs(soma())}\n*Bairro ou CEP:* ${b}\n\n(pedido enviado pelo site)`)};

/* ---- suporte: a tela mostra o defeito ---- */
const sc=$('.sup-tv canvas'),sx=sc.getContext('2d'),of=document.createElement('canvas'),foto=new Image();let sup=0,sv=false,sq,st=0;foto.src='img/c-futebol-p.webp';of.width=256;of.height=144;const sn=ruido(of);sx.scale(3,3);
const barrasS=['#c9ccd1','#ffd400','#00c2d1','#12b84f','#d6249f','#e5322d','#2446d8'];
function defeito(t){const W=256,H=144;
 if(sup===0){sx.fillStyle='#16205c';sx.fillRect(0,0,W,H);const x=W/2-46+Math.sin(t/1700)*60,y=H/2-12+Math.cos(t/1300)*40;barrasS.forEach((c,i)=>{sx.fillStyle=c;sx.fillRect(x+i*13.2|0,y|0,14,6)});sx.fillStyle='#fff';sx.font='700 17px Anybody,sans-serif';sx.fillText('Sem sinal',x+2|0,(y+24)|0)}
 else if(sup===1){sn(t/9);sx.imageSmoothingEnabled=false;sx.drawImage(of,0,0,W,H);sx.imageSmoothingEnabled=true;sx.globalAlpha=.4;if(foto.complete)sx.drawImage(foto,0,0,W,H);sx.globalAlpha=1}
 else if(sup===2){if(foto.complete)sx.drawImage(foto,0,0,W,H);const s=Math.floor(t/420);for(let i=0;i<26;i++){const r=k=>{const v=Math.sin((s*31+i*7+k)*12.9898)*43758.5453;return v-Math.floor(v)},x=(r(1)*16|0)*16,y=(r(2)*9|0)*16,w=16*(1+(r(3)*3|0));sx.drawImage(sc,(r(4)*15|0)*48,(r(5)*8|0)*48,12,12,x,y,w,16)}}
 else{sx.fillStyle='#101215';sx.fillRect(0,0,W,H);const p=(t/90)%100,q=p<62?p:62;sx.fillStyle='#343a44';sx.fillRect(48,78,160,6);sx.fillStyle='#ffd400';sx.fillRect(48,78,160*q/100,6);sx.fillStyle='#fff';sx.font='600 15px Anybody,sans-serif';sx.textAlign='center';sx.fillText('Carregando '+Math.floor(q)+'%',128,64);sx.textAlign='left'}}
const laco=t=>{if(t-st>60){defeito(t);st=t}if(sv&&!calmo)sq=requestAnimationFrame(laco)};
$('.sup-bt').innerHTML=SUP.map((s,i)=>`<button data-i="${i}">${s[0]}</button>`).join('');
function problema(i){sup=i;$$('.sup-bt button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));$('.sup-txt h3').textContent=SUP[i][1];$('.sup-txt ol').innerHTML=SUP[i][2].map(p=>`<li><span>${p}</span></li>`).join('');sc.setAttribute('aria-label','Televisão mostrando: '+SUP[i][3]);defeito(performance.now())}
$('.sup-bt').onclick=e=>{const b=e.target.closest('button');if(b)problema(+b.dataset.i)};problema(0);foto.onload=()=>defeito(1);
$('.sup-txt .bt').onclick=e=>{e.preventDefault();zap(`Olá! Preciso de suporte: *${SUP[sup][3]}*. Já tentei os passos do site e não resolveu.`)};
new IntersectionObserver(([e])=>{sv=e.isIntersecting;cancelAnimationFrame(sq);if(sv)sq=requestAnimationFrame(laco)}).observe(sc);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.sobe').forEach(e=>io.observe(e));
{const g=$('.grade-rol'),l=$('.agora');g.scrollLeft=Math.max(0,l.offsetLeft-g.clientWidth*.55)}
