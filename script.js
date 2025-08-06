// script.js

const questions = [
  ["사람들과 어울릴 때 에너지가 충전된다", "E"],
  ["혼자 있는 시간이 필요하다", "I"],
  ["사실 위주로 말하는 편이다", "S"],
  ["상상과 영감을 중시한다", "N"],
  ["논리적으로 결정을 내린다", "T"],
  ["사람의 감정을 고려해 결정한다", "F"],
  ["계획을 세워 움직이는 편이다", "J"],
  ["즉흥적으로 행동하는 편이다", "P"]
];

const fengshuiMap = {
  'INFP_A': "감성적이고 유연한 기질로 유혈형(遊穴) 명당을 선호합니다. 남동향의 포근한 주거지 추천.",
  'INFP_B': "직관과 창의성이 뛰어나며 겸혈형(鈐穴)에 잘 반응합니다. 산록형, 풍경지향형 토지 적합.",
  'ESTJ_O': "조직적이고 추진력 있는 성향으로 돌혈형(突穴)을 선호합니다. 중심 상업지나 진출입 강한 곳 추천.",
  'ENFP_AB': "활동성과 감수성이 조화를 이루며 와혈형(臥穴) 지형에 안정감을 느낍니다. 용맥 부드러운 전원지 추천.",
  'default': "기본 성향 분석 중입니다. 풍수지인 유형은 커스터마이징 가능합니다."
};

const container = document.getElementById("questions");
questions.forEach((q, i) => {
  const div = document.createElement("div");
  div.className = "question";
  div.innerHTML = `
    <p>${i+1}. ${q[0]}</p>
    <label><input type="radio" name="q${i}" value="yes" required> 예</label>
    <label><input type="radio" name="q${i}" value="no"> 아니오</label>
  `;
  container.appendChild(div);
});

document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;
  const blood = document.getElementById("blood").value;

  const scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
  questions.forEach((q, i) => {
    const val = document.querySelector(`input[name=q${i}]:checked`).value;
    if (val === "yes") scores[q[1]]++;
  });

  const mbti =
    (scores.E >= scores.I ? "E" : "I") +
    (scores.S >= scores.N ? "S" : "N") +
    (scores.T >= scores.F ? "T" : "F") +
    (scores.J >= scores.P ? "J" : "P");

  const key = `${mbti}_${blood}`;
  const recommendation = fengshuiMap[key] || fengshuiMap['default'];

  const resultBox = document.getElementById("result");
  resultBox.innerHTML = `
    <h2>🌟 분석 결과 🌟</h2>
    <p><strong>이름:</strong> ${name}</p>
    <p><strong>나이:</strong> ${age}세</p>
    <p><strong>성별:</strong> ${gender}</p>
    <p><strong>혈액형:</strong> ${blood}</p>
    <p><strong>MBTI 유형:</strong> ${mbti}</p>
    <p><strong>풍수 성향 분석:</strong> ${recommendation}</p>
  `;
  resultBox.style.display = "block";
});
