/* 页面逻辑 · 渲染 / 打分 / 切换 */
const T2 = {
 ko:{sideSearch:"메뉴, 계정 검색", sideTitle:"SNS 분석", sideG1:"계정 분석", sideG2:"참고", mAccount:"계정 분석 리포트", mChannels:"채널 종합 현황", mPosts:"게시물 데이터 분석", mBiz:"사업 배경", mSrc:"데이터 출처",
   sideFoot:"마케팅 대행 제안용", n1:"대시보드", n2:"캠페인관리", n3:"SNS 분석", n4:"리포트", snapLbl:"기준일", pageTitle:"SNS 계정 분석 리포트", c1:"SNS 분석", c2:"분석 리포트", copy:"링크 복사",
   fChannel:"채널", fAccount:"분석 계정", all:"전체", urlPh:"Instagram · Facebook 계정 링크 또는 아이디 입력 (예: instagram.com/lotteworldbusan)",
   t1:"기본 분석", t2:"채널 종합", t3:"게시물 분석", t4:"사업 배경",
   secCore:"핵심 지표", secCoreSub:"공개 프로필 기준", cmpTitle:"분석 계정 · 에버랜드 비교", lgThis:"분석 계정",
   secHealth:"계정 건강 점수", secHealthSub:"검증 가능한 데이터만 반영 · 0–100", secBench:"경쟁 비교", secBenchSub:"테마파크 공식 계정 기준",
   bF:"팔로워", bP:"총 게시물", bizSub:"언론 보도 기준", saved:"저장됨", official:"공식 계정 열기", copied:"링크를 복사했어요",
   recentPost:"최근 게시", noRecent:"최근 게시일 확인 필요(로그인)", stLbl:"상태", act:"분석 보기", score:"점수"},
 zh:{sideSearch:"搜索菜单、账号", sideTitle:"SNS 分析", sideG1:"账号分析", sideG2:"参考", mAccount:"账号分析报告", mChannels:"渠道整体现状", mPosts:"帖子数据分析", mBiz:"经营背景", mSrc:"数据来源",
   sideFoot:"营销代理提案用", n1:"仪表盘", n2:"活动管理", n3:"SNS 分析", n4:"报告", snapLbl:"数据日期", pageTitle:"SNS 账号分析报告", c1:"SNS 分析", c2:"分析报告", copy:"复制链接",
   fChannel:"平台", fAccount:"分析账号", all:"全部", urlPh:"输入 Instagram · Facebook 主页链接或账号 ID（例：instagram.com/lotteworldbusan）",
   t1:"基础分析", t2:"渠道整体", t3:"帖子分析", t4:"经营背景",
   secCore:"核心指标", secCoreSub:"基于公开主页", cmpTitle:"分析账号 · Everland 对比", lgThis:"分析账号",
   secHealth:"账号健康分", secHealthSub:"仅基于可验证数据 · 0–100", secBench:"竞品对比", secBenchSub:"同类主题乐园官方账号",
   bF:"粉丝", bP:"帖子总数", bizSub:"基于媒体报道", saved:"已收藏", official:"打开官方主页", copied:"已复制链接",
   recentPost:"最近发帖", noRecent:"最近发帖日期需登录确认", stLbl:"状态", act:"查看分析", score:"分数"}
};
Object.keys(T2).forEach(l=>Object.assign(T[l],T2[l]));

let lang="ko", current="instagram:lotteworldbusan", pfFilter="all";
const $=s=>document.querySelector(s);
const t=k=>T[lang][k];
const fmt=n=>n==null?"—":n.toLocaleString(lang==="zh"?"zh-CN":"ko-KR");
const short=n=>{ if(n==null) return "—"; const u=lang==="zh"?"万":"만"; return n>=10000?(n/10000).toFixed(n>=100000?0:1).replace(/\.0$/,"")+u:fmt(n); };
const daysAgo=d=>d?Math.round((new Date(SNAP)-new Date(d))/864e5):null;
const raf=f=>requestAnimationFrame(()=>requestAnimationFrame(f));
const IG_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
const FB_SVG='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7h3l.5-4h-3.5V9c0-.6.4-1 1-1z"/></svg>';
const VB='<svg class="vb" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.6 2.2 3.4-.4.9 3.3 3 1.6-1.2 3.2 1.2 3.2-3 1.6-.9 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.9-3.3-3-1.6L3.3 13 2.1 9.8l3-1.6.9-3.3 3.4.4z"/><path d="m8 12 3 3 5-6" stroke="#fff" stroke-width="2" fill="none"/></svg>';

function applyI18n(){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i]").forEach(el=>{const v=t(el.dataset.i); if(v!=null) el.textContent=v;});
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang));
  $("#url").placeholder=t("urlPh"); $("#snapTop").textContent=SNAP;
}
function score(a){
  const dims=[];
  dims.push({k:"dScale",v:Math.min(25,Math.max(0,Math.log10(a.followers)/6*25)),why:`${short(a.followers)} · log₁₀/6`});
  const d=daysAgo(a.lastPost);
  dims.push(d==null?{k:"dActive",v:null}:{k:"dActive",v:d<=3?25:d>=60?0:25*(1-(d-3)/57),why:`${d}${t("days")}`});
  if(a.lastReact!=null){const er=(a.lastReact+(a.lastShare||0))/a.followers*100; dims.push({k:"dEng",v:Math.min(25,er*25),why:`${er<0.01?er.toFixed(4):er.toFixed(2)}%`});}
  else dims.push({k:"dEng",v:null});
  dims.push({k:"dRel",v:Math.min(25,(a.following||0)/50*25),why:`${t("kFollowing")} ${a.following}`});
  const have=dims.filter(x=>x.v!=null);
  return {dims,total:Math.round(have.reduce((s,x)=>s+x.v,0)/(have.length*25)*100)};
}
const gradeOf=s=>s>=75?"A":s>=55?"B":s>=35?"C":"D";
const GC={A:"#1a9d55",B:"#5a8f00",C:"#d68a00",D:"#ee2531"};
const GBG={A:"#e8f6ee",B:"#eef6e0",C:"#fff3df",D:"#fdeced"};
function ringSVG(v,size,stroke,color){const r=(size-stroke)/2, C=2*Math.PI*r;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="#efeff1" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-v/100)}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`;}
function tagLabel(c){return ({ko:{bad:"문제",warn:"리스크",good:"강점",op:"기회"},zh:{bad:"问题",warn:"风险",good:"优势",op:"机会"}})[lang][c];}

function parse(u){
  u=(u||"").trim(); if(!u) return null;
  if(/^@?[\w.]+$/.test(u)) return {platform:pfFilter==="facebook"?"facebook":"instagram",handle:u.replace("@","").toLowerCase()};
  const m=u.match(/(instagram|facebook|fb)\.com\/(?:profile\.php\?id=)?([\w.\-]+)/i);
  return m?{platform:m[1].toLowerCase()==="instagram"?"instagram":"facebook",handle:m[2].toLowerCase()}:null;
}
function run(u){
  const box=$("#loading");
  const rk=matchRef(u);
  if(rk){ if(rk==="unknown-cn"){box.style.display="block";$("#loadTitle").textContent="";$("#steps").innerHTML=`<div class="notice">${t("notFound")}</div>`;return;}
    box.style.display="none"; showPane("refs"); refC="all"; renderRefs(rk); const el=document.getElementById("ref-"+rk.replace(":","-"));
    if(el) el.scrollIntoView({behavior:"smooth",block:"center"}); else {box.style.display="block";$("#loadTitle").textContent="";$("#steps").innerHTML=`<div class="notice">${t("notFound")}</div>`;} return; }
  const p=parse(u);
  box.style.display="block";
  if(!p){$("#loadTitle").textContent="";$("#steps").innerHTML=`<div class="notice">${t("badUrl")}</div>`;return;}
  const key=`${p.platform}:${p.handle}`;
  $("#loadTitle").textContent=`${t("loading")} · ${p.platform==="instagram"?"Instagram":"Facebook"} @${p.handle}`;
  $("#steps").innerHTML=t("steps").map(s=>`<li><span class="dot"></span>${s}</li>`).join("");
  const lis=[...document.querySelectorAll("#steps li")]; let i=0; lis[0].classList.add("run");
  const iv=setInterval(()=>{lis[i].classList.remove("run");lis[i].classList.add("done");i++;
    if(i<lis.length) lis[i].classList.add("run");
    else{clearInterval(iv);setTimeout(()=>{
      if(DB[key]){box.style.display="none";current=key;showPane("basic");render();$("#profWrap").scrollIntoView({behavior:"smooth",block:"start"});}
      else{$("#loadTitle").textContent="";$("#steps").innerHTML=`<div class="notice">${t("notFound")}</div>`;}
    },200);}
  },350);
}

function render(){
  const a=DB[current], s=score(a), ig=a.platform==="instagram", d=daysAgo(a.lastPost);
  $("#pc").innerHTML=`<div class="av ${ig?"":"fb"}">${a.handle.slice(0,2).toUpperCase()}</div>
   <div style="min-width:0"><h3>@${a.handle} ${VB}<span class="tagg ok">✓ ${t("verified")}</span></h3>
   <div class="s">${a.name} · ${ig?"Instagram":"Facebook"}${a.isBench?` · <b>Benchmark</b>`:""}</div>
   <div class="icons"><a href="${a.url}" target="_blank" rel="noopener" style="color:${ig?"#d62976":"#1877f2"}">${ig?IG_SVG:FB_SVG}</a></div></div>`;
  $("#pbtns").innerHTML=`<button class="gbtn" type="button">🔖 ${t("saved")}</button><a class="rbtn" href="${a.url}" target="_blank" rel="noopener">${t("official")}</a>`;
  $("#intro").innerHTML=`<div class="lbl">SNS ${lang==="ko"?"소개":"简介"}</div><div class="bio">${a.bio}</div>
   <div class="stats"><div><small>${t("kFollowers")}</small><b>${short(a.followers)}</b></div><div><small>${t("kFollowing")}</small><b>${fmt(a.following)}</b></div><div><small>${t("kPosts")}</small><b>${a.posts==null?"—":fmt(a.posts)}</b></div></div>
   <div class="ft">${a.lastPost?`${t("recentPost")} ${a.lastPost.replaceAll("-",".")}`:t("noRecent")} · ${t("snapAt")}${SNAP.replaceAll("-",".")}</div>`;
  // platform tabs: accounts sharing the handle across platforms
  const sib=Object.entries(DB).filter(([,v])=>v.handle===a.handle);
  $("#ptabs").innerHTML=sib.map(([k,v])=>`<button data-k="${k}" class="${k===current?"on":""}">${v.platform==="instagram"?IG_SVG:FB_SVG}${v.platform==="instagram"?"인스타그램":"페이스북"}</button>`).join("");
  if(lang==="zh") $("#ptabs").querySelectorAll("button").forEach((b,i)=>b.lastChild.textContent=sib[i][1].platform==="instagram"?"Instagram":"Facebook");
  $("#ptabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{current=b.dataset.k;render();});

  const er=a.lastReact!=null?(a.lastReact+(a.lastShare||0))/a.followers*100:null;
  const months=a.since?Math.round((new Date(SNAP)-new Date(a.since+"-01"))/(864e5*30.4)):null;
  const K=[[t("kFollowers"),short(a.followers),fmt(a.followers)],
    [t("kPosts"),a.posts==null?null:fmt(a.posts),months&&a.posts?`≈ ${(a.posts/months).toFixed(0)} ${t("perMonth")}`:"&nbsp;"],
    [t("kLast"),d==null?null:`${d}${t("days")}`,a.lastPost?a.lastPost.replaceAll("-","."):"&nbsp;"],
    [t("kER"),er==null?null:(er<0.01?er.toFixed(4):er.toFixed(2))+"%",er==null?"&nbsp;":`${a.lastReact+(a.lastShare||0)} / ${fmt(a.followers)}`]];
  $("#kpis").innerHTML=K.map(([k,v,dd])=>`<div class="in kpi"><div class="k">${k}</div>${v==null?`<div class="v na">${t("needLogin")}</div>`:`<div class="v">${v}</div>`}<div class="d">${dd}</div></div>`).join("");

  const B=DB[BENCH.key];
  const rows=[[t("kFollowers"),a.followers,B.followers],[t("kPosts"),a.posts,B.posts],[t("kFollowing"),a.following,B.following]];
  $("#cmp").innerHTML=rows.map(([n,x,y])=>{const m=Math.max(x||0,y||0)||1;
    return `<div class="cmp"><div class="n">${n}</div><div class="bb"><i class="a" data-w="${x==null?0:x/m*100}"></i><i class="b" data-w="${y/m*100}"></i></div><div class="vv">${x==null?"—":fmt(x)} / ${fmt(y)}</div></div>`}).join("");

  const g=gradeOf(s.total);
  $("#ring").innerHTML=ringSVG(s.total,132,11,GC[g])+`<div class="c"><div><b>${s.total}</b><small>/ 100</small><br><span class="gr" style="background:${GBG[g]};color:${GC[g]}">${g} · ${t("grade")[g]}</span></div></div>`;
  $("#dims").innerHTML=s.dims.map(x=>`<div class="lb ${x.v!=null?"hl":""}" style="grid-template-columns:70px 1fr 60px"><span>${t(x.k)}</span><div class="t"><i class="${x.v==null?"na":""}" data-w="${x.v==null?100:x.v/25*100}"></i></div><span class="p">${x.v==null?t("pending"):Math.round(x.v)+"/25"}</span></div>
     <div class="sm" style="margin:-2px 0 6px 82px">${x.v==null?t("needLogin"):x.why}</div>`).join("");
  $("#diag").innerHTML=(DIAG[current]||[]).map(([c,tx])=>`<li><span class="tg ${c}">${tagLabel(c)}</span><span>${tx[lang]}</span></li>`).join("");

  const benchList=(field)=>{const list=Object.entries(DB).filter(([,v])=>v[field]!=null).sort((x,y)=>y[1][field]-x[1][field]);const m=list[0][1][field];
    return list.map(([k,v])=>`<div class="lb ${k===current?"hl":""}" data-tip="${v.name}<br><b>${fmt(v[field])}</b>"><span><span class="pf ${v.platform==="instagram"?"ig":"fb"}">${v.platform==="instagram"?"IG":"FB"}</span> @${v.handle}</span><div class="t"><i data-w="${Math.max(.6,v[field]/m*100)}"></i></div><span class="p">${short(v[field])}</span></div>`).join("");};
  $("#benchF").innerHTML=benchList("followers"); $("#benchP").innerHTML=benchList("posts");
  bindTips("#benchF .lb, #benchP .lb");
  raf(()=>document.querySelectorAll("#cmp i, #dims i, #benchF i, #benchP i").forEach(i=>i.style.width=i.dataset.w+"%"));
  renderChips();
}

function status(a){const d=daysAgo(a.lastPost);
  if(d==null) return ["na",t("stNa")]; if(d>60) return ["bad",t("stBad")];
  if(a.followers<5000||(a.lastReact!=null&&a.lastReact/a.followers<0.001)) return ["warn",t("stWarn")];
  return ["good",t("stGood")];}
function renderOverview(){
  const own=Object.entries(DB).filter(([,v])=>!v.isBench);
  const total=own.reduce((s,[,v])=>s+v.followers,0);
  const ver=own.filter(([,v])=>v.lastPost), active=ver.filter(([,v])=>daysAgo(v.lastPost)<=30).length;
  const gap=Math.round(BENCH.followers/DB["instagram:lotteworldbusan"].followers*10)/10;
  $("#ovKpis").innerHTML=[[t("ovTotal"),short(total),t("ovTotalD")],[t("ovActive"),`${active} / ${ver.length}`,t("ovActiveD")],[t("ovGap"),`×${gap}`,t("ovGapD")]]
    .map(([k,v,d])=>`<div class="in kpi"><div class="k">${k}</div><div class="v">${v}</div><div class="d">${d}</div></div>`).join("");
  $("#ovTable").innerHTML=`<thead><tr><th>${t("thCh")}</th><th style="color:var(--red)">${t("score")}</th><th>${t("thF")}</th><th>${t("thP")}</th><th>${t("thL")}</th><th>${t("thE")}</th><th>${t("thS")}</th><th></th></tr></thead><tbody>`+
   own.map(([k,v])=>{const [c,l]=status(v), sc=score(v).total, g=gradeOf(sc), d=daysAgo(v.lastPost);
    return `<tr><td><div class="who"><div class="av ${v.platform==="instagram"?"":"fb"}">${v.handle.slice(0,2).toUpperCase()}</div><div><b>@${v.handle} <span class="pf ${v.platform==="instagram"?"ig":"fb"}">${v.platform==="instagram"?"IG":"FB"}</span></b><small>${v.name}</small></div></div></td>
    <td><span class="mring">${ringSVG(sc,36,3.5,GC[g])}<span>${sc}</span></span></td>
    <td><b>${fmt(v.followers)}</b></td><td>${fmt(v.posts)}</td>
    <td>${v.lastPost?`<b>${v.lastPost.replaceAll("-",".")}</b><div class="sm">${d}${t("days")}</div>`:"—"}</td>
    <td>${v.lastReact!=null?v.lastReact+(v.lastShare?` <span class="sm">+${v.lastShare} share</span>`:""):"—"}</td>
    <td><span class="st ${c}">${l}</span></td><td><button class="tbtn" data-k="${k}">${t("act")}</button></td></tr>`;}).join("")+"</tbody>";
  document.querySelectorAll("#ovTable .tbtn").forEach(b=>b.onclick=()=>{current=b.dataset.k;$("#url").value=DB[current].url;showPane("basic");render();window.scrollTo({top:0,behavior:"smooth"});});
  const li=arr=>arr.map(([c,tx,src])=>`<li><span class="tg ${c}">${tagLabel(c)}</span><span>${tx[lang]}${src?`<a href="${src}" target="_blank" rel="noopener">↗</a>`:""}</span></li>`).join("");
  $("#keyFind").innerHTML=li(KEY); $("#bizFind").innerHTML=li(BIZ);
}

function runImport(){
  const F=+$("#impF").value||1;
  const rows=$("#impData").value.trim().split(/\n+/).map(l=>l.split(/[,\t]/).map(x=>x.trim())).filter(r=>r.length>=3&&!isNaN(+r[1]));
  if(!rows.length){$("#impOut").innerHTML=`<div class="notice">${lang==="zh"?"未识别到有效数据，格式：日期,点赞,评论,类型":"유효한 데이터가 없습니다. 형식: 날짜,좋아요,댓글,유형"}</div>`;return;}
  const posts=rows.map(r=>({date:r[0],likes:+r[1],com:+r[2]||0,type:(r[3]||"post").toLowerCase()})).sort((a,b)=>a.date<b.date?-1:1);
  posts.forEach(p=>p.er=(p.likes+p.com)/F*100);
  const avg=posts.reduce((s,p)=>s+p.er,0)/posts.length;
  const sorted=[...posts].sort((a,b)=>a.er-b.er), med=sorted[Math.floor(sorted.length/2)].er;
  const byType={}; posts.forEach(p=>(byType[p.type]=byType[p.type]||[]).push(p.er));
  const ds=posts.map(p=>new Date(p.date)).filter(d=>!isNaN(d)), span=ds.length>1?(Math.max(...ds)-Math.min(...ds))/864e5:null;
  const max=Math.max(...posts.map(p=>p.er));
  const L=lang==="zh"?{avg:"平均互动率",med:"中位数",freq:"每周发帖",n:"样本帖子",type:"类型 · 平均互动率",per:"每条帖子互动率"}:{avg:"평균 참여율",med:"중앙값",freq:"주간 게시",n:"샘플 게시물",type:"유형별 평균 참여율",per:"게시물별 참여율"};
  $("#impOut").innerHTML=`<div class="g g3">
    <div class="in kpi"><div class="k">${L.avg}</div><div class="v">${avg.toFixed(2)}%</div><div class="d">${L.med} ${med.toFixed(2)}%</div></div>
    <div class="in kpi"><div class="k">${L.freq}</div><div class="v">${span?(posts.length/span*7).toFixed(1):"—"}</div><div class="d">&nbsp;</div></div>
    <div class="in kpi"><div class="k">${L.n}</div><div class="v">${posts.length}</div><div class="d">&nbsp;</div></div></div>
    <div style="font-weight:800;font-size:13px;margin-top:18px">${L.per}</div>
    <div class="vbars">${posts.map(p=>`<div class="c" data-tip="${p.date} · ${p.type}<br>❤ ${fmt(p.likes)} · 💬 ${fmt(p.com)}<br><b>${p.er.toFixed(2)}%</b>"><i style="height:${p.er/max*100}%"></i></div>`).join("")}</div>
    <div class="vl">${posts.map(p=>`<span>${p.date.slice(5)}</span>`).join("")}</div>
    <div style="font-weight:800;font-size:13px;margin-top:18px">${L.type}</div>
    ${Object.entries(byType).map(([k,v])=>{const m=v.reduce((a,b)=>a+b,0)/v.length;return `<div class="lb hl" style="grid-template-columns:110px 1fr 60px"><span>${k} (${v.length})</span><div class="t"><i style="width:${m/max*100}%"></i></div><span class="p">${m.toFixed(2)}%</span></div>`}).join("")}`;
  bindTips("#impOut .c");
}
function impEmpty(){$("#impOut").innerHTML=`<div class="empty"><b>${lang==="zh"?"还没有导入数据":"아직 입력된 데이터가 없어요"}</b>${t("impEmpty")}</div>`;}

function bindTips(sel){const tip=$("#tip");document.querySelectorAll(sel).forEach(el=>{
  el.onmousemove=e=>{tip.innerHTML=el.dataset.tip;tip.style.display="block";tip.style.left=(e.clientX+14)+"px";tip.style.top=(e.clientY+14)+"px";};
  el.onmouseleave=()=>tip.style.display="none";});}

function renderChips(){
  $("#pfChips").innerHTML=[["all",t("all")],["instagram","Instagram"],["facebook","Facebook"]].map(([k,l])=>`<button type="button" class="chip ${pfFilter===k?"on":""}" data-pf="${k}">${l}</button>`).join("");
  $("#pfChips").querySelectorAll(".chip").forEach(b=>b.onclick=()=>{pfFilter=b.dataset.pf;renderChips();});
  $("#chips").innerHTML=Object.entries(DB).filter(([k,v])=>(!v.isBench||k===BENCH.key)&&(pfFilter==="all"||v.platform===pfFilter)).map(([k,v])=>`<button type="button" class="chip ${k===current?"on":""}" data-k="${k}"><span class="pf ${v.platform==="instagram"?"ig":"fb"}">${v.platform==="instagram"?"IG":"FB"}</span>@${v.handle}${v.isBench?` · ${lang==="zh"?"对标":"비교"}`:""}</button>`).join("");
  $("#chips").querySelectorAll(".chip").forEach(b=>b.onclick=()=>{$("#url").value=DB[b.dataset.k].url;run(DB[b.dataset.k].url);});
}
function renderSources(){
  const s=[["Instagram @lotteworldbusan","https://www.instagram.com/lotteworldbusan/"],["Instagram @lottewaterpark","https://www.instagram.com/lottewaterpark/"],["Facebook /lotteworldbusan","https://www.facebook.com/lotteworldbusan"],["Facebook /lottewaterpark","https://www.facebook.com/lottewaterpark"],["Instagram @witheverland","https://www.instagram.com/witheverland/"],["KNN 2026.10.07","https://news.knn.co.kr/news/article/192959"],["Economist Korea 2026.10","https://economist.co.kr/article/view/ecn202610280030"],["Wikitree","https://www.wikitree.co.kr/articles/1169391"],["IG @happylotteworld","https://www.instagram.com/happylotteworld/"],["IG @gyeongjuworld_official","https://www.instagram.com/gyeongjuworld_official/"],["IG @skylinelugekorea","https://www.instagram.com/skylinelugekorea/"],["IG @busanxthesky","https://www.instagram.com/busanxthesky/"],["IG @universal_studios_japan","https://www.instagram.com/universal_studios_japan"],["X @TDR_PR","https://x.com/tdr_pr"],["X @USJ_Official","https://x.com/usj_official"],["TikTok @yomiuriland_com","https://www.tiktok.com/@yomiuriland_com"],["BeReal @yomiuriland","https://bere.al/yomiuriland"],["抖音 · 小红书 6건","https://v.douyin.com/dIDCy6rpa7Y/"]];
  $("#sources").innerHTML=`<li>${lang==="zh"?"公开主页数据（未登录状态）采集于 ":"공개 프로필 데이터(비로그인) 수집일 "}${SNAP} (KST)</li>`+s.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("");
}
function showPane(p){
  document.querySelectorAll(".pane").forEach(x=>x.classList.toggle("on",x.id==="p-"+p));
  document.querySelectorAll("#stabs button").forEach(b=>b.classList.toggle("on",b.dataset.p===p));
  document.querySelectorAll(".mi[data-go]").forEach(b=>b.classList.toggle("on",b.dataset.go===p||(p==="basic"&&b.dataset.go==="basic")));
}
function toast(m){const el=$("#toast");el.textContent=m;el.style.display="block";clearTimeout(el._t);el._t=setTimeout(()=>el.style.display="none",1600);}
function rerender(){applyI18n();renderOverview();renderSources();renderRefs();render();if($("#impOut .kpi"))runImport();else impEmpty();}

$("#form").onsubmit=e=>{e.preventDefault();run($("#url").value);};
document.querySelectorAll("#stabs button").forEach(b=>b.onclick=()=>showPane(b.dataset.p));
document.querySelectorAll(".mi[data-go]").forEach(b=>b.onclick=()=>{const g=b.dataset.go;
  if(g==="src"){$("#src").scrollIntoView({behavior:"smooth"});return;}
  showPane(g);$("#ptabs").scrollIntoView({behavior:"smooth",block:"start"});});
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem("snsLang2",lang)}catch(e){}rerender();});
$("#impRun").onclick=runImport;
$("#impClear").onclick=()=>{$("#impData").value="";impEmpty();};
$("#copyLink").onclick=async()=>{try{await navigator.clipboard.writeText(DB[current].url);toast(t("copied"));}catch(e){toast(DB[current].url);}};
try{const l=localStorage.getItem("snsLang2");if(l)lang=l;}catch(e){}
$("#url").value=DB[current].url;
rerender();
