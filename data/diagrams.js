// Crisp, textbook-grade inline SVG diagrams for Korean Pharmacopoeia & Pharmaceutics
window.SVG_DIAGRAMS = {
  rheology_curves: {
    title: "레올로지(유변학) 4대 흐름곡선 & 틱소트로피(요변성) 그래프",
    caption: "X축: 전단응력(Shear Stress, 힘) / Y축: 전단속도(Shear Rate, 흐름). 소성(항복점 존재), 유사소성(전단박화), 딜레이턴트(전단후화), 틱소트로피(히스테리시스 루프)를 한눈에 비교!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="280" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <!-- Left panel: 4 Flow Curves -->
      <text x="190" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">① 4대 흐름 곡선 (Rheogram)</text>
      <!-- Axes -->
      <line x1="55" y1="230" x2="345" y2="230" stroke="#334155" stroke-width="2"/>
      <line x1="55" y1="230" x2="55" y2="42" stroke="#334155" stroke-width="2"/>
      <polygon points="345,230 337,226 337,234" fill="#334155"/>
      <polygon points="55,42 51,50 59,50" fill="#334155"/>
      <text x="200" y="254" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">전단응력 (Shear Stress, F)</text>
      <text x="22" y="138" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569" transform="rotate(-90 22 138)">전단속도 (Shear Rate, G)</text>
      <text x="48" y="242" font-size="10.5" fill="#64748b">0</text>

      <!-- Newtonian: straight line through origin -->
      <line x1="55" y1="230" x2="265" y2="60" stroke="#2563eb" stroke-width="2.6"/>
      <text x="242" y="54" font-size="11" font-weight="700" fill="#2563eb">뉴턴 (물·글리세린)</text>

      <!-- Pseudoplastic: convex upward from origin (shear thinning) -->
      <path d="M 55 230 Q 105 185, 190 56" fill="none" stroke="#16a34a" stroke-width="2.6"/>
      <text x="132" y="54" font-size="11" font-weight="700" fill="#16a34a">유사소성 (점도↓·점안액)</text>

      <!-- Plastic (Bingham): starts at yield value on X-axis then straight -->
      <path d="M 118 230 Q 130 220, 145 202 L 298 92" fill="none" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="118" y1="230" x2="145" y2="202" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,3"/>
      <circle cx="118" cy="230" r="4" fill="#dc2626"/>
      <text x="118" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">항복점(f)</text>
      <text x="292" y="86" font-size="11" font-weight="700" fill="#dc2626">소성 (케첩·연고)</text>

      <!-- Dilatant: concave upward / bends toward X axis (shear thickening) -->
      <path d="M 55 230 Q 195 215, 325 148" fill="none" stroke="#d97706" stroke-width="2.6"/>
      <text x="275" y="172" font-size="11" font-weight="700" fill="#b45309">딜레이턴트</text>
      <text x="262" y="185" font-size="10" fill="#b45309">(전단후화·고농도 현탁제)</text>

      <!-- Divider -->
      <line x1="385" y1="20" x2="385" y2="262" stroke="#cbd5e1" stroke-dasharray="4,4"/>

      <!-- Right panel: Thixotropy -->
      <text x="572" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">② 틱소트로피 (요변성, Thixotropy)</text>
      <line x1="435" y1="230" x2="725" y2="230" stroke="#334155" stroke-width="2"/>
      <line x1="435" y1="230" x2="435" y2="42" stroke="#334155" stroke-width="2"/>
      <polygon points="725,230 717,226 717,234" fill="#334155"/>
      <polygon points="435,42 431,50 439,50" fill="#334155"/>
      <text x="580" y="254" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">전단응력 (Shear Stress)</text>
      <text x="412" y="138" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569" transform="rotate(-90 412 138)">전단속도 (Shear Rate)</text>

      <!-- Hysteresis loop -->
      <path d="M 480 230 Q 595 190, 675 68 Q 545 105, 480 230 Z" fill="#8b5cf6" fill-opacity="0.16"/>
      <!-- Up-curve -->
      <path d="M 480 230 Q 595 190, 675 68" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
      <!-- Down-curve -->
      <path d="M 675 68 Q 545 105, 480 230" fill="none" stroke="#ec4899" stroke-width="2.6" stroke-dasharray="6,3"/>

      <!-- Arrows & labels -->
      <text x="615" y="168" font-size="11" font-weight="700" fill="#7c3aed">상승곡선 (Gel→Sol)</text>
      <text x="615" y="181" font-size="10" fill="#6d28d9">흔들면 점도↓ 묽어짐</text>
      <text x="462" y="112" font-size="11" font-weight="700" fill="#db2777">하강곡선 (Sol→Gel)</text>
      <text x="462" y="125" font-size="10" fill="#be185d">방치하면 서서히 회복</text>
      <text x="572" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">히스테리시스</text>
      <text x="572" y="161" text-anchor="middle" font-size="10" fill="#4c1d95">루프 (요변성 크기)</text>
    </svg>`
  },

  angle_repose_contact: {
    title: "안식각(흐름성) vs 접촉각(습윤성) & 입자경 측정 도해",
    caption: "안식각(θ)이 작을수록 유동성(흐름성)↑ · 입자경이 크면 잘 흘러 안식각↓ / 접촉각(θ)이 작을수록 습윤성(젖음성)↑",
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="250" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <!-- Panel 1: Angle of Repose -->
      <text x="190" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">① 안식각 (Angle of Repose) → 유동성</text>
      <!-- Good flow (low angle, large particles) -->
      <polygon points="35,180 115,125 195,180" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <line x1="25" y1="180" x2="205" y2="180" stroke="#334155" stroke-width="2"/>
      <path d="M 168 180 A 28 28 0 0 0 173 165" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="155" y="174" font-size="11" font-weight="700" fill="#1d4ed8">θ 작음</text>
      <text x="115" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">유동성 좋음 (&lt;30~35°)</text>
      <text x="115" y="216" text-anchor="middle" font-size="10" fill="#475569">입자경 ↑ · 활택제 첨가 · 건조</text>

      <!-- Poor flow (high angle, small cohesive particles) -->
      <polygon points="245,180 295,62 345,180" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <line x1="230" y1="180" x2="360" y2="180" stroke="#334155" stroke-width="2"/>
      <path d="M 325 180 A 20 20 0 0 0 335 158" fill="none" stroke="#dc2626" stroke-width="2"/>
      <text x="315" y="172" font-size="11" font-weight="700" fill="#b91c1c">θ 큼</text>
      <text x="295" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">유동성 나쁨 (&gt;40°)</text>
      <text x="295" y="216" text-anchor="middle" font-size="10" fill="#475569">입자경 ↓(응집) · 함수량/습도 ↑</text>
      <text x="190" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">공식: tan θ = h / r (Carr 압축률·Hausner비 모두 낮을수록 흐름성↑)</text>

      <line x1="385" y1="18" x2="385" y2="236" stroke="#cbd5e1" stroke-dasharray="4,4"/>

      <!-- Panel 2: Contact Angle -->
      <text x="572" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">② 접촉각 (Contact Angle) → 습윤성</text>
      <!-- Good wetting (small angle) -->
      <rect x="415" y="175" width="145" height="14" fill="#cbd5e1" rx="2"/>
      <path d="M 435 175 Q 488 130, 540 175 Z" fill="#38bdf8" fill-opacity="0.45" stroke="#0284c7" stroke-width="2"/>
      <line x1="435" y1="175" x2="478" y2="146" stroke="#0369a1" stroke-width="1.8" stroke-dasharray="3,2"/>
      <text x="488" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">θ &lt; 90° (작음)</text>
      <text x="488" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">친수성 · 습윤성 우수</text>
      <text x="488" y="222" text-anchor="middle" font-size="10" fill="#475569">물방울이 넓게 퍼짐 (θ=0° 완전습윤)</text>

      <!-- Poor wetting (large angle) -->
      <rect x="595" y="175" width="145" height="14" fill="#cbd5e1" rx="2"/>
      <path d="M 642 175 C 618 140, 640 105, 668 105 C 696 105, 718 140, 694 175 Z" fill="#fb923c" fill-opacity="0.45" stroke="#ea580c" stroke-width="2"/>
      <text x="668" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">θ &gt; 90° (큼)</text>
      <text x="668" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">소수성 · 습윤성 불량</text>
      <text x="668" y="222" text-anchor="middle" font-size="10" fill="#475569">물방울이 동그랗게 뭉침</text>
    </svg>`
  },

  kp_temperatures: {
    title: "대한약전(KP 12) 통칙 온도 기준 눈금자",
    caption: "기출 1순위! 표준온도(20℃) · 상온(15~25℃, 냉침 동일) · 실온(1~30℃, 제제 기본보존) · 냉소(1~15℃) · 냉수(≤10℃) · 온침(35~45℃) · 온탕(60~70℃) · 열탕(약 100℃)",
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="220" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <text x="380" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">대한약전(KP 12) 규정 온도 한눈에 비교 (℃)</text>

      <!-- Main Ruler Line: 0°C at x=45, 100°C at x=715 (scale: 6.7px per °C) -->
      <line x1="45" y1="115" x2="715" y2="115" stroke="#334155" stroke-width="2.5"/>
      <!-- Ticks -->
      <g font-size="10.5" fill="#475569" text-anchor="middle">
        <line x1="45" y1="109" x2="45" y2="121" stroke="#334155" stroke-width="2"/><text x="45" y="135">0℃</text>
        <line x1="112" y1="109" x2="112" y2="121" stroke="#334155" stroke-width="1.5"/><text x="112" y="135">10</text>
        <line x1="145" y1="109" x2="145" y2="121" stroke="#334155" stroke-width="1.5"/><text x="145" y="135">15</text>
        <line x1="179" y1="107" x2="179" y2="123" stroke="#dc2626" stroke-width="2.5"/><text x="179" y="136" font-weight="700" fill="#dc2626">20</text>
        <line x1="212" y1="109" x2="212" y2="121" stroke="#334155" stroke-width="1.5"/><text x="212" y="135">25</text>
        <line x1="246" y1="109" x2="246" y2="121" stroke="#334155" stroke-width="1.5"/><text x="246" y="135">30</text>
        <line x1="280" y1="109" x2="280" y2="121" stroke="#334155" stroke-width="1.5"/><text x="280" y="135">35</text>
        <line x1="313" y1="109" x2="313" y2="121" stroke="#334155" stroke-width="1.5"/><text x="313" y="135">40</text>
        <line x1="347" y1="109" x2="347" y2="121" stroke="#334155" stroke-width="1.5"/><text x="347" y="135">45</text>
        <line x1="447" y1="109" x2="447" y2="121" stroke="#334155" stroke-width="1.5"/><text x="447" y="135">60</text>
        <line x1="514" y1="109" x2="514" y2="121" stroke="#334155" stroke-width="1.5"/><text x="514" y="135">70</text>
        <line x1="715" y1="109" x2="715" y2="121" stroke="#dc2626" stroke-width="2"/><text x="715" y="135" font-weight="700" fill="#dc2626">100℃</text>
      </g>

      <!-- Above ruler: 시험·보존 기준 -->
      <!-- 표준온도 20°C -->
      <rect x="132" y="42" width="94" height="22" rx="5" fill="#fee2e2" stroke="#dc2626"/>
      <text x="179" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">표준온도 20℃</text>
      <line x1="179" y1="64" x2="179" y2="107" stroke="#dc2626" stroke-dasharray="2,2"/>

      <!-- 상온 / 냉침 15~25°C -->
      <rect x="145" y="75" width="67" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/>
      <text x="179" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">상온·냉침</text>

      <!-- 미온 / 미온탕 30~40°C -->
      <rect x="246" y="75" width="67" height="22" rx="4" fill="#fef3c7" stroke="#d97706"/>
      <text x="279" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">미온(탕)</text>

      <!-- 온탕 / 온용매 60~70°C -->
      <rect x="447" y="75" width="67" height="22" rx="4" fill="#ffedd5" stroke="#ea580c"/>
      <text x="480" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#c2410c">온탕·온용매</text>

      <!-- 생약건조 ≤60°C -->
      <rect x="355" y="42" width="92" height="22" rx="5" fill="#ecfdf5" stroke="#059669"/>
      <text x="401" y="57" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">생약건조 ≤60℃</text>

      <!-- 열탕 / 수욕 100°C -->
      <rect x="645" y="65" width="98" height="32" rx="5" fill="#fee2e2" stroke="#dc2626"/>
      <text x="694" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">열탕·수욕</text>
      <text x="694" y="92" text-anchor="middle" font-size="9.5" fill="#991b1b">약 100℃</text>

      <!-- Below ruler: 실온, 냉소, 냉수, 온침 -->
      <!-- 냉수 ≤10°C -->
      <rect x="45" y="148" width="67" height="22" rx="4" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="78" y="163" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">냉수 ≤10℃</text>

      <!-- 냉소 1~15°C -->
      <rect x="52" y="176" width="93" height="22" rx="4" fill="#cffafe" stroke="#0891b2"/>
      <text x="98" y="191" text-anchor="middle" font-size="10" font-weight="700" fill="#0e7490">냉소 1~15℃</text>

      <!-- 실온 1~30°C -->
      <rect x="148" y="176" width="110" height="22" rx="4" fill="#ede9fe" stroke="#7c3aed"/>
      <text x="203" y="191" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">실온 1~30℃ (보존)</text>

      <!-- 온침 35~45°C -->
      <rect x="280" y="148" width="67" height="22" rx="4" fill="#fde68a" stroke="#b45309"/>
      <text x="313" y="163" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">온침 35~45</text>

      <!-- Note box -->
      <rect x="405" y="152" width="335" height="48" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="416" y="170" font-size="10.5" font-weight="700" fill="#1e293b">★ 시험 단골 구분 포인트</text>
      <text x="416" y="186" font-size="10" fill="#475569">• 시험 실시 = 상온(15~25℃) / 온도 영향 판정 = 표준온도(20℃)</text>
      <text x="416" y="197" font-size="10" fill="#475569">• 제제 기본 보존 = 실온(1~30℃) / 단일 온도 허용범위 = ±3℃</text>
    </svg>`
  },

  kp_sieve_stack: {
    title: "제제의 입도시험 체(Sieve) 쌓기 비교 — 과립제 vs 산제",
    caption: "과립제(10·12·42호, 20g) vs 산제(18·30·200호, 10g)! 200호 체 통과 10% 이하인 산제 = 세립!",
    svg: `<svg viewBox="0 0 760 255" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="255" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <!-- Left: Granules -->
      <text x="190" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1d4ed8">① 과립제 입도시험 (검체 20.0 g · 3분 흔듦)</text>
      <rect x="55" y="42" width="150" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="130" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">10호 체 (1700 μm)</text>
      <text x="220" y="64" font-size="11.5" font-weight="700" fill="#16a34a">→ 전량 통과 (100%)</text>

      <rect x="55" y="92" width="150" height="36" rx="6" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="130" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">12호 체 (1400 μm)</text>
      <text x="220" y="114" font-size="11.5" font-weight="700" fill="#d97706">→ 남는 것 5% 이하</text>

      <rect x="55" y="142" width="150" height="36" rx="6" fill="#93c5fd" stroke="#2563eb" stroke-width="1.8"/>
      <text x="130" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">42호 체 (355 μm)</text>
      <text x="220" y="164" font-size="11.5" font-weight="700" fill="#dc2626">→ 통과하는 것 15% 이하</text>

      <rect x="55" y="192" width="150" height="28" rx="6" fill="#e2e8f0" stroke="#64748b"/>
      <text x="130" y="210" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">수기 (받침통)</text>
      <text x="190" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">★ 30호(500μm) 체 남는 것 ≤5%면 붕해시험 면제!</text>

      <line x1="380" y1="18" x2="380" y2="240" stroke="#cbd5e1" stroke-dasharray="4,4"/>

      <!-- Right: Powders -->
      <text x="570" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">② 산제 입도시험 (검체 10.0 g · 3분 흔듦)</text>
      <rect x="420" y="42" width="150" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="495" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">18호 체 (850 μm)</text>
      <text x="585" y="64" font-size="11.5" font-weight="700" fill="#16a34a">→ 전량 통과 (100%)</text>

      <rect x="420" y="92" width="150" height="36" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/>
      <text x="495" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">30호 체 (500 μm)</text>
      <text x="585" y="114" font-size="11.5" font-weight="700" fill="#d97706">→ 남는 것 5% 이하 (적합)</text>

      <rect x="420" y="142" width="150" height="36" rx="6" fill="#86efac" stroke="#16a34a" stroke-width="1.8"/>
      <text x="495" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">200호 체 (75 μm)</text>
      <text x="585" y="159" font-size="11.5" font-weight="700" fill="#dc2626">→ 통과하는 것 10% 이하</text>
      <text x="585" y="174" font-size="10.5" font-weight="700" fill="#be123c">= "세립" 규정 적합!</text>

      <rect x="420" y="192" width="150" height="28" rx="6" fill="#e2e8f0" stroke="#64748b"/>
      <text x="495" y="210" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">수기 (받침통)</text>
      <text x="570" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">★ 암기: 과립(10·12·42 / 5%·15%) · 산제(18·30·200 / 5%·10%)</text>
    </svg>`
  },

  pk_curve_bcs: {
    title: "약동학 혈중농도 곡선 (Cmax·Tmax·AUC·MEC·MTC) & BCS 4군 매트릭스",
    caption: "치료역(MEC~MTC) 유지가 반복투여의 핵심! BCS 1군(고용해·고투과)만 용출시험으로 생물학적동등성(BE) 면제 가능!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="270" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <!-- Left: PK Curve -->
      <text x="200" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">① 경구투여 혈중농도-시간 곡선</text>
      <line x1="50" y1="225" x2="365" y2="225" stroke="#334155" stroke-width="2"/>
      <line x1="50" y1="225" x2="50" y2="40" stroke="#334155" stroke-width="2"/>
      <text x="205" y="248" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">시간 (Time)</text>
      <text x="20" y="135" text-anchor="middle" font-size="11" font-weight="600" fill="#475569" transform="rotate(-90 20 135)">혈중약물농도 (C)</text>

      <!-- MTC & MEC lines -->
      <line x1="50" y1="68" x2="355" y2="68" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,3"/>
      <text x="354" y="63" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">MTC (최소독성농도)</text>
      <line x1="50" y1="168" x2="355" y2="168" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5,3"/>
      <text x="354" y="163" text-anchor="end" font-size="10" font-weight="700" fill="#16a34a">MEC (최소유효농도)</text>

      <!-- Therapeutic Window shading -->
      <rect x="51" y="68" width="304" height="100" fill="#22c55e" fill-opacity="0.06"/>

      <!-- AUC fill + Curve -->
      <path d="M 50 225 C 72 215, 92 92, 130 92 C 175 92, 225 182, 345 218 L 345 225 Z" fill="#3b82f6" fill-opacity="0.16"/>
      <path d="M 50 225 C 72 215, 92 92, 130 92 C 175 92, 225 182, 345 218" fill="none" stroke="#1d4ed8" stroke-width="2.8"/>

      <!-- Cmax & Tmax markers -->
      <circle cx="130" cy="92" r="4.5" fill="#1d4ed8"/>
      <line x1="50" y1="92" x2="130" y2="92" stroke="#1d4ed8" stroke-dasharray="3,3"/>
      <line x1="130" y1="92" x2="130" y2="225" stroke="#1d4ed8" stroke-dasharray="3,3"/>
      <text x="135" y="88" font-size="11" font-weight="700" fill="#1e40af">Cmax (최고혈중농도)</text>
      <text x="130" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Tmax</text>
      <text x="190" y="205" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">AUC (노출량)</text>
      <text x="278" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">치료역 유지</text>
      <text x="278" y="137" text-anchor="middle" font-size="9.5" fill="#475569">최저 &gt; MEC, 최고 &lt; MTC</text>

      <line x1="395" y1="18" x2="395" y2="255" stroke="#cbd5e1" stroke-dasharray="4,4"/>

      <!-- Right: BCS 2x2 Matrix -->
      <text x="580" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">② BCS 생물약제학적 분류체계 (4군)</text>
      <text x="515" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">높은 용해도 (≤250mL)</text>
      <text x="665" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">낮은 용해도</text>
      <text x="424" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d" transform="rotate(-90 424 102)">높은 투과도 (≥90%)</text>
      <text x="424" y="192" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309" transform="rotate(-90 424 192)">낮은 투과도</text>

      <!-- Class 1 -->
      <rect x="442" y="56" width="146" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="515" y="78" text-anchor="middle" font-size="12.5" font-weight="800" fill="#166534">Class I (제1군)</text>
      <text x="515" y="96" text-anchor="middle" font-size="10.5" fill="#14532d">용해↑ · 투과↑</text>
      <text x="515" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">★ 생동성(BE) 면제 가능</text>
      <text x="515" y="128" text-anchor="middle" font-size="9.5" fill="#166534">(용출시험 대체 · 90%↑흡수)</text>

      <!-- Class 2 -->
      <rect x="596" y="56" width="146" height="86" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="669" y="78" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e40af">Class II (제2군)</text>
      <text x="669" y="96" text-anchor="middle" font-size="10.5" fill="#1e3a8a">용해↓ · 투과↑</text>
      <text x="669" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">★ 용출이 율속단계!</text>
      <text x="669" y="128" text-anchor="middle" font-size="9.5" fill="#1e40af">(서방정 목표 · IVIVC 우수)</text>

      <!-- Class 3 -->
      <rect x="442" y="150" width="146" height="86" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="515" y="172" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">Class III (제3군)</text>
      <text x="515" y="190" text-anchor="middle" font-size="10.5" fill="#78350f">용해↑ · 투과↓</text>
      <text x="515" y="207" text-anchor="middle" font-size="10" fill="#92400e">막투과가 율속단계</text>
      <text x="515" y="222" text-anchor="middle" font-size="9.5" fill="#78350f">(흡수 불완전)</text>

      <!-- Class 4 -->
      <rect x="596" y="150" width="146" height="86" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="669" y="172" text-anchor="middle" font-size="12.5" font-weight="800" fill="#991b1b">Class IV (제4군)</text>
      <text x="669" y="190" text-anchor="middle" font-size="10.5" fill="#7f1d1d">용해↓ · 투과↓</text>
      <text x="669" y="207" text-anchor="middle" font-size="10" fill="#991b1b">경구 흡수 가장 어려움</text>
      <text x="669" y="222" text-anchor="middle" font-size="9.5" fill="#7f1d1d">(비경구·가용화 검토)</text>
    </svg>`
  },

  emulsion_instability: {
    title: "유제 불안정화 4대 현상 (크리밍·응집·합일·파괴/전상) & HLB 스케일",
    caption: "크리밍·응집은 흔들면 재분산(가역적), 합일·파괴(Cracking)는 비가역적! HLB 3~6=W/O(Span), HLB 8~18=O/W(Tween)",
    svg: `<svg viewBox="0 0 760 245" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="245" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">① 유제 불안정화 과정 (가역 vs 비가역) & ② HLB 용도 스펙트럼</text>

      <!-- 4 Beakers -->
      <!-- 1. Normal -->
      <rect x="30" y="38" width="110" height="90" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <circle cx="58" cy="60" r="8" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="95" cy="58" r="8" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="75" cy="82" r="8" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="112" cy="88" r="8" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="55" cy="108" r="8" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="92" cy="112" r="8" fill="#fbbf24" stroke="#d97706"/>
      <text x="85" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">정상 유제 (균일)</text>

      <!-- 2. Creaming (reversible) -->
      <rect x="175" y="38" width="110" height="90" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <circle cx="195" cy="52" r="7.5" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="215" cy="52" r="7.5" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="235" cy="52" r="7.5" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="255" cy="52" r="7.5" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="205" cy="68" r="7.5" fill="#fbbf24" stroke="#d97706"/>
      <circle cx="245" cy="68" r="7.5" fill="#fbbf24" stroke="#d97706"/>
      <text x="230" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">크리밍 (가역적)</text>
      <text x="230" y="157" text-anchor="middle" font-size="9.5" fill="#475569">밀도차로 부상·침강</text>

      <!-- 3. Coalescence (irreversible) -->
      <rect x="320" y="38" width="110" height="90" rx="8" fill="#e0f2fe" stroke="#dc2626" stroke-width="1.8"/>
      <circle cx="356" cy="70" r="18" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
      <circle cx="395" cy="96" r="20" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
      <text x="375" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">합일 (비가역적)</text>
      <text x="375" y="157" text-anchor="middle" font-size="9.5" fill="#475569">액적이 합쳐져 커짐</text>

      <!-- 4. Cracking / Breaking -->
      <rect x="465" y="38" width="110" height="90" rx="8" fill="#e0f2fe" stroke="#dc2626" stroke-width="1.8"/>
      <rect x="466" y="39" width="108" height="38" rx="6" fill="#f59e0b"/>
      <text x="520" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">유상 (Oil)</text>
      <text x="520" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">수상 (Water)</text>
      <text x="520" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">파괴·파열 (비가역)</text>
      <text x="520" y="157" text-anchor="middle" font-size="9.5" fill="#475569">완전 2상 분리</text>

      <!-- 5. Phase Inversion -->
      <rect x="610" y="38" width="120" height="90" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <circle cx="640" cy="65" r="9" fill="#38bdf8" stroke="#0284c7"/>
      <circle cx="690" cy="65" r="9" fill="#38bdf8" stroke="#0284c7"/>
      <circle cx="665" cy="100" r="9" fill="#38bdf8" stroke="#0284c7"/>
      <text x="670" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">전상 (Phase Inversion)</text>
      <text x="670" y="157" text-anchor="middle" font-size="9.5" fill="#475569">O/W ↔ W/O 반전</text>

      <!-- HLB Bar -->
      <text x="30" y="185" font-size="11" font-weight="700" fill="#0f172a">HLB 스케일 (친유 → 친수):</text>
      <rect x="30" y="193" width="110" height="26" rx="4" fill="#fed7aa" stroke="#ea580c"/><text x="85" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">0~3 소포제</text>
      <rect x="145" y="193" width="130" height="26" rx="4" fill="#fde68a" stroke="#d97706"/><text x="210" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">3~6 W/O 유화(Span)</text>
      <rect x="280" y="193" width="105" height="26" rx="4" fill="#d9f99d" stroke="#65a30d"/><text x="332" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#3f6212">6~9 습윤제</text>
      <rect x="390" y="193" width="145" height="26" rx="4" fill="#bae6fd" stroke="#0284c7"/><text x="462" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#075985">8~18 O/W 유화(Tween)</text>
      <rect x="540" y="193" width="90" height="26" rx="4" fill="#c7d2fe" stroke="#4f46e5"/><text x="585" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#3730a3">13~15 세정</text>
      <rect x="635" y="193" width="95" height="26" rx="4" fill="#ddd6fe" stroke="#7c3aed"/><text x="682" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">15~18 가용화</text>
      <text x="380" y="236" text-anchor="middle" font-size="10" fill="#475569">★ Stokes 식: 침강속도 v = d²(ρs-ρ₀)g / 18η → 외상 점도(η)↑, 입자경(d)↓, 밀도차↓ 일수록 안정!</text>
    </svg>`
  },

  kp_containers_process: {
    title: "대한약전 용기 3단계 (밀폐·기밀·밀봉) & 당의·환제·습식과립 공정 순서",
    caption: "엄격도: 밀봉 > 기밀 > 밀폐 (상위 용기는 하위 용기 대체 가능, 역은 불가!) · 공정 순서는 국시/졸시 단골!",
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="250" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <!-- Top half: 3 Containers -->
      <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">① 대한약전 용기 3종 비교 (밀폐 → 기밀 → 밀봉 갈수록 엄격!)</text>

      <rect x="25" y="34" width="220" height="82" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/>
      <text x="135" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="#334155">밀폐용기 (Well-closed)</text>
      <text x="135" y="72" text-anchor="middle" font-size="10.5" fill="#475569">차단: 고형 이물 · 손실 방지</text>
      <text x="135" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">예: 종이상자 · 비닐봉지</text>
      <text x="135" y="104" text-anchor="middle" font-size="9.5" fill="#2563eb">적용: 생약, 정제, 캡슐제, 페이스트제</text>

      <text x="260" y="78" text-anchor="middle" font-size="16" font-weight="800" fill="#64748b">&lt;</text>

      <rect x="275" y="34" width="215" height="82" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="382" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e40af">기밀용기 (Tight)</text>
      <text x="382" y="72" text-anchor="middle" font-size="10.5" fill="#1e3a8a">차단: 고형+액상 · 풍화·흡습·증발</text>
      <text x="382" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">예: 유리병 · 캔 · 플라스틱용기</text>
      <text x="382" y="104" text-anchor="middle" font-size="9.5" fill="#1d4ed8">적용: 액제, 시럽, 엑스, 연고, 점안, 좌제</text>

      <text x="505" y="78" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626">&lt;</text>

      <rect x="520" y="34" width="215" height="82" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="627" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="#991b1b">밀봉용기 (Hermetic)</text>
      <text x="627" y="72" text-anchor="middle" font-size="10.5" fill="#7f1d1d">차단: 기체 · 미생물 침입 방지</text>
      <text x="627" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">예: 앰플 · 바이알 · 질소치환 포장</text>
      <text x="627" y="104" text-anchor="middle" font-size="9.5" fill="#dc2626">적용: 주사제, 관류제, 에어로솔제(내압)</text>

      <!-- Bottom half: Key Process Flowcharts -->
      <line x1="25" y1="130" x2="735" y2="130" stroke="#cbd5e1" stroke-dasharray="4,4"/>
      <text x="380" y="150" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">② 시험 단골 제조 공정 순서 (암기 필수 3종)</text>

      <!-- Sugar coating -->
      <text x="30" y="175" font-size="11" font-weight="700" fill="#7c3aed">• 당의(Sugar Coating):</text>
      <text x="165" y="175" font-size="11" fill="#1e293b">밀봉(방수·쉘락) → 선피 → 중피(원형화) → 본피·착색 → 광내기(카나우바납·파라핀)</text>

      <!-- Wet granulation -->
      <text x="30" y="201" font-size="11" font-weight="700" fill="#0369a1">• 습식과립 제조:</text>
      <text x="165" y="201" font-size="11" fill="#1e293b">원료분쇄 → 분급 → 혼합 → 연합(결합제) → 제립(조립) → 건조 → 정립</text>

      <!-- Pills & Decoction paste -->
      <text x="30" y="227" font-size="11" font-weight="700" fill="#15803d">• 환제 / 전고제 공정:</text>
      <text x="165" y="227" font-size="11" fill="#1e293b">환제(환괴→환주→환제주→절환→성환)  |  전고제(침출→농축→수고→연당→초당)</text>
    </svg>`
  },

  tdds_layers: {
    title: "약물저장조형 경피흡수제(TDDS) 5층 구조 & 경피투과 촉진기술",
    caption: "22국시 빈출! 박리지에서부터 위로: 박리지 → 점착제 → 조절막 → 약물저장조 → 지지체! 경피흡수의 최대 장벽(율속과정) = 각질층!",
    svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="225" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <text x="200" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">① 약물저장조형 패치 단면 (위→아래)</text>
      <!-- 5 Layers -->
      <rect x="40" y="38" width="220" height="26" rx="4" fill="#334155"/><text x="150" y="55" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">⑤ 지지체 (Backing Layer)</text>
      <rect x="40" y="67" width="220" height="32" rx="4" fill="#3b82f6"/><text x="150" y="87" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">④ 약물저장조 (Drug Reservoir)</text>
      <rect x="40" y="102" width="220" height="24" rx="4" fill="#10b981"/><text x="150" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">③ 방출조절막 (Rate-Controlling)</text>
      <rect x="40" y="129" width="220" height="24" rx="4" fill="#f59e0b"/><text x="150" y="145" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">② 점착제 (Adhesive)</text>
      <rect x="40" y="156" width="220" height="24" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-dasharray="4,2"/><text x="150" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">① 박리지 (Release Liner - 떼어냄)</text>

      <!-- Direction arrow -->
      <line x1="280" y1="172" x2="280" y2="48" stroke="#dc2626" stroke-width="2.5"/>
      <polygon points="280,42 275,52 285,52" fill="#dc2626"/>
      <text x="292" y="102" font-size="10.5" font-weight="700" fill="#dc2626">박리지로부터</text>
      <text x="292" y="116" font-size="10.5" font-weight="700" fill="#dc2626">이어지는 순서!</text>
      <text x="292" y="132" font-size="9.5" fill="#475569">점착→조절→저장→지지</text>

      <!-- Skin barrier below -->
      <rect x="40" y="190" width="320" height="22" rx="4" fill="#fed7aa" stroke="#ea580c"/>
      <text x="200" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">피부 각질층 (Stratum Corneum) = 경피흡수 최대 장벽(율속)</text>

      <line x1="390" y1="18" x2="390" y2="212" stroke="#cbd5e1" stroke-dasharray="4,4"/>

      <!-- Right: 4 Enhancement methods -->
      <text x="572" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">② 경피투과 촉진 기술 4대장</text>
      <rect x="410" y="38" width="325" height="36" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="422" y="54" font-size="11.5" font-weight="700" fill="#1d4ed8">⚡ 이온토포레시스 (Iontophoresis)</text>
      <text x="422" y="68" font-size="10" fill="#334155">전압/전기장으로 전하 띤 약물 피부 투과 촉진</text>

      <rect x="410" y="82" width="325" height="36" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="422" y="98" font-size="11.5" font-weight="700" fill="#047857">🔊 소노포레시스 (Sonophoresis)</text>
      <text x="422" y="112" font-size="10" fill="#334155">초음파로 각질층에 일시적 공극 형성 → 고분자 투과</text>

      <rect x="410" y="126" width="325" height="36" rx="6" fill="#fff1f2" stroke="#fda4af"/>
      <text x="422" y="142" font-size="11.5" font-weight="700" fill="#be123c">📍 마이크로니들 (Microneedle)</text>
      <text x="422" y="156" font-size="10" fill="#334155">각질층(10~20μm)만 물리적으로 뚫어 무통 전달</text>

      <rect x="410" y="170" width="325" height="36" rx="6" fill="#fefce8" stroke="#fde047"/>
      <text x="422" y="186" font-size="11.5" font-weight="700" fill="#a16207">🧪 프로드럭(Prodrug) & 흡수촉진제 & ODT</text>
      <text x="422" y="200" font-size="10" fill="#334155">지용성 관능기 도입 / 셀로판 밀봉포대(수화) / Azone</text>
    </svg>`
  },

  kp_dissolution_disintegration: {
    title: "대한약전 용출시험기(1~4법 · 싱커) & 붕해시험기 장치 도감",
    caption: "23국시·24모고 장치 그림 그대로 출제! 제2법 패들법의 '싱커(Sinker)'는 검체가 뜨는 것을 방지! 붕해시험기는 보조판(부상방지·마찰균일)·보조통(과립제) 사용!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="270" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <text x="235" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">① 용출시험기 (Dissolution Tester: 제1~4법)</text>

      <!-- Apparatus 1: Basket -->
      <path d="M 30 55 L 30 160 A 45 35 0 0 0 120 160 L 120 55" fill="#e0f2fe" fill-opacity="0.5" stroke="#0284c7" stroke-width="2"/>
      <line x1="75" y1="38" x2="75" y2="115" stroke="#475569" stroke-width="3"/>
      <rect x="61" y="115" width="28" height="34" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1.5" stroke-dasharray="3,2"/>
      <ellipse cx="75" cy="136" rx="8" ry="5" fill="#f97316"/>
      <text x="75" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">제1법: 회전검체통</text>
      <text x="75" y="224" text-anchor="middle" font-size="9.5" fill="#475569">(Basket 법)</text>

      <!-- Apparatus 2: Paddle + Sinker -->
      <path d="M 150 55 L 150 160 A 45 35 0 0 0 240 160 L 240 55" fill="#e0f2fe" fill-opacity="0.5" stroke="#0284c7" stroke-width="2"/>
      <line x1="195" y1="38" x2="195" y2="145" stroke="#475569" stroke-width="3"/>
      <polygon points="172,135 218,135 212,155 178,155" fill="#64748b" stroke="#334155" stroke-width="1.5"/>
      <!-- Sinker coil at bottom -->
      <rect x="183" y="168" width="24" height="12" rx="6" fill="#fef3c7" stroke="#dc2626" stroke-width="2"/>
      <line x1="188" y1="168" x2="188" y2="180" stroke="#dc2626" stroke-width="1.3"/>
      <line x1="195" y1="168" x2="195" y2="180" stroke="#dc2626" stroke-width="1.3"/>
      <line x1="202" y1="168" x2="202" y2="180" stroke="#dc2626" stroke-width="1.3"/>
      <text x="195" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">제2법: 패들 + 싱커</text>
      <text x="195" y="224" text-anchor="middle" font-size="9.5" fill="#b91c1c">(검체 부상 방지!)</text>

      <!-- Apparatus 4: Flow-Through Cell -->
      <path d="M 295 190 L 315 155 L 315 62 L 355 62 L 355 155 L 375 190 Z" fill="#e0f2fe" fill-opacity="0.5" stroke="#0284c7" stroke-width="2"/>
      <circle cx="335" cy="174" r="5" fill="#94a3b8"/>
      <ellipse cx="335" cy="112" rx="11" ry="6" fill="#f97316"/>
      <line x1="335" y1="198" x2="335" y2="45" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="3,2"/>
      <polygon points="335,40 331,48 339,48" fill="#0284c7"/>
      <text x="335" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">제4법: Flow-Through</text>
      <text x="335" y="224" text-anchor="middle" font-size="9.5" fill="#475569">(제3법: 왕복실린더)</text>
      <text x="235" y="248" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">시험액: 제1액(pH 1.2 위액) / 제2액(pH 6.8 장액) · 보조판 사용 안 함!</text>

      <line x1="435" y1="18" x2="435" y2="255" stroke="#cbd5e1" stroke-dasharray="4,4"/>

      <!-- Right: Disintegration Tester -->
      <text x="598" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">② 붕해시험기 (Disintegration Tester)</text>
      <!-- 1000 mL Beaker -->
      <rect x="470" y="50" width="150" height="145" rx="6" fill="#dcfce7" fill-opacity="0.5" stroke="#16a34a" stroke-width="2"/>
      <!-- 6 glass tubes -->
      <rect x="492" y="75" width="106" height="82" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="510" y1="75" x2="510" y2="157" stroke="#94a3b8"/>
      <line x1="528" y1="75" x2="528" y2="157" stroke="#94a3b8"/>
      <line x1="546" y1="75" x2="546" y2="157" stroke="#94a3b8"/>
      <line x1="564" y1="75" x2="564" y2="157" stroke="#94a3b8"/>
      <line x1="582" y1="75" x2="582" y2="157" stroke="#94a3b8"/>
      <!-- Mesh bottom -->
      <line x1="492" y1="157" x2="598" y2="157" stroke="#dc2626" stroke-width="3" stroke-dasharray="4,2"/>
      <!-- Up-down arrow -->
      <line x1="545" y1="36" x2="545" y2="75" stroke="#334155" stroke-width="3"/>
      <text x="575" y="45" font-size="10.5" font-weight="700" fill="#dc2626">↕ 29~32회/분</text>
      <text x="575" y="58" font-size="10" font-weight="700" fill="#dc2626">진폭 53~57mm</text>

      <!-- Specs callout -->
      <rect x="630" y="55" width="118" height="140" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="638" y="74" font-size="10.5" font-weight="700" fill="#0f172a">핵심 규격</text>
      <text x="638" y="92" font-size="9.5" fill="#334155">• 검체: 6개 (재시험 +12)</text>
      <text x="638" y="107" font-size="9.5" fill="#334155">• 온도: 37±2℃</text>
      <text x="638" y="122" font-size="9.5" fill="#334155">• 최고점: 액면아래 ≥15mm</text>
      <text x="638" y="137" font-size="9.5" fill="#334155">• 최저점: 바닥위 ≥25mm</text>
      <text x="638" y="155" font-size="9.5" font-weight="700" fill="#15803d">• 보조판: 부상방지</text>
      <text x="638" y="170" font-size="9.5" font-weight="700" fill="#15803d">• 보조통: 과립제용</text>
      <text x="638" y="185" font-size="9.5" fill="#dc2626">• 서방·저작·발포 면제</text>

      <text x="598" y="218" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">붕해시간: 캡슐(20분) · 나정/지용좌제(30분) · 코팅/환제/수용좌제(60분)</text>
      <text x="598" y="236" text-anchor="middle" font-size="10" fill="#475569">생약환제(1액60→2액60) · 장용정(1액120분 불붕해→2액60분 붕해)</text>
    </svg>`
  },

  dosage_forms_capsules: {
    title: "특수 정제 단면 (다층정·유핵정·장용정) · 캡슐 크기(000~5호) · 좌제 초회통과",
    caption: "경질캡슐은 번호가 작을수록 크다(000호 최대 > 5호 최소)! 배합금기 회피 = 다층정·유핵정! 직장 하부 투여 좌제만 간 초회통과 회피!",
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
      <rect width="760" height="250" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
      <!-- Section 1: Special Tablets -->
      <text x="145" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">① 배합금기 회피 특수 정제</text>
      <!-- Bilayer tablet -->
      <rect x="35" y="42" width="90" height="22" rx="8" fill="#3b82f6"/>
      <rect x="35" y="64" width="90" height="22" rx="8" fill="#f59e0b"/>
      <text x="80" y="57" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">약물 A층</text>
      <text x="80" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">약물 B층</text>
      <text x="80" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">다층정</text>
      <text x="80" y="118" text-anchor="middle" font-size="9.5" fill="#475569">배합변화 방지·단계방출</text>

      <!-- Core-coated tablet -->
      <ellipse cx="205" cy="64" rx="46" ry="26" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
      <ellipse cx="205" cy="64" rx="22" ry="12" fill="#dc2626"/>
      <text x="205" y="68" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">내핵정</text>
      <text x="205" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">유핵정</text>
      <text x="205" y="118" text-anchor="middle" font-size="9.5" fill="#475569">내핵+외층·장용화 유리</text>

      <!-- Section 2: Capsule Sizes -->
      <line x1="275" y1="18" x2="275" y2="128" stroke="#cbd5e1" stroke-dasharray="4,4"/>
      <text x="515" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">② 경질캡슐 크기 비교 (000호 최대 → 5호 최소) & 연질캡슐</text>
      <!-- Capsules descending -->
      <rect x="295" y="38" width="22" height="54" rx="11" fill="#2563eb"/><text x="306" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">000</text>
      <rect x="330" y="44" width="20" height="48" rx="10" fill="#3b82f6"/><text x="340" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">00</text>
      <rect x="362" y="50" width="18" height="42" rx="9" fill="#60a5fa"/><text x="371" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">0</text>
      <rect x="392" y="56" width="16" height="36" rx="8" fill="#60a5fa"/><text x="400" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">1</text>
      <rect x="420" y="61" width="14" height="31" rx="7" fill="#93c5fd"/><text x="427" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">2</text>
      <rect x="446" y="66" width="13" height="26" rx="6" fill="#93c5fd"/><text x="452" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">3</text>
      <rect x="470" y="70" width="12" height="22" rx="6" fill="#bfdbfe"/><text x="476" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">4</text>
      <rect x="493" y="74" width="10" height="18" rx="5" fill="#bfdbfe"/><text x="498" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">5</text>

      <!-- Soft capsule -->
      <ellipse cx="620" cy="65" rx="34" ry="20" fill="#fbbf24" fill-opacity="0.7" stroke="#d97706" stroke-width="2"/>
      <text x="620" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">연질캡슐</text>
      <text x="620" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">젤라틴 + 가소제(글리세린/소르비톨/PEG)</text>
      <text x="620" y="117" text-anchor="middle" font-size="9.5" fill="#475569">유성액·유성현탁액 충전 (수용액·에탄올 불가)</text>

      <!-- Bottom: Suppository First-Pass Effect -->
      <line x1="25" y1="136" x2="735" y2="136" stroke="#cbd5e1" stroke-dasharray="4,4"/>
      <text x="380" y="156" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">③ 좌제 투여 부위별 간 초회통과효과 (20·23국시 빈출!)</text>
      <rect x="35" y="168" width="325" height="66" rx="8" fill="#fee2e2" stroke="#dc2626"/>
      <text x="197" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">직장 상부 (상직장정맥 → 간문맥 → 간)</text>
      <text x="197" y="206" text-anchor="middle" font-size="10.5" fill="#7f1d1d">❌ 간 초회통과효과 발생! (약물 대사 소실)</text>
      <text x="197" y="222" text-anchor="middle" font-size="9.5" fill="#475569">기제: 카카오지(유성·30~36℃ 용융·결정다형·냉장) vs PEG(수용성·상온)</text>

      <rect x="395" y="168" width="335" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
      <text x="562" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">직장 하부 (중·하직장정맥 → 하대정맥 → 전신순환)</text>
      <text x="562" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">✅ 간 초회통과효과 회피! (설하정·박칼정·비점막·경피 동일)</text>
      <text x="562" y="222" text-anchor="middle" font-size="9.5" fill="#475569">★ 구강점막 중 트로키제는 침과 삼켜져 초회통과 회피 불가!</text>
    </svg>`
  }
};



// === 12 Additional Visual-First Textbook Diagrams (v2 Upgrade) ===

window.SVG_DIAGRAMS.ointment_cream_bases = {
  title: "연고 기제 4대 분류 & 크림제 (O/W 바니싱 vs W/O 콜드) 미세구조",
  caption: "친유성(소수성→흡수→W/O)일수록 밀폐·보습↑, 수세성↓ / 친수성(O/W→수용성 PEG)일수록 수세성↑, 도포감 산뜻!",
  svg: `<svg viewBox="0 0 780 300" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="300" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">연고 기제 친유성→친수성 스펙트럼 &amp; O/W vs W/O 크림 구조</text>

    <!-- Top Spectrum Bar -->
    <defs>
      <linearGradient id="lipGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#f59e0b"/>
        <stop offset="50%" stop-color="#10b981"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
    </defs>
    <rect x="30" y="38" width="720" height="10" rx="5" fill="url(#lipGrad)"/>
    <text x="30" y="61" font-size="10.5" font-weight="700" fill="#b45309">◀ 소수성·밀폐력↑·물 안씻김</text>
    <text x="750" y="61" text-anchor="end" font-size="10.5" font-weight="700" fill="#0369a1">친수성·수세성↑·산뜻함 ▶</text>

    <!-- 4 Boxes -->
    <rect x="24" y="72" width="174" height="108" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
    <text x="111" y="90" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">① 탄화수소(소수성)</text>
    <text x="34" y="108" font-size="10.2" fill="#334155">• 백색바셀린·황색바셀린</text>
    <text x="34" y="123" font-size="10.2" fill="#334155">• 유동파라핀·플라스티베이스</text>
    <text x="34" y="138" font-size="10.2" fill="#334155">• 단미연고 (물 불혼화)</text>
    <text x="34" y="156" font-size="10" font-weight="700" fill="#b45309">★ 안연고=건열멸균!</text>
    <text x="34" y="170" font-size="9.8" fill="#64748b">밀폐 보습 최고 / 세척 불가</text>

    <rect x="208" y="72" width="174" height="108" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="295" y="90" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">② 흡수기제 (무수/W/O)</text>
    <text x="218" y="108" font-size="10.2" fill="#334155">• 친수바셀린(콜레스테롤)</text>
    <text x="218" y="123" font-size="10.2" fill="#334155">• 정제라놀린(양모지)</text>
    <text x="218" y="138" font-size="10.2" fill="#334155">• 함수라놀린(물 25%)</text>
    <text x="218" y="156" font-size="10" font-weight="700" fill="#b45309">★ 다량의 물 흡수→W/O!</text>
    <text x="218" y="170" font-size="9.8" fill="#64748b">수세성 X (기름기 있음)</text>

    <rect x="392" y="72" width="174" height="108" rx="8" fill="#ecfdf5" stroke="#34d399" stroke-width="1.6"/>
    <text x="479" y="90" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">③ 유제성 (W/O &amp; O/W)</text>
    <text x="402" y="108" font-size="10.2" fill="#334155">• W/O: 콜드크림·흡수연고</text>
    <text x="402" y="123" font-size="10.2" fill="#334155">• O/W: 친수연고·바니싱크림</text>
    <text x="402" y="138" font-size="10.2" fill="#334155">• 유화제: SLS(O/W), Span</text>
    <text x="402" y="156" font-size="10" font-weight="700" fill="#047857">★ O/W=수세성·방부제필수</text>
    <text x="402" y="170" font-size="9.8" fill="#64748b">피부 도포감 우수</text>

    <rect x="576" y="72" width="180" height="108" rx="8" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.6"/>
    <text x="666" y="90" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">④ 수용성기제 (PEG)</text>
    <text x="586" y="108" font-size="10.2" fill="#334155">• 마크로골(PEG 400+4000)</text>
    <text x="586" y="123" font-size="10.2" fill="#334155">• 유분 0%, 완전 수세성</text>
    <text x="586" y="138" font-size="10.2" fill="#dc2626" font-weight="700">★ 배합금기: 탄닌·페놀·</text>
    <text x="596" y="152" font-size="10.2" fill="#dc2626" font-weight="700">살리실산·설폰아미드·요오드</text>
    <text x="586" y="170" font-size="9.8" fill="#64748b">흡습성 커서 피부 건조 주의</text>

    <!-- Bottom Comparison: O/W vs W/O -->
    <rect x="24" y="192" width="358" height="94" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.6"/>
    <circle cx="72" cy="239" r="32" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <circle cx="62" cy="230" r="8" fill="#fbbf24" stroke="#b45309"/>
    <circle cx="83" cy="233" r="7" fill="#fbbf24" stroke="#b45309"/>
    <circle cx="71" cy="252" r="9" fill="#fbbf24" stroke="#b45309"/>
    <text x="72" y="280" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">외상=물(W) / 내상=기름(O)</text>
    <text x="120" y="212" font-size="12" font-weight="800" fill="#1d4ed8">O/W 크림 (친수연고 · 바니싱크림)</text>
    <text x="120" y="230" font-size="10.5" fill="#1e293b">• HLB 8~16 (Tween, SLS) / 물로 잘 씻김</text>
    <text x="120" y="246" font-size="10.5" fill="#1e293b">• 전기전도성 O · 수용성 색소(메틸렌블루) 확산 O</text>
    <text x="120" y="262" font-size="10.5" fill="#1e293b">• 미생물 오염 쉬움 → 보존제·보습제(글리세린) 필수!</text>

    <rect x="398" y="192" width="358" height="94" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
    <circle cx="446" cy="239" r="32" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
    <circle cx="436" cy="230" r="8" fill="#38bdf8" stroke="#0369a1"/>
    <circle cx="457" cy="234" r="7" fill="#38bdf8" stroke="#0369a1"/>
    <circle cx="445" cy="252" r="9" fill="#38bdf8" stroke="#0369a1"/>
    <text x="446" y="280" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">외상=기름(O) / 내상=물(W)</text>
    <text x="494" y="212" font-size="12" font-weight="800" fill="#b45309">W/O 크림 (콜드크림 · 흡수연고)</text>
    <text x="494" y="230" font-size="10.5" fill="#1e293b">• HLB 3~6 (Span, 라놀린) / 물로 안 씻김</text>
    <text x="494" y="246" font-size="10.5" fill="#1e293b">• 전기전도성 X · 지용성 색소(수단 III) 확산 O</text>
    <text x="494" y="262" font-size="10.5" fill="#1e293b">• 수분 증발 억제·보습 우수 / 도포 시 청량감(콜드)</text>
  </svg>`
};

window.SVG_DIAGRAMS.suspension_stokes_floc = {
  title: "현탁제 Stokes 침강속도 식 & 응집체(Flocculated) vs 해교체(Deflocculated)",
  caption: "이상적 현탁제 = 조절된 응집체(Flocculated)! 침강은 빨라도 바닥에 케이킹(Caking)이 생기지 않아 흔들면 즉시 재분산됨!",
  svg: `<svg viewBox="0 0 780 285" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="285" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: Stokes Equation -->
    <rect x="18" y="16" width="278" height="252" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
    <text x="157" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">① Stokes 침강속도 식</text>
    <rect x="34" y="50" width="246" height="54" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="157" y="73" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">v = d² (ρs - ρ0) g / 18 η</text>
    <text x="157" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">침강속도(v)를 낮추는 3대 전략!</text>

    <text x="34" y="128" font-size="11.5" font-weight="800" fill="#dc2626">1) 입자경(d) 감소 → d² 제곱 비례!</text>
    <text x="44" y="144" font-size="10.5" fill="#334155">입자 크기를 1/2로 줄이면 침강속도 1/4!</text>
    <text x="34" y="168" font-size="11.5" font-weight="800" fill="#0f766e">2) 점도(η) 증가 → 반비례!</text>
    <text x="44" y="184" font-size="10.5" fill="#334155">현탁화제(CMC-Na·잔탄검·벤토나이트)</text>
    <text x="44" y="198" font-size="10.5" fill="#334155">첨가 (단, 너무 높으면 따르기/주입 곤란)</text>
    <text x="34" y="222" font-size="11.5" font-weight="800" fill="#7c3aed">3) 밀도차(ρs - ρ0) 최소화</text>
    <text x="44" y="238" font-size="10.5" fill="#334155">분산매 밀도↑ (글리세린·소르비톨 첨가)</text>
    <text x="44" y="256" font-size="10" font-weight="700" fill="#b45309">※ 전제: 구형·희석(≤2%)·층류·입자간섭 X</text>

    <!-- Middle: Flocculated -->
    <rect x="312" y="16" width="218" height="252" rx="10" fill="#ecfdf5" stroke="#34d399" stroke-width="1.8"/>
    <text x="421" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">② 응집체 (Flocculated) ★이상적</text>
    <!-- Bottle -->
    <rect x="381" y="50" width="80" height="106" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>
    <rect x="383" y="52" width="76" height="44" rx="6" fill="#e0f2fe"/>
    <text x="421" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">상등액 맑음</text>
    <!-- Loose flocculated network -->
    <rect x="383" y="96" width="76" height="58" rx="4" fill="#d1fae5"/>
    <circle cx="398" cy="110" r="5" fill="#047857"/><circle cx="409" cy="115" r="5" fill="#047857"/>
    <circle cx="422" cy="108" r="5" fill="#047857"/><circle cx="436" cy="116" r="5" fill="#047857"/>
    <circle cx="403" cy="130" r="5" fill="#047857"/><circle cx="418" cy="128" r="5" fill="#047857"/>
    <circle cx="433" cy="134" r="5" fill="#047857"/><circle cx="445" cy="126" r="5" fill="#047857"/>
    <circle cx="410" cy="145" r="5" fill="#047857"/><circle cx="428" cy="146" r="5" fill="#047857"/>
    <text x="421" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">침강용적(F=Vu/V0) 큼!</text>
    <text x="324" y="192" font-size="10.5" fill="#1e293b">• 느슨한 망상구조 (제타전위 ↓)</text>
    <text x="324" y="208" font-size="10.5" fill="#1e293b">• 침강속도 빠름 / 상등액 투명</text>
    <text x="324" y="224" font-size="10.5" font-weight="700" fill="#047857">• 케이킹(Caking) 없음!</text>
    <text x="324" y="240" font-size="10.5" font-weight="700" fill="#047857">• 살짝 흔들면 즉시 재분산 O</text>
    <text x="324" y="256" font-size="10" fill="#475569">• 전해질·계면활성제·고분자로 유도</text>

    <!-- Right: Deflocculated -->
    <rect x="544" y="16" width="218" height="252" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.8"/>
    <text x="653" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9f1239">③ 해교체 (Deflocculated) ⚠️케이킹</text>
    <!-- Bottle -->
    <rect x="613" y="50" width="80" height="106" rx="10" fill="#ffffff" stroke="#e11d48" stroke-width="2"/>
    <rect x="615" y="52" width="76" height="82" rx="6" fill="#ffe4e6"/>
    <text x="653" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">상등액 흐림</text>
    <!-- Hard cake at bottom -->
    <rect x="615" y="134" width="76" height="20" rx="3" fill="#9f1239"/>
    <text x="653" y="148" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">단단한 케이크</text>
    <text x="653" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">침강용적(F) 매우 작음!</text>
    <text x="556" y="192" font-size="10.5" fill="#1e293b">• 입자 개별 분산 (제타전위 ↑)</text>
    <text x="556" y="208" font-size="10.5" fill="#1e293b">• 침강속도 느림 / 상등액 혼탁</text>
    <text x="556" y="224" font-size="10.5" font-weight="700" fill="#be123c">• 바닥에 치밀한 케이킹(Caking)!</text>
    <text x="556" y="240" font-size="10.5" font-weight="700" fill="#be123c">• 흔들어도 재분산 불가 X</text>
    <text x="556" y="256" font-size="10" fill="#475569">• 장기보관 시 용량 부정확</text>
  </svg>`
};

window.SVG_DIAGRAMS.aerosol_inhaler_structure = {
  title: "에어로솔제(2상·3상 가압용기) & 흡입제 3종 (MDI · DPI · 네뷸라이저) 폐 침착 도해",
  caption: "에어로솔제 = 내압성 밀봉용기(밸브·딥튜브·추진제)! 폐포/기관지 도달 최적 입자경 = 1~5 μm (≥10μm는 구인두 침착, ≤0.5μm는 호기로 배출!)",
  svg: `<svg viewBox="0 0 780 280" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="280" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: 2-phase Aerosol Canister -->
    <rect x="18" y="16" width="230" height="248" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.6"/>
    <text x="133" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">① 에어로솔제 (2상 용액계)</text>
    <!-- Canister -->
    <rect x="85" y="72" width="96" height="136" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
    <!-- Actuator + Valve -->
    <rect x="115" y="50" width="36" height="22" rx="4" fill="#334155"/>
    <path d="M 151 58 L 182 48 L 182 68 Z" fill="#38bdf8" opacity="0.6"/>
    <text x="192" y="61" font-size="9.5" font-weight="700" fill="#0284c7">분무</text>
    <!-- Vapor phase -->
    <rect x="87" y="74" width="92" height="48" rx="10" fill="#e0f2fe"/>
    <text x="133" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">기상 (추진제 증기)</text>
    <!-- Liquid phase -->
    <rect x="87" y="122" width="92" height="84" rx="8" fill="#bae6fd"/>
    <text x="133" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">액상 (약물+액화추진제)</text>
    <!-- Dip tube -->
    <line x1="133" y1="72" x2="133" y2="202" stroke="#1e293b" stroke-width="3"/>
    <text x="133" y="226" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0369a1">• 밀봉용기(내압성) / 딥튜브·밸브</text>
    <text x="133" y="242" text-anchor="middle" font-size="10" fill="#334155">• 액화가스(HFA, 일정압력) vs</text>
    <text x="133" y="256" text-anchor="middle" font-size="10" fill="#334155">  압축가스(N₂·CO₂, 쓸수록 압력↓)</text>

    <!-- Middle: Inhaler 3 Types -->
    <rect x="262" y="16" width="256" height="248" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>
    <text x="390" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">② 흡입제 3대 제형 비교</text>

    <rect x="276" y="50" width="228" height="62" rx="7" fill="#ffffff" stroke="#34d399"/>
    <text x="286" y="68" font-size="11" font-weight="800" fill="#047857">1. 정량분무식 흡입제 (pMDI)</text>
    <text x="286" y="84" font-size="10" fill="#334155">• 추진제(HFA) 사용, 정량밸브</text>
    <text x="286" y="98" font-size="10" font-weight="700" fill="#dc2626">• 분사+흡입 동시조절 필요 → 스페이서 보완</text>

    <rect x="276" y="120" width="228" height="62" rx="7" fill="#ffffff" stroke="#34d399"/>
    <text x="286" y="138" font-size="11" font-weight="800" fill="#047857">2. 건조분말 흡입제 (DPI)</text>
    <text x="286" y="154" font-size="10" fill="#334155">• 추진제 X! 환자 흡기류로 분말 흡입</text>
    <text x="286" y="168" font-size="10" fill="#334155">• 유당 담체(캐리어) 사용 · 동시조절 불필요</text>

    <rect x="276" y="190" width="228" height="62" rx="7" fill="#ffffff" stroke="#34d399"/>
    <text x="286" y="208" font-size="11" font-weight="800" fill="#047857">3. 흡입액제 (네뷸라이저)</text>
    <text x="286" y="224" font-size="10" fill="#334155">• 압축공기/초음파로 액제를 미스트화</text>
    <text x="286" y="238" font-size="10" fill="#334155">• 소아·노인·중증환자(자발흡입 약할 때)</text>

    <!-- Right: Particle size deposition -->
    <rect x="532" y="16" width="230" height="248" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
    <text x="647" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">③ 입자경별 호흡기 침착</text>

    <rect x="548" y="54" width="198" height="44" rx="7" fill="#fee2e2" stroke="#f87171"/>
    <text x="647" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">&gt; 10 μm (너무 큼)</text>
    <text x="647" y="89" text-anchor="middle" font-size="10.2" fill="#7f1d1d">구인두·상기도에 충돌 침착(삼켜짐)</text>

    <rect x="548" y="108" width="198" height="72" rx="7" fill="#dcfce7" stroke="#22c55e" stroke-width="2"/>
    <text x="647" y="128" text-anchor="middle" font-size="12.5" font-weight="800" fill="#166534">★ 1 ~ 5 μm (최적!)</text>
    <text x="647" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">세기관지 · 폐포 깊이 도달!</text>
    <text x="647" y="164" text-anchor="middle" font-size="9.8" fill="#166534">중력 침강으로 국소·전신 흡수 극대화</text>

    <rect x="548" y="190" width="198" height="58" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="647" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">&lt; 0.5 μm (너무 작음)</text>
    <text x="647" y="227" text-anchor="middle" font-size="10.2" fill="#475569">브라운 운동 → 침착 안 되고</text>
    <text x="647" y="241" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">숨 내쉴 때(호기) 그대로 배출!</text>
  </svg>`
};

window.SVG_DIAGRAMS.suppository_bases = {
  title: "좌제 직장 혈관 해부 (초회통과 회피) & 유지성(카카오지) vs 수용성(PEG) 기제 비교",
  caption: "직장 하부·중부 정맥은 하대정맥으로 직행하여 간 초회통과 회피! (상부 정맥은 간문맥 경유!). 카카오지는 β형 결정다형 → 급냉 금지!",
  svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="265" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: Rectal Vein Anatomy -->
    <rect x="18" y="16" width="265" height="233" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.6"/>
    <text x="150" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">① 직장 부위별 정맥 경로</text>
    <!-- Rectum diagram -->
    <rect x="44" y="54" width="66" height="168" rx="18" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
    <line x1="44" y1="112" x2="110" y2="112" stroke="#7c3aed" stroke-dasharray="4,3"/>
    <text x="77" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">직장 상부</text>
    <text x="77" y="165" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">직장 중·하부</text>

    <!-- Arrows -->
    <line x1="110" y1="84" x2="152" y2="84" stroke="#dc2626" stroke-width="2.2"/>
    <polygon points="154,84 146,80 146,88" fill="#dc2626"/>
    <rect x="156" y="60" width="114" height="48" rx="7" fill="#fee2e2" stroke="#f87171"/>
    <text x="213" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">간문맥 → 간</text>
    <text x="213" y="96" text-anchor="middle" font-size="9.8" fill="#991b1b">초회통과 받음!</text>

    <line x1="110" y1="164" x2="152" y2="164" stroke="#059669" stroke-width="2.2"/>
    <polygon points="154,164 146,160 146,168" fill="#059669"/>
    <rect x="156" y="136" width="114" height="58" rx="7" fill="#dcfce7" stroke="#22c55e"/>
    <text x="213" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">하대정맥 직행</text>
    <text x="213" y="173" text-anchor="middle" font-size="10" font-weight="800" fill="#047857">★ 초회통과 회피!</text>
    <text x="213" y="187" text-anchor="middle" font-size="9.2" fill="#065f46">(전체 약 50% 회피)</text>

    <text x="150" y="238" text-anchor="middle" font-size="9.8" font-weight="700" fill="#5b21b6">소아·구토·무의식 환자 투여 유리</text>

    <!-- Middle: Cocoa butter -->
    <rect x="298" y="16" width="228" height="233" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="412" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">② 유지성 기제 (카카오지·위텝솔)</text>
    <text x="310" y="64" font-size="10.8" font-weight="800" fill="#b45309">• 체온(30~36℃)에서 용융(녹음)</text>
    <text x="310" y="84" font-size="10.5" fill="#1e293b">• KP 붕해시험: 물 30분 이내</text>
    <text x="310" y="104" font-size="10.5" font-weight="700" fill="#dc2626">• 결정다형 (α·β·β'·γ) 4종!</text>
    <text x="318" y="120" font-size="10" fill="#334155">- 안정형 = β형 (융점 34~35℃)</text>
    <text x="318" y="135" font-size="10" fill="#334155">- 과열(≥36℃) 후 급냉 시 불안정</text>
    <text x="318" y="150" font-size="10" fill="#334155">  α형 생성(융점 22℃→실온서 녹음)</text>
    <text x="310" y="172" font-size="10.5" fill="#1e293b">• 융점 강하 약물(포수클로랄·페놀):</text>
    <text x="318" y="187" font-size="10" fill="#334155">  백납·경납 첨가로 융점 보정</text>
    <text x="310" y="208" font-size="10.5" font-weight="700" fill="#0369a1">• 냉소(냉장) 보관 / 친수성 약물 방출↑</text>
    <text x="310" y="228" font-size="10" fill="#64748b">• 위텝솔(Witepsol): 산패·결정다형 개선</text>

    <!-- Right: PEG -->
    <rect x="540" y="16" width="222" height="233" rx="10" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.6"/>
    <text x="651" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">③ 수용성 기제 (PEG · 글리세로젤라틴)</text>
    <text x="552" y="64" font-size="10.8" font-weight="800" fill="#0284c7">• 직장액에 용해(녹아 없어짐)</text>
    <text x="552" y="84" font-size="10.5" fill="#1e293b">• KP 붕해시험: 물 60분 이내</text>
    <text x="552" y="104" font-size="10.5" fill="#1e293b">• 융점 42~60℃ → 상온 보관 가능!</text>
    <text x="552" y="124" font-size="10.5" fill="#1e293b">• 결정다형 X / 산패 X / 곰팡이 X</text>
    <text x="552" y="146" font-size="10.5" font-weight="700" fill="#dc2626">• 흡습성 → 직장 점막 자극 가능</text>
    <text x="560" y="162" font-size="10" fill="#334155">(삽입 전 물에 살짝 적셔 사용)</text>
    <text x="552" y="184" font-size="10.5" font-weight="700" fill="#dc2626">• 배합금기: 아스피린·벤조카인·</text>
    <text x="560" y="199" font-size="10" fill="#dc2626">탄닌산·페놀·설폰아미드</text>
    <text x="552" y="224" font-size="10" fill="#475569">• 친유성 약물 방출에 유리</text>
  </svg>`
};

window.SVG_DIAGRAMS.sterilization_isotonic = {
  title: "5대 멸균법(조건·지표균·대상) & 적혈구 삼투압(등장 0.52℃) 도해",
  caption: "고압증기(121℃ 20분, G. stearothermophilus) / 건열(150~160℃, 바셀린·유리, B. atrophaeus) / 가스(EO, 열·습기 민감 플라스틱·분말생약) / 여과(0.22μm, 열민감 주사액)!",
  svg: `<svg viewBox="0 0 780 280" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="280" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: 5 Sterilization Methods -->
    <text x="250" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">① 5대 멸균법 핵심 비교</text>

    <rect x="18" y="34" width="465" height="42" rx="7" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="28" y="52" font-size="11.2" font-weight="800" fill="#1d4ed8">고압증기멸균 (습열)</text>
    <text x="155" y="52" font-size="10.5" font-weight="700" fill="#0f172a">121℃ 15~20분 (단백질 응고·변성)</text>
    <text x="28" y="68" font-size="9.8" fill="#475569">대상: 수성주사제·배지·유리 / 지표균: Geobacillus stearothermophilus</text>

    <rect x="18" y="82" width="465" height="42" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="28" y="100" font-size="11.2" font-weight="800" fill="#b45309">건열멸균 (산화)</text>
    <text x="155" y="100" font-size="10.5" font-weight="700" fill="#0f172a">150~160℃ 1~2h / 발열성제거 250℃ 30분!</text>
    <text x="28" y="116" font-size="9.8" fill="#475569">대상: 바셀린(안연고)·유성주사·유리기구 / 지표균: Bacillus atrophaeus</text>

    <rect x="18" y="130" width="465" height="42" rx="7" fill="#ecfdf5" stroke="#34d399"/>
    <text x="28" y="148" font-size="11.2" font-weight="800" fill="#065f46">가스멸균 (EO 가스)</text>
    <text x="155" y="148" font-size="10.5" font-weight="700" fill="#0f172a">에틸렌옥시드 (알킬화) · 저온 멸균</text>
    <text x="28" y="164" font-size="9.8" fill="#475569">대상: 열·습기 민감 플라스틱·고무·분말생약 / 지표균: Bacillus atrophaeus</text>

    <rect x="18" y="178" width="465" height="42" rx="7" fill="#f5f3ff" stroke="#a78bfa"/>
    <text x="28" y="196" font-size="11.2" font-weight="800" fill="#6d28d9">여과멸균 (무균여과)</text>
    <text x="155" y="196" font-size="10.5" font-weight="700" fill="#0f172a">0.22 μm 멤브레인필터 (물리적 제거)</text>
    <text x="28" y="212" font-size="9.8" fill="#475569">대상: 열불안정 주사액(효소·항생제·비타민) / 지표균: Brevundimonas diminuta</text>

    <rect x="18" y="226" width="465" height="42" rx="7" fill="#fff1f2" stroke="#fda4af"/>
    <text x="28" y="244" font-size="11.2" font-weight="800" fill="#be123c">방사선멸균 (γ선)</text>
    <text x="155" y="244" font-size="10.5" font-weight="700" fill="#0f172a">Co-60 감마선 (DNA 파괴 · 포장상태 투과)</text>
    <text x="28" y="260" font-size="9.8" fill="#475569">대상: 1회용 주사기·수술기구 / 지표균: Bacillus pumilus</text>

    <!-- Right: Isotonicity & RBC -->
    <rect x="498" y="14" width="266" height="254" rx="10" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.6"/>
    <text x="631" y="36" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">② 등장액(ΔTf = 0.52℃) &amp; 적혈구</text>

    <!-- 3 RBC states -->
    <circle cx="545" cy="84" r="24" fill="#fca5a5" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
    <text x="545" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#7f1d1d">용혈!</text>
    <text x="545" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">저장액</text>
    <text x="545" y="135" text-anchor="middle" font-size="9" fill="#64748b">&lt; 0.9% NaCl</text>

    <ellipse cx="631" cy="84" rx="22" ry="15" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <ellipse cx="631" cy="84" rx="9" ry="5" fill="#fca5a5"/>
    <text x="631" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">★ 등장액</text>
    <text x="631" y="135" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f766e">0.9% NaCl</text>

    <polygon points="717,64 725,74 737,72 730,84 738,95 724,94 717,104 710,94 696,95 704,84 697,72 709,74" fill="#f87171" stroke="#b91c1c" stroke-width="1.6"/>
    <text x="717" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">고장액</text>
    <text x="717" y="135" text-anchor="middle" font-size="9" fill="#64748b">수축(위축)</text>

    <!-- Key Numbers -->
    <rect x="512" y="148" width="238" height="108" rx="8" fill="#ffffff" stroke="#99f6e4"/>
    <text x="522" y="167" font-size="10.8" font-weight="800" fill="#0f766e">필수 등장 농도 (빙점강하 0.52℃)</text>
    <text x="522" y="185" font-size="10.2" fill="#1e293b">• NaCl: 0.9% / 포도당·만니톨: 5.0%</text>
    <text x="522" y="201" font-size="10.2" fill="#1e293b">• 붕산: 1.9% / 생리식염수 ≈ 286 mOsm</text>
    <text x="522" y="220" font-size="10.2" font-weight="800" fill="#1d4ed8">• 빙점강하법: W = (0.52 - a) / b</text>
    <text x="522" y="236" font-size="10.2" font-weight="800" fill="#7c3aed">• NaCl 당량법: 0.9g - (약물g × E)</text>
    <text x="522" y="250" font-size="9.5" fill="#64748b">(100mL 기준 추가할 NaCl 양)</text>
  </svg>`
};

window.SVG_DIAGRAMS.unit_operations_dry_filter = {
  title: "건조(동결건조 삼중점 승화 · 분무 · 유동층) & 여과(표면 · 심층 · 멤브레인) 도해",
  caption: "동결건조 = 물의 삼중점(0.01℃, 4.58 mmHg) 이하에서 얼음→수증기 승화(열불안정 바이오·주사제 최적!). 무균여과 = 0.22 μm 멤브레인!",
  svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="265" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: Water Phase Diagram & Freeze Drying -->
    <rect x="18" y="16" width="368" height="233" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
    <text x="202" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">① 동결건조 (Freeze Drying) 상평형도</text>

    <!-- Phase Axes -->
    <line x1="58" y1="204" x2="232" y2="204" stroke="#334155" stroke-width="1.8"/>
    <line x1="58" y1="204" x2="58" y2="56" stroke="#334155" stroke-width="1.8"/>
    <text x="145" y="222" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">온도 (T)</text>
    <text x="34" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#475569" transform="rotate(-90 34 132)">압력 (P)</text>

    <!-- Phase Curves -->
    <path d="M 62 198 Q 112 182, 138 148" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="138" y1="148" x2="132" y2="62" stroke="#0284c7" stroke-width="2.2"/>
    <path d="M 138 148 Q 178 118, 224 68" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <circle cx="138" cy="148" r="4.5" fill="#dc2626"/>
    <text x="172" y="152" font-size="9.5" font-weight="800" fill="#dc2626">삼중점(0.01℃)</text>

    <text x="90" y="106" font-size="11" font-weight="800" fill="#1e40af">고체(얼음)</text>
    <text x="166" y="96" font-size="11" font-weight="800" fill="#0369a1">액체(물)</text>
    <text x="175" y="186" font-size="11" font-weight="800" fill="#64748b">기체(수증기)</text>

    <!-- Sublimation Arrow -->
    <path d="M 96 174 L 154 174" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4,2"/>
    <polygon points="158,174 149,170 149,178" fill="#dc2626"/>
    <text x="125" y="167" text-anchor="middle" font-size="9.8" font-weight="800" fill="#dc2626">승화!</text>

    <!-- Right Notes inside left box -->
    <text x="244" y="74" font-size="10.5" font-weight="800" fill="#0f172a">건조법 핵심 비교</text>
    <text x="244" y="94" font-size="10" font-weight="700" fill="#dc2626">• 동결건조:</text>
    <text x="248" y="108" font-size="9.6" fill="#334155">다공성·재용해 최고,</text>
    <text x="248" y="121" font-size="9.6" fill="#334155">열민감 바이오·주사제</text>
    <text x="244" y="142" font-size="10" font-weight="700" fill="#047857">• 분무건조(Spray):</text>
    <text x="248" y="156" font-size="9.6" fill="#334155">액적 순간건조, 구형</text>
    <text x="248" y="169" font-size="9.6" fill="#334155">분말·유동성↑</text>
    <text x="244" y="190" font-size="10" font-weight="700" fill="#1d4ed8">• 유동층건조:</text>
    <text x="248" y="204" font-size="9.6" fill="#334155">열풍 부유·빠르고 균일</text>
    <text x="244" y="226" font-size="9.6" fill="#64748b">• 진공건조: 감압 저온</text>

    <!-- Right: Filtration -->
    <rect x="400" y="16" width="362" height="233" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>
    <text x="581" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">② 여과 기전 3종 &amp; 청정실(HEPA)</text>

    <rect x="416" y="50" width="330" height="54" rx="7" fill="#ffffff" stroke="#34d399"/>
    <text x="426" y="68" font-size="11" font-weight="800" fill="#047857">1. 표면여과 / 멤브레인필터 (체질)</text>
    <text x="426" y="84" font-size="10" fill="#334155">• 0.22 μm = 무균여과(세균 제거) / 0.45 μm = 입자·미생물 포집</text>
    <text x="426" y="98" font-size="10" fill="#334155">• 완전성 시험 = 버블포인트(Bubble Point) 시험!</text>

    <rect x="416" y="112" width="330" height="54" rx="7" fill="#ffffff" stroke="#34d399"/>
    <text x="426" y="130" font-size="11" font-weight="800" fill="#047857">2. 심층여과 (Depth) &amp; 케이크여과</text>
    <text x="426" y="146" font-size="10" fill="#334155">• 필터 내부 구불구불한 통로에 흡착·포집 (섬유·소결유리)</text>
    <text x="426" y="160" font-size="10" fill="#334155">• 여과조제(규조토·셀라이트): 점성/미세입자 막힘 방지!</text>

    <rect x="416" y="174" width="330" height="62" rx="7" fill="#f0f9ff" stroke="#38bdf8"/>
    <text x="426" y="192" font-size="11" font-weight="800" fill="#0369a1">3. 초여과(UF) &amp; HEPA 필터</text>
    <text x="426" y="208" font-size="10" fill="#334155">• 초여과(10~100Å): 콜로이드·발열성물질(엔도톡신) 분리</text>
    <text x="426" y="224" font-size="10" font-weight="700" fill="#0369a1">• HEPA 필터: 0.3 μm 입자 99.97% 이상 제거 (무균실 층류!)</text>
  </svg>`
};


window.SVG_DIAGRAMS.herbal_percolation_pills = {
  title: "생약 퍼콜레이션(Percolator) 장치 단면 & 침출용매 · 환제 제조 도해",
  caption: "퍼콜레이션: 1침출제(생약 팽윤!) → 2침출제(연속 유출, 틴크제 1~3mL/분!). 수지·점액질(유향·몰약·노회·안식향) 부적합!",
  svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="265" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: Percolator -->
    <rect x="18" y="16" width="248" height="233" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>
    <text x="142" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">① 퍼콜레이션 (Percolator)</text>
    <!-- Funnel cylinder -->
    <polygon points="88,54 196,54 166,184 118,184" fill="#ffffff" stroke="#047857" stroke-width="2"/>
    <!-- Solvent layer -->
    <polygon points="94,64 190,64 184,92 100,92" fill="#bae6fd"/>
    <text x="142" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">침출용매 (항상 덮임)</text>
    <!-- Herbal powder -->
    <polygon points="100,92 184,92 170,158 114,158" fill="#fde68a"/>
    <text x="142" y="128" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">팽윤된 생약층</text>
    <!-- Cotton/filter -->
    <polygon points="114,158 170,158 166,184 118,184" fill="#e2e8f0"/>
    <text x="142" y="175" text-anchor="middle" font-size="8.8" fill="#475569">탈지면·여과지</text>
    <!-- Valve + Drops -->
    <rect x="134" y="184" width="16" height="16" fill="#334155"/>
    <circle cx="142" cy="210" r="3.5" fill="#0284c7"/>
    <text x="142" y="232" text-anchor="middle" font-size="10.2" font-weight="800" fill="#047857">틴크제 유출량: 1~3 mL/분 (25국시!)</text>
    <text x="142" y="245" text-anchor="middle" font-size="9.4" fill="#dc2626">수지·점액질(유향·몰약·노회) 부적합!</text>

    <!-- Middle: Extraction Solvents -->
    <rect x="280" y="16" width="234" height="233" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
    <text x="397" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">② 생약 침출용매 선택 핵심</text>
    <text x="292" y="64" font-size="10.6" font-weight="800" fill="#dc2626">• 산성 용매 (묽은산):</text>
    <text x="302" y="80" font-size="10" fill="#334155">알칼로이드 추출 (염 형성→가용화)</text>
    <text x="292" y="102" font-size="10.6" font-weight="800" fill="#0f766e">• 염기성 용매 (암모니아수):</text>
    <text x="302" y="118" font-size="10" fill="#334155">사포닌 추출 (감초·원지)</text>
    <text x="292" y="140" font-size="10.6" font-weight="800" fill="#7c3aed">• 글리세린 첨가:</text>
    <text x="302" y="156" font-size="10" fill="#334155">탄닌산 침전 방지·안정화</text>
    <text x="292" y="178" font-size="10.6" font-weight="800" fill="#b45309">• 아세톤 · 에테르:</text>
    <text x="302" y="194" font-size="10" fill="#334155">지질 많은 생약(행인·맥각) 탈지!</text>
    <text x="292" y="216" font-size="10.6" font-weight="800" fill="#1d4ed8">• 에탄올 (알코올):</text>
    <text x="302" y="232" font-size="10" fill="#334155">전분·고무·단백질 불용(제거) + 방부</text>

    <!-- Right: Herbal Pills & Decoctions -->
    <rect x="528" y="16" width="234" height="233" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
    <text x="645" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">③ 한약 환제 · 전고제 결함</text>
    <text x="540" y="64" font-size="10.6" font-weight="800" fill="#92400e">• 밀환 (꿀 결합제):</text>
    <text x="550" y="80" font-size="10" fill="#334155">연밀(정제꿀) 사용, 보윤·완효성</text>
    <text x="540" y="102" font-size="10.6" font-weight="800" fill="#92400e">• 수환 (물·술·식초) / 호환 (풀):</text>
    <text x="550" y="118" font-size="10" fill="#334155">수환=붕해 빠름 / 호환=붕해 느림(자극완화)</text>
    <text x="540" y="142" font-size="10.6" font-weight="800" fill="#dc2626">• 반사 (返砂, 당 석출):</text>
    <text x="550" y="158" font-size="10" fill="#334155">꿀·당이 결정 석출 → 연당(전화당) 방지!</text>
    <text x="540" y="180" font-size="10.6" font-weight="800" fill="#dc2626">• 추피 (皺皮, 주름):</text>
    <text x="550" y="196" font-size="10" fill="#334155">표면 급건조로 찌그러짐 → 서서히 건조</text>
    <text x="540" y="218" font-size="10.6" font-weight="800" fill="#0369a1">• 생약 분쇄도 (전제·침제):</text>
    <text x="550" y="234" font-size="9.8" fill="#334155">잎·꽃=조절(4호) / 피·근=중절 / 종자=세절</text>
  </svg>`
};

window.SVG_DIAGRAMS.stability_kinetics = {
  title: "의약품 안정성 · 반응속도론 (0차 vs 1차 그래프) & Arrhenius 온도 예측",
  caption: "0차 반응(현탁제·점적정주): 반감기 t1/2 = C0/(2k0) 농도 비례! / 1차 반응(대부분 약물 분해·소실): t1/2 = 0.693/k1 농도 무관(일정)!",
  svg: `<svg viewBox="0 0 780 260" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="260" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: 0-order -->
    <rect x="18" y="16" width="236" height="228" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="136" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">① 0차 반응 (Zero-Order)</text>
    <line x1="48" y1="142" x2="224" y2="142" stroke="#334155" stroke-width="1.8"/>
    <line x1="48" y1="142" x2="48" y2="54" stroke="#334155" stroke-width="1.8"/>
    <line x1="48" y1="64" x2="210" y2="138" stroke="#2563eb" stroke-width="2.6"/>
    <text x="34" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">C</text>
    <text x="136" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">시간 (t)</text>
    <text x="136" y="88" font-size="10" font-weight="700" fill="#1d4ed8">기울기 = -k₀</text>
    <text x="30" y="178" font-size="10.5" font-weight="800" fill="#0f172a">• C = C₀ - k₀t (일정량 감소)</text>
    <text x="30" y="196" font-size="10.5" font-weight="700" fill="#dc2626">• t₁/₂ = C₀ / (2k₀) (초기농도 비례)</text>
    <text x="30" y="214" font-size="10.2" fill="#334155">• t₉₀ = 0.1 C₀ / k₀</text>
    <text x="30" y="232" font-size="9.8" fill="#475569">• 예: 현탁제 분해, 점적정주(IV)</text>

    <!-- Middle: 1st-order -->
    <rect x="272" y="16" width="236" height="228" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
    <text x="390" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">② 1차 반응 (First-Order)</text>
    <line x1="302" y1="142" x2="478" y2="142" stroke="#334155" stroke-width="1.8"/>
    <line x1="302" y1="142" x2="302" y2="54" stroke="#334155" stroke-width="1.8"/>
    <line x1="302" y1="64" x2="464" y2="138" stroke="#059669" stroke-width="2.6"/>
    <text x="286" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">ln C</text>
    <text x="390" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">시간 (t)</text>
    <text x="392" y="88" font-size="10" font-weight="700" fill="#059669">기울기 = -k₁</text>
    <text x="284" y="178" font-size="10.5" font-weight="800" fill="#0f172a">• ln C = ln C₀ - k₁t (일정비율 감소)</text>
    <text x="284" y="196" font-size="10.5" font-weight="700" fill="#dc2626">• t₁/₂ = 0.693 / k₁ (농도 무관!)</text>
    <text x="284" y="214" font-size="10.2" fill="#334155">• t₉₀ = 0.105 / k₁ (유효기간!)</text>
    <text x="284" y="232" font-size="9.8" fill="#475569">• 예: 대부분 용액 가수분해·약물 소실</text>

    <!-- Right: Arrhenius & Stability Testing -->
    <rect x="526" y="16" width="236" height="228" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="644" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">③ Arrhenius 식 &amp; 안정성시험</text>
    <line x1="556" y1="142" x2="732" y2="142" stroke="#334155" stroke-width="1.8"/>
    <line x1="556" y1="142" x2="556" y2="54" stroke="#334155" stroke-width="1.8"/>
    <line x1="564" y1="64" x2="722" y2="136" stroke="#d97706" stroke-width="2.6"/>
    <text x="540" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">ln k</text>
    <text x="644" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">1 / T (절대온도 K)</text>
    <text x="646" y="88" font-size="10" font-weight="700" fill="#b45309">기울기 = -Ea / R</text>
    <text x="538" y="178" font-size="10.4" font-weight="800" fill="#92400e">• k = A · exp(-Ea / RT)</text>
    <text x="538" y="196" font-size="10.2" font-weight="700" fill="#dc2626">• 가속시험: 40±2℃, 75±5% RH (6개월)</text>
    <text x="538" y="214" font-size="10.2" font-weight="700" fill="#0369a1">• 장기보존: 25±2℃, 60±5% RH (12개월)</text>
    <text x="538" y="232" font-size="9.8" fill="#475569">• 광분해 파장: 290~450 nm (차광!)</text>
  </svg>`
};

window.SVG_DIAGRAMS.adme_absorption_transport = {
  title: "소화관 pH 구배 · pH 분배가설 & 약물 막투과 4대 기전",
  caption: "비이온형(지용성)이 막투과 유리! 약산(아스피린)은 산성 위에서 비이온형↑, 약염기는 소장에서 비이온형↑. 단, 표면적 압도적이라 대부분 소장에서 최대 흡수!",
  svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="265" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: GI pH & pH-partition -->
    <rect x="18" y="16" width="356" height="233" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.6"/>
    <text x="196" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">① 소화관 pH 구배 &amp; Henderson-Hasselbalch</text>

    <!-- 3 GI boxes -->
    <rect x="30" y="50" width="96" height="62" rx="8" fill="#fee2e2" stroke="#f87171"/>
    <text x="78" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">위 (Stomach)</text>
    <text x="78" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">pH 1.0 ~ 2.0</text>
    <text x="78" y="100" text-anchor="middle" font-size="9.2" fill="#7f1d1d">약산 비이온형↑</text>

    <rect x="140" y="50" width="110" height="62" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="2"/>
    <text x="195" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">소장 ★최대흡수</text>
    <text x="195" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">pH 5.5 ~ 7.5</text>
    <text x="195" y="100" text-anchor="middle" font-size="9.2" fill="#166534">융모·미세융모 표면적↑</text>

    <rect x="264" y="50" width="98" height="62" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="313" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">대장 · 직장</text>
    <text x="313" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">pH 7.0 ~ 8.0</text>
    <text x="313" y="100" text-anchor="middle" font-size="9.2" fill="#475569">수분 흡수·서방정</text>

    <rect x="30" y="124" width="332" height="112" rx="8" fill="#ffffff" stroke="#bae6fd"/>
    <text x="40" y="144" font-size="11" font-weight="800" fill="#0369a1">Henderson-Hasselbalch 식 (pH 분배가설)</text>
    <text x="40" y="164" font-size="10.5" font-weight="700" fill="#dc2626">• 약산 (HA): pH = pKa + log([A⁻] / [HA])</text>
    <text x="48" y="179" font-size="9.8" fill="#334155">→ pH &lt; pKa 일수록 비이온형 [HA] ↑ → 흡수 ↑</text>
    <text x="40" y="199" font-size="10.5" font-weight="700" fill="#1d4ed8">• 약염기 (B): pH = pKa + log([B] / [BH⁺])</text>
    <text x="48" y="214" font-size="9.8" fill="#334155">→ pH &gt; pKa 일수록 비이온형 [B] ↑ → 흡수 ↑</text>
    <text x="40" y="230" font-size="9.6" font-weight="700" fill="#0f766e">★ 위배출속도(GER) 빠를수록 소장 도달 빨라 흡수 촉진!</text>

    <!-- Right: 4 Membrane Transport Mechanisms -->
    <rect x="388" y="16" width="374" height="233" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.6"/>
    <text x="575" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">② 약물 생체막 투과 4대 기전 비교</text>

    <rect x="402" y="50" width="168" height="90" rx="8" fill="#ffffff" stroke="#8b5cf6"/>
    <text x="486" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">1. 수동확산 (Fick 1법칙)</text>
    <text x="410" y="85" font-size="9.8" fill="#334155">• 고농도→저농도 (1차 속도)</text>
    <text x="410" y="100" font-size="9.8" fill="#334155">• 에너지 X · 담체 X · 포화 X</text>
    <text x="410" y="115" font-size="9.8" font-weight="700" fill="#1d4ed8">• 대부분 약물의 주 흡수기전!</text>
    <text x="410" y="130" font-size="9.5" fill="#64748b">• 지용성·비이온형·저분자 유리</text>

    <rect x="580" y="50" width="168" height="90" rx="8" fill="#ffffff" stroke="#ec4899"/>
    <text x="664" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#be185d">2. 능동수송 (Active)</text>
    <text x="588" y="85" font-size="9.8" fill="#334155">• 저농도→고농도 (역행 가능!)</text>
    <text x="588" y="100" font-size="9.8" font-weight="700" fill="#dc2626">• ATP 에너지 O · 담체 O</text>
    <text x="588" y="115" font-size="9.8" font-weight="700" fill="#dc2626">• 포화 O · 경쟁억제 O</text>
    <text x="588" y="130" font-size="9.5" fill="#64748b">• L-Dopa·5-FU·아미노산·P-gp</text>

    <rect x="402" y="150" width="168" height="86" rx="8" fill="#ffffff" stroke="#10b981"/>
    <text x="486" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">3. 촉진확산 (Facilitated)</text>
    <text x="410" y="185" font-size="9.8" fill="#334155">• 고농도→저농도 (ATP X!)</text>
    <text x="410" y="200" font-size="9.8" font-weight="700" fill="#047857">• 담체 O · 포화 O · 경쟁억제 O</text>
    <text x="410" y="215" font-size="9.5" fill="#64748b">• 예: 비타민 B₁₂, 포도당(GLUT)</text>

    <rect x="580" y="150" width="168" height="86" rx="8" fill="#ffffff" stroke="#f59e0b"/>
    <text x="664" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">4. 세포내입 / 막공투과</text>
    <text x="588" y="185" font-size="9.8" fill="#334155">• 음세포작용(Pinocytosis):</text>
    <text x="594" y="199" font-size="9.5" fill="#475569">거대분자(인슐린·비타민A/D/E/K)</text>
    <text x="588" y="216" font-size="9.8" fill="#334155">• 막공(Pore): 물·요소(MW&lt;100)</text>
  </svg>`
};

window.SVG_DIAGRAMS.pk_formulas_1comp = {
  title: "1-구획 약동학 모델 · 6대 핵심 공식 & 점적정주(IV Infusion) 항정상태(Css)",
  caption: "항정상태(Css) 도달 시간은 오직 반감기(t1/2)에만 의존 (4~5 t1/2 = 94~97% 도달)! 투여속도(k0)를 2배로 올려도 Css 도달 시간은 변하지 않음!",
  svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="265" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: 6 Core PK Formulas -->
    <rect x="18" y="16" width="384" height="233" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.6"/>
    <text x="210" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">① 시험 직결 1-구획 약동학 6대 공식</text>

    <rect x="30" y="50" width="175" height="56" rx="7" fill="#ffffff" stroke="#a78bfa"/>
    <text x="38" y="67" font-size="10.2" font-weight="800" fill="#6d28d9">1. 반감기 (t₁/₂)</text>
    <text x="38" y="85" font-size="11.5" font-weight="800" fill="#0f172a">t₁/₂ = 0.693·Vd / CL</text>
    <text x="38" y="99" font-size="9.2" fill="#64748b">Vd↑→t₁/₂↑ / CL↑→t₁/₂↓</text>

    <rect x="215" y="50" width="175" height="56" rx="7" fill="#ffffff" stroke="#a78bfa"/>
    <text x="223" y="67" font-size="10.2" font-weight="800" fill="#6d28d9">2. 분포용적 (Vd)</text>
    <text x="223" y="85" font-size="11.5" font-weight="800" fill="#0f172a">Vd = Dose / C₀</text>
    <text x="223" y="99" font-size="9.2" fill="#64748b">조직결합↑→Vd↑ / 혈장단백결합↑→Vd↓</text>

    <rect x="30" y="114" width="175" height="56" rx="7" fill="#ffffff" stroke="#a78bfa"/>
    <text x="38" y="131" font-size="10.2" font-weight="800" fill="#6d28d9">3. 총클리어런스 (CL)</text>
    <text x="38" y="149" font-size="11.5" font-weight="800" fill="#0f172a">CL = ke·Vd = F·D/AUC</text>
    <text x="38" y="163" font-size="9.2" fill="#64748b">CL_total = CL_R(신) + CL_H(간)</text>

    <rect x="215" y="114" width="175" height="56" rx="7" fill="#ffffff" stroke="#a78bfa"/>
    <text x="223" y="131" font-size="10.2" font-weight="800" fill="#6d28d9">4. 절대생체이용률 (F)</text>
    <text x="223" y="149" font-size="11.2" font-weight="800" fill="#0f172a">F = (AUCpo·Div)/(AUCiv·Dpo)</text>
    <text x="223" y="163" font-size="9.2" fill="#64748b">IV 기준 F=1 (100%)</text>

    <rect x="30" y="178" width="175" height="56" rx="7" fill="#ffffff" stroke="#22c55e"/>
    <text x="38" y="195" font-size="10.2" font-weight="800" fill="#047857">5. 부하용량 (DL)</text>
    <text x="38" y="213" font-size="11.5" font-weight="800" fill="#0f172a">DL = (Css · Vd) / F</text>
    <text x="38" y="227" font-size="9.2" fill="#047857">★ Vd에 의존! (신부전 시 불변)</text>

    <rect x="215" y="178" width="175" height="56" rx="7" fill="#ffffff" stroke="#0284c7"/>
    <text x="223" y="195" font-size="10.2" font-weight="800" fill="#0369a1">6. 유지용량 (DM)</text>
    <text x="223" y="213" font-size="11.5" font-weight="800" fill="#0f172a">DM = (Css · CL · τ) / F</text>
    <text x="223" y="227" font-size="9.2" fill="#0369a1">★ CL에 의존! (신부전 시 감량)</text>

    <!-- Right: IV Infusion & Css -->
    <rect x="416" y="16" width="346" height="233" rx="10" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.6"/>
    <text x="589" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">② 점적정주(IV Infusion) 항정상태 (Css)</text>

    <!-- Axes -->
    <line x1="452" y1="184" x2="740" y2="184" stroke="#334155" stroke-width="1.8"/>
    <line x1="452" y1="184" x2="452" y2="56" stroke="#334155" stroke-width="1.8"/>
    <!-- Css line -->
    <line x1="452" y1="82" x2="736" y2="82" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,3"/>
    <text x="734" y="76" text-anchor="end" font-size="10.5" font-weight="800" fill="#dc2626">Css = k₀ / CL</text>

    <!-- Exponential rise curve -->
    <path d="M 452 184 Q 492 104, 595 86 T 732 82" fill="none" stroke="#0f766e" stroke-width="2.8"/>
    <!-- Markers for t1/2 -->
    <circle cx="492" cy="133" r="3.5" fill="#0f766e"/>
    <text x="492" y="198" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">1t₁/₂</text>
    <text x="506" y="136" font-size="9" fill="#0f766e">50%</text>

    <circle cx="572" cy="95" r="3.5" fill="#0f766e"/>
    <text x="572" y="198" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">3.3t₁/₂</text>
    <text x="572" y="110" text-anchor="middle" font-size="9" fill="#0f766e">90%</text>

    <circle cx="655" cy="84" r="4" fill="#dc2626"/>
    <text x="655" y="198" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">5t₁/₂ (97%)</text>

    <text x="430" y="220" font-size="10.2" font-weight="700" fill="#0f172a">• Css 도달시간 = 오직 t₁/₂에만 의존! (k₀와 무관)</text>
    <text x="430" y="236" font-size="10.2" font-weight="700" fill="#0369a1">• 부하용량(DL=Css·Vd) 병용 시 즉시 Css 도달!</text>
  </svg>`
};

window.SVG_DIAGRAMS.kp_dosage_tree = {
  title: "대한약전(KP 12) 제제총칙 투여경로별 4대 분류 & 필수 시험법 연결 트리",
  caption: "제제총칙은 '투여경로별 정의 + 필수 시험법(무균/불용성이물/금속성/광유/중금속5법)' 연결이 매년 국시 3~4문항 출제!",
  svg: `<svg viewBox="0 0 780 280" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="280" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">대한약전 제제총칙 4대 투여경로별 제형 &amp; 필수 시험법 맵</text>

    <!-- Col 1: Oral Solid -->
    <rect x="16" y="38" width="180" height="226" rx="9" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5"/>
    <text x="106" y="57" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">① 경구 고형·구강제</text>
    <text x="26" y="77" font-size="10" fill="#1e293b">• 정제 · 캡슐제 · 환제</text>
    <text x="26" y="93" font-size="10" fill="#1e293b">• 과립제 · 산제 (입도시험!)</text>
    <text x="26" y="109" font-size="10" fill="#1e293b">• 구강: 설하·박칼·트로키</text>
    <text x="26" y="125" font-size="10" fill="#1e293b">• 경구액제: 시럽·엘릭서(감미+</text>
    <text x="34" y="139" font-size="9.5" fill="#475569">에탄올)·레모네이드(산미)</text>
    <line x1="26" y1="150" x2="186" y2="150" stroke="#93c5fd"/>
    <text x="26" y="166" font-size="10" font-weight="800" fill="#dc2626">★ 필수 시험법:</text>
    <text x="26" y="182" font-size="9.8" fill="#1e293b">• 제제균일성 (25mg·25%)</text>
    <text x="26" y="198" font-size="9.8" fill="#1e293b">• 붕해시험 / 용출시험</text>
    <text x="26" y="214" font-size="9.8" fill="#1e293b">• 입도시험 (과립/산제)</text>
    <text x="26" y="232" font-size="9.5" font-weight="700" fill="#0369a1">• 시럽: 백당/감미료 점조액</text>
    <text x="26" y="248" font-size="9.5" fill="#475569">• 엑스·유동엑스=중금속5법!</text>

    <!-- Col 2: Parenteral / Sterile -->
    <rect x="206" y="38" width="180" height="226" rx="9" fill="#fff1f2" stroke="#fda4af" stroke-width="1.5"/>
    <text x="296" y="57" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be123c">② 주사 · 투석 · 관류</text>
    <text x="216" y="77" font-size="10" fill="#1e293b">• 주사제 (밀봉용기!)</text>
    <text x="216" y="93" font-size="10" fill="#1e293b">  - 현탁≤150μm(혈관·척수X)</text>
    <text x="216" y="109" font-size="10" fill="#1e293b">  - 유탁≤7μm(척수X)</text>
    <text x="216" y="125" font-size="10" fill="#1e293b">• 복막투석제 (무균·엔도톡신)</text>
    <text x="216" y="141" font-size="10" fill="#1e293b">• 혈액투석제 (비무균!)</text>
    <text x="216" y="157" font-size="10" fill="#1e293b">• 관류제 · 이식제 (무균!)</text>
    <line x1="216" y1="168" x2="376" y2="168" stroke="#fda4af"/>
    <text x="216" y="184" font-size="10" font-weight="800" fill="#be123c">★ 필수 시험법:</text>
    <text x="216" y="200" font-size="9.8" fill="#1e293b">• 무균 + 발열성/엔도톡신</text>
    <text x="216" y="216" font-size="9.8" fill="#1e293b">• 불용성이물(육안) · 미립자</text>
    <text x="216" y="232" font-size="9.8" fill="#1e293b">• 실용량시험 · 광유(비수성)</text>
    <text x="216" y="248" font-size="9.5" font-weight="700" fill="#be123c">• 착색제 첨가 금지!</text>

    <!-- Col 3: Ophthalmic / Skin -->
    <rect x="396" y="38" width="180" height="226" rx="9" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
    <text x="486" y="57" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">③ 안과 · 피부적용제</text>
    <text x="406" y="77" font-size="10" font-weight="700" fill="#047857">• 점안제 (무균 · 불용성이물</text>
    <text x="414" y="91" font-size="9.5" fill="#1e293b">3000~5000lx · 광유 · 미립자)</text>
    <text x="406" y="109" font-size="10" font-weight="700" fill="#047857">• 안연고제 (무균 · ≤75μm ·</text>
    <text x="414" y="123" font-size="9.5" fill="#dc2626">금속성이물 ≥50μm 현미경!)</text>
    <text x="406" y="141" font-size="10" fill="#1e293b">• 연고제 · 크림제 · 겔제</text>
    <text x="406" y="157" font-size="10" fill="#1e293b">• 경피흡수제 (전신! 방출+균일)</text>
    <text x="406" y="173" font-size="10" fill="#1e293b">• 첩부제 (국소 · 포/필름)</text>
    <text x="406" y="189" font-size="10" fill="#1e293b">• 카타플라스마 (국소 습포·물)</text>
    <text x="406" y="205" font-size="10" fill="#1e293b">• 리니멘트 (문질러 바름)</text>
    <text x="406" y="221" font-size="10" fill="#1e293b">• 로션 (현탁·유화 액상)</text>
    <text x="406" y="246" font-size="9.5" font-weight="700" fill="#dc2626">★ 외용 피부=제제균일성 X!</text>

    <!-- Col 4: Mucosal / Inhalation / Herbal -->
    <rect x="586" y="38" width="178" height="226" rx="9" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="675" y="57" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">④ 점막 · 흡입 · 생약</text>
    <text x="596" y="77" font-size="10" fill="#1e293b">• 좌제 (직장·질, 붕해30/60)</text>
    <text x="596" y="93" font-size="10" fill="#1e293b">• 질정 · 질좌제</text>
    <text x="596" y="109" font-size="10" fill="#1e293b">• 점비제 · 점이제</text>
    <text x="596" y="125" font-size="10" fill="#1e293b">• 흡입제 (폐·기관지 송달)</text>
    <text x="596" y="141" font-size="10" fill="#1e293b">• 에어로솔 (내압 밀봉용기!)</text>
    <line x1="596" y1="154" x2="754" y2="154" stroke="#fcd34d"/>
    <text x="596" y="172" font-size="10" font-weight="800" fill="#92400e">★ 생약 침출제제:</text>
    <text x="596" y="188" font-size="9.8" fill="#1e293b">• 엑스제 (연조/건조, 중금속5)</text>
    <text x="596" y="204" font-size="9.8" fill="#1e293b">• 유동엑스 (1mL=생약1g)</text>
    <text x="596" y="220" font-size="9.8" fill="#1e293b">• 틴크제 (에탄올, 침출/퍼콜)</text>
    <text x="596" y="236" font-size="9.8" fill="#1e293b">• 주정제 · 방향수제</text>
    <text x="596" y="252" font-size="9.5" fill="#475569">• 전제(끓임) vs 침제(열탕)</text>
  </svg>`
};

window.SVG_DIAGRAMS.kp_instrumental_analysis = {
  title: "대한약전(KP 12) 기기분석 총괄 비교 (GC · LC · AAS · ICP · UV · IR · NMR)",
  caption: "매년 출제 함정 1순위: GC 검출기(FID·TCD·ECD·FPD) vs LC 검출기(UV-Vis·형광·시차굴절·화학발광)! NMR = 라디오파(ppm), IR = 적외선(cm⁻¹)!",
  svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="265" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: GC vs LC -->
    <rect x="18" y="16" width="368" height="233" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.6"/>
    <text x="202" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">① 크로마토그래피 (GC vs LC vs SEC)</text>

    <rect x="30" y="50" width="166" height="120" rx="8" fill="#ffffff" stroke="#3b82f6"/>
    <text x="113" y="68" text-anchor="middle" font-size="11.2" font-weight="800" fill="#1d4ed8">GC (기체크로마토)</text>
    <text x="38" y="85" font-size="9.8" fill="#334155">• 기화 가능·휘발성 검체</text>
    <text x="38" y="100" font-size="9.8" font-weight="700" fill="#dc2626">• 검출기: FID(불꽃이온화),</text>
    <text x="44" y="114" font-size="9.8" font-weight="700" fill="#dc2626">TCD(열전도), ECD(전자),</text>
    <text x="44" y="128" font-size="9.8" font-weight="700" fill="#dc2626">FPD(염광), NPD, MS</text>
    <text x="38" y="146" font-size="9.5" fill="#0369a1">• 적용: 잔류용매시험,</text>
    <text x="44" y="160" font-size="9.5" fill="#0369a1">알코올수 제2법!</text>

    <rect x="206" y="50" width="168" height="120" rx="8" fill="#ffffff" stroke="#10b981"/>
    <text x="290" y="68" text-anchor="middle" font-size="11.2" font-weight="800" fill="#047857">LC (액체크로마토)</text>
    <text x="214" y="85" font-size="9.8" fill="#334155">• 액상·비휘발성·열불안정</text>
    <text x="214" y="100" font-size="9.8" font-weight="700" fill="#047857">• 검출기: UV-Vis(자외가시),</text>
    <text x="220" y="114" font-size="9.8" font-weight="700" fill="#047857">형광, 시차굴절(RI),</text>
    <text x="220" y="128" font-size="9.8" font-weight="700" fill="#047857">전기화학, 화학발광, MS</text>
    <text x="214" y="146" font-size="9.5" fill="#475569">• 역상(C18): 극성 먼저 용출</text>
    <text x="214" y="160" font-size="9.5" fill="#475569">• 완전분리: 분리도(Rs) ≥1.5</text>

    <rect x="30" y="178" width="344" height="58" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="40" y="196" font-size="10.2" font-weight="800" fill="#334155">• SEC (크기배제): 큰 분자 먼저 용출! (유기=GPC / 수용성=GFC)</text>
    <text x="40" y="212" font-size="10.2" font-weight="700" fill="#334155">• TLC (박층): Rf = 검체 이동거리 / 용매선단 이동거리 (0~1)</text>
    <text x="40" y="228" font-size="10" fill="#475569">• 피크면적 = 반치폭법 · 자동적분법 / S/N비 = 2H/h</text>

    <!-- Right: Spectroscopy & Elemental -->
    <rect x="400" y="16" width="362" height="233" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.6"/>
    <text x="581" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">② 분광 · 원소 · NMR 분석 핵심</text>

    <rect x="414" y="50" width="334" height="44" rx="7" fill="#ffffff" stroke="#a78bfa"/>
    <text x="424" y="67" font-size="10.5" font-weight="800" fill="#6d28d9">AAS (원자흡광) ↔ 대체법: ICP (유도결합플라즈마!)</text>
    <text x="424" y="83" font-size="9.6" fill="#334155">중공음극램프·기저상태 원자 흡수(Pb·Cd) / ICP-MS=동위원소 분석</text>

    <rect x="414" y="100" width="334" height="44" rx="7" fill="#ffffff" stroke="#60a5fa"/>
    <text x="424" y="117" font-size="10.5" font-weight="800" fill="#1d4ed8">UV-Vis (200~800nm) &amp; 형광광도법</text>
    <text x="424" y="133" font-size="9.6" fill="#334155">UV: 석영셀, 2배 희석→흡광도 1/2 A / 형광: 제논램프·4면 투명셀</text>

    <rect x="414" y="150" width="334" height="40" rx="7" fill="#ffffff" stroke="#f59e0b"/>
    <text x="424" y="167" font-size="10.5" font-weight="800" fill="#b45309">IR (적외부스펙트럼): 파수 cm⁻¹ (4000~400)</text>
    <text x="424" y="182" font-size="9.6" fill="#334155">작용기·지문영역 확인 (KBr 정제법 · 액막법 · ATR법)</text>

    <rect x="414" y="196" width="334" height="42" rx="7" fill="#fff1f2" stroke="#fda4af"/>
    <text x="424" y="213" font-size="10.5" font-weight="800" fill="#be123c">NMR (핵자기공명): 라디오파 · TMS(0 ppm)</text>
    <text x="424" y="229" font-size="9.6" fill="#334155">파라미터 4종: 화학적이동·스핀결합정수·신호면적강도·완화시간</text>
  </svg>`
};


// === 2 Additional Test-Method Visual Diagrams (v2.1 Container & QC Tests) ===

window.SVG_DIAGRAMS.kp_container_tests = {
  title: "주사제 · 의료용 용기 3종 시험법 (유리 4등급 · 플라스틱 5대 생물안전성 · 고무마개 코어링)",
  caption: "유리(제1형 붕규산 최고 · 용출알칼리 메틸레드/H₂SO₄) / 플라스틱(Pb·Sn·Cd AAS · 강열잔분 600±50℃ · 생물안전성 5종) / 고무마개(코어링·천자력)!",
  svg: `<svg viewBox="0 0 780 285" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="285" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <text x="390" y="23" text-anchor="middle" font-size="13.2" font-weight="800" fill="#0f172a">주사제 · 의약품 용기 3종 시험법 핵심 구조도</text>

    <!-- Col 1: Glass Container -->
    <rect x="16" y="34" width="244" height="236" rx="9" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.6"/>
    <text x="138" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">① 주사제용 유리용기 (4등급)</text>
    <rect x="26" y="64" width="224" height="94" rx="7" fill="#ffffff" stroke="#93c5fd"/>
    <text x="34" y="81" font-size="10.2" font-weight="800" fill="#1d4ed8">• 제1형 (붕규산유리) ★최고급</text>
    <text x="42" y="94" font-size="9.4" fill="#334155">열·화학 저항성 최고 → 모든 주사제!</text>
    <text x="34" y="109" font-size="10.2" font-weight="700" fill="#0369a1">• 제2형 (표면처리 소다석회)</text>
    <text x="42" y="122" font-size="9.4" fill="#334155">SO₂ 내표면 중화 → 산·중성 수성주사</text>
    <text x="34" y="137" font-size="10" fill="#475569">• 제3형 (소다석회): 유성·동결건조분말</text>
    <text x="34" y="151" font-size="10" fill="#64748b">• NP형: 비주사제 (경구·외용)</text>

    <text x="26" y="176" font-size="10.2" font-weight="800" fill="#dc2626">★ 핵심 시험법:</text>
    <text x="26" y="192" font-size="9.6" fill="#1e293b">• 용출알칼리: 1법(분쇄) / 2법(용기 121℃ 1h)</text>
    <text x="32" y="206" font-size="9.4" fill="#334155">→ 메틸레드(MR) · 0.01M H₂SO₄ 적정!</text>
    <text x="26" y="222" font-size="9.6" fill="#1e293b">• 철(Fe)·비소(As) 용출시험 (착색유리)</text>
    <text x="26" y="238" font-size="9.6" font-weight="700" fill="#1d4ed8">• 착색 차광성: 290~450nm ≤50%,</text>
    <text x="32" y="252" font-size="9.6" font-weight="700" fill="#1d4ed8">  590~610nm ≥60%</text>

    <!-- Col 2: Plastic Container -->
    <rect x="270" y="34" width="256" height="236" rx="9" fill="#ecfdf5" stroke="#34d399" stroke-width="1.6"/>
    <text x="398" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">② 플라스틱 용기 (이화학+생물 5종)</text>

    <rect x="280" y="64" width="236" height="84" rx="7" fill="#ffffff" stroke="#6ee7b7"/>
    <text x="288" y="80" font-size="10.2" font-weight="800" fill="#047857">이화학적 · 물리적 시험</text>
    <text x="288" y="95" font-size="9.5" fill="#1e293b">• 중금속 · Pb · Sn(주석) · Cd (AAS)</text>
    <text x="288" y="109" font-size="9.5" fill="#1e293b">• 강열잔분 (600±50℃, 무기첨가물)</text>
    <text x="288" y="123" font-size="9.5" fill="#1e293b">• 용출물: pH · KMnO₄환원(유기물) · UV · 거품</text>
    <text x="288" y="137" font-size="9.5" fill="#1e293b">• 물리: 수증기투과도 · 투명성 · 누출시험</text>

    <rect x="280" y="154" width="236" height="108" rx="7" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
    <text x="288" y="170" font-size="10.4" font-weight="800" fill="#166534">★ 생물학적 안전성 시험 5대장!</text>
    <text x="288" y="186" font-size="9.6" fill="#1e293b">1. 세포독성: 배양세포(L929) 사멸·변형</text>
    <text x="288" y="201" font-size="9.6" fill="#1e293b">2. 급성전신독성: 마우스 정맥/복강 주사</text>
    <text x="288" y="216" font-size="9.6" fill="#1e293b">3. 피내반응: 토끼 피내 → 홍반·부종</text>
    <text x="288" y="231" font-size="9.6" fill="#1e293b">4. 용혈성시험: 적혈구 파괴 여부</text>
    <text x="288" y="246" font-size="9.6" fill="#1e293b">5. 이식시험: 토끼 등근육 이식 조직반응</text>

    <!-- Col 3: Rubber Closure & Coring -->
    <rect x="536" y="34" width="228" height="236" rx="9" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
    <text x="650" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">③ 수액용 고무마개 · 코어링</text>

    <!-- Coring mini illustration -->
    <rect x="554" y="66" width="192" height="86" rx="7" fill="#ffffff" stroke="#fcd34d"/>
    <!-- Rubber stopper -->
    <rect x="598" y="100" width="104" height="24" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
    <!-- Needle piercing -->
    <line x1="650" y1="72" x2="650" y2="134" stroke="#1e293b" stroke-width="3"/>
    <polygon points="650,140 646,132 654,132" fill="#1e293b"/>
    <!-- Core fragment warning -->
    <circle cx="662" cy="138" r="3.2" fill="#dc2626"/>
    <text x="670" y="141" font-size="9" font-weight="800" fill="#dc2626">고무조각(Coring!)</text>
    <text x="650" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">주사바늘 천자</text>

    <text x="548" y="172" font-size="10.2" font-weight="800" fill="#b45309">★ 물리적 핵심 시험:</text>
    <text x="548" y="188" font-size="9.6" font-weight="700" fill="#dc2626">• 코어링(Coring): 바늘 천자 시</text>
    <text x="556" y="201" font-size="9.4" fill="#334155">고무 조각 탈락 여부 확인!</text>
    <text x="548" y="216" font-size="9.6" fill="#1e293b">• 천자력 · 밀봉성(자체밀봉)</text>
    <text x="548" y="234" font-size="9.6" fill="#1e293b">• 이화학: Cd·Pb, 강열잔분, 용출물</text>
    <text x="556" y="248" font-size="9.4" fill="#334155">(121℃ 30분 고압증기 추출)</text>
    <text x="548" y="262" font-size="9.6" fill="#1e293b">• 생물: 급성독성 · 용혈 · 피내반응</text>
  </svg>`
};

window.SVG_DIAGRAMS.kp_solid_sterile_qc = {
  title: "주사제 · 고형제제 · 특수제제 핵심 품질시험법(QC) 수치 & 장치 한눈에 비교",
  caption: "마손도(100회전 ≤1.0%) · 경도(5~10kg, ODT ≤3~4kg) · 불용성미립자(10μm·25μm) · 안연고 금속성(85℃ 2h 용융) · 강열잔분(600±50℃) · 항량(≤0.5mg/g)!",
  svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="265" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Col 1: Parenteral QC -->
    <rect x="16" y="16" width="242" height="233" rx="9" fill="#fff1f2" stroke="#fda4af" stroke-width="1.6"/>
    <text x="137" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">① 주사제 · 안연고 QC 핵심</text>
    <rect x="26" y="48" width="222" height="54" rx="7" fill="#ffffff" stroke="#fecdd3"/>
    <text x="34" y="64" font-size="10.2" font-weight="800" fill="#be123c">불용성미립자 (육안 불가 미세입자)</text>
    <text x="34" y="79" font-size="9.5" fill="#1e293b">• 기준 크기: ≥10 μm, ≥25 μm 계수!</text>
    <text x="34" y="93" font-size="9.5" fill="#334155">• 1법 광차폐(기본) / 2법 현미경(유제등)</text>

    <rect x="26" y="108" width="222" height="44" rx="7" fill="#ffffff" stroke="#fecdd3"/>
    <text x="34" y="124" font-size="10.2" font-weight="800" fill="#be123c">실용량시험법 (주사제)</text>
    <text x="34" y="139" font-size="9.5" fill="#1e293b">• 주사기 잔류량 고려 → 표시량 이상 과잉충전!</text>

    <rect x="26" y="158" width="222" height="42" rx="7" fill="#ffffff" stroke="#fecdd3"/>
    <text x="34" y="174" font-size="10.2" font-weight="800" fill="#be123c">불용성이물 (육안: 주사·점안)</text>
    <text x="34" y="189" font-size="9.5" fill="#1e293b">• 백색·흑색 배경 하 일정 조도 육안 관찰</text>

    <rect x="26" y="206" width="222" height="35" rx="7" fill="#ffe4e6" stroke="#f43f5e"/>
    <text x="34" y="221" font-size="9.8" font-weight="800" fill="#9f1239">안연고 금속성이물: 85℃ 2시간 용융→냉각</text>
    <text x="34" y="234" font-size="9.2" fill="#9f1239">→ ≥50 μm 금속 입자 40배 현미경 확인!</text>

    <!-- Col 2: Solid Mechanical QC -->
    <rect x="270" y="16" width="242" height="233" rx="9" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
    <text x="391" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">② 고형제제 기계적 강도 · 균일성</text>
    <rect x="280" y="48" width="222" height="62" rx="7" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="288" y="65" font-size="10.4" font-weight="800" fill="#1d4ed8">마손도시험법 (Friability)</text>
    <text x="288" y="81" font-size="9.6" fill="#1e293b">• 나정 운송·포장 중 파손/마모 평가</text>
    <text x="288" y="97" font-size="9.8" font-weight="800" fill="#dc2626">• 25 rpm × 4분 (100회전) → 감소 ≤1.0%!</text>

    <rect x="280" y="118" width="222" height="58" rx="7" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="288" y="135" font-size="10.4" font-weight="800" fill="#1d4ed8">경도시험법 (Hardness)</text>
    <text x="288" y="151" font-size="9.6" fill="#1e293b">• 일반 정제: 보통 5 ~ 10 kgf</text>
    <text x="288" y="166" font-size="9.6" font-weight="700" fill="#0f766e">• 구강붕해정(ODT): 3 ~ 4 kgf 이하로 낮게!</text>

    <rect x="280" y="184" width="222" height="56" rx="7" fill="#f0f9ff" stroke="#38bdf8"/>
    <text x="288" y="200" font-size="10.2" font-weight="800" fill="#0369a1">제제균일성 (25mg · 25% 기준)</text>
    <text x="288" y="216" font-size="9.5" fill="#1e293b">• ≥25mg &amp; ≥25% → 질량편차시험</text>
    <text x="288" y="231" font-size="9.5" fill="#1e293b">• 미만 → 함량균일성시험 (개별 정량)</text>

    <!-- Col 3: Special & Physicochemical QC -->
    <rect x="524" y="16" width="240" height="233" rx="9" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>
    <text x="644" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">③ 흡입제 · 강열잔분 · 항량 기준</text>

    <rect x="534" y="48" width="220" height="68" rx="7" fill="#ffffff" stroke="#a7f3d0"/>
    <text x="542" y="65" font-size="10.2" font-weight="800" fill="#047857">에어로솔 · 흡입제 핵심 QC</text>
    <text x="542" y="81" font-size="9.5" fill="#1e293b">• 분사량(방출량) 균일성 시험</text>
    <text x="542" y="95" font-size="9.5" font-weight="700" fill="#0f766e">• 공기역학적 입도: Cascade Impactor!</text>
    <text x="542" y="109" font-size="9.5" fill="#1e293b">• 누출시험 (기밀·내압 확인)</text>

    <rect x="534" y="124" width="220" height="52" rx="7" fill="#ffffff" stroke="#a7f3d0"/>
    <text x="542" y="141" font-size="10.2" font-weight="800" fill="#047857">강열잔분시험법</text>
    <text x="542" y="157" font-size="9.6" font-weight="800" fill="#dc2626">• 600 ± 50 ℃ 강열!</text>
    <text x="542" y="170" font-size="9.3" fill="#334155">유기물 중 무기 불순물(회분) 확인</text>

    <rect x="534" y="184" width="220" height="56" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="542" y="201" font-size="10.2" font-weight="800" fill="#92400e">항량 (Constant Weight) 기준</text>
    <text x="542" y="217" font-size="9.5" fill="#1e293b">• 1시간 더 건조·강열했을 때</text>
    <text x="542" y="232" font-size="9.8" font-weight="800" fill="#b45309">• 검체 1g당 질량 차 ≤ 0.50 mg!</text>
  </svg>`
};


// === 2 Additional Visual Diagrams for Dosage Guide Tab (v2.2) ===

window.SVG_DIAGRAMS.dosage_liquids_extracts = {
  title: "액제 5대장 (용매×감미 매트릭스) & 생약 침출제제 3총사 농축 스펙트럼",
  caption: "물(방향수·시럽) vs 에탄올(주정·엘릭서·틴크)! 생약 농축도: 틴크(10~20%, 가장 묽음) → 유동엑스(1g=1mL) → 연조엑스(수분~30%) → 건조엑스(수분≤5%)!",
  svg: `<svg viewBox="0 0 780 285" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="285" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: Solvent x Sweetness Matrix -->
    <rect x="16" y="16" width="444" height="252" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.6"/>
    <text x="238" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">① 액제 5대장 + 리모나데 (용매 × 감미 3초 구별법)</text>

    <!-- Water column -->
    <rect x="28" y="50" width="204" height="206" rx="8" fill="#ffffff" stroke="#38bdf8"/>
    <text x="130" y="69" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0284c7">💧 용매 = 물 (술 X)</text>
    <rect x="38" y="78" width="184" height="52" rx="6" fill="#e0f2fe"/>
    <text x="46" y="95" font-size="10.5" font-weight="800" fill="#0369a1">방향수제 (감미 X)</text>
    <text x="46" y="110" font-size="9.5" fill="#1e293b">정유·휘발물질 + 물 포화</text>
    <text x="46" y="123" font-size="9.2" fill="#475569">주정제의 물 버전! 교미·교취</text>

    <rect x="38" y="136" width="184" height="52" rx="6" fill="#fef3c7"/>
    <text x="46" y="153" font-size="10.5" font-weight="800" fill="#b45309">시럽제 (감미 매우↑)</text>
    <text x="46" y="168" font-size="9.5" fill="#1e293b">물 + 백당(85g/100mL 등)</text>
    <text x="46" y="181" font-size="9.2" fill="#475569">찐득하고 달콤 (내복용)</text>

    <rect x="38" y="194" width="184" height="52" rx="6" fill="#fef9c3"/>
    <text x="46" y="211" font-size="10.5" font-weight="800" fill="#a16207">리모나데제 (산미 + 감미)</text>
    <text x="46" y="226" font-size="9.5" fill="#1e293b">시트르산/염산 + 감미 내복</text>
    <text x="46" y="239" font-size="9.2" fill="#475569">새콤달콤 · 변질 쉬움</text>

    <!-- Ethanol column -->
    <rect x="244" y="50" width="204" height="206" rx="8" fill="#ffffff" stroke="#a78bfa"/>
    <text x="346" y="69" text-anchor="middle" font-size="11.2" font-weight="800" fill="#6d28d9">🍶 용매 = 에탄올 (술 O)</text>
    <rect x="254" y="78" width="184" height="52" rx="6" fill="#f5f3ff"/>
    <text x="262" y="95" font-size="10.5" font-weight="800" fill="#5b21b6">주정제 (감미 X)</text>
    <text x="262" y="110" font-size="9.5" fill="#1e293b">휘발성 약물(정유) + 에탄올</text>
    <text x="262" y="123" font-size="9.2" fill="#475569">그냥 술에 휘발성 약 녹임</text>

    <rect x="254" y="136" width="184" height="52" rx="6" fill="#fce7f3"/>
    <text x="262" y="153" font-size="10.5" font-weight="800" fill="#be185d">엘릭서제 (감미+방향 O!)</text>
    <text x="262" y="168" font-size="9.5" fill="#1e293b">에탄올 + 물 + 감미 + 방향</text>
    <text x="262" y="181" font-size="9.2" fill="#475569">달콤한 칵테일 내복약!</text>

    <rect x="254" y="194" width="184" height="52" rx="6" fill="#dcfce7"/>
    <text x="262" y="211" font-size="10.5" font-weight="800" fill="#15803d">틴크제 (감미 X · 생약!)</text>
    <text x="262" y="226" font-size="9.5" fill="#1e293b">생약 침출 + 에탄올 (10~20%)</text>
    <text x="262" y="239" font-size="9.2" fill="#475569">생약 우려낸 담금주!</text>

    <!-- Right: Herbal Extract Concentration Ladder -->
    <rect x="474" y="16" width="290" height="252" rx="10" fill="#ecfdf5" stroke="#34d399" stroke-width="1.6"/>
    <text x="619" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">② 생약 침출 3총사 농축도 (묽음→진함)</text>

    <rect x="488" y="52" width="262" height="46" rx="7" fill="#d1fae5" stroke="#10b981"/>
    <text x="498" y="70" font-size="11" font-weight="800" fill="#065f46">1. 틴크제 (가장 묽음!)</text>
    <text x="498" y="87" font-size="9.8" fill="#1e293b">생약 10~20% (1:5 ~ 1:10) · 에탄올 침출</text>

    <polygon points="619,107 613,99 625,99" fill="#059669"/>
    <rect x="488" y="110" width="262" height="46" rx="7" fill="#a7f3d0" stroke="#059669"/>
    <text x="498" y="128" font-size="11" font-weight="800" fill="#065f46">2. 유동엑스제 (★1:1 비율!)</text>
    <text x="498" y="145" font-size="9.8" font-weight="700" fill="#0f172a">생약 1 g = 액체 1 mL! (중금속 5법)</text>

    <polygon points="619,165 613,157 625,157" fill="#059669"/>
    <rect x="488" y="168" width="262" height="42" rx="7" fill="#fde68a" stroke="#d97706"/>
    <text x="498" y="185" font-size="10.8" font-weight="800" fill="#92400e">3-A. 연조엑스제 (물엿·꿀 상태)</text>
    <text x="498" y="201" font-size="9.8" fill="#1e293b">수분 약 30% 내외 · 찐득한 농축액</text>

    <polygon points="619,219 613,211 625,211" fill="#d97706"/>
    <rect x="488" y="222" width="262" height="36" rx="7" fill="#fed7aa" stroke="#ea580c"/>
    <text x="498" y="238" font-size="10.8" font-weight="800" fill="#9a3412">3-B. 건조엑스제 (가장 진함!)</text>
    <text x="498" y="252" font-size="9.6" fill="#1e293b">수분 약 5% 이하 · 분말/과립 상태</text>
  </svg>`
};

window.SVG_DIAGRAMS.external_forms_compare = {
  title: "외용 액제 (로션 vs 리니멘트) & 피부 · 반고형 8대 제형 한눈에 비교",
  caption: "로션 = 문지르지 않고 톡톡(진정·보호) / 리니멘트 = 문질러 마찰(혈액순환·상처금지)! 파프(카타플라스마)=물 함유 습포 vs 파스(플라스터)=물 없음!",
  svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" class="edu-svg">
    <rect width="780" height="265" rx="12" fill="#fafbfc" stroke="#e2e8f0"/>
    <!-- Left: Lotion vs Liniment -->
    <rect x="16" y="16" width="266" height="233" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.6"/>
    <text x="149" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">① 외용 액제 2대장 (도포 방식!)</text>

    <rect x="28" y="50" width="242" height="88" rx="8" fill="#ffffff" stroke="#38bdf8"/>
    <text x="38" y="69" font-size="11.2" font-weight="800" fill="#0284c7">로션제 (Lotions)</text>
    <text x="38" y="86" font-size="10" font-weight="800" fill="#0f766e">★ 문지르지 않고 바르거나 톡톡!</text>
    <text x="38" y="102" font-size="9.6" fill="#334155">• 수성액 중 용해·유화·분산</text>
    <text x="38" y="117" font-size="9.6" fill="#334155">• 진정·수렴·보호 / 쓸 때 흔들어 사용</text>

    <rect x="28" y="148" width="242" height="90" rx="8" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="38" y="167" font-size="11.2" font-weight="800" fill="#be123c">리니멘트제 (Liniments)</text>
    <text x="38" y="184" font-size="10" font-weight="800" fill="#dc2626">★ 피부에 문질러서(마찰) 도포!</text>
    <text x="38" y="200" font-size="9.6" fill="#334155">• 유성 또는 에탄올성 액제/반고형</text>
    <text x="38" y="215" font-size="9.6" fill="#334155">• 혈액순환 촉진·진통</text>
    <text x="38" y="230" font-size="9.5" font-weight="700" fill="#9f1239">⚠️ 자극성 → 상처 부위 절대 금지!</text>

    <!-- Right: 8 Skin/Semisolid Forms -->
    <rect x="296" y="16" width="468" height="233" rx="10" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.6"/>
    <text x="530" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">② 피부 · 반고형 8대 제형 핵심 키워드 맵</text>

    <!-- Row 1: Semisolid 4 -->
    <rect x="308" y="50" width="106" height="86" rx="7" fill="#ffffff" stroke="#99f6e4"/>
    <text x="361" y="68" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f766e">연고제</text>
    <text x="315" y="84" font-size="9.2" fill="#334155">바셀린·PEG 기제</text>
    <text x="315" y="98" font-size="9.2" fill="#334155">용해 또는 분산</text>
    <text x="315" y="114" font-size="9.2" font-weight="700" fill="#0369a1">밀폐·보습 우수</text>

    <rect x="421" y="50" width="106" height="86" rx="7" fill="#ffffff" stroke="#99f6e4"/>
    <text x="474" y="68" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f766e">크림제</text>
    <text x="428" y="84" font-size="9.2" fill="#334155">O/W · W/O 유화</text>
    <text x="428" y="98" font-size="9.2" fill="#334155">연고보다 묽고</text>
    <text x="428" y="114" font-size="9.2" font-weight="700" fill="#0369a1">발림성 좋음</text>

    <rect x="534" y="50" width="106" height="86" rx="7" fill="#ffffff" stroke="#99f6e4"/>
    <text x="587" y="68" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f766e">겔제</text>
    <text x="541" y="84" font-size="9.2" fill="#334155">겔화제 점성</text>
    <text x="541" y="98" font-size="9.2" fill="#334155">투명·반투명</text>
    <text x="541" y="114" font-size="9.2" font-weight="700" fill="#0369a1">물·에탄올 산뜻</text>

    <rect x="647" y="50" width="106" height="86" rx="7" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="700" y="68" text-anchor="middle" font-size="10.8" font-weight="800" fill="#b45309">페이스트제</text>
    <text x="654" y="84" font-size="9.2" font-weight="700" fill="#dc2626">분말 ≥20%!</text>
    <text x="654" y="98" font-size="9.2" fill="#334155">뻑뻑한 연고</text>
    <text x="654" y="114" font-size="9.2" fill="#334155">보호·수렴·흡착</text>

    <!-- Row 2: Patch + Dusting 4 -->
    <rect x="308" y="148" width="106" height="88" rx="7" fill="#e0f2fe" stroke="#38bdf8"/>
    <text x="361" y="166" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0369a1">카타플라스마</text>
    <text x="315" y="182" font-size="9.2" font-weight="700" fill="#0284c7">★물 함유 습포!</text>
    <text x="315" y="196" font-size="9.2" fill="#334155">(파프제)</text>
    <text x="315" y="212" font-size="9.2" fill="#334155">냉/온감 · 점착</text>

    <rect x="421" y="148" width="106" height="88" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="474" y="166" text-anchor="middle" font-size="10.4" font-weight="800" fill="#b45309">플라스터(첩부)</text>
    <text x="428" y="182" font-size="9.2" font-weight="700" fill="#92400e">★물 없음!</text>
    <text x="428" y="196" font-size="9.2" fill="#334155">천·필름 도포</text>
    <text x="428" y="212" font-size="9.2" fill="#334155">(테이프 파스)</text>

    <rect x="534" y="148" width="106" height="88" rx="7" fill="#ede9fe" stroke="#8b5cf6"/>
    <text x="587" y="166" text-anchor="middle" font-size="10.4" font-weight="800" fill="#6d28d9">경피흡수제</text>
    <text x="541" y="182" font-size="9.2" font-weight="800" fill="#5b21b6">★전신순환!</text>
    <text x="541" y="196" font-size="9.2" fill="#334155">일정속도 패치</text>
    <text x="541" y="212" font-size="9.2" fill="#334155">니코틴·멀미약</text>

    <rect x="647" y="148" width="106" height="88" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="700" y="166" text-anchor="middle" font-size="10.4" font-weight="800" fill="#334155">외용산제</text>
    <text x="654" y="182" font-size="9.2" font-weight="700" fill="#475569">(살포제)</text>
    <text x="654" y="196" font-size="9.2" fill="#334155">피부에 뿌리는</text>
    <text x="654" y="212" font-size="9.2" fill="#334155">미세 분말제제</text>
  </svg>`
};
