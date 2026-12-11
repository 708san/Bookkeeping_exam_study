// Conservative subset confirmed in both published 3rd-grade tables.
// Do not merge generic names with other canonical accounts (e.g. 仮払金).
export const aliases={"前払金":["前渡金"],"未収入金":["未収金"],"旅費交通費":["旅費","交通費"],"給料":["給料手当","賃金給料"],"広告宣伝費":["広告費","広告料","宣伝費"],"消耗品費":["事務用消耗品費"],"貸倒引当金繰入":["貸倒引当金繰入額"],"雑損":["雑損失"],"租税公課":["公租公課"],"法人税、住民税及び事業税":["法人税等"],"未収利息":["未収収益"],"未払利息":["未払費用"],"前払家賃":["前払費用"],"前受家賃":["前受収益"]};
Object.assign(aliases,{"発送費":["支払運賃","発送運賃"],"法定福利費":["社会保険料"],"支払手数料":["販売手数料"],"水道光熱費":["光熱水費"],"保険料":["支払保険料","火災保険料"],"修繕費":["修繕料","支払修繕料","修理費"],"保管費":["保管料","倉庫料"],"車両運搬具":["車両","運搬具"],"借入金":["銀行借入金"],"雑益":["雑収入","雑収益"],"貸倒引当金戻入":["貸倒引当金戻入益"],"前払保険料":["前払費用"],"未収家賃":["未収収益"],"前受地代":["前受収益"],"前受手数料":["前受収益"],"未払給料":["未払費用"]});
export const aliasOptions=Object.values(aliases).flat();
export function matchesName(expected,actual,strict=false){return expected===actual||(!strict&&(aliases[expected]||[]).includes(actual))}
