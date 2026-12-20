// Fictional sample profiles. Only regional counts are carried over.
const stockistCandidates = [
  {
    "id": "1",
    "region": "서울",
    "name": "소하결 스킨룸",
    "director": "한서온",
    "philosophy": "피부 관리가 오래가려면 내 생활에 들어올 수 있어야 해요. 매일 무리 없이 이어갈 한 가지부터 시작합니다.",
    "portrait": 0
  },
  {
    "id": "2",
    "region": "경기",
    "name": "온채움 스킨룸",
    "director": "윤도하",
    "philosophy": "무엇을 더할지 정하기 전에, 지금 하고 있는 관리를 얼마나 편하게 이어가는지 먼저 살펴봐요.",
    "portrait": 1
  },
  {
    "id": "3",
    "region": "경기",
    "name": "결로움 스킨룸",
    "director": "김이담",
    "philosophy": "아침과 저녁의 피부 감각이 다를 수 있어요. 그날 느낀 변화를 한 번 더 들여다보는 데서 시작합니다.",
    "portrait": 2
  },
  {
    "id": "4",
    "region": "서울",
    "name": "하루여백 스킨룸",
    "director": "최가온",
    "philosophy": "계획을 빼곡하게 채우기보다 바쁜 날에도 놓치지 않을 순서를 함께 생각합니다.",
    "portrait": 3
  },
  {
    "id": "5",
    "region": "대구",
    "name": "나린빛 스킨룸",
    "director": "백서현",
    "philosophy": "같은 계절에도 각자 보내는 하루가 달라요. 실제 생활을 듣는 것이 관리의 첫 단계라고 생각합니다.",
    "portrait": 4
  },
  {
    "id": "6",
    "region": "서울",
    "name": "차분결 스킨룸",
    "director": "정유찬",
    "philosophy": "스킨케어는 잘하고 있는 일을 발견하는 데서도 시작해요. 이미 편하게 자리 잡은 습관을 존중합니다.",
    "portrait": 5
  },
  {
    "id": "7",
    "region": "광주",
    "name": "모은하루 스킨룸",
    "director": "문태오",
    "philosophy": "여러 가지를 한꺼번에 바꾸면 무엇이 편해졌는지 알기 어려워요. 한 번에 한 가지씩 살펴봅니다.",
    "portrait": 6
  },
  {
    "id": "8",
    "region": "경기",
    "name": "잔빛결 스킨룸",
    "director": "박서안",
    "philosophy": "관리의 기준은 많을수록 좋은 게 아니에요. 내가 이해하고 기억할 수 있을 만큼 단순하게 두는 편입니다.",
    "portrait": 7
  },
  {
    "id": "9",
    "region": "경기",
    "name": "해온담 스킨룸",
    "director": "류지환",
    "philosophy": "기분 좋게 계속할 수 있는 루틴을 중요하게 생각해요. 사용하는 순간의 느낌도 온전히 들어봅니다.",
    "portrait": 8
  },
  {
    "id": "10",
    "region": "서울",
    "name": "소담온 스킨룸",
    "director": "신하은",
    "philosophy": "특별한 하루의 관리보다 평소에 어떤 생활을 하는지 먼저 이야기합니다.",
    "portrait": 9
  },
  {
    "id": "11",
    "region": "경기",
    "name": "이음결 스킨룸",
    "director": "서진우",
    "philosophy": "모든 사람에게 맞는 한 가지 순서가 있다고 생각하지 않아요. 익숙한 생활 리듬에서 각자의 답을 찾아요.",
    "portrait": 10
  },
  {
    "id": "12",
    "region": "서울",
    "name": "맑은여백 스킨룸",
    "director": "양다인",
    "philosophy": "관리하는 시간이 부담스럽지 않으면 좋겠어요. 바쁜 아침에도 손이 가는 단계부터 생각합니다.",
    "portrait": 11
  },
  {
    "id": "13",
    "region": "대전",
    "name": "담빛온 스킨룸",
    "director": "권윤서",
    "philosophy": "작은 변화는 하루보다 한 주를 돌아볼 때 더 보일 때가 있어요. 조급해하지 않고 관찰하는 편입니다.",
    "portrait": 12
  },
  {
    "id": "14",
    "region": "서울",
    "name": "노을결 스킨룸",
    "director": "이현결",
    "philosophy": "오늘의 상태와 늘 느끼는 상태를 구분해서 듣습니다. 그 차이가 다음 대화의 출발점이 됩니다.",
    "portrait": 13
  },
  {
    "id": "15",
    "region": "경기",
    "name": "바른여름 스킨룸",
    "director": "임수안",
    "philosophy": "새로운 습관은 이미 하고 있는 일 옆에 붙여두면 자연스럽게 이어져요. 그렇게 무리 없는 순서를 찾습니다.",
    "portrait": 14
  },
  {
    "id": "16",
    "region": "서울",
    "name": "아침결 스킨룸",
    "director": "조민재",
    "philosophy": "피부에 대한 걱정은 사람마다 말하는 방식이 달라요. 먼저 각자가 느끼는 불편을 충분히 듣습니다.",
    "portrait": 15
  },
  {
    "id": "17",
    "region": "경기",
    "name": "결온재 스킨룸",
    "director": "차유하",
    "philosophy": "늘 같은 루틴을 지킬 필요는 없다고 생각해요. 평일과 주말에 이어가기 쉬운 방식부터 골라봅니다.",
    "portrait": 16
  },
  {
    "id": "18",
    "region": "인천",
    "name": "물빛담 스킨룸",
    "director": "오준온",
    "philosophy": "하루에 시간을 조금씩 내는 것이 한 번에 많은 시간을 쓰는 것보다 편하게 느껴질 때가 있어요.",
    "portrait": 17
  },
  {
    "id": "19",
    "region": "서울",
    "name": "해솔결 스킨룸",
    "director": "배선우",
    "philosophy": "거울로 보이는 모습만큼 피부에서 느끼는 감각도 중요하게 생각합니다.",
    "portrait": 18
  },
  {
    "id": "20",
    "region": "경기",
    "name": "채움하루 스킨룸",
    "director": "장여은",
    "philosophy": "오래 유지할 수 있는 관리는 대개 설명이 간단해요. 왜 이 단계를 하는지 스스로 말할 수 있으면 충분합니다.",
    "portrait": 19
  },
  {
    "id": "21",
    "region": "서울",
    "name": "눈부심결 스킨룸",
    "director": "강시온",
    "philosophy": "계절이 바뀔 때는 무엇을 늘릴지보다 뭐가 달라졌는지 먼저 보는 편입니다.",
    "portrait": 20
  },
  {
    "id": "22",
    "region": "서울",
    "name": "온기담 스킨룸",
    "director": "홍유담",
    "philosophy": "눈에 띄는 변화보다 오늘도 편하게 할 수 있는지에 마음을 더 둡니다.",
    "portrait": 21
  },
  {
    "id": "23",
    "region": "울산",
    "name": "새벽결 스킨룸",
    "director": "전도겸",
    "philosophy": "관리의 목표는 각자 다를 수 있어요. 다른 사람의 루틴과 비교하기보다 내 기준을 만드는 걸 권합니다.",
    "portrait": 22
  },
  {
    "id": "24",
    "region": "부산",
    "name": "파도여백 스킨룸",
    "director": "고나연",
    "philosophy": "햇빛을 많이 마주하는 날과 집에 머무는 날은 다르죠. 내가 보내는 하루를 먼저 그려봅니다.",
    "portrait": 23
  },
  {
    "id": "25",
    "region": "경기",
    "name": "사이결 스킨룸",
    "director": "하서율",
    "philosophy": "빠뜨린 날이 있어도 다시 평소로 돌아갈 수 있어야 해요. 완벽함보다 반복하기 쉬운 루틴을 좋아합니다.",
    "portrait": 24
  },
  {
    "id": "26",
    "region": "경기",
    "name": "느린아침 스킨룸",
    "director": "구하람",
    "philosophy": "한 단계씩 돌아보면 줄여도 되는 것이 보일 때가 있어요. 여유가 생기는 것도 좋은 변화라고 생각합니다.",
    "portrait": 25
  },
  {
    "id": "27",
    "region": "경남",
    "name": "푸른결재 스킨룸",
    "director": "남연수",
    "philosophy": "피부를 돌보는 일에도 쉬어 갈 여백이 필요해요. 편안한 속도를 찾는 게 중요합니다.",
    "portrait": 26
  },
  {
    "id": "28",
    "region": "전북",
    "name": "연한빛 스킨룸",
    "director": "송지호",
    "philosophy": "생활이 바뀌면 관리도 바뀔 수 있어요. 익숙한 습관을 그대로 가져갈 수 있는지 먼저 살펴봅니다.",
    "portrait": 27
  },
  {
    "id": "29",
    "region": "대구",
    "name": "따뜻한결 스킨룸",
    "director": "황서이",
    "philosophy": "매일 쓰는 물건과 관리하는 장소를 살펴보면 꾸준히 이어 갈 힌트가 보여요.",
    "portrait": 28
  },
  {
    "id": "30",
    "region": "강원",
    "name": "솔바람결 스킨룸",
    "director": "최이준",
    "philosophy": "무엇을 바를지 결정하기 전에 오늘 피부가 어떤 느낌이었는지 가볍게 돌아봅니다.",
    "portrait": 29
  }
];
