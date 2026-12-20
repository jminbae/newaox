// Fictional clinic identities and street addresses.
const stockistCandidates = [
  {
    "id": "1",
    "region": "서울",
    "name": "소하결피부과",
    "director": "한서온",
    "philosophy": "매일 무리 없이 이어갈 한 가지부터 시작합니다.",
    "portrait": 0,
    "address": "서울특별시 강남구 윤슬서재길 19, 2층"
  },
  {
    "id": "2",
    "region": "경기",
    "name": "온채움피부과",
    "director": "윤도하",
    "philosophy": "새 단계를 더하기 전에 지금 루틴이 편한지 살펴봐요.",
    "portrait": 1,
    "address": "경기도 수원시 팔달구 별담마루로 32, 3층"
  },
  {
    "id": "3",
    "region": "경기",
    "name": "결로움피부과",
    "director": "김이담",
    "philosophy": "아침과 저녁에 피부가 어떻게 다른지 먼저 살펴봐요.",
    "portrait": 2,
    "address": "경기도 성남시 분당구 푸른여백길 45, 4층"
  },
  {
    "id": "4",
    "region": "서울",
    "name": "하루여백피부과",
    "director": "최가온",
    "philosophy": "바쁜 날에도 지킬 수 있는 순서를 함께 찾습니다.",
    "portrait": 3,
    "address": "서울특별시 광진구 서온뜰길 58, 5층"
  },
  {
    "id": "5",
    "region": "대구",
    "name": "나린빛피부과",
    "director": "백서현",
    "philosophy": "평소 어떻게 생활하는지 듣는 것부터 시작합니다.",
    "portrait": 4,
    "address": "대구광역시 동구 달채움로 71, 6층"
  },
  {
    "id": "6",
    "region": "서울",
    "name": "차분결피부과",
    "director": "정유찬",
    "philosophy": "이미 편하게 자리 잡은 습관은 그대로 둡니다.",
    "portrait": 5,
    "address": "서울특별시 동작구 하루숲길 84, 2층"
  },
  {
    "id": "7",
    "region": "광주",
    "name": "모은하루피부과",
    "director": "문태오",
    "philosophy": "무엇이 달라졌는지 알 수 있게 한 번에 한 가지만 바꿔요.",
    "portrait": 6,
    "address": "광주광역시 동구 바람결빛길 97, 3층"
  },
  {
    "id": "8",
    "region": "경기",
    "name": "잔빛결피부과",
    "director": "박서안",
    "philosophy": "내가 이해하고 기억할 수 있을 만큼 단순하게 관리해요.",
    "portrait": 7,
    "address": "경기도 성남시 분당구 온날빛로 23, 4층"
  },
  {
    "id": "9",
    "region": "경기",
    "name": "해온담피부과",
    "director": "류지환",
    "philosophy": "바르는 동안 느끼는 불편도 그냥 넘기지 않습니다.",
    "portrait": 8,
    "address": "경기도 구리시 고요이음길 36, 5층"
  },
  {
    "id": "10",
    "region": "서울",
    "name": "소담온피부과",
    "director": "신하은",
    "philosophy": "특별한 날보다 평소에 어떤 관리를 하는지 먼저 물어요.",
    "portrait": 9,
    "address": "서울특별시 강서구 가온별길 49, 6층"
  },
  {
    "id": "11",
    "region": "경기",
    "name": "이음결피부과",
    "director": "서진우",
    "philosophy": "익숙한 생활 리듬에서 각자에게 맞는 순서를 찾습니다.",
    "portrait": 10,
    "address": "경기도 안양시 동안구 이슬마루로 62, 2층"
  },
  {
    "id": "12",
    "region": "서울",
    "name": "맑은여백피부과",
    "director": "양다인",
    "philosophy": "바쁜 아침에도 손이 가는 단계부터 생각해요.",
    "portrait": 11,
    "address": "서울특별시 강서구 여백정원길 75, 3층"
  },
  {
    "id": "13",
    "region": "대전",
    "name": "담빛온피부과",
    "director": "권윤서",
    "philosophy": "작은 변화는 하루보다 한 주를 돌아볼 때 더 잘 보여요.",
    "portrait": 12,
    "address": "대전광역시 유성구 담빛여울로 88, 4층"
  },
  {
    "id": "14",
    "region": "서울",
    "name": "노을결피부과",
    "director": "이현결",
    "philosophy": "오늘만 다른지, 평소에도 그런지부터 물어봅니다.",
    "portrait": 13,
    "address": "서울특별시 용산구 노을나루길 101, 5층"
  },
  {
    "id": "15",
    "region": "경기",
    "name": "바른여름피부과",
    "director": "임수안",
    "philosophy": "새 단계는 매일 하던 일 뒤에 붙이면 기억하기 쉬워요.",
    "portrait": 14,
    "address": "경기도 평택시 솔빛마루길 27, 6층"
  },
  {
    "id": "16",
    "region": "서울",
    "name": "아침결피부과",
    "director": "조민재",
    "philosophy": "어떤 점이 불편한지 각자의 말로 먼저 듣습니다.",
    "portrait": 15,
    "address": "서울특별시 관악구 은새벽로 40, 2층"
  },
  {
    "id": "17",
    "region": "경기",
    "name": "결온재피부과",
    "director": "차유하",
    "philosophy": "평일과 주말에 지키기 쉬운 순서가 다를 수 있어요.",
    "portrait": 16,
    "address": "경기도 고양시 덕양구 나린봄길 53, 3층"
  },
  {
    "id": "18",
    "region": "인천",
    "name": "물빛담피부과",
    "director": "오준온",
    "philosophy": "한 번에 오래 관리하기보다 짧게 자주 하는 편이 좋아요.",
    "portrait": 17,
    "address": "인천광역시 연수구 물빛서정로 66, 4층"
  },
  {
    "id": "19",
    "region": "서울",
    "name": "해솔결피부과",
    "director": "배선우",
    "philosophy": "거울에 보이는 모습만큼 피부에서 느끼는 감각도 중요해요.",
    "portrait": 18,
    "address": "서울특별시 강남구 해솔여백길 79, 5층"
  },
  {
    "id": "20",
    "region": "경기",
    "name": "채움하루피부과",
    "director": "장여은",
    "philosophy": "왜 하는지 스스로 설명할 수 있는 단계만 남겨요.",
    "portrait": 19,
    "address": "경기도 광명시 너른아침길 92, 6층"
  },
  {
    "id": "21",
    "region": "서울",
    "name": "눈부심결피부과",
    "director": "강시온",
    "philosophy": "계절이 바뀌면 피부에서 무엇이 달라졌는지 먼저 봅니다.",
    "portrait": 20,
    "address": "서울특별시 서대문구 은빛뜨락로 105, 2층"
  },
  {
    "id": "22",
    "region": "서울",
    "name": "온기담피부과",
    "director": "홍유담",
    "philosophy": "눈에 띄는 변화보다 오늘도 편하게 할 수 있는지 봐요.",
    "portrait": 21,
    "address": "서울특별시 송파구 조용한결길 31, 3층"
  },
  {
    "id": "23",
    "region": "울산",
    "name": "새벽결피부과",
    "director": "전도겸",
    "philosophy": "다른 사람의 루틴보다 내 생활에 맞는 기준을 찾습니다.",
    "portrait": 22,
    "address": "울산광역시 남구 달빛문득길 44, 4층"
  },
  {
    "id": "24",
    "region": "부산",
    "name": "파도여백피부과",
    "director": "고나연",
    "philosophy": "햇빛 아래 있는 시간이 날마다 얼마나 다른지 돌아봐요.",
    "portrait": 23,
    "address": "부산광역시 남구 바다여백로 57, 5층"
  },
  {
    "id": "25",
    "region": "경기",
    "name": "사이결피부과",
    "director": "하서율",
    "philosophy": "빠뜨린 날이 있어도 다음 날 가볍게 다시 시작할 수 있어야 해요.",
    "portrait": 24,
    "address": "경기도 수원시 팔달구 아침사이길 70, 6층"
  },
  {
    "id": "26",
    "region": "경기",
    "name": "느린아침피부과",
    "director": "구하람",
    "philosophy": "하던 일을 하나씩 보면 줄여도 되는 단계가 보여요.",
    "portrait": 25,
    "address": "경기도 안양시 동안구 푸른정적길 83, 2층"
  },
  {
    "id": "27",
    "region": "경남",
    "name": "푸른결재피부과",
    "director": "남연수",
    "philosophy": "피부 관리에도 부담이 덜한 속도가 있다고 생각해요.",
    "portrait": 26,
    "address": "경상남도 창원시 성산구 결온누리로 96, 3층"
  },
  {
    "id": "28",
    "region": "전북",
    "name": "연한빛피부과",
    "director": "송지호",
    "philosophy": "생활이 바뀌면 익숙한 루틴부터 다시 살펴봅니다.",
    "portrait": 27,
    "address": "전북특별자치도 전주시 덕진구 연빛정원길 22, 4층"
  },
  {
    "id": "29",
    "region": "대구",
    "name": "따뜻한결피부과",
    "director": "황서이",
    "philosophy": "매일 쓰는 물건과 관리하는 장소에 꾸준함의 답이 있어요.",
    "portrait": 28,
    "address": "대구광역시 중구 온결마당로 35, 5층"
  },
  {
    "id": "30",
    "region": "강원",
    "name": "솔바람결피부과",
    "director": "최이준",
    "philosophy": "무엇을 바를지 정하기 전에 오늘 피부 느낌부터 돌아봐요.",
    "portrait": 29,
    "address": "강원특별자치도 강릉시 바람서원길 48, 6층"
  }
];
