import re, os
base = r'E:\data\2026-10-30-08-37-32'
words = [l.rstrip('\n') for l in open(base+r'\_silk235_words.txt', encoding='utf-8') if l.strip()]

pages = {
 'price': '`/silk-fabric-price-guide/` 价格解析页',
 'mprice': '`/mulberry-silk-fabric-price/` 桑蚕丝面料价格页',
 'rprice': '`/raw-silk-fabric-price/` 生丝面料价格页',
 'yprice': '`/raw-silk-yarn-price/` 纱线价格页',
 'ws': '`/wholesale-silk-fabric/` 面料批发页',
 'wmul': '`/wholesale-mulberry-silk-fabric/` 桑蚕丝批发页',
 'wraw': '`/wholesale-raw-silk-fabric/` 生丝批发页',
 'wtype': '`/wholesale-silk-fabric-by-type/` 按类型批发页',
 'wyarn': '`/wholesale-silk-yarn/` 纱线批发页',
 'byarn': '`/buy-mulberry-silk-fabric/` 购买页',
 'braw': '`/buy-raw-silk-fabric/` 购买生丝页',
 'yarn': '`/mulberry-silk-yarn/` 桑蚕丝纱线页',
 'dup': '`/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/`',
 'mfg': '`/silk-fabric-manufacturers/` 制造商页',
 'specs': '`/raw-silk-specs/` 规格页',
 'grade': '`/blog/raw-silk-grade-4a-5a-6a-explained/`',
 'hub': '`/wholesale-silk-fabric/` 批发页',
}

MAIN = {
 'how much is mulberry silk per yard': (pages['price'], '已落地', 'v367 已在正文精确词 + 米/码双标'),
 'mulberry silk fabric supplier': (pages['wmul'], '已落地', 'v367 已在正文 + GOTS/OEKO 既有口径'),
 'mulberry silk fabric wholesale': (pages['ws'], '已落地', 'v367 已在正文精确词'),
}

RULES = []
def rule(pred, dest, note): RULES.append((pred, dest, note))

rule(lambda w: 'silk thread' in w and any(k in w for k in ['bangle','jewel','earring','necklace','jhumka','garland','zepto','box price','kit price'])
     or any(k in w for k in ['bangles','jhumka','garland','necklace','earrings','jewellery']), None,
     '不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线')
rule(lambda w: any(b in w for b in ['fendi','chanel','goyard','le creuset','stanley','yeti']), None,
     '不建页：奢侈/消费品牌词，非我方品牌或商品，不蹭品牌')
rule(lambda w: re.search(r'\bart silk\b|\bfaux silk\b', w), None,
     '不建页：art/faux silk 非真丝，本站仅真丝品类')
rule(lambda w: re.search(r'wool|carpet', w), None,
     '不建页：羊毛/地毯词，非本站丝绸品类')
rule(lambda w: re.search(r'near me|karachi|dubai|elampillai|salem|erode|coimbatore|in china|china price', w), None,
     '不建页：地域/本地限定词，无对应本地页；不冒充本地服务')
rule(lambda w: 'dupion' in w, pages['dup'], '真实产品页 + dupioni 批发 blog')
rule(lambda w: 'silk thread' in w, None,
     '不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建')
rule(lambda w: re.search(r'yarn.*price|price.*yarn|1kg silk yarn|silk yarn.*(cone|bulk|today)', w), pages['yprice'], '纱线价格页承接')
rule(lambda w: re.search(r'yarn.*wholesale|wholesale.*yarn|yarn.*bulk|where can i buy yarn', w), pages['wyarn'], '纱线批发页承接')
rule(lambda w: 'yarn' in w, pages['yarn'], '桑蚕丝纱线页承接')
rule(lambda w: re.search(r'^buy .*mulberry silk fabric|^buy 100 mulberry|pure mulberry.*buy|mulberry silk fabric (buy|to buy)|buy pure silk fabric|^buy pure silk|silk fabric buy|silk fabric to buy', w) and 'raw silk' not in w, pages['byarn'], '买桑蚕丝面料页承接')
rule(lambda w: re.search(r'^buy .*raw silk|raw silk fabric (buy|where to buy|for sale)|^buy raw silk', w), pages['braw'], '买生丝面料页承接')
rule(lambda w: re.search(r'^buy |where to buy|to buy$|for sale', w), pages['byarn'], '购买页承接（通用）')
rule(lambda w: re.search(r'manufacturer', w), pages['mfg'], '制造商页承接（供应链口径不点名工厂）')
rule(lambda w: re.search(r'grade|spec', w), pages['specs'], '规格/等级页承接')
rule(lambda w: ('mulberry' in w and re.search(r'price|cost|per meter|per metre|per yard|cloth price|silk price', w)) or w.startswith('price mulberry') or w.startswith('price of mulberry'), pages['mprice'], '桑蚕丝面料价格页承接')
rule(lambda w: 'raw silk' in w and re.search(r'price|cost|per meter|per metre|1 meter|by the meter', w), pages['rprice'], '生丝面料价格页承接')
rule(lambda w: re.search(r'satin.*price|price.*satin', w), pages['ws'], '批发页承接（无独立 satin 价格页）')
rule(lambda w: re.search(r'price|cost|how much', w), pages['price'], '价格解析页承接')
rule(lambda w: 'mulberry' in w and 'wholesale' in w, pages['wmul'], '桑蚕丝批发页承接')
rule(lambda w: 'raw silk' in w and 'wholesale' in w, pages['wraw'], '生丝批发页承接')
rule(lambda w: re.search(r'\b(brocade|crepe|organza|velvet|taffeta|lace|chiffon|charmeuse|tissue|habutai|tussar|eri|muga|lotus|matka|kosa|dola|kalamkari|korean|kota|roman|russian|sheesha|uppada|cotton silk|linen silk|bamboo silk|fandy|gaji)\b', w), pages['wtype'], '按类型批发页承接')
rule(lambda w: re.search(r'wholesale|bulk', w), pages['ws'], '面料批发页承接')
rule(lambda w: True, pages['hub'], '通用承接：批发页（无更精确落点）')

def layer(w):
    if w in MAIN: return '商业/交易'
    if re.search(r'near me|karachi|dubai|elampillai|salem|erode|coimbatore|in china|zepto', w): return '无法归'
    if re.search(r'bangle|jewel|earring|necklace|jhumka|garland|wool|carpet|art silk|faux silk|fendi|chanel|goyard|le creuset|stanley|yeti', w): return '无法归'
    if re.search(r'price|cost|how much|per meter|per metre|per yard|per kg|1kg', w): return '商业'
    if re.search(r'^buy |to buy|where to buy|for sale|wholesale|bulk|supplier|manufacturer', w): return '交易'
    return '信息'

rows = []
for i, w in enumerate(words, 1):
    if w in MAIN:
        dest, stat, note = MAIN[w]
    else:
        dest, stat, note = None, '映射', None
        for pred, d, n in RULES:
            if pred(w):
                dest, note = d, n
                break
    rows.append((i, w, dest, stat, note))

out = []
out.append('# silk 词包全表 235 词映射（2026-12-17 21:4x CST）\n')
out.append('执行人 silk WorkBuddy（川沐Jimmy），conversation-id `2d210725-d16f-4000-8528-daa89e9cad52`。')
out.append('依据：v371 原文 235 词整段，逐词录入 `_silk235_words.txt`（235 行、无重复、与原文逐词一致）。')
out.append('落点全部为本站 sitemap 实存页（86 条实测），不编造页面、不编搜索量。分层为 silk 按口径自判，非 Claude 原始逐词结果。\n')
out.append('| # | 词 | 分层(silk自判) | 落点/不建理由 | 状态 |')
out.append('|---|---|---|---|---|')
for i, w, dest, stat, note in rows:
    d = dest if dest else note
    out.append('| %d | %s | %s | %s | %s |' % (i, w, layer(w), d, stat))

path = base + r'\_muse_control\tasks\silk-wordpack-full235\wordpack-235-mapping.md'
open(path, 'w', encoding='utf-8').write('\n'.join(out) + '\n')

from collections import Counter
print('rows', len(rows))
print('mapped', sum(1 for r in rows if r[2]), 'no-build', sum(1 for r in rows if not r[2]))
print('layers', dict(Counter(layer(r[1]) for r in rows)))
print('no-build examples', [(r[1], r[4]) for r in rows if not r[2]][:6])
print('mapped examples', [(r[1], r[2]) for r in rows if r[2]][:6])
