import{inYear}from'./quiz.mjs';
export const categories=["資産","負債","純資産","収益","費用","資産の控除項目"];
export const accountCards=[
  {
    "id": "k001",
    "account": "現金",
    "lesson": "l05",
    "category": "資産",
    "side": "借方",
    "why": "手元の支払手段"
  },
  {
    "id": "k002",
    "account": "普通預金",
    "lesson": "l06",
    "category": "資産",
    "side": "借方",
    "why": "銀行に預けた資金"
  },
  {
    "id": "k003",
    "account": "当座預金",
    "lesson": "l63",
    "category": "資産",
    "side": "借方",
    "why": "決済用に預けた資金"
  },
  {
    "id": "k004",
    "account": "備品",
    "lesson": "l13",
    "category": "資産",
    "side": "借方",
    "why": "事業で継続使用する財産"
  },
  {
    "id": "k005",
    "account": "売掛金",
    "lesson": "l09",
    "category": "資産",
    "side": "借方",
    "why": "商品販売代金の請求権"
  },
  {
    "id": "k006",
    "account": "前払金",
    "lesson": "l11",
    "category": "資産",
    "side": "借方",
    "why": "商品の引渡しを受ける権利"
  },
  {
    "id": "k007",
    "account": "仮払金",
    "lesson": "l12",
    "category": "資産",
    "side": "借方",
    "why": "精算待ちの支出"
  },
  {
    "id": "k008",
    "account": "仮払消費税",
    "lesson": "l15",
    "category": "資産",
    "side": "借方",
    "why": "税抜方式で支払った税の一時的な集計"
  },
  {
    "id": "k009",
    "account": "繰越商品",
    "lesson": "l18",
    "category": "資産",
    "side": "借方",
    "why": "期末等に未販売の商品の取得原価"
  },
  {
    "id": "k010",
    "account": "前払家賃",
    "lesson": "l19",
    "category": "資産",
    "side": "借方",
    "why": "翌期に賃貸サービスを受ける権利"
  },
  {
    "id": "k011",
    "account": "仮払法人税等",
    "lesson": "l24",
    "category": "資産",
    "side": "借方",
    "why": "確定税額に充当する中間納付額"
  },
  {
    "id": "k012",
    "account": "電子記録債権",
    "lesson": "l27",
    "category": "資産",
    "side": "借方",
    "why": "電子記録による受取権"
  },
  {
    "id": "k013",
    "account": "受取手形",
    "lesson": "l28",
    "category": "資産",
    "side": "借方",
    "why": "商品取引による手形の受取権"
  },
  {
    "id": "k014",
    "account": "小口現金",
    "lesson": "l29",
    "category": "資産",
    "side": "借方",
    "why": "少額支払担当者に預けた会社資金"
  },
  {
    "id": "k015",
    "account": "未収利息",
    "lesson": "l34",
    "category": "資産",
    "side": "借方",
    "why": "当期発生済みで未受取の利息"
  },
  {
    "id": "k016",
    "account": "貯蔵品",
    "lesson": "l37",
    "category": "資産",
    "side": "借方",
    "why": "未使用で将来使える物品"
  },
  {
    "id": "k017",
    "account": "クレジット売掛金",
    "lesson": "l38",
    "category": "資産",
    "side": "借方",
    "why": "決済事業者等から受け取る権利"
  },
  {
    "id": "k018",
    "account": "商品",
    "lesson": "l43",
    "category": "資産",
    "side": "借方",
    "why": "販売目的の在庫"
  },
  {
    "id": "k019",
    "account": "受取商品券",
    "lesson": "l46",
    "category": "資産",
    "side": "借方",
    "why": "他社商品券の換金権"
  },
  {
    "id": "k020",
    "account": "差入保証金",
    "lesson": "l46",
    "category": "資産",
    "side": "借方",
    "why": "返還を受ける権利"
  },
  {
    "id": "k021",
    "account": "貸付金",
    "lesson": "l10",
    "category": "資産",
    "side": "借方",
    "why": "貸した元本を返してもらう権利"
  },
  {
    "id": "k022",
    "account": "立替金",
    "lesson": "l12",
    "category": "資産",
    "side": "借方",
    "why": "他人負担額の返還請求権"
  },
  {
    "id": "k023",
    "account": "未収入金",
    "lesson": "l36",
    "category": "資産",
    "side": "借方",
    "why": "商品以外の売却代金の受取権"
  },
  {
    "id": "k024",
    "account": "手形貸付金",
    "lesson": "l67",
    "category": "資産",
    "side": "借方",
    "why": "金銭貸付による手形債権"
  },
  {
    "id": "k025",
    "account": "借入金",
    "lesson": "l10",
    "category": "負債",
    "side": "貸方",
    "why": "借りた元本の返済義務"
  },
  {
    "id": "k026",
    "account": "買掛金",
    "lesson": "l09",
    "category": "負債",
    "side": "貸方",
    "why": "商品購入代金の支払義務"
  },
  {
    "id": "k027",
    "account": "未払法人税等",
    "lesson": "l24",
    "category": "負債",
    "side": "貸方",
    "why": "確定した法人税等の未納付額"
  },
  {
    "id": "k028",
    "account": "電子記録債務",
    "lesson": "l27",
    "category": "負債",
    "side": "貸方",
    "why": "電子記録による支払義務"
  },
  {
    "id": "k029",
    "account": "所得税預り金",
    "lesson": "l30",
    "category": "負債",
    "side": "貸方",
    "why": "本人から預かり納付すべき税額"
  },
  {
    "id": "k030",
    "account": "未払利息",
    "lesson": "l34",
    "category": "負債",
    "side": "貸方",
    "why": "当期発生済みで未払いの利息"
  },
  {
    "id": "k031",
    "account": "前受家賃",
    "lesson": "l35",
    "category": "負債",
    "side": "貸方",
    "why": "翌期に賃貸サービスを提供する義務"
  },
  {
    "id": "k032",
    "account": "未払金",
    "lesson": "l36",
    "category": "負債",
    "side": "貸方",
    "why": "商品以外の購入代金の支払義務"
  },
  {
    "id": "k033",
    "account": "未払配当金",
    "lesson": "l39",
    "category": "負債",
    "side": "貸方",
    "why": "配当決議済みで未払いの金額"
  },
  {
    "id": "k034",
    "account": "当座借越",
    "lesson": "l42",
    "category": "負債",
    "side": "貸方",
    "why": "当座預金残高を超えて実際に借りた額"
  },
  {
    "id": "k035",
    "account": "仮受消費税",
    "lesson": "l15",
    "category": "負債",
    "side": "貸方",
    "why": "税抜方式で受け取った税の一時的な集計"
  },
  {
    "id": "k036",
    "account": "未払消費税",
    "lesson": "l58",
    "category": "負債",
    "side": "貸方",
    "why": "確定した消費税の納付義務"
  },
  {
    "id": "k037",
    "account": "前受金",
    "lesson": "l11",
    "category": "負債",
    "side": "貸方",
    "why": "代金を先に受け取った商品引渡しの義務"
  },
  {
    "id": "k038",
    "account": "仮受金",
    "lesson": "l12",
    "category": "負債",
    "side": "貸方",
    "why": "内容確定待ちの受取額"
  },
  {
    "id": "k039",
    "account": "支払手形",
    "lesson": "l28",
    "category": "負債",
    "side": "貸方",
    "why": "商品取引による手形の支払義務"
  },
  {
    "id": "k040",
    "account": "社会保険料預り金",
    "lesson": "l30",
    "category": "負債",
    "side": "貸方",
    "why": "本人負担の控除済み保険料の納付義務"
  },
  {
    "id": "k041",
    "account": "手形借入金",
    "lesson": "l67",
    "category": "負債",
    "side": "貸方",
    "why": "金銭借入による手形債務"
  },
  {
    "id": "k042",
    "account": "資本金",
    "lesson": "l14",
    "category": "純資産",
    "side": "貸方",
    "why": "株主の払込みのうち資本金に計上した額"
  },
  {
    "id": "k043",
    "account": "繰越利益剰余金",
    "lesson": "l39",
    "category": "純資産",
    "side": "貸方",
    "why": "過去から蓄積された利益等"
  },
  {
    "id": "k044",
    "account": "利益準備金",
    "lesson": "l39",
    "category": "純資産",
    "side": "貸方",
    "why": "利益剰余金から指定額を積み立てたもの"
  },
  {
    "id": "k045",
    "account": "売上",
    "lesson": "l07",
    "category": "収益",
    "side": "貸方",
    "why": "商品の販売代金"
  },
  {
    "id": "k046",
    "account": "固定資産売却益",
    "lesson": "l23",
    "category": "収益",
    "side": "貸方",
    "why": "売却価額が帳簿価額を上回る部分"
  },
  {
    "id": "k047",
    "account": "受取利息",
    "lesson": "l10",
    "category": "収益",
    "side": "貸方",
    "why": "資金を貸した対価"
  },
  {
    "id": "k048",
    "account": "受取家賃",
    "lesson": "l35",
    "category": "収益",
    "side": "貸方",
    "why": "建物の賃貸による対価"
  },
  {
    "id": "k049",
    "account": "償却債権取立益",
    "lesson": "l50",
    "category": "収益",
    "side": "貸方",
    "why": "前期以前に貸倒処理済みの債権の回収"
  },
  {
    "id": "k050",
    "account": "雑益",
    "lesson": "l05",
    "category": "収益",
    "side": "貸方",
    "why": "原因不明の現金超過等を決算で処理する収益"
  },
  {
    "id": "k051",
    "account": "貸倒引当金戻入",
    "lesson": "l22",
    "category": "収益",
    "side": "貸方",
    "why": "必要額を超えた引当金を減らした額"
  },
  {
    "id": "k052",
    "account": "受取地代",
    "lesson": "l70",
    "category": "収益",
    "side": "貸方",
    "why": "土地の賃貸による対価"
  },
  {
    "id": "k053",
    "account": "受取手数料",
    "lesson": "l70",
    "category": "収益",
    "side": "貸方",
    "why": "サービス等の手数料収益"
  },
  {
    "id": "k054",
    "account": "仕入",
    "lesson": "l07",
    "category": "費用",
    "side": "借方",
    "why": "三分法で商品の購入原価を集計し、期末に売上原価へ調整する科目"
  },
  {
    "id": "k055",
    "account": "支払家賃",
    "lesson": "l19",
    "category": "費用",
    "side": "借方",
    "why": "建物の賃借の当期費用"
  },
  {
    "id": "k056",
    "account": "支払手数料",
    "lesson": "l06",
    "category": "費用",
    "side": "借方",
    "why": "銀行・決済事業者等のサービス対価"
  },
  {
    "id": "k057",
    "account": "支払利息",
    "lesson": "l10",
    "category": "費用",
    "side": "借方",
    "why": "資金を借りた対価"
  },
  {
    "id": "k058",
    "account": "旅費交通費",
    "lesson": "l12",
    "category": "費用",
    "side": "借方",
    "why": "業務上の移動・出張の費用"
  },
  {
    "id": "k059",
    "account": "減価償却費",
    "lesson": "l13",
    "category": "費用",
    "side": "借方",
    "why": "固定資産の取得原価の当期配分額"
  },
  {
    "id": "k060",
    "account": "貸倒引当金繰入",
    "lesson": "l22",
    "category": "費用",
    "side": "借方",
    "why": "必要引当額への追加額"
  },
  {
    "id": "k061",
    "account": "貸倒損失",
    "lesson": "l22",
    "category": "費用",
    "side": "借方",
    "why": "回収不能確定額のうち引当金で補えない分等"
  },
  {
    "id": "k062",
    "account": "法人税、住民税及び事業税",
    "lesson": "l24",
    "category": "費用",
    "side": "借方",
    "why": "当期に帰属する法人税等"
  },
  {
    "id": "k063",
    "account": "通信費",
    "lesson": "l29",
    "category": "費用",
    "side": "借方",
    "why": "通信・郵便等にかかる費用"
  },
  {
    "id": "k064",
    "account": "消耗品費",
    "lesson": "l29",
    "category": "費用",
    "side": "借方",
    "why": "使用した消耗品の費用"
  },
  {
    "id": "k065",
    "account": "給料",
    "lesson": "l30",
    "category": "費用",
    "side": "借方",
    "why": "従業員の労働の対価"
  },
  {
    "id": "k066",
    "account": "売上原価",
    "lesson": "l43",
    "category": "費用",
    "side": "借方",
    "why": "販売した商品の取得原価"
  },
  {
    "id": "k067",
    "account": "固定資産除却損",
    "lesson": "l44",
    "category": "費用",
    "side": "借方",
    "why": "対価なしの除却で残った帳簿価額等"
  },
  {
    "id": "k068",
    "account": "租税公課",
    "lesson": "l50",
    "category": "費用",
    "side": "借方",
    "why": "固定資産税などの費用"
  },
  {
    "id": "k069",
    "account": "固定資産売却損",
    "lesson": "l23",
    "category": "費用",
    "side": "借方",
    "why": "帳簿価額が売却価額を上回る部分"
  },
  {
    "id": "k070",
    "account": "水道光熱費",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "水道・電気・ガス等の費用"
  },
  {
    "id": "k071",
    "account": "支払地代",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "土地の賃借にかかる費用"
  },
  {
    "id": "k072",
    "account": "法定福利費",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "社会保険料等の会社負担"
  },
  {
    "id": "k073",
    "account": "雑費",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "他の適切な科目がない費用（指定に従う）"
  },
  {
    "id": "k074",
    "account": "備品減価償却累計額",
    "lesson": "l13",
    "category": "資産の控除項目",
    "side": "貸方",
    "why": "備品の取得原価から控除する累積償却額"
  },
  {
    "id": "k075",
    "account": "貸倒引当金",
    "lesson": "l22",
    "category": "資産の控除項目",
    "side": "貸方",
    "why": "債権から控除する回収不能見込額"
  }
];
export const choiceCards=[
  {
    "id": "k076",
    "lesson": "l09",
    "text": "商品を販売し、代金は翌月受け取る。販売時の受取権の科目は？",
    "answer": "売掛金",
    "options": [
      "売掛金",
      "未収入金",
      "前受金"
    ],
    "why": "商品販売の後日受取権は売掛金。未収入金は商品以外、前受金は先に受け取った代金に対応する義務。"
  },
  {
    "id": "k077",
    "lesson": "l36",
    "text": "事務用の机を購入し、代金は翌月支払う。購入時の支払義務の科目は？",
    "answer": "未払金",
    "options": [
      "買掛金",
      "未払利息",
      "未払金"
    ],
    "why": "事業用備品は商品ではない。未払利息は期間経過による費用の未払い。"
  },
  {
    "id": "k078",
    "lesson": "l11",
    "text": "商品がまだ届いていないが、注文時に代金の一部を支払った。",
    "answer": "前払金",
    "options": [
      "仮払金",
      "前払金",
      "前払家賃"
    ],
    "why": "商品を受け取る権利。家賃の期間配分や内容未確定の支出とは違う。"
  },
  {
    "id": "k079",
    "lesson": "l12",
    "text": "社員の出張前に旅費として現金を渡し、実際の費用は帰社後に確定する。",
    "answer": "仮払金",
    "options": [
      "仮払金",
      "旅費交通費",
      "立替金"
    ],
    "why": "費用未確定なので仮払金。立替金は他人負担の確定額を代わりに支払った場合。"
  },
  {
    "id": "k080",
    "lesson": "l12",
    "text": "取引先の負担すべき確定運賃を代わりに支払い、後日全額回収する。立替金で処理する指定。",
    "answer": "立替金",
    "options": [
      "発送費",
      "仮払金",
      "立替金"
    ],
    "why": "他人負担の確定額であり回収権。発送費は自社負担の販売費用。"
  },
  {
    "id": "k081",
    "lesson": "l19",
    "text": "全額費用に計上済みの家賃のうち、翌期に対応する支払済み部分を決算で振り替える。",
    "answer": "前払家賃",
    "options": [
      "未払利息",
      "前払家賃",
      "前払金"
    ],
    "why": "翌期のサービスを受ける権利。商品手付金とは原因が異なる。"
  },
  {
    "id": "k082",
    "lesson": "l35",
    "text": "全額収益計上済みの受取家賃のうち、翌期分を決算で振り替える。",
    "answer": "前受家賃",
    "options": [
      "前受家賃",
      "前受金",
      "未収利息"
    ],
    "why": "翌期にサービスを提供する義務。商品手付金や未受取収益ではない。"
  },
  {
    "id": "k083",
    "lesson": "l34",
    "text": "当期発生した借入利息が未払いで、まだ帳簿に記載されていない。決算で計上する負債は？",
    "answer": "未払利息",
    "options": [
      "未払金",
      "買掛金",
      "未払利息"
    ],
    "why": "期間経過による未払費用。商品・備品の購入代金ではない。"
  },
  {
    "id": "k084",
    "lesson": "l22",
    "text": "期末債権の回収不能見込額が既存引当金を上回る。差額の費用科目は？",
    "answer": "貸倒引当金繰入",
    "options": [
      "貸倒引当金戻入",
      "貸倒引当金繰入",
      "貸倒損失"
    ],
    "why": "見積りの追加であり、実際の貸倒れではない。戻入は引当金が過大な場合。"
  },
  {
    "id": "k085",
    "lesson": "l50",
    "text": "前期に貸倒処理済みの売掛金が今期全額回収された。収益科目は？",
    "answer": "償却債権取立益",
    "options": [
      "償却債権取立益",
      "売上",
      "貸倒引当金戻入"
    ],
    "why": "既に消去済みの債権の回収。新しい商品販売でも引当金の減額でもない。"
  },
  {
    "id": "k086",
    "lesson": "l23",
    "text": "事務用備品を帳簿価額より高く売却した。差額の科目は？",
    "answer": "固定資産売却益",
    "options": [
      "売上",
      "固定資産売却損",
      "固定資産売却益"
    ],
    "why": "固定資産の売却価額と帳簿価額の差額が利益。商品売上とは異なる。"
  },
  {
    "id": "k087",
    "lesson": "l30",
    "text": "給与から控除済みの従業員本人負担の社会保険料を納付した。減少する負債は？",
    "answer": "社会保険料預り金",
    "options": [
      "未払金",
      "社会保険料預り金",
      "法定福利費"
    ],
    "why": "本人負担の控除額は預り金。会社負担が法定福利費。"
  },
  {
    "id": "k088",
    "lesson": "l39",
    "text": "配当を決議したが、株主への支払いは後日。計上する負債は？",
    "answer": "未払配当金",
    "options": [
      "未払配当金",
      "利益準備金",
      "未払法人税等"
    ],
    "why": "配当決議による支払義務。利益準備金は純資産内の振替。"
  },
  {
    "id": "k089",
    "lesson": "l27",
    "text": "既存の買掛金について電子記録債務が発生した。新たに計上する負債は？",
    "answer": "電子記録債務",
    "options": [
      "買掛金",
      "電子記録債権",
      "電子記録債務"
    ],
    "why": "既存買掛金から債務の種類を振り替える。受取側の権利は電子記録債権。"
  },
  {
    "id": "k090",
    "lesson": "l67",
    "text": "現金を貸し付け、相手振出の約束手形を受け取った。貸付時の資産は？",
    "answer": "手形貸付金",
    "options": [
      "手形借入金",
      "手形貸付金",
      "受取手形"
    ],
    "why": "金銭貸借が原因なので手形貸付金。商品販売に伴う受取手形とは異なる。"
  },
  {
    "id": "k091",
    "lesson": "l44",
    "text": "備品を対価・費用なしで廃棄した。未償却の帳簿価額に対応する費用科目は？",
    "answer": "固定資産除却損",
    "options": [
      "固定資産除却損",
      "減価償却費",
      "固定資産売却損"
    ],
    "why": "除却によって消失する帳簿価額。使用期間の費用配分や対価のある売却と区別する。"
  },
  {
    "id": "k092",
    "lesson": "l43",
    "text": "販売のつど原価を振り替える方法で商品を販売した。取得原価分を移す費用科目は？",
    "answer": "売上原価",
    "options": [
      "仕入",
      "売上",
      "売上原価"
    ],
    "why": "商品という資産を減らし、その原価を費用化する。売上は販売価格。"
  },
  {
    "id": "k093",
    "lesson": "l66",
    "text": "他人振出の紙小切手を受け取り、まだ預入していない。科目は？",
    "answer": "現金",
    "options": [
      "受取手形",
      "現金",
      "当座預金"
    ],
    "why": "他人振出小切手は現金扱い。自社振出・預入時とは区別する。"
  }
];
// Fixed mixed order; IDs and recorded attempts do not depend on position.
// Deterministic Fisher-Yates with a fixed seed, without mutating the source lists.
function mixedOrder(cards){const out=cards.slice();let seed=24719;for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[out[i],out[j]]=[out[j],out[i]]}return out}
accountCards.push(...[
  {
    "id": "k094",
    "account": "定期預金",
    "lesson": "l06",
    "category": "資産",
    "side": "借方",
    "why": "満期を定めて銀行に預けた資金"
  },
  {
    "id": "k095",
    "account": "従業員貸付金",
    "lesson": "l10",
    "category": "資産",
    "side": "借方",
    "why": "従業員に貸した元本の返還請求権"
  },
  {
    "id": "k096",
    "account": "役員貸付金",
    "lesson": "l10",
    "category": "資産",
    "side": "借方",
    "why": "役員に貸した元本の返還請求権"
  },
  {
    "id": "k097",
    "account": "従業員立替金",
    "lesson": "l12",
    "category": "資産",
    "side": "借方",
    "why": "従業員本人負担額を会社が立て替えた場合の回収権"
  },
  {
    "id": "k098",
    "account": "前払保険料",
    "lesson": "l19",
    "category": "資産",
    "side": "借方",
    "why": "翌期に対応する支払済み保険料"
  },
  {
    "id": "k099",
    "account": "未収家賃",
    "lesson": "l34",
    "category": "資産",
    "side": "借方",
    "why": "当期に発生済みでまだ受け取っていない家賃"
  },
  {
    "id": "k100",
    "account": "建物",
    "lesson": "l13",
    "category": "資産",
    "side": "借方",
    "why": "自社事業で継続使用する建物の取得原価"
  },
  {
    "id": "k101",
    "account": "建物減価償却累計額",
    "lesson": "l13",
    "category": "資産の控除項目",
    "side": "貸方",
    "why": "建物取得原価から控除する累積償却額"
  },
  {
    "id": "k102",
    "account": "車両運搬具",
    "lesson": "l13",
    "category": "資産",
    "side": "借方",
    "why": "事業に用いる車両の取得原価"
  },
  {
    "id": "k103",
    "account": "車両運搬具減価償却累計額",
    "lesson": "l49",
    "category": "資産の控除項目",
    "side": "貸方",
    "why": "車両取得原価から控除する累積償却額"
  },
  {
    "id": "k104",
    "account": "土地",
    "lesson": "l13",
    "category": "資産",
    "side": "借方",
    "why": "事業用土地の取得原価"
  },
  {
    "id": "k105",
    "account": "役員借入金",
    "lesson": "l10",
    "category": "負債",
    "side": "貸方",
    "why": "役員から借りた元本の返済義務"
  },
  {
    "id": "k106",
    "account": "預り金",
    "lesson": "l12",
    "category": "負債",
    "side": "貸方",
    "why": "他人から一時的に預かり返還・納付すべき金額"
  },
  {
    "id": "k107",
    "account": "従業員預り金",
    "lesson": "l30",
    "category": "負債",
    "side": "貸方",
    "why": "従業員から一時的に預かった金額の返還・納付義務"
  },
  {
    "id": "k108",
    "account": "住民税預り金",
    "lesson": "l30",
    "category": "負債",
    "side": "貸方",
    "why": "給与から控除し納付すべき住民税"
  },
  {
    "id": "k109",
    "account": "前受地代",
    "lesson": "l35",
    "category": "負債",
    "side": "貸方",
    "why": "翌期の土地賃貸に対応する受取済み収益"
  },
  {
    "id": "k110",
    "account": "前受手数料",
    "lesson": "l35",
    "category": "負債",
    "side": "貸方",
    "why": "翌期に提供するサービスに対応する受取済み手数料"
  },
  {
    "id": "k111",
    "account": "発送費",
    "lesson": "l08",
    "category": "費用",
    "side": "借方",
    "why": "販売した商品の自社負担の発送費用"
  },
  {
    "id": "k112",
    "account": "広告宣伝費",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "商品や事業を宣伝するための費用"
  },
  {
    "id": "k113",
    "account": "保険料",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "当期の保険サービスの対価"
  },
  {
    "id": "k114",
    "account": "修繕費",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "資産の通常の維持・原状回復に要する費用"
  },
  {
    "id": "k115",
    "account": "雑損",
    "lesson": "l05",
    "category": "費用",
    "side": "借方",
    "why": "決算で原因が判明しない現金不足等の損失"
  },
  {
    "id": "k116",
    "account": "保管費",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "商品の保管サービスにかかる費用"
  },
  {
    "id": "k117",
    "account": "諸会費",
    "lesson": "l70",
    "category": "費用",
    "side": "借方",
    "why": "業界団体等に支払う会費"
  },
  {
    "id": "k118",
    "account": "未払給料",
    "lesson": "l34",
    "category": "負債",
    "side": "貸方",
    "why": "当期発生済みで未払いの給与"
  }
]);
export const classificationCards=mixedOrder([...accountCards,...choiceCards]);
export function classificationGrade(q,answer){if(!q||!answer)return{correct:false};if(q.options){const correct=q.options.includes(answer.account)&&answer.account===q.answer;return{correct,account:correct}}const category=categories.includes(answer.category)&&answer.category===q.category,side=['借方','貸方'].includes(answer.side)&&answer.side===q.side;return{correct:category&&side,category,side}}
export function classificationStats(cards,state,year='all'){const eligible=cards.filter(q=>inYear(q.lesson,year)),latest=new Map();for(const a of state.attempts){const prev=latest.get(a.id);if(!prev||Date.parse(a.at)>=Date.parse(prev.at))latest.set(a.id,a)}return{total:eligible.length,tried:eligible.filter(q=>latest.has(q.id)).length,correct:eligible.filter(q=>latest.get(q.id)?.correct===true).length,latest}}
export function classificationPool(cards,state,year='all',mode='all',status='all'){const {latest}=classificationStats(cards,state,year);return cards.filter(q=>inYear(q.lesson,year)&&(mode==='all'||(mode==='account'&&!q.options)||(mode==='choice'&&q.options))&&(status==='all'||(status==='untried'&&!latest.has(q.id))||(status==='wrong'&&latest.get(q.id)?.correct===false)))}
