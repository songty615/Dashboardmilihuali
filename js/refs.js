/* ================= Multi-platform benchmark references (collected 2026-11-21, public pages, logged-out) ================= */
Object.assign(DB,{
  "instagram:happylotteworld":{platform:"instagram",handle:"happylotteworld",name:"롯데월드 (서울)",bio:"올겨울, 롯데월드에 찾아온 쿠키-크리스마스🎄\n롯데월드X쿠키런 Sweet Winter Adventure ❄26.11.21~27.3.1❄",followers:417000,following:10,posts:2881,lastPost:null,lastReact:null,url:"https://www.instagram.com/happylotteworld/",isBench:true},
  "instagram:gyeongjuworld_official":{platform:"instagram",handle:"gyeongjuworld_official",name:"경주월드 (Gyeongju World)",bio:"#경주월드 #캘리포니아비치 #스노우파크 공식 페이지\n꿈, 사랑, 행복의 경주월드 🧡",followers:40000,following:17,posts:3775,lastPost:null,lastReact:null,url:"https://www.instagram.com/gyeongjuworld_official/",isBench:true},
  "instagram:skylinelugekorea":{platform:"instagram",handle:"skylinelugekorea",name:"Skyline Luge Korea (통영·부산)",bio:"국내 최초 뉴질랜드 대표 액티비티 루지!\n티켓 예약 및 문의하기 👇🏻",followers:18000,following:6,posts:317,lastPost:null,lastReact:null,url:"https://www.instagram.com/skylinelugekorea/",isBench:true},
  "instagram:busanxthesky":{platform:"instagram",handle:"busanxthesky",name:"부산엑스더스카이 전망대 100F",bio:"부산 가장 높은 곳에서 보내는 하루,\n하늘과 가장 가까운 시간🌤",followers:11000,following:4,posts:445,lastPost:null,lastReact:null,url:"https://www.instagram.com/busanxthesky/",isBench:true},
  "instagram:universal_studios_japan":{platform:"instagram",handle:"universal_studios_japan",name:"ユニバーサル・スタジオ・ジャパン USJ",bio:"ユニバーサル・スタジオ・ジャパン公式アカウント✨\nパークで撮った写真は #USJ を付けて投稿してね！",followers:1000000,following:4,posts:1322,lastPost:null,lastReact:null,url:"https://www.instagram.com/universal_studios_japan/",isBench:true}
});
Object.assign(DIAG,{
  "instagram:happylotteworld":[["good",{ko:"같은 롯데월드 브랜드의 서울 계정: 팔로워 41.7만(부산의 약 7배), 게시물 2,881건.",zh:"同品牌首尔乐天世界：41.7 万粉丝（约为釜山的 7 倍），2,881 条帖子。"}],["op",{ko:"11/21부터 쿠키런 겨울 IP 협업 시작 — 부산은 메이플스토리 종료(11/22) 직후 공백. 서울 IP를 부산으로 연계하는 교차 운영 여지.",zh:"11/21 起首尔开启 Cookie Run 冬季联名，而釜山枫之谷联名 11/22 结束、出现空窗——可考虑跨园区 IP 联动。"}]],
  "instagram:gyeongjuworld_official":[["good",{ko:"팔로워 4만, 게시물 3,775건 — 규모는 비슷하지만 업로드량은 부산 롯데월드의 약 4배.",zh:"4 万粉丝、3,775 条帖子——规模相近，但发帖量约为釜山乐天世界的 4 倍。"}],["good",{ko:"10/21 ‘롤러코스터 TOP5’ 게시물: 좋아요 183, 댓글 9 (팔로워 대비 약 0.48%). ‘국내 최다 롤러코스터’처럼 한 줄 포지셔닝이 명확.",zh:"10/21「过山车 TOP5」帖子：183 赞、9 评论（约占粉丝 0.48%）。「韩国过山车最多」的一句话定位非常清晰。"}]],
  "instagram:skylinelugekorea":[["good",{ko:"부산 오시리아 인근 경쟁 액티비티. 팔로워 1.8만, 게시물 317건으로 적은 업로드로 운영.",zh:"奥西利亚附近的竞争型体验项目。1.8 万粉丝、317 条帖子，发帖量少。"}],["op",{ko:"중국 더우인 ‘부산 패스’ 브이로그에 루지·캡슐열차·롯데월드가 함께 등장 — 경쟁이자 동선 파트너.",zh:"抖音「釜山 Pass」vlog 中 luge、胶囊小火车与乐天世界同框出现——既是竞品也是动线伙伴。"}]],
  "instagram:busanxthesky":[["good",{ko:"부산 관광 시설 중 소형 계정: 팔로워 1.1만, 게시물 445건.",zh:"釜山观光设施中的小型账号：1.1 万粉丝、445 条帖子。"}]],
  "instagram:universal_studios_japan":[["good",{ko:"일본 대표 테마파크 IG: 팔로워 100만, 게시물 1,322건. 프로필에서 #USJ 해시태그 UGC 참여를 직접 유도.",zh:"日本头部乐园 IG：100 万粉丝、1,322 条帖子。主页直接引导用户用 #USJ 发布 UGC。"}]]
});

const CTRY={kr:{ko:"🇰🇷 한국",zh:"🇰🇷 韩国"},cn:{ko:"🇨🇳 중국",zh:"🇨🇳 中国"},jp:{ko:"🇯🇵 일본",zh:"🇯🇵 日本"}};
const PF={instagram:["IG","#d62976"],facebook:["FB","#1877f2"],x:["X","#111"],tiktok:["TikTok","#111"],bereal:["BeReal","#111"],douyin:["抖音","#161823"],xhs:["小红书","#ff2442"]};
const pfBadge=p=>`<span class="pf" style="background:${PF[p][1]}">${PF[p][0]}</span>`;

/* account-level references. eng = avg interactions/post on recent posts shown on the public page */
const REF_ACC=[
 {c:"kr",p:"instagram",h:"lotteworldbusan",n:{ko:"롯데월드 부산 (분석 대상)",zh:"釜山乐天世界（分析对象）"},f:60000,posts:905,self:true,u:"https://www.instagram.com/lotteworldbusan/"},
 {c:"kr",p:"instagram",h:"witheverland",n:{ko:"에버랜드",zh:"爱宝乐园 Everland"},f:908000,posts:5988,u:"https://www.instagram.com/witheverland"},
 {c:"kr",p:"instagram",h:"happylotteworld",n:{ko:"롯데월드 (서울)",zh:"首尔乐天世界"},f:417000,posts:2881,u:"https://www.instagram.com/happylotteworld/"},
 {c:"kr",p:"instagram",h:"gyeongjuworld_official",n:{ko:"경주월드",zh:"庆州世界"},f:40000,posts:3775,eng:{ko:"샘플 1건 192 반응 (0.48%)",zh:"样本 1 条 192 互动（0.48%）"},er:0.48,u:"https://www.instagram.com/p/DeyZB5hIlO5/"},
 {c:"kr",p:"instagram",h:"skylinelugekorea",n:{ko:"스카이라인 루지",zh:"Skyline Luge 韩国"},f:18000,posts:317,u:"https://www.instagram.com/skylinelugekorea/"},
 {c:"kr",p:"instagram",h:"busanxthesky",n:{ko:"부산엑스더스카이",zh:"釜山 X the Sky"},f:11000,posts:445,u:"https://www.instagram.com/busanxthesky/"},
 {c:"jp",p:"x",h:"TDR_PR",n:{ko:"도쿄 디즈니 리조트 PR",zh:"东京迪士尼度假区 PR"},f:3566000,posts:7475,eng:{ko:"최근 5건 평균 좋아요 8,778 · 리포스트 1,188 · 조회 30.2만",zh:"近 5 条平均 8,778 赞 · 1,188 转发 · 30.2 万浏览"},er:0.28,u:"https://x.com/tdr_pr"},
 {c:"jp",p:"x",h:"USJ_Official",n:{ko:"유니버설 스튜디오 재팬",zh:"日本环球影城"},f:2219000,posts:173000,eng:{ko:"최근 5건 평균 좋아요 1,679 · 리포스트 384 · 조회 10.2만",zh:"近 5 条平均 1,679 赞 · 384 转发 · 10.2 万浏览"},er:0.094,u:"https://x.com/usj_official"},
 {c:"jp",p:"instagram",h:"universal_studios_japan",n:{ko:"유니버설 스튜디오 재팬",zh:"日本环球影城"},f:1000000,posts:1322,u:"https://www.instagram.com/universal_studios_japan"},
 {c:"jp",p:"tiktok",h:"yomiuriland_com",n:{ko:"요미우리 랜드",zh:"读卖乐园"},f:39300,posts:null,eng:{ko:"누적 좋아요 180만 · 최근 16개 영상 조회 중앙값 1.9만 (최고 69.4만)",zh:"累计获赞 180 万 · 近 16 条视频播放中位数 1.9 万（最高 69.4 万）"},u:"https://www.tiktok.com/@yomiuriland_com"},
 {c:"jp",p:"bereal",h:"yomiuriland",n:{ko:"요미우리 랜드",zh:"读卖乐园"},f:6434,posts:172,eng:{ko:"2025년 개설 후 BeReal 172건 — Z세대 신규 채널 실험",zh:"2025 年开设至今 172 条 BeReal——面向 Z 世代的新渠道试水"},u:"https://bere.al/yomiuriland"},
];
/* content-level references (China) */
const REF_POST=[
 {p:"douyin",kind:"ugc",t:{ko:"부산 롯데월드 불꽃놀이 후기",zh:"釜山乐天乐园的烟花竟然这么美！"},who:"我是小鲸鱼",cf:1922,d:"2026-09-13",l:9582,cm:273,sv:570,sh:3710,park:"busan",u:"https://v.douyin.com/dIDCy6rpa7Y/"},
 {p:"douyin",kind:"ugc",t:{ko:"부산 놀이공원 이미지 노트 (이미지 14장)",zh:"🏰釜山游乐园我不会放过你的…（图文 14 张）"},who:"Yeomun",cf:10000,d:"2025-09-11",l:2457,cm:202,sv:485,sh:1413,park:"busan",u:"https://v.douyin.com/hKqutzqRAzU/"},
 {p:"douyin",kind:"ugc",t:{ko:"16시 입장, 8개 어트랙션 공략 — 롯데월드 이용 가이드",zh:"16 点入园怒刷 8 个项目——乐天世界怎么玩"},who:"阿福嘉德罗",cf:87,d:"2026-08-07",l:1837,cm:117,sv:1458,sh:1234,park:"lw",u:"https://v.douyin.com/PhUlFoDcYRs/"},
 {p:"douyin",kind:"ugc",t:{ko:"부산 패스 24시간 여행 Day2 (루지·캡슐열차·롯데월드)",zh:"釜山 Pass 卡 24 小时攻略 Day2（luge·胶囊小火车·乐天世界）"},who:"长卿子",cf:61000,d:"2025-07-01",l:523,cm:34,sv:369,sh:347,park:"busan",u:"https://v.douyin.com/BSoYF1jpBHc/"},
 {p:"douyin",kind:"ugc",t:{ko:"롯데월드 하루 교복 체험",zh:"韩国乐天世界一日女高体验卡"},who:"悲伤的小菜",cf:778000,d:"2026-04-28",l:13000,cm:406,sv:2009,sh:2900,park:"lw",u:"https://v.douyin.com/_tXPMB4obL0/"},
 {p:"xhs",kind:"official",t:{ko:"팡터(方特) 공식: 가을방학 이벤트 안내",zh:"方特官方：拒绝人挤人！来方特才是秋假正确打开方式"},who:"方特主题乐园",cf:null,d:"2026-11-17",l:10,cm:2,sv:null,sh:null,park:"other",u:"https://www.rednote.com/discovery/item/6afc029a000000002a00d586"},
];
const REF_INS=[
 ["op",{ko:"중국 소규모 크리에이터가 만든 롯데월드 부산 콘텐츠가 이미 터지고 있음: 팔로워 1,922명 계정의 불꽃놀이 영상이 좋아요 9,582·공유 3,710 (팔로워의 약 5배 반응). 수요는 있는데 공식 채널이 없음.",zh:"中国小博主自发产出的釜山乐天世界内容已经爆了：1,922 粉账号的烟花视频获 9,582 赞、3,710 分享（约为其粉丝数 5 倍）。需求存在，但官方没有接住。"}],
 ["op",{ko:"‘공략형’ 콘텐츠는 저장률이 높음: 팔로워 87명 계정의 롯데월드 공략 영상이 저장 1,458회 (좋아요의 79%). 방문 계획 단계 유저 → 예약 전환과 직결.",zh:"「攻略型」内容收藏率极高：87 粉账号的乐天世界攻略获 1,458 收藏（为点赞的 79%）。这类用户处于出行规划期，直接关联购票转化。"}],
 ["warn",{ko:"공식 계정 ≠ 성과: 팡터(方特) 공식 小红书 노트는 좋아요 10·댓글 2. 중국에서는 공식 계정보다 KOC·UGC 시딩이 효율적.",zh:"官方号 ≠ 效果：方特官方小红书笔记仅 10 赞、2 评论。在中国，KOC/UGC 种草比官方号更有效。"}],
 ["good",{ko:"일본은 X가 핵심 채널: TDR 356.6만, USJ 221.9만 팔로워. USJ는 1.9만 계정을 팔로잉하며 적극 소통형으로 운영.",zh:"日本以 X 为核心渠道：TDR 356.6 万、USJ 221.9 万关注者。USJ 关注了 1.9 万个账号，采取积极互动的运营方式。"}],
 ["good",{ko:"요미우리 랜드는 TikTok(3.9만)·BeReal(6,434)까지 운영 — 팔로워보다 영상 조회가 커서 (중앙값 1.9만, 최고 69.4만) 숏폼 알고리즘으로 도달 확장.",zh:"读卖乐园连 TikTok（3.9 万）和 BeReal（6,434）都在运营——播放量远超粉丝数（中位数 1.9 万，最高 69.4 万），依靠短视频算法扩大触达。"}],
 ["op",{ko:"제안: 롯데월드 부산 = 中 抖音·小红书 KOC 시딩 + 日 X/TikTok 숏폼 + 韓 IG 릴스·UGC 해시태그 캠페인의 3국 채널 믹스.",zh:"提案：釜山乐天世界 = 中国抖音·小红书 KOC 种草 + 日本 X/TikTok 短视频 + 韩国 IG Reels·UGC 话题活动 的三国渠道组合。"}],
];
const T3={
 ko:{mRefs:"멀티 플랫폼 벤치마크",t5:"벤치마크",secRefs:"멀티 플랫폼 벤치마크",refsSub:"한국 · 중국 · 일본 / IG · X · TikTok · BeReal · 抖音 · 小红书",
   rK1:"수집 레퍼런스",rK2:"플랫폼",rK3:"국가",rK1d:"계정 10 · 콘텐츠 6",rK2d:"IG · X · TikTok · BeReal · 抖音 · 小红书",rK3d:"한국 · 중국 · 일본",
   accTitle:"계정 벤치마크",accSub:"공개 프로필 기준 · 막대는 로그 스케일",thAcc:"계정",thC:"국가",thPf:"플랫폼",thFol:"팔로워",thPosts:"게시물",thVs:"부산 대비",thEng:"최근 반응",
   postTitle:"중국 콘텐츠 레퍼런스",postSub:"抖音 · 小红书 게시물 단위 · 공개 페이지 기준",thPost:"콘텐츠",thWho:"크리에이터 (팔로워)",thL:"좋아요",thCm:"댓글",thSv:"저장",thSh:"공유",thRatio:"팔로워 대비 좋아요",
   insTitle:"벤치마크 인사이트 → 롯데월드 부산 시사점",ugc:"UGC",offTag:"공식",parkBusan:"부산 롯데월드",parkLw:"롯데월드",fAll:"전체",refNote:"수치는 2026-11-21 비로그인 공개 페이지 기준이며, 게시물 반응은 페이지에 표시된 최근 게시물에서 계산했습니다. 抖音 크리에이터 팔로워 ‘1.0万’ 등은 표시값 그대로 반영.",
   refFound:"벤치마크 탭에서 해당 계정을 표시했어요."},
 zh:{mRefs:"多平台对标",t5:"对标",secRefs:"多平台对标",refsSub:"韩国 · 中国 · 日本 / IG · X · TikTok · BeReal · 抖音 · 小红书",
   rK1:"收集样本",rK2:"平台",rK3:"国家",rK1d:"账号 10 · 内容 6",rK2d:"IG · X · TikTok · BeReal · 抖音 · 小红书",rK3d:"韩国 · 中国 · 日本",
   accTitle:"账号对标",accSub:"基于公开主页 · 条形为对数刻度",thAcc:"账号",thC:"国家",thPf:"平台",thFol:"粉丝",thPosts:"帖子",thVs:"相对釜山",thEng:"近期互动",
   postTitle:"中国内容样本",postSub:"抖音 · 小红书 单条内容 · 基于公开页面",thPost:"内容",thWho:"博主（粉丝）",thL:"点赞",thCm:"评论",thSv:"收藏",thSh:"分享",thRatio:"点赞 / 粉丝",
   insTitle:"对标洞察 → 对釜山乐天世界的启示",ugc:"UGC",offTag:"官方",parkBusan:"釜山乐天世界",parkLw:"乐天世界",fAll:"全部",refNote:"数据为 2026-11-21 未登录状态下的公开页面数据，帖子互动按页面显示的近期帖子计算。抖音博主粉丝「1.0万」等按页面显示值录入。",
   refFound:"已在对标页标出该账号。"}
};
Object.keys(T3).forEach(l=>Object.assign(T[l],T3[l]));
let refC="all";
function renderRefs(hl){
  const L=lang;
  $("#refKpis").innerHTML=[[t("rK1"),REF_ACC.length-1+REF_POST.length,t("rK1d")],[t("rK2"),6,t("rK2d")],[t("rK3"),3,t("rK3d")]]
    .map(([k,v,d])=>`<div class="in kpi"><div class="k">${k}</div><div class="v">${v}</div><div class="d">${d}</div></div>`).join("");
  $("#refChips").innerHTML=[["all",t("fAll")],["kr",CTRY.kr[L]],["cn",CTRY.cn[L]],["jp",CTRY.jp[L]]].map(([k,l])=>`<button type="button" class="chip ${refC===k?"on":""}" data-c="${k}">${l}</button>`).join("");
  $("#refChips").querySelectorAll(".chip").forEach(b=>b.onclick=()=>{refC=b.dataset.c;renderRefs();});
  const base=60000, maxLog=Math.log10(Math.max(...REF_ACC.map(a=>a.f)));
  const acc=REF_ACC.filter(a=>refC==="all"||a.c===refC||a.self).sort((a,b)=>b.f-a.f);
  $("#accWrap").style.display=refC==="cn"?"none":"";
  $("#accTable").innerHTML=`<thead><tr><th>${t("thAcc")}</th><th>${t("thC")}</th><th style="min-width:230px">${t("thFol")}</th><th>${t("thPosts")}</th><th>${t("thVs")}</th><th>${t("thEng")}</th></tr></thead><tbody>`+
   acc.map(a=>{const w=Math.log10(a.f)/maxLog*100, vs=a.f/base;
    return `<tr id="ref-${a.p}-${a.h.toLowerCase()}" style="${a.self?"background:#fffafa":""}${hl===`${a.p}:${a.h.toLowerCase()}`?";outline:2px solid var(--red);outline-offset:-2px":""}"><td><div class="who"><div><b>${pfBadge(a.p)} <a href="${a.u}" target="_blank" rel="noopener" style="text-decoration:none">@${a.h}</a></b><small>${a.n[L]}</small></div></div></td>
    <td class="sm" style="white-space:nowrap">${CTRY[a.c][L]}</td>
    <td><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;height:6px;background:var(--track);border-radius:3px"><i style="display:block;height:100%;width:${w}%;border-radius:3px;background:${a.self?"var(--red)":"var(--gray)"}"></i></div><b style="min-width:62px;text-align:right">${short(a.f)}</b></div></td>
    <td>${a.posts==null?"—":fmt(a.posts)}</td>
    <td>${a.self?`<span class="st na">${L==="zh"?"基准":"기준"}</span>`:`<b style="color:${vs>=1?"var(--ink)":"var(--good)"}">×${vs>=10?vs.toFixed(0):vs.toFixed(1)}</b>`}</td>
    <td class="sm" style="max-width:280px">${a.eng?a.eng[L]:"—"}</td></tr>`;}).join("")+"</tbody>";
  const posts=REF_POST.filter(()=>refC==="all"||refC==="cn");
  $("#postWrap").style.display=posts.length?"":"none";
  const maxR=Math.max(...REF_POST.filter(p=>p.cf).map(p=>Math.log10(1+p.l/p.cf*100)));
  $("#postTable").innerHTML=`<thead><tr><th>${t("thPost")}</th><th>${t("thWho")}</th><th>${t("thL")}</th><th>${t("thCm")}</th><th>${t("thSv")}</th><th>${t("thSh")}</th><th style="min-width:170px">${t("thRatio")}</th></tr></thead><tbody>`+
   posts.map(p=>{const r=p.cf?p.l/p.cf:null;
    return `<tr id="ref-${p.u}"${hl===p.u?' style="outline:2px solid var(--red);outline-offset:-2px"':""}><td style="max-width:330px"><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:3px">${pfBadge(p.p)}<span class="tagg ${p.kind==="official"?"":"ok"}">${p.kind==="official"?t("offTag"):t("ugc")}</span>${p.park==="busan"?`<span class="tagg" style="background:var(--red-soft);color:var(--red)">${t("parkBusan")}</span>`:p.park==="lw"?`<span class="tagg">${t("parkLw")}</span>`:""}</div>
      <a href="${p.u}" target="_blank" rel="noopener" style="text-decoration:none;font-weight:700">${p.t[L]}</a><div class="sm">${p.d.replaceAll("-",".")}</div></td>
    <td><b>${p.who}</b><div class="sm">${p.cf==null?(L==="zh"?"官方账号":"공식 계정"):fmt(p.cf)}</div></td>
    <td><b>${fmt(p.l)}</b></td><td>${fmt(p.cm)}</td><td>${fmt(p.sv)}</td><td>${fmt(p.sh)}</td>
    <td>${r==null?"—":`<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;height:6px;background:var(--track);border-radius:3px"><i style="display:block;height:100%;width:${Math.log10(1+r*100)/maxR*100}%;background:${r>=1?"var(--red)":"var(--gray)"};border-radius:3px"></i></div><b style="min-width:52px;text-align:right">${r>=1?"×"+r.toFixed(1):(r*100).toFixed(r<0.01?2:1)+"%"}</b></div>`}</td></tr>`;}).join("")+"</tbody>";
  $("#refIns").innerHTML=REF_INS.map(([c,tx])=>`<li><span class="tg ${c}">${tagLabel(c)}</span><span>${tx[L]}</span></li>`).join("");
}
function matchRef(u){
  u=(u||"").trim(); let m;
  if((m=u.match(/x\.com\/([\w]+)/i))||(m=u.match(/twitter\.com\/([\w]+)/i))) return "x:"+m[1].toLowerCase();
  if(m=u.match(/tiktok\.com\/@([\w.]+)/i)) return "tiktok:"+m[1].toLowerCase();
  if(m=u.match(/bere\.al\/([\w.]+)/i)) return "bereal:"+m[1].toLowerCase();
  const post=REF_POST.find(p=>u.includes(p.u.replace(/\/$/,""))||(p.p==="xhs"&&/rednote|xiaohongshu|xhslink/.test(u)&&u.includes("6afc029a000000002a00d586")));
  if(post) return post.u;
  if(/douyin\.com|rednote|xiaohongshu|xhslink/.test(u)) return "unknown-cn";
  return null;
}
