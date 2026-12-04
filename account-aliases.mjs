// Conservative subset confirmed in both published 3rd-grade tables.
// Do not merge generic names with other canonical accounts (e.g. 仮払金).
export const aliases={"前払金":["前渡金"],"未収入金":["未収金"],"旅費交通費":["旅費","交通費"],"給料":["給料手当","賃金給料"],"広告宣伝費":["広告費","広告料","宣伝費"],"消耗品費":["事務用消耗品費"],"貸倒引当金繰入":["貸倒引当金繰入額"],"雑損":["雑損失"],"租税公課":["公租公課"],"法人税、住民税及び事業税":["法人税等"],"未収利息":["未収収益"],"未払利息":["未払費用"],"前払家賃":["前払費用"],"前受家賃":["前受収益"]};
export const aliasOptions=Object.values(aliases).flat();
export function matchesName(expected,actual,strict=false){return expected===actual||(!strict&&(aliases[expected]||[]).includes(actual))}
