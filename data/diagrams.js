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

