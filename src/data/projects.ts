import type { ImageMetadata } from 'astro';

import tlHome from '../assets/projects/tlounge/screen-home.jpg';
import tlProfile from '../assets/projects/tlounge/screen-profile.jpg';
import tlTraffic from '../assets/projects/tlounge/cloudflare-traffic.jpg';
import kaMain from '../assets/projects/k-allside/screen-main.jpg';
import kaArticle from '../assets/projects/k-allside/screen-article.jpg';
import kaConservative from '../assets/projects/k-allside/screen-m-conservative.jpg';
import kaModerate from '../assets/projects/k-allside/screen-m-moderate.jpg';
import kaProgressive from '../assets/projects/k-allside/screen-m-progressive.jpg';
import wdArch from '../assets/projects/welldone/architecture.png';
import wdYolo from '../assets/projects/welldone/yolo-pred.jpg';
import wdPoster from '../assets/projects/welldone/video-poster.jpg';
import wdMonitoring from '../assets/projects/welldone/screen-monitoring.jpg';
import wdController from '../assets/projects/welldone/screen-controller.jpg';
import wdRobotDetail from '../assets/projects/welldone/screen-robot-detail.jpg';
import tgArch from '../assets/projects/turkey-games/architecture.png';
import tgPoster from '../assets/projects/turkey-games/video-poster.jpg';
import tgDashboard from '../assets/projects/turkey-games/screen-dashboard.jpg';
import tgDice from '../assets/projects/turkey-games/screen-dice.jpg';
import tgScore from '../assets/projects/turkey-games/screen-score.jpg';
import tgLogo from '../assets/projects/turkey-games/logo.png';
import wdClusters from '../assets/projects/weddie/user-clusters.png';
import wdVirginRoad from '../assets/projects/weddie/virginroad.png';
import wdStudioGroom from '../assets/projects/weddie/studio-groom.png';
import wdStudioBride from '../assets/projects/weddie/studio-bride.png';

/** 다이어그램 노드: viewBox 좌표 기준 사각형 */
export interface DiagramNode {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  sub?: string;
  core?: boolean;
}

/** 다이어그램 연결선: SVG path. both=true면 양방향으로 펄스가 흐릅니다. */
export interface DiagramEdge {
  d: string;
  both?: boolean;
}

export interface Diagram {
  title: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export type Media =
  // contain: 칸 안에 여백을 두고 전체를 보여줌 / paper: 원본 배경이 흰 종이인 그림(흰 칸 유지) / half: 넓은 화면에서 두 장씩 나란히
  | { type: 'image'; src: ImageMetadata; alt: string; contain?: boolean; paper?: boolean; half?: boolean }
  // 영상은 public/media 에 넣고 경로를 적으면 됩니다. 예: { type: 'video', src: '/media/welldone.mp4', alt: '...' }
  | { type: 'video'; src: string; alt: string; poster?: string }
  // 외부 플레이어(iframe). 구글 드라이브는 .../file/d/<ID>/preview, 유튜브는 https://www.youtube-nocookie.com/embed/<ID>
  // poster가 있으면 썸네일을 먼저 보여주고, 누르면 플레이어를 불러옵니다.
  | { type: 'embed'; src: string; title: string; poster?: ImageMetadata }
  // 휴대폰 화면 여러 장을 나란히
  | { type: 'screens'; items: { src: ImageMetadata; alt: string }[] };

export interface Project {
  slug: string;
  name: string;
  period: string;
  team: string;
  summary: string;
  role: string[];
  stack: string[];
  facts: { label: string; value: string }[];
  overview: string[];
  work: { title: string; body: string }[];
  /** 상세 페이지의 '문제 해결' 단락. code는 저장소의 실제 코드에서 발췌합니다. */
  challenges?: {
    title: string;
    problem: string;
    /** 근거가 있을 때만 채웁니다 */
    cause?: string;
    solution: string;
    result: string;
    code?: { lang: string; file: string; source: string };
  }[];
  diagram: Diagram;
  /** 자료 칸 위에 붙는 한 줄 안내 (예: 예시 데이터로 재현한 화면) */
  mediaNote?: string;
  media: Media[];
  links: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    slug: 'tlounge',
    name: 'TEKKEN LOUNGE LIVE',
    period: '2026.08 – 현재',
    team: '1인 개발 · 운영 중',
    summary: '철권 8 플레이어의 전적과 상대 정보, 실시간 캐릭터 통계를 보여주는 팬 서비스',
    role: ['기획', '백엔드', '프론트엔드', '인프라', '운영'],
    stack: ['Rust', 'axum', 'tokio', 'PostgreSQL', 'sqlx', 'Redis', 'Docker', 'GitHub Actions', 'Jenkins', 'Portainer', 'Oracle Cloud', 'Cloudflare Tunnel', 'Next.js', 'Cloudflare Workers', 'Turnstile'],
    facts: [
      { label: '주간 순방문자', value: '약 2.4천 명' },
      { label: '주간 요청', value: '약 30만 건' },
      { label: '서버 메모리', value: '600MB → 80MB' },
    ],
    overview: [
      '철권 8 플레이어가 자기 전적과 상대 정보를 찾아보고, 지금 어떤 캐릭터가 많이 쓰이고 잘 이기는지 실시간으로 확인하는 비공식 팬 사이트입니다. 혼자 기획하고 만들어 운영하고 있으며, Cloudflare 기준 일주일에 약 2.4천 명이 방문하고 약 30만 건의 요청을 처리합니다.',
      '플레이어 검색과 프로필, 상대 전적, 캐릭터 픽률·승률과 레이팅 분포 같은 통계를 한 서비스에서 다룹니다. 한국어, 영어, 일본어를 지원합니다.',
    ],
    work: [
      {
        title: '전적 조회와 통계 API',
        body: '게임 서버와 커뮤니티 매치 데이터베이스에서 프로필·리플레이·매치 기록을 받아 PostgreSQL에 쌓고, 캐릭터 픽률·승률, 레이팅 등급 분포, 동시 접속 같은 통계를 1분마다 다시 계산해 Redis에 올려 둡니다. 데이터 성격에 따라 캐시 기간을 2분에서 30일까지 나눠, 같은 요청이 외부 서버로 반복해서 나가지 않게 했습니다.',
      },
      {
        title: '인증',
        body: '프로필 소유 인증과 JWT 로그인을 붙여, 유저가 본인 프로필을 등록하고 라이벌을 관리할 수 있게 했습니다.',
      },
      {
        title: '인프라',
        body: 'API 서버는 Oracle Cloud에서 Docker로 돌리고, PostgreSQL은 집에 둔 서버(SSD)에서 돌리며 Cloudflare Tunnel로 외부에 포트를 열지 않고 연결했습니다. 프론트엔드는 Next.js를 Cloudflare Workers에 배포했습니다.',
      },
      {
        title: '배포와 운영',
        body: 'main 브랜치에 올리면 GitHub Actions가 Docker 이미지를 만들어 GHCR에 올리고, Jenkins가 새 이미지를 서버에 반영합니다. 데이터베이스는 매일 한 번 백업해 DB 서버와 분리된 NAS의 하드디스크에 보관합니다. 서버 상태는 Portainer에서 컨테이너별 자원 사용량과 로그로 확인합니다.',
      },
    ],
    challenges: [
      {
        title: '비인가 크롤링 트래픽 막기',
        problem: '어느 순간 사이트 반응이 느려져 Portainer에서 컨테이너 상태를 보니 네트워크 사용량이 비정상적으로 튀고 있었고, 로그를 확인해 보니 비인가 프로그램이 10초에 20번꼴(1분에 약 120번)로 플레이어 정보를 긁어 가고 있었습니다. 새 ID를 차례로 훑는 방식이라 요청마다 캐시에 없었고, 전부 게임 서버 조회로 이어졌습니다.',
        cause: '이미 본 플레이어는 캐시로 답하므로 외부 부담이 없습니다. 부담이 되는 건 캐시에 없는 신규 조회뿐이었습니다.',
        solution: '캐시에 없는 신규 조회에만 IP별 호출 횟수 제한(60초에 10번)을 걸었습니다. 방식은 Redis 명령 두 개로 끝나는 고정 윈도우를 골랐습니다. 고정 윈도우는 구간 경계에서 순간적으로 한도의 두 배 가까이 통과할 수 있지만, 한도를 넘긴 IP의 이후 요청까지 함께 거절하게 해서 실제 영향이 작다고 판단했습니다. 사용량을 정확히 세야 하는 리플레이 이용 한도에는 슬라이딩 윈도우를 따로 썼습니다. 이어서 검색과 프로필 조회에 Cloudflare Turnstile을 붙이고, 응답 토큰을 서버에서 Cloudflare에 직접 검증했습니다.',
        result: '그 속도의 크롤러는 5초 남짓이면 한도에 걸려, IP 하나가 게임 서버로 보낼 수 있는 신규 조회가 분당 약 120번에서 최대 10번으로 묶였습니다. 이미 알려진 플레이어를 다시 보는 일반 유저는 영향을 받지 않습니다.',
        code: {
          lang: 'rust',
          file: 'src/routes/polaris.rs · src/polaris/cache.rs (발췌, 로깅·에러 변환 생략)',
          source: `/// 캐시 미스로 실제 게임 서버 조회가 발생할 때만 적용하는 IP별 레이트리밋.
/// 캐시 히트(이미 알려진 유저 재조회)는 여기 안 걸립니다.
/// 반대로 계속 새로운 ID를 순서대로 긁는 패턴은 매번 캐시 미스라 금방 걸립니다.
const PROFILE_LOOKUP_RATE_LIMIT: u64 = 10;
const PROFILE_LOOKUP_RATE_WINDOW_SECS: u64 = 60;

pub(crate) async fn check_profile_lookup_rate_limit(state: &AppState, ip: &str) -> Result<(), AppError> {
    let allowed = state
        .cache
        .check_rate_limit(
            &format!("ratelimit:profile-lookup:{ip}"),
            PROFILE_LOOKUP_RATE_LIMIT,
            PROFILE_LOOKUP_RATE_WINDOW_SECS,
        )
        .await?;

    if !allowed {
        return Err(AppError::TooManyRequests(format!(
            "너무 자주 호출됐습니다. {PROFILE_LOOKUP_RATE_WINDOW_SECS}초에 \\
             {PROFILE_LOOKUP_RATE_LIMIT}번까지만 가능합니다."
        )));
    }
    Ok(())
}

/// 고정 윈도우(fixed window) 방식 레이트리밋.
/// INCR로 카운트를 올리고, 이 윈도우의 첫 호출(count==1)일 때만 TTL을 겁니다.
pub async fn check_rate_limit(&self, key: &str, limit: u64, window_secs: u64) -> Result<bool, AppError> {
    let mut conn = self.conn.clone();
    let count: u64 = conn.incr(key, 1).await?;
    if count == 1 {
        conn.expire::<_, ()>(key, window_secs as i64).await?;
    }
    Ok(count <= limit)
}`,
        },
      },
      {
        title: '메모리와 성능 문제로 백엔드를 Rust로 이전',
        problem: '처음 FastAPI로 만든 서버의 메모리가 약 600MB까지 올라가고 CPU 사용량도 높았습니다.',
        solution: 'Rust(axum)로 옮기되 한 번에 다시 짜지 않고, 세션 유지 기능부터 하나씩 옮겼습니다. Rust는 아직 배워 가는 중이라 기존 Python 코드의 동작과 저장 형식을 그대로 맞추는 것을 기준으로 삼아, 옮긴 기능이 이전과 똑같이 동작하는지 확인하며 진행했습니다.',
        result: '메모리가 약 80MB로 줄고 CPU 사용량도 낮아져, Oracle Cloud 무료 등급 서버에서도 무난하게 돌아가게 됐습니다.',
      },
    ],
    diagram: {
      title: '요청과 데이터가 흐르는 길',
      width: 720,
      height: 250,
      nodes: [
        { x: 110, y: 30, label: '웹', sub: 'Next.js · Workers' },
        { x: 290, y: 30, label: 'API 서버', sub: 'Rust · Oracle Cloud', core: true },
        { x: 470, y: 30, label: '외부 데이터', sub: '게임 서버 · 매치 DB' },
        { x: 110, y: 170, label: 'Turnstile', sub: '봇 확인' },
        { x: 290, y: 170, label: 'Redis', sub: '통계 · 캐시 · 호출 제한' },
        { x: 470, y: 170, label: 'PostgreSQL', sub: '홈 서버 · CF Tunnel' },
      ],
      edges: [
        { d: 'M250 60 H290', both: true },
        { d: 'M430 60 H470' },
        { d: 'M180 90 V170' },
        { d: 'M360 90 V170' },
        { d: 'M410 90 V120 H540 V170' },
      ],
    },
    media: [
      { type: 'image', src: tlTraffic, alt: 'Cloudflare 트래픽 화면(12월 8일~15일): 고유 방문자 2.43k, 총 요청 305.03k, 캐시 비율 33.96%' },
      { type: 'image', src: tlProfile, alt: '플레이어 프로필 화면: 랭크 진행 막대, 철권력과 능력치 레이더 차트', half: true },
      { type: 'image', src: tlHome, alt: '홈 화면: 동시 접속자, 실시간 캐릭터 픽률·승률 TOP 5, 레이팅 등급과 계급 분포 차트', half: true },
    ],
    links: [{ label: 'tlounge.live', url: 'https://tlounge.live' }],
  },
  {
    slug: 'k-allside',
    name: 'K-Allside',
    period: '2025.07 –',
    team: '1인 개발',
    summary: '같은 사건을 진보·중도·보수 언론이 어떻게 다르게 썼는지 나란히 보여주는 뉴스 비교 서비스',
    role: ['기획', '프론트엔드', '백엔드', 'AI 파이프라인', '인프라'],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Zustand', 'Cloudflare Workers', 'itty-router', 'PostgreSQL', 'FastAPI', 'APScheduler', 'Gemini 2.5 Flash', 'Docker', 'Jenkins', 'GitHub Actions'],
    facts: [
      { label: '형태', value: '1인 개발' },
      { label: '분석', value: 'Gemini 2.5 Flash' },
      { label: 'API', value: 'Workers' },
    ],
    overview: [
      '미국의 AllSides처럼 언론사마다 정치 성향을 미리 지정해 두고, 주요 언론사의 기사를 주기적으로 모아 LLM으로 분석하는 서비스입니다.',
      '같은 주제를 다룬 기사들을 하나로 묶은 뒤, 진보·중도·보수 성향 언론이 그 사건을 어떤 표현으로 다뤘는지 요약해 한 화면에서 비교할 수 있게 했습니다. 기획부터 수집 서버, API, 웹 화면, 배포까지 혼자 만들었습니다.',
    ],
    work: [
      {
        title: '기사 수집과 LLM 분석 파이프라인',
        body: 'FastAPI 서버에서 APScheduler로 언론사 헤드라인을 주기적으로 수집합니다. Gemini 2.5 Flash가 헤드라인을 주제별로 묶고, 주제마다 관련 기사를 골라 성향별 요약을 만들면 PostgreSQL에 저장합니다.',
      },
      {
        title: 'Cloudflare Workers 기반 API',
        body: 'itty-router로 기사·사용자·관리 API를 나누고, Hyperdrive로 PostgreSQL에 연결했습니다. Google OAuth 로그인과 JWT 인증도 Workers 안에서 처리합니다.',
      },
      {
        title: '성향 비교 화면',
        body: 'Next.js App Router로 정치·경제·사회·국제 카테고리를 만들고, 기사 상세에서 보수·중도·진보 요약을 탭으로 바꿔 보게 했습니다. 다섯 단계 성향 점수를 좌·중·우 비율 막대와 평균 위치로 그려 보여줍니다.',
      },
    ],
    challenges: [
      {
        title: '같은 기사를 두 번 분석하지 않는 파이프라인',
        problem: '여러 언론사 기사를 주기적으로 모으면 같은 기사가 계속 다시 들어와, 그대로 두면 같은 기사를 LLM에 여러 번 보내게 됩니다.',
        solution: '중복 판단을 DB에 맡겨, 언론사와 원본 기사 ID 조합에 유니크 제약을 걸고 ON CONFLICT DO NOTHING으로 한 번만 저장했습니다. 분석할 기사는 아직 쓰지 않은 것 중에서 언론사마다 최신 20개씩 골라 한쪽 성향으로 쏠리지 않게 하고, 분석이 끝난 기사는 표시해 다시 보내지 않게 했습니다. 외부 API 호출이 많은 만큼 응답 속도와 처리 효율을 보고 Gemini의 Flash 모델을 골랐습니다.',
        result: '같은 기사는 한 번만 저장되고 한 번만 분석되며, 분석에 쓰이는 기사가 특정 언론사에 몰리지 않습니다.',
        code: {
          lang: 'sql',
          file: 'K-Allside-AI/services/news_service.py (쿼리 발췌)',
          source: `-- 수집: 같은 언론사의 같은 기사는 한 번만 저장
INSERT INTO media_news (m_id, o_id, c_id, title, url, image_url, recent)
VALUES ($1, $2, $3, $4, $5, $6, $7)
ON CONFLICT (m_id, o_id) DO NOTHING;

-- 분석: 아직 쓰지 않은 기사를 언론사마다 최신 20개씩
WITH RankedNews AS (
    SELECT mn.id, mn.m_id, mn.title, mn.url, m.point,
           ROW_NUMBER() OVER(PARTITION BY mn.m_id ORDER BY mn.recent DESC) AS rn
    FROM media_news AS mn
    JOIN media AS m ON mn.m_id = m.id
    WHERE mn.used = FALSE AND mn.c_id = $1
)
SELECT id, m_id, title, url, point FROM RankedNews WHERE rn <= 20;

-- 분석이 끝난 기사는 다시 보내지 않도록 표시
UPDATE media_news SET used = TRUE WHERE id = ANY($1::bigint[]);`,
        },
      },
    ],
    diagram: {
      title: '기사 수집부터 화면까지',
      width: 720,
      height: 250,
      nodes: [
        { x: 20, y: 30, label: '언론사 기사', sub: '헤드라인 수집' },
        { x: 200, y: 30, label: '수집 서버', sub: 'FastAPI · 스케줄러', core: true },
        { x: 380, y: 30, label: 'Gemini', sub: '주제 묶기 · 성향별 요약' },
        { x: 200, y: 170, label: 'PostgreSQL', sub: 'Hyperdrive' },
        { x: 380, y: 170, label: 'Workers API', sub: 'itty-router · JWT' },
        { x: 560, y: 170, label: '웹', sub: 'Next.js' },
      ],
      edges: [
        { d: 'M160 60 H200' },
        { d: 'M340 60 H380', both: true },
        { d: 'M270 90 V170' },
        { d: 'M340 200 H380' },
        { d: 'M520 200 H560' },
      ],
    },
    mediaNote: '서비스 종료 후 예시 데이터로 재현한 화면입니다. 기사와 언론사 이름은 모두 가상입니다.',
    media: [
      { type: 'image', src: kaMain, alt: '메인 화면: 인기 태그, 카테고리 탭, 인기 기사 슬라이드와 성향 분포 막대가 붙은 최근 기사 목록' },
      {
        type: 'screens',
        items: [
          { src: kaConservative, alt: '같은 기사를 보수 탭으로 본 모바일 화면: 보수 성향 언론의 보도 요약' },
          { src: kaModerate, alt: '같은 기사를 중도 탭으로 본 모바일 화면: 중도 성향 언론의 보도 요약' },
          { src: kaProgressive, alt: '같은 기사를 진보 탭으로 본 모바일 화면: 진보 성향 언론의 보도 요약' },
        ],
      },
      { type: 'image', src: kaArticle, alt: '기사 상세 화면: 성향별 요약 탭과 정치 성향별 언급도 막대' },
    ],
    links: [
      { label: 'GitHub · FE', url: 'https://github.com/pmrazor/K-Allside-FE' },
      { label: 'GitHub · BE', url: 'https://github.com/pmrazor/K-Allside-BE-Workers' },
      { label: 'GitHub · AI', url: 'https://github.com/pmrazor/K-Allside-AI' },
    ],
  },
  {
    slug: 'welldone',
    name: 'WELL-DONE',
    period: '2025.03 – 2025.04',
    team: '팀 프로젝트',
    summary: 'ROS 자율주행 로봇이 마트 물류창고의 매대를 채우고 재고를 갱신하는 서비스',
    role: ['백엔드', '프론트엔드', 'ROS 브릿지', '인프라'],
    stack: ['ROS2', 'Python', 'Flask', 'WebSocket', 'Spring Boot', 'MySQL', 'Redis', 'React', 'Vite', 'Tailwind CSS', 'Nginx', 'WireGuard', 'YOLO'],
    facts: [
      { label: '기간', value: '6주' },
      { label: 'ROS 데이터 경로', value: '22개' },
      { label: 'REST API', value: '60여 개' },
    ],
    overview: [
      'ROS를 이용해 로봇이 자율주행으로 마트 물류창고를 운영하는 프로젝트입니다. 자율주행 시뮬레이터와 백엔드가 ROS로 통신하며 정보를 실시간으로 주고받고, 로봇 명령으로 매대에 물건을 보충하고 재고를 갱신합니다.',
      '시뮬레이터 안에서 터틀봇이 이동할 최적 경로를 계산하고, YOLO로 물건을 인식합니다. 웹에서는 로봇 경로와 상태를 실시간으로 볼 수 있습니다. 화면 10개, REST API 60여 개(로봇 연동 35개), ROS 양방향 데이터 경로 22개 규모입니다.',
    ],
    work: [
      {
        title: 'Python ROS 브릿지',
        body: '백엔드 서버와 시뮬레이터를 잇는 브릿지를 직접 만들었습니다. ROS 토픽을 구독해 토픽마다 정해진 간격(상태 1초, 카메라 0.2초)으로 Spring에 HTTP(JSON)로 보내고, Spring의 명령은 Flask 엔드포인트로 받아 큐에 쌓았다가 ROS로 발행합니다. 로봇 상태 토픽은 1초마다 보내 하트비트처럼 썼고, 상태 수신 12개, 제어 명령 10개 경로를 다룹니다.',
      },
      {
        title: '백엔드',
        body: '로봇 연동 API 35개를 포함해 ROS 데이터를 처리하고 관리하는 API를 만들었습니다. 매핑이 끝난 지도를 Redis에 저장·갱신·삭제하고, Redis를 쓸 수 없을 때도 위치 데이터가 끊기지 않도록 우회 경로를 두었습니다. 브릿지에서 받은 데이터는 Redis에 저장한 뒤 웹소켓으로 브라우저에 실시간 전달합니다.',
      },
      {
        title: '실시간 관리 화면',
        body: '실시간 카메라, 자동 매핑 지도, 로봇 위치와 최근 이동 경로, 물건 집기·놓기 명령과 로봇의 동작 상태를 한 화면에서 보고 제어할 수 있는 관리 페이지를 만들었습니다.',
      },
      {
        title: '인프라',
        body: 'CI/CD 배포 환경을 구성하고, 내부망 연결을 위한 WireGuard 터널을 구축해 사용했습니다.',
      },
    ],
    challenges: [
      {
        title: '지원이 끝난 라이브러리 대신 직접 만든 브릿지',
        problem: '처음에는 Spring에서 rosbridge 웹소켓 클라이언트로 ROS에 바로 붙이려 했습니다.',
        cause: '쓰려던 라이브러리가 지원이 끝나, 프로젝트에서 쓰던 ROS 버전과 맞지 않았습니다.',
        solution: 'Python(rclpy)으로 브릿지를 직접 만들어 ROS와 Spring 사이를 HTTP로 이었습니다. 로봇 위치를 백엔드로 보내는 단방향 통신부터 시작해, 명령 제어와 실시간 카메라 전송까지 차례로 넓혔습니다.',
        result: '상태 수신 12개, 제어 명령 10개 경로를 다루는 브릿지가 완성돼, 웹에서 로봇 상태를 보고 명령을 내릴 수 있게 됐습니다.',
      },
      {
        title: '서로 다른 프로토콜 사이의 순서와 효율',
        problem: '위치처럼 작은 데이터와 카메라 이미지처럼 큰 데이터가 한 경로로 오가면서, 양방향 통신 중 데이터 순서가 꼬이거나 연결이 끊기는 문제가 생겼습니다.',
        solution: '데이터 성격에 맞게 위치는 JSON으로 직렬화하고, 카메라 이미지는 Base64로 인코딩해 보냈습니다. 순서 꼬임은 타임스탬프 기반 순서 보장으로, 연결 끊김은 자동 재연결로 막았습니다. 카메라 전송 주기는 2fps로 시작해 여유가 있는 걸 확인한 뒤 5fps로 올렸습니다.',
        result: '실시간 카메라 화면을 보며 로봇을 제어하는 양방향 시스템을 완성했습니다.',
        code: {
          lang: 'python',
          file: 'bridge/RosBridge_Modulized/handlers/topic_callbacks.py (발췌, 로깅·예외 처리 생략)',
          source: `def image_jpeg_compressed_callback(node, msg):
    """압축된 JPEG 이미지 토픽에서 데이터를 받아 Spring 서버로 전송"""
    current_time = time.time()
    # 실험적으로 5fps 까지 상승(2프레임이 생각보다 여유로웠어서)
    map_interval = 0.2

    if current_time - node.last_send_times.get('image_jpeg', 0) >= map_interval:
        image_data = {
            "header": {
                "frame_id": msg.header.frame_id,
                "stamp": {"sec": msg.header.stamp.sec, "nanosec": msg.header.stamp.nanosec},
            },
            "format": msg.format,
            "data": base64.b64encode(msg.data).decode('utf-8'),  # 바이트 배열을 base64로 인코딩
        }

        if node.jwt_token:
            requests.post(
                f"{node.spring_server_url}/api/robot/image-jpeg-compressed",
                json=image_data,
                headers={"Content-Type": "application/json",
                         "Authorization": f"Bearer {node.jwt_token}"},
                timeout=5.0,  # 이미지 데이터가 클 수 있으므로 타임아웃을 좀 더 길게 설정
            )

        node.last_send_times['image_jpeg'] = current_time`,
        },
      },
    ],
    diagram: {
      title: '시뮬레이터와 웹을 잇는 실시간 흐름',
      width: 720,
      height: 230,
      nodes: [
        { x: 20, y: 30, label: '시뮬레이터', sub: 'ROS2 · TurtleBot' },
        { x: 200, y: 30, label: 'ROS 브릿지', sub: 'Python · HTTP', core: true },
        { x: 380, y: 30, label: '백엔드', sub: 'Spring · MySQL · Redis' },
        { x: 560, y: 30, label: '웹 대시보드', sub: 'React · WebSocket' },
        { x: 20, y: 150, label: '물체 인식', sub: 'YOLO' },
      ],
      edges: [
        { d: 'M160 60 H200', both: true },
        { d: 'M340 60 H380', both: true },
        { d: 'M520 60 H560' },
        { d: 'M90 150 V90' },
      ],
    },
    media: [
      { type: 'embed', src: 'https://drive.google.com/file/d/1hxsNEzQlTESMMdrpthciZIa3brsNPQ-m/preview', title: 'WELL-DONE 시연 영상', poster: wdPoster },
      { type: 'image', src: wdMonitoring, alt: '로봇 모니터링 화면: 자동 매핑으로 그려지는 매장 지도와 로봇 좌표, 맵 정보' },
      { type: 'image', src: wdController, alt: '로봇 컨트롤러 화면: 지도 위 랙 위치와 물품 이동 명령 폼', half: true },
      { type: 'image', src: wdRobotDetail, alt: '로봇 상세 정보 화면: 실시간 카메라와 대기 중인 작업 목록', half: true },
      { type: 'image', src: wdArch, alt: 'WELL-DONE 전체 아키텍처: EC2 위 프론트엔드, 백엔드, ROS 브릿지, 배포 구성', paper: true },
      { type: 'image', src: wdYolo, alt: '시뮬레이터 속 팔레트 위 상품을 YOLO가 인식한 검증 결과', contain: true, paper: true },
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/MorganJH-Kim/WellDone' }],
  },
  {
    slug: 'turkey-games',
    name: 'Turkey Games',
    period: '2025.04 – 2025.05',
    team: '팀 프로젝트 · SSAFY 자율 프로젝트 우수상',
    summary: '보드게임 카페를 위한, 점수와 진행을 자동으로 처리하는 디지털 인터랙티브 보드',
    role: ['백엔드 게임 시스템', 'AI 모델 통합'],
    stack: ['FastAPI', 'Python', 'WebSocket', 'OpenCV', 'TensorFlow', 'Electron', 'React', 'Spring Boot', 'PostgreSQL', 'MinIO', 'Jenkins'],
    facts: [
      { label: '기간', value: '6주' },
      { label: 'REST API', value: '30여 개' },
      { label: 'AI 연동 API', value: '6개' },
    ],
    overview: [
      '오프라인 보드게임에 디지털을 더한 프로젝트입니다. 테이블 아래 디스플레이가 플레이어의 점수를 보여주고, 게임 상황을 자동으로 인식해 진행까지 맡아 사람이 직접 계산하던 불편을 줄였습니다.',
      '하나의 디스플레이에서 여러 게임을 플레이할 수 있습니다.',
    ],
    work: [
      {
        title: '게임 시스템',
        body: '백엔드에서 전체 게임 시스템을 만들었습니다. 요트 다이스 게임의 흐름과 점수 계산, 이미 기록한 점수 칸을 덮어쓰지 않게 막는 점수표, 게임 시작·종료와 상태를 웹소켓으로 화면에 알리는 기능을 구현했습니다.',
      },
      {
        title: 'AI 모델 통합',
        body: 'AI 팀이 만든 주사위 인식 모델을 6개의 API로 백엔드에 통합해 게임 흐름에 녹였습니다. 게임 중 주사위 눈과 좌표를 자동으로 인식해 프론트엔드로 보내고, 카메라 구독 과정에서 생기던 교착 상태도 해결했습니다.',
      },
    ],
    challenges: [
      {
        title: '인식 정확도와 반응 속도 사이의 조율',
        problem: '주사위 인식 모델을 게임에 붙이면서 AI 팀은 고해상도 이미지로 정확도를 높이길 원했고, 프론트엔드 팀은 빠른 반응을 원했습니다.',
        solution: '백엔드 담당으로서 이미지 해상도와 모델 파라미터를 단계별로 바꾼 설정 몇 가지를 준비해, 통합 테스트에서 두 팀이 직접 비교하게 했습니다. 고른 설정에 맞춰 이미지 크기를 최적화하고 FastAPI 비동기 처리를 도입했습니다.',
        result: '인식 정확도를 지키면서 2초 이내에 응답하도록 맞췄습니다. 응답 시간은 통합 테스트 중 스톱워치로 간이 측정했습니다.',
      },
    ],
    diagram: {
      title: '주사위 인식에서 보드 화면까지',
      width: 720,
      height: 230,
      nodes: [
        { x: 20, y: 30, label: '카메라', sub: '테이블 촬영' },
        { x: 200, y: 30, label: 'AI 모델', sub: 'OpenCV · TensorFlow' },
        { x: 380, y: 30, label: '게임 서버', sub: 'FastAPI · 점수 · 흐름', core: true },
        { x: 560, y: 30, label: '보드 화면', sub: 'Electron · React' },
        { x: 380, y: 150, label: '파일 저장소', sub: 'MinIO' },
      ],
      edges: [
        { d: 'M160 60 H200' },
        { d: 'M340 60 H380' },
        { d: 'M520 60 H560', both: true },
        { d: 'M450 90 V150' },
      ],
    },
    media: [
      { type: 'embed', src: 'https://drive.google.com/file/d/1bOq3eZrIji6IJUiS-FHE5vFSHhgfbTYy/preview', title: 'Turkey Games 시연 영상', poster: tgPoster },
      { type: 'image', src: tgDashboard, alt: '대시보드 태블릿 화면: 인원과 난이도로 거르는 게임 목록' },
      { type: 'image', src: tgDice, alt: '게임보드 위에 던진 주사위 다섯 개를 자동으로 인식한 장면', half: true },
      { type: 'image', src: tgScore, alt: '게임보드 점수판: 터키가 나와 50점이 기록된 장면', half: true },
      { type: 'image', src: tgLogo, alt: 'Turkey Games 로고: 주사위를 든 칠면조', contain: true },
      { type: 'image', src: tgArch, alt: 'Turkey Games 아키텍처: Electron·React 화면, FastAPI, AI 모델, Spring Boot와 PostgreSQL 인프라', contain: true, paper: true },
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/pmrazor/Turkey-Games' }],
  },
  {
    slug: 'weddie',
    name: 'WEDDIE',
    period: '2025.01 – 2025.02',
    team: '팀 프로젝트',
    summary: '예비 신랑신부에게 비슷한 나이대의 선택을 바탕으로 스드메 플랜을 추천하는 서비스',
    role: ['인프라 · CI/CD', '프론트엔드', '백엔드 일부'],
    stack: ['Spring Boot', 'Spring Security', 'JPA', 'MySQL', 'JWT', 'OAuth2', 'MinIO', 'SSE', 'React', 'Vite', 'Docker', 'Jenkins', 'Nginx', 'EC2'],
    facts: [
      { label: '기간', value: '1개월' },
      { label: 'API', value: '50여 개' },
      { label: '커밋', value: '79개 · 팀 2위' },
    ],
    overview: [
      '예비 신랑신부를 위한 온라인 AI 스드메 플랜 추천 서비스입니다. 비슷한 나이대가 선택한 웨딩 서비스를 비교하고, 플래닝 업체들의 가격 비교와 추천을 받을 수 있습니다.',
      '인프라 구축과 프론트엔드 개발을 중심으로 백엔드 검토까지 맡았고, 팀에서 두 번째로 많은 79개의 커밋을 남겼습니다.',
    ],
    work: [
      {
        title: '개발 서버와 배포 서버를 나눈 CI/CD',
        body: 'EC2에 Docker와 Jenkins를 올려 개발 서버와 배포 서버를 분리해 운영했습니다. Dockerfile과 Nginx 설정을 직접 작성했고, 개발 환경에서는 빠르게 디버깅하고 검증된 코드만 배포 서버로 나가게 했습니다.',
      },
      {
        title: '프론트엔드',
        body: '온보딩, 회원가입, 메인, 버진로드, 추천, 타임캡슐, 샵 상세, D-day 화면을 만들고, 중복 로그인 확인을 포함한 로그인 세션 관리를 맡았습니다. 성별에 따라 포인트 색이 바뀌는 테마도 전체 페이지에 적용했습니다.',
      },
      {
        title: '백엔드',
        body: '유저 관리 API 일부를 개발하고, 백엔드 코드 검토와 버그 수정에 참여했습니다. 배포 서버에서 DB 주소 같은 환경 변수를 읽지 못하던 문제도 고쳤습니다.',
      },
    ],
    diagram: {
      title: '개발 서버와 배포 서버를 나눈 파이프라인',
      width: 720,
      height: 250,
      nodes: [
        { x: 20, y: 95, label: '코드 push', sub: 'Git' },
        { x: 200, y: 95, label: 'Jenkins', sub: '빌드 · 테스트', core: true },
        { x: 380, y: 95, label: 'Docker 이미지', sub: 'Spring · React' },
        { x: 560, y: 25, label: '개발 서버', sub: 'EC2 · 디버깅' },
        { x: 560, y: 165, label: '배포 서버', sub: 'EC2 · Nginx' },
      ],
      edges: [
        { d: 'M160 125 H200' },
        { d: 'M340 125 H380' },
        { d: 'M520 125 H540 V55 H560' },
        { d: 'M520 125 H540 V195 H560' },
      ],
    },
    media: [
      {
        type: 'screens',
        items: [
          { src: wdVirginRoad, alt: '버진로드 화면: 상견례부터 부케 제작까지 결혼 준비 단계를 세로 타임라인으로 보여줌' },
          { src: wdStudioGroom, alt: '스튜디오 예약 단계 화면(신랑 테마, 파랑): 같은 나이대 부부의 평균 지출, 꿀팁, 체크리스트' },
          { src: wdStudioBride, alt: '같은 스튜디오 예약 단계 화면을 신부 테마(분홍)로 보여줌' },
        ],
      },
      { type: 'image', src: wdClusters, alt: '추천에 쓰인 사용자 성향 클러스터링 결과(3차원 PCA)', contain: true, paper: true },
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/pmrazor/WEDDIE' }],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
