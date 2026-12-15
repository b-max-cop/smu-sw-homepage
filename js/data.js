// 사이트에 직접 넣는 데이터 (학교 서버를 쓰지 않음)
// 출처: 상명대학교 소프트웨어학과 홈페이지 https://software.smu.ac.kr/software/index.do (확인일 2026-12-15)
// 글 내용만 다시 정리했고, 사이트에 없는 수치는 넣지 않았다.

// ---------- 학과공지 (community/notice.do) ----------
// deadline: 제목 끝 "(~월/일)"의 마감일. 마감일이 없으면 null.
const notices = [
  { title: "[설문] 학과명 변경 관련 학생 의견 수렴 (~12/17)", date: "2026-12-10", deadline: "2026-12-17", category: "학과" },
  { title: "2027학년도 1학기 진입 미래설계학기(학점)제 신청 안내 (~12/11)", date: "2026-11-24", deadline: "2026-12-11", category: "학과" },
  { title: "학과 전공교육과정 의견 수렴 설문조사 (~11/24) [필수]", date: "2026-11-20", deadline: "2026-11-24", category: "학과" },
  { title: "[혁신] 2026학년도 제2학기 캡스톤디자인 경진대회 참가신청 및 결과보고서 제출 안내", date: "2026-11-13", deadline: null, category: "학과" }
];

// ---------- 학과소식 (community/c_notice.do) ----------
const news = [
  { title: "19학년 신입생 오리엔테이션 학과 소개 시간", date: "2019-02-26" },
  { title: "2017년 2학기 캡스톤 경진대회 및 졸업작품 전시회", date: "2017-11-28" },
  { title: "산업체 전문가 특강 (주제: 소프트웨어 개발자의 진로 개발)", date: "2015-05-25" }
];

// ---------- 취업/공모/산학 (community/e_notice.do) ----------
const jobs = [
  { title: "[공모전] 올담 데이터활용 해커톤 대회 (~5/22)", date: "2026-05-12", deadline: "2026-05-22" },
  { title: "[경진대회] KAIST 모빌리티 챌린지 경진대회", date: "2025-11-11", deadline: null },
  { title: "네이버 캠퍼스 핵데이 2018 윈터 참가신청", date: "2018-10-18", deadline: null }
];

// ---------- 졸업작품전 (graduation/graduation.do, community/c_notice.do) ----------
const exhibitions = [
  { year: "2022학년도", date: "2023-02-27", title: "졸업작품 전시회 (메타버스)",
    text: "4학년 캡스톤디자인 작품을 메타버스 공간에서 온라인으로 전시",
    link: "https://zep.us/play/8ZPZOv" },
  { year: "2017학년도", date: "2017-11-28", title: "2학기 캡스톤 경진대회 및 졸업작품 전시회" },
  { year: "2016학년도", date: "2016-11-22", title: "2학기 캡스톤 경진대회 및 졸업작품 전시회" },
  { year: "2015학년도", date: "2015-11-24", title: "2학기 캡스톤 경진대회 및 졸업작품 전시회" }
];

// ---------- 졸업 후 진로 (intro/career.do) ----------
const careers = [
  { field: "인공지능·데이터", text: "빅데이터 분석·모델링 전문가, 머신러닝·AI 소프트웨어 설계·개발자" },
  { field: "보안·데이터베이스", text: "정보보호·보안 전문가, 데이터베이스 전문가" },
  { field: "대학원·연구", text: "국내외 대학원 석·박사 후 교수, 연구원, 벤처 창업" }
];

// ---------- 학과연혁 (intro/history.do), 오래된 것부터 ----------
const deptHistory = [ // 이름을 history로 하면 브라우저의 window.history를 가려서 바꿈
  { date: "1989.10", text: "산업대학 전자계산학과 신설" },
  { date: "1997.11", text: "산업대학 컴퓨터·정보·통신학부 신설" },
  { date: "2000.07", text: "대학원 석사과정 신설" },
  { date: "2001.06", text: "대학원 박사과정 신설" },
  { date: "2003.03", text: "컴퓨터소프트웨어공학과로 이름 변경" },
  { date: "2009.03", text: "공학교육인증 기준으로 교과과정 개편" },
  { date: "2015.03", text: "두 학과를 컴퓨터공학과로 통합" },
  { date: "2017.03", text: "소프트웨어학과와 전자공학과로 분리" }
];

// ---------- 교수 (faculty/faculty.do, faculty/faculty2.do, laboratory/laboratory.do) ----------
const emeritus = [
  { name: "김수홍", degree: "박사", major: "전산과학" }
];

// tags: 사이트의 세부전공 글자에서 뽑은 연구 분야 (필터용)
const faculty = [
  { name: "김현철", major: "인터넷 시스템 엔지니어링", room: "한누리관 I616", tags: ["인터넷·시스템"] },
  { name: "박한샘", major: "인공지능 및 데이터마이닝", room: "식물과학관 N305", tags: ["인공지능", "데이터"] },
  { name: "배동성", major: "", room: "한누리관 I613", tags: ["임베디드"], lab: "DSPlab", note: "학과장" },
  { name: "백선욱", major: "컴퓨터공학 / 국제개발학", room: "한누리관 I612", tags: ["컴퓨터공학"] },
  { name: "성광제", major: "상태추정 및 자료동화", room: "한누리관 I614", tags: ["데이터"] },
  { name: "양희경", major: "컴퓨터그래픽스 및 생성형인공지능", room: "한누리관 I617", tags: ["그래픽스", "인공지능"] },
  { name: "이성주", major: "기계학습 및 지식처리", room: "한누리관 I615", tags: ["인공지능"], lab: "LOG:Lab" }
];

const labs = {
  "DSPlab": {
    professor: "배동성", founded: "2020.09",
    summary: "임베디드 소프트웨어를 바탕으로 로봇·IoT에 쓰는 피지컬 AI 연구",
    topics: ["ROS2 기반 실내 주행", "센서 데이터를 모으고 분석하는 IoT 연동", "드론 자동 비행과 촬영 영상 분석"]
  },
  "LOG:Lab": {
    professor: "이성주", founded: "2020.03",
    summary: "인공지능과 지능형 소프트웨어 연구 (스마트 시티 분야)",
    topics: ["스마트 의료 (정밀 진단, 수술 영상 분석)", "스마트 팩토리 (변압기 고장 진단)", "민감한 데이터를 지키는 데이터 정보보호"]
  }
};

// ---------- 학사일정 (admission/calendar.do, 2026년 12월) ----------
const schedule = [
  { start: "2026-12-01", end: "2027-01-05", title: "2학기 기말강의평가" },
  { start: "2026-12-08", end: "2026-12-14", title: "2학기 기말고사" },
  { start: "2026-12-08", end: "2026-12-27", title: "2학기 성적입력" },
  { start: "2026-12-15", end: "2026-12-21", title: "2학기 자율보강(기말고사) 주간" },
  { start: "2026-12-22", end: "2026-12-22", title: "동계방학 시작" },
  { start: "2026-12-22", end: "2027-01-08", title: "동계 계절수업" }
];

// ---------- 교육과정 (admission/curriculum.do, 2026학년도) ----------
// type: 전선=전공선택, 전심=전공심화, 공과대학=단과대 공통 과목
const curriculum = {
  1: [
    { term: 1, type: "전선", name: "컴퓨터프로그래밍Ⅰ(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "소프트웨어개론(SW)", credit: 3 },
    { term: 1, type: "전선", name: "확률통계(Flip)", credit: 3 },
    { term: 1, type: "전선", name: "컴퓨터프로그래밍실습I(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "전공체험(소프트웨어학과)", credit: 2 },
    { term: 2, type: "전선", name: "컴퓨터프로그래밍Ⅱ(PBL)", credit: 3 },
    { term: 2, type: "전선", name: "컴퓨터프로그래밍실습Ⅱ(PBL)", credit: 3 },
    { term: 2, type: "전선", name: "전공체험(소프트웨어학과)", credit: 2 },
    { term: 2, type: "전선", name: "이산수학", credit: 3 },
    { term: 2, type: "전선", name: "웹프로그래밍 및 AI에이전트 활용", credit: 3 }
  ],
  2: [
    { term: 1, type: "전선", name: "컴퓨터구조", credit: 3 },
    { term: 1, type: "전선", name: "객체지향프로그래밍", credit: 3 },
    { term: 1, type: "전선", name: "데이터구조실습(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "데이터구조(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "리눅스프로그래밍(PBL)", credit: 3 },
    { term: 2, type: "전선", name: "알고리즘(PBL)", credit: 3 },
    { term: 2, type: "전선", name: "데이터베이스", credit: 3 },
    { term: 2, type: "전선", name: "모바일프로그래밍", credit: 3 },
    { term: 2, type: "전선", name: "알고리즘실습(PBL)", credit: 3 },
    { term: 2, type: "전심", name: "선형대수학", credit: 3 }
  ],
  3: [
    { term: 1, type: "전선", name: "운영체제(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "네트워크(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "프로그래밍트레이닝(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "소프트웨어공학(PBL)", credit: 3 },
    { term: 1, type: "전심", name: "컴퓨터그래픽스(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "인공지능(PBL)", credit: 3 },
    { term: 1, type: "전선", name: "인간-컴퓨터 상호작용(PBL)", credit: 3 },
    { term: 2, type: "전심", name: "웹서버프로그래밍(PBL)", credit: 3 },
    { term: 2, type: "전선", name: "영상처리(PBL)", credit: 3 },
    { term: 2, type: "전심", name: "임베디드IoT프로그래밍(PBL)", credit: 3 },
    { term: 2, type: "전심", name: "데이터과학개론(PBL)", credit: 3 },
    { term: 2, type: "전선", name: "소프트웨어프로젝트(PBL)", credit: 3 },
    { term: 2, type: "전심", name: "심층학습(PBL)", credit: 3 },
    { term: 2, type: "전심", name: "정보보호(PBL)", credit: 3 },
    { term: 2, type: "공과대학", name: "취업과창업(공과대학)", credit: 1 }
  ],
  4: [
    { term: 1, type: "전선", name: "소프트웨어캡스톤디자인Ⅰ", credit: 3 },
    { term: 1, type: "전심", name: "병렬프로그래밍(PBL)", credit: 3 },
    { term: 1, type: "전심", name: "컴퓨터비전(PBL)", credit: 3 },
    { term: 1, type: "전심", name: "시계열 데이터 분석 및 예측", credit: 3 },
    { term: 2, type: "전선", name: "소프트웨어캡스톤디자인Ⅱ", credit: 3 },
    { term: 2, type: "전심", name: "지능형소프트웨어(PBL)", credit: 3 },
    { term: 2, type: "전심", name: "고성능컴퓨팅(PBL)", credit: 3 },
    { term: 2, type: "전심", name: "소프트웨어특강(PBL)", credit: 3 }
  ]
};

// ---------- SM-CDR 진로 경로 (admission/major.do, 2026학년도) ----------
const cdrPaths = [
  "빅데이터 및 인공지능 소프트웨어 전문가",
  "블록체인, 정보보호 및 보안 전문가",
  "네트워크/사물인터넷(IoT) 소프트웨어 전문가",
  "빅데이터 소프트웨어 전문가",
  "임베디드소프트웨어 전문가",
  "데이터베이스 전문가"
];
