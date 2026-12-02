/* 账号快照数据 + 中韩文案 · 수집일 2026-11-21 */
const SNAP = "2026-11-21";
const BENCH = {key:"instagram:witheverland", name:"Everland (@witheverland)", followers:908000, posts:5988};

/* ---------- verified public snapshot (collected 2026-11-21 from public profile pages, logged-out) ---------- */
const DB = {
  "instagram:lotteworldbusan":{
    platform:"instagram", handle:"lotteworldbusan", name:"롯데월드 부산 공식 인스타그램",
    bio:"🍁 메이플스토리 in 롯데월드 부산 🍄 2026.8.29 ~ 11.22\n🎆 11월 매주 토요일 불꽃놀이 with GLorryLights",
    followers:60000, following:6, posts:905, since:"2022-03", lastPost:null, lastReact:null,
    url:"https://www.instagram.com/lotteworldbusan/"
  },
  "instagram:lottewaterpark":{
    platform:"instagram", handle:"lottewaterpark", name:"롯데워터파크 공식 인스타그램",
    bio:"🌊 신나는 물의 세계 #롯데워터파크\n🛟 실내워터파크 주말/공휴일 운영 10시~17시",
    followers:44000, following:22, posts:815, since:null, lastPost:null, lastReact:null,
    url:"https://www.instagram.com/lottewaterpark/"
  },
  "facebook:lotteworldbusan":{
    platform:"facebook", handle:"lotteworldbusan", name:"롯데월드 어드벤처 부산",
    bio:"롯데월드 어드벤처 부산 공식 페이스북\n꿈이 현실이 되는 마법의 순간🎠",
    followers:1285, following:0, posts:null, since:null, lastPost:"2026-11-13", lastReact:1,
    url:"https://www.facebook.com/lotteworldbusan"
  },
  "facebook:lottewaterpark":{
    platform:"facebook", handle:"lottewaterpark", name:"롯데워터파크",
    bio:"롯데워터파크 공식 페이스북\n신나는 물의 세계, 롯데워터파크 입니다!",
    followers:170000, following:4, posts:null, since:null, lastPost:"2026-08-21", lastReact:2, lastShare:1,
    url:"https://www.facebook.com/lottewaterpark"
  },
  "instagram:witheverland":{
    platform:"instagram", handle:"witheverland", name:"에버랜드(withEverland)",
    bio:"Blood City Zero : Hell Gate에서 살아남기☠️", followers:908000, following:93, posts:5988, since:null, lastPost:null, lastReact:null,
    url:"https://www.instagram.com/witheverland/", isBench:true
  }
};

/* ---------- i18n ---------- */
const T = {
 zh:{
  tagline:"账号诊断", heroTitle:"输入账号链接，一键诊断 SNS 运营现状",
  heroSub:"支持 Instagram / Facebook 公开主页。自动识别平台，输出账号概况、健康分、问题诊断与竞品对标。",
  analyze:"开始分析", quick:"快速体验：",
  secProfile:"账号概况", secScore:"账号健康分", scoreSub:"0–100，仅基于可验证数据计算",
  secDiag:"诊断结论", secBench:"竞品对标 · 粉丝规模", benchSub:"同类型主题乐园官方账号",
  lgTarget:"当前账号", lgBench:"对标账号",
  secOverview:"整体现状 · 乐天世界釜山 SNS 矩阵", overviewSub:"4 个官方渠道合并视图（点击“查看分析”可单独分析）",
  tableNote:"“—” 表示该指标需登录或接入官方 API 才能获取；本页不对缺失数据做估算。",
  secKey:"核心发现", secBiz:"经营背景（媒体报道）",
  secImport:"帖子级数据分析", importSub:"互动率 · 内容类型 · 发帖节奏",
  importHow:"Instagram 帖子点赞/评论需登录可见。将最近帖子数据按行粘贴（日期,点赞,评论,类型），即可计算互动率与内容表现。类型可填 reel / photo / carousel。",
  followers:"粉丝数", impRun:"计算", impClear:"清空", impEmpty:"粘贴数据后点击“计算”，这里会显示互动率、各类型表现和每条帖子的柱状图。",
  srcTitle:"数据来源", method:"健康分方法：规模（相对 100 万粉丝的对数刻度）、活跃度（距最近一次发帖天数）、互动率（最近帖子互动数 ÷ 粉丝数，1% 为满分）、关系经营（关注数/互动意愿）。无法验证的维度标记为“待接入”，不计入总分。",
  steps:["识别平台与账号","读取公开主页数据","计算健康分","生成诊断与对标"], loading:"正在分析",
  notFound:"该账号尚未收录在本次快照中。正式版将通过官方 API（Instagram Graph API / Meta Pages API）实时抓取；目前可在下方“帖子级数据分析”手动导入数据。",
  badUrl:"请输入 Instagram 或 Facebook 主页链接，例如 https://www.instagram.com/lotteworldbusan",
  kFollowers:"粉丝", kPosts:"帖子总数", kFollowing:"关注", kLast:"最近更新", kER:"最近帖子互动率",
  pending:"待接入", needLogin:"需登录/API", days:"天前", perMonth:"条/月（开业至今）",
  verified:"已验证 · 公开数据", snapAt:"数据快照：", since:"开设于",
  dScale:"规模", dActive:"活跃度", dEng:"互动率", dRel:"关系经营",
  grade:{A:"优秀",B:"良好",C:"待提升",D:"需立即整改"},
  thCh:"渠道", thF:"粉丝", thP:"帖子", thL:"最近更新", thE:"最近互动", thS:"状态",
  stGood:"正常", stWarn:"偏弱", stBad:"停滞", stNa:"待核实",
  ovTotal:"矩阵总粉丝", ovActive:"近 30 天有更新的渠道", ovGap:"与 Everland IG 粉丝差距",
  ovTotalD:"4 个官方渠道合计（未去重）", ovActiveD:"可验证的渠道中", ovGapD:"乐天世界釜山 IG vs Everland IG",
 },
 ko:{
  tagline:"계정 진단", heroTitle:"계정 링크만 입력하면, SNS 운영 현황을 바로 진단",
  heroSub:"Instagram / Facebook 공개 계정 지원. 플랫폼 자동 인식 후 계정 개요, 건강 점수, 문제 진단, 경쟁사 비교를 제공합니다.",
  analyze:"분석하기", quick:"바로 보기:",
  secProfile:"계정 개요", secScore:"계정 건강 점수", scoreSub:"0–100, 검증 가능한 데이터만 반영",
  secDiag:"진단 결과", secBench:"경쟁사 비교 · 팔로워 규모", benchSub:"테마파크 공식 계정 기준",
  lgTarget:"분석 계정", lgBench:"비교 계정",
  secOverview:"종합 현황 · 롯데월드 부산 SNS 채널", overviewSub:"공식 채널 4개 통합 보기 (‘분석 보기’로 개별 분석)",
  tableNote:"“—”는 로그인 또는 공식 API 연동이 필요한 지표입니다. 본 페이지는 누락 데이터를 추정하지 않습니다.",
  secKey:"핵심 발견", secBiz:"사업 배경 (언론 보도)",
  secImport:"게시물 단위 분석", importSub:"참여율 · 콘텐츠 유형 · 업로드 주기",
  importHow:"Instagram 게시물의 좋아요/댓글은 로그인 후 확인 가능합니다. 최근 게시물 데이터를 한 줄씩 붙여넣으면(날짜,좋아요,댓글,유형) 참여율과 콘텐츠 성과를 계산합니다. 유형: reel / photo / carousel.",
  followers:"팔로워 수", impRun:"계산", impClear:"지우기", impEmpty:"데이터를 붙여넣고 ‘계산’을 누르면 참여율, 유형별 성과, 게시물별 차트가 표시됩니다.",
  srcTitle:"데이터 출처", method:"건강 점수 산식: 규모(100만 팔로워 기준 로그 스케일), 활성도(마지막 게시물 이후 경과일), 참여율(최근 게시물 반응 수 ÷ 팔로워, 1% = 만점), 관계 관리(팔로잉/소통 의지). 검증할 수 없는 항목은 ‘연동 필요’로 표시하고 총점에서 제외합니다.",
  steps:["플랫폼·계정 인식","공개 프로필 데이터 수집","건강 점수 계산","진단 및 비교 생성"], loading:"분석 중",
  notFound:"이 계정은 이번 스냅샷에 포함되어 있지 않습니다. 정식 버전은 공식 API(Instagram Graph API / Meta Pages API)로 실시간 수집하며, 현재는 아래 ‘게시물 단위 분석’에서 직접 데이터를 입력할 수 있습니다.",
  badUrl:"Instagram 또는 Facebook 계정 링크를 입력하세요. 예: https://www.instagram.com/lotteworldbusan",
  kFollowers:"팔로워", kPosts:"총 게시물", kFollowing:"팔로잉", kLast:"최근 업데이트", kER:"최근 게시물 참여율",
  pending:"연동 필요", needLogin:"로그인/API 필요", days:"일 전", perMonth:"건/월 (개장 이후)",
  verified:"검증됨 · 공개 데이터", snapAt:"데이터 기준일: ", since:"개설",
  dScale:"규모", dActive:"활성도", dEng:"참여율", dRel:"관계 관리",
  grade:{A:"우수",B:"양호",C:"개선 필요",D:"즉시 개선 필요"},
  thCh:"채널", thF:"팔로워", thP:"게시물", thL:"최근 업데이트", thE:"최근 반응", thS:"상태",
  stGood:"정상", stWarn:"약함", stBad:"정체", stNa:"확인 필요",
  ovTotal:"채널 합계 팔로워", ovActive:"최근 30일 업데이트 채널", ovGap:"에버랜드 IG 대비 격차",
  ovTotalD:"공식 채널 4개 합계 (중복 미제거)", ovActiveD:"검증 가능한 채널 중", ovGapD:"롯데월드 부산 IG vs 에버랜드 IG",
 }
};

/* diagnosis per account (bilingual) */
const DIAG = {
 "instagram:lotteworldbusan":[
  ["good",{zh:"主力渠道：6 万粉丝、905 条帖子，按 2022 年开业计算约每月 16 条，更新量本身不低。",ko:"핵심 채널: 팔로워 6만, 게시물 905건. 2022년 개장 기준 월 약 16건으로 업로드 양 자체는 적지 않음."}],
  ["bad",{zh:"规模差距大：粉丝仅为 Everland 官方 IG（90.8 万）的约 6.6%，帖子数约为其 15%。",ko:"규모 격차: 팔로워가 에버랜드 공식 IG(90.8만)의 약 6.6%, 게시물 수는 약 15% 수준."}],
  ["warn",{zh:"只关注 6 个账号，几乎没有与 KOL、合作品牌、游客 UGC 的互关/互动，社区经营偏弱。",ko:"팔로잉 6개로 인플루언서·제휴 브랜드·방문객 UGC와의 교류가 거의 없어 커뮤니티 운영이 약함."}],
  ["warn",{zh:"简介以活动通知为主（枫之谷联名至 11/22、周六烟花），缺少“为什么来釜山乐天世界”的长期定位。",ko:"프로필이 이벤트 공지 위주(메이플스토리 ~11/22, 토요일 불꽃놀이)로, ‘왜 롯데월드 부산인가’에 대한 장기 포지셔닝이 부족."}],
  ["op",{zh:"机会：联名 IP 结束后的 11 月底–12 月为空窗期，可提前布局冬季/圣诞内容与短视频（Reels）。",ko:"기회: IP 협업 종료 후 11월 말~12월 공백기를 겨울·크리스마스 콘텐츠와 릴스로 선점 가능."}],
 ],
 "instagram:lottewaterpark":[
  ["good",{zh:"4.4 万粉丝、815 条帖子，有一定内容积累。",ko:"팔로워 4.4만, 게시물 815건으로 일정한 콘텐츠 자산 보유."}],
  ["warn",{zh:"室内水乐园仅周末/节假日营业（简介显示），淡季内容需求和曝光会自然下降。",ko:"실내 워터파크가 주말/공휴일에만 운영(프로필 기준)되어 비수기 콘텐츠·노출이 자연 감소."}],
  ["warn",{zh:"该账号对应金海乐天水上乐园，与釜山乐天世界的联动（套票、交叉导流）在主页上看不到。",ko:"김해 롯데워터파크 계정으로, 롯데월드 부산과의 연계(패키지·상호 유입)가 프로필에서 보이지 않음."}],
  ["op",{zh:"机会：冬季室内温水/桑拿场景内容 + 与乐天世界釜山的“一日双园”路线内容。",ko:"기회: 겨울 실내 온수 콘텐츠 + 롯데월드 부산과 ‘하루 두 곳’ 코스 콘텐츠."}],
 ],
 "facebook:lotteworldbusan":[
  ["bad",{zh:"粉丝仅 1,285，最近一条帖子（11/13）仅 1 个心情回应，渠道实际触达几乎为零。",ko:"팔로워 1,285명, 최근 게시물(11/13) 반응 1개로 실질 도달이 거의 없음."}],
  ["warn",{zh:"仍在更新（近 30 天内有帖），但内容与 IG 基本同步搬运，没有针对 FB 用户（家长、海外游客）的差异化。",ko:"업데이트는 진행 중(최근 30일 내 게시)이나 IG 콘텐츠를 그대로 옮기는 수준으로, FB 이용자(부모층·해외 관광객) 맞춤 차별화 부족."}],
  ["op",{zh:"建议：转为广告投放与海外游客（日本/台湾/东南亚）专用渠道，或与乐天世界总账号整合。",ko:"제안: 광고 집행·해외 관광객(일본/대만/동남아) 전용 채널로 전환하거나 롯데월드 통합 계정과 일원화."}],
 ],
 "facebook:lottewaterpark":[
  ["bad",{zh:"17 万粉丝的大资产处于停滞：最近一条帖子为 8/21，已约 3 个月未更新。",ko:"팔로워 17만의 큰 자산이 정체: 마지막 게시물 8/21, 약 3개월간 미업데이트."}],
  ["bad",{zh:"最近一条帖子仅 2 个心情、1 次分享，互动率约 0.001%，粉丝大多已不活跃。",ko:"최근 게시물 반응 2개, 공유 1회로 참여율 약 0.001% — 팔로워 대부분이 비활성 상태."}],
  ["op",{zh:"机会：粉丝基数是矩阵中最大的，激活成本低于重新拉新——可用于冬季室内水乐园 + 乐天世界釜山联票推广。",ko:"기회: 채널 중 팔로워 기반이 가장 커, 신규 확보보다 재활성화 비용이 낮음 — 겨울 실내 워터파크 + 롯데월드 부산 결합권 홍보에 활용."}],
 ],
 "instagram:witheverland":[
  ["good",{zh:"对标账号：90.8 万粉丝、5,988 条帖子，以世界观叙事和员工日常等“软内容”带动增长。",ko:"벤치마크 계정: 팔로워 90.8만, 게시물 5,988건. 세계관 스토리텔링과 직원 일상 등 ‘소프트 콘텐츠’로 성장."}],
  ["op",{zh:"可借鉴：IG + YouTube 多渠道联动，短视频与长内容互相导流。",ko:"참고 포인트: IG + 유튜브 멀티채널 연계, 숏폼과 롱폼의 상호 유입."}],
 ]
};

const KEY = [
 ["bad",{zh:"渠道冷热不均：Facebook 水乐园 17 万粉丝但已停更约 3 个月；Facebook 乐天世界釜山仍在更新但只有 1,285 粉丝。",ko:"채널 온도차: FB 워터파크는 팔로워 17만이지만 약 3개월째 정체, FB 롯데월드 부산은 업데이트 중이나 팔로워 1,285명."}],
 ["bad",{zh:"主力 IG 与头部竞品差距明显：6 万 vs Everland 90.8 万（约 15 倍）。",ko:"메인 IG와 선두 경쟁사의 격차가 큼: 6만 vs 에버랜드 90.8만 (약 15배)."}],
 ["warn",{zh:"内容依赖短期活动/IP 联名，账号缺少持续的人设与世界观。",ko:"단기 이벤트·IP 협업 의존도가 높고, 지속적인 캐릭터·세계관이 부족."}],
 ["op",{zh:"最快见效的抓手：①激活 FB 水乐园存量粉丝 ②IG 转向 Reels + UGC ③乐天世界 × 水乐园跨账号导流。",ko:"가장 빠른 개선 포인트: ① FB 워터파크 기존 팔로워 재활성화 ② IG 릴스·UGC 중심 전환 ③ 롯데월드 × 워터파크 교차 유입."}],
];
const BIZ = [
 ["warn",{zh:"KNN（2026.10）：釜山乐天世界开业后一直因规模小、游乐设施不足被认为未发挥应有作用，现正通过扩充设施寻求反转。",ko:"KNN(2026.10): 롯데월드 부산은 작은 규모와 부족한 놀이시설로 개장 이후 제 역할을 못한다는 지적을 받아왔으며, 시설 확충으로 반전을 꾀하는 중."},"https://news.knn.co.kr/news/article/192959"],
 ["warn",{zh:"Economist Korea（2026.10）：主题乐园普遍面临游客减少，各家通过新内容和 IP 应对。",ko:"이코노미스트(2026.10): 테마파크 방문객 감소에 각사가 콘텐츠·IP 강화로 대응."},"https://economist.co.kr/article/view/ecn202610280030"],
 ["op",{zh:"同期动东釜山（奥西利亚观光园区）国内外游客明显增加——客源在，转化不足，正是营销可以发力的地方。",ko:"같은 시기 동부산(오시리아관광단지) 국내외 관광객은 크게 증가 — 수요는 있으나 전환이 부족, 마케팅이 개입할 지점."},"https://news.knn.co.kr/news/article/192959"],
 ["good",{zh:"Everland 官方 YouTube 订阅突破 200 万，依靠世界观叙事 + 多渠道运营，可作为对标模型。",ko:"에버랜드 공식 유튜브 구독자 200만 돌파, 세계관 스토리텔링 + 멀티채널 운영 — 벤치마크 모델."},"https://www.wikitree.co.kr/articles/1169391"],
];
