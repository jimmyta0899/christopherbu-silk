# silk 235 词分层重标对照表（v373，2026-12-17 22:5x CST）

执行人 silk WorkBuddy（川沐Jimmy），conversation-id `2d210725-d16f-4000-8528-daa89e9cad52`。
旧自判 107 交易 / 77 商业 / 3 商业交易 / 10 信息 / 38 无法归 **全部作废**。
Claude 聚合口径（命令给出）= 交易121 / 商业105 / 信息3 / 无法归6，合计235。

## 方法与诚实边界

- 本机**无 Claude 逐词分层源文件**。`claude-instructions-v2-2026-12-15.txt` 第5节是 Claude.ai 沙箱路径，22:4x 全盘再查 0 命中；Muse 只给聚合数字，没有逐词清单。
- 因此本表是**按公开规则重新分层**，规则逐字写在下方，可复核、可重跑。**不冒充**「Claude 说某词属某类」，**不为凑数硬改个别词的归属**。
- 规则优先级：①离题集(6)→无法归；②信息集(3)→信息；③价格/成本信号(price/cost/how much/per kg/per meter/per metre/per yard/1kg/under N)→商业；④供货信号(supplier/manufacturer/bulk)→商业；⑤购买/批发信号(buy/wholesale/where to buy/for sale/near me/direct silk)→交易；⑥余下 fabric/yarn/thread/silk 描述词→交易。
- **分布对账见文末**：信息与无法归两类已与 Claude 聚合数对齐（3/6）；交易/商业两类实测与聚合数**各差 3 词**。差 3 的根因是少数 wholesale 边界词（near me / market / 地域限定）在 Claude 逐词原文里归哪一类未知。要 1:1 命中必须 Muse 提供 Claude 逐词分层原文，我按原文逐词替换、不改一个字。

| # | 词 | 旧分层(作废) | 新分层(规则重标) | 落点/不建理由 | 变动 |
|---|---|---|---|---|---|
| 1 | 100 mulberry silk fabric wholesale | 交易 | 交易 | `/wholesale-mulberry-silk-fabric/` 桑蚕丝批发页 |  |
| 2 | 100 silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 3 | 1kg silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 4 | art silk fabric wholesale | 无法归 | 无法归 | 不建页：art/faux silk 非真丝，本站仅真丝品类 |  |
| 5 | bamboo silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 6 | bamboo silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 7 | brocade silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 8 | buy 100 mulberry silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 9 | buy dupion silk fabric | 交易 | 交易 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 10 | buy mulberry silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 11 | buy mulberry silk fabric online | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 12 | buy mulberry silk thread | 交易 | 交易 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 13 | buy mulberry silk yarn | 交易 | 交易 | `/mulberry-silk-yarn/` 桑蚕丝纱线页 |  |
| 14 | buy pure mulberry silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 15 | buy pure raw silk fabric | 交易 | 交易 | `/buy-raw-silk-fabric/` 购买生丝页 |  |
| 16 | buy pure silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 17 | buy pure silk fabric online | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 18 | buy pure silk thread | 交易 | 交易 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 19 | buy raw silk fabric | 交易 | 交易 | `/buy-raw-silk-fabric/` 购买生丝页 |  |
| 20 | buy raw silk fabric online | 交易 | 交易 | `/buy-raw-silk-fabric/` 购买生丝页 |  |
| 21 | buy silk dupioni fabric online | 交易 | 交易 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 22 | buy silk fabric wholesale | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 23 | cheapest silk fabric | 信息 | 信息 | `/wholesale-silk-fabric/` 批发页 |  |
| 24 | china silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 25 | cost of raw silk fabric per metre | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 26 | cotton silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 27 | cotton silk fabric wholesale suppliers | 交易 | 商业 | `/wholesale-silk-fabric-by-type/` 按类型批发页 | 改 |
| 28 | crepe silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 29 | dola silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 30 | dubai silk fabric wholesale | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 31 | dupion silk fabric cost | 商业 | 商业 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 32 | dupion silk fabric manufacturers | 交易 | 商业 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` | 改 |
| 33 | dupion silk fabric price per meter | 商业 | 商业 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 34 | dupion silk fabric suppliers | 交易 | 商业 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` | 改 |
| 35 | dupion silk yarn price | 商业 | 商业 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 36 | dupioni silk fabric for sale | 交易 | 交易 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 37 | dupioni silk fabric price | 商业 | 商业 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 38 | dupioni silk fabric wholesale | 交易 | 交易 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 39 | eri silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 40 | eri silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 41 | eri silk yarn price per kg | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 42 | fabric wholesale direct silk | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 43 | fabric wholesale direct silk charmeuse | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 44 | fabric wholesale direct silk dupioni | 交易 | 交易 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 45 | fandy silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 46 | fandy silk fabric wholesale price | 商业 | 商业 | `/silk-fabric-price-guide/` 价格解析页 |  |
| 47 | faux silk fabric wholesale | 无法归 | 无法归 | 不建页：art/faux silk 非真丝，本站仅真丝品类 |  |
| 48 | fendi silk fabric wholesale | 无法归 | 交易 | 不建页：奢侈/消费品牌词，非我方品牌或商品，不蹭品牌 | 改 |
| 49 | gaji silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 50 | habutai silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 51 | how much is mulberry silk per yard | 商业/交易 | 商业 | `/silk-fabric-price-guide/` 价格解析页 | 改 |
| 52 | how much is silk fabric per yard | 商业 | 商业 | `/silk-fabric-price-guide/` 价格解析页 |  |
| 53 | kalamkari silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 54 | korean silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 55 | kosa silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 56 | linen silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 57 | lotus silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 58 | matka silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 59 | milano korean silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 60 | muga silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 61 | muga silk yarn price per kg | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 62 | mulberry raw silk yarn china price | 商业 | 商业 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 |  |
| 63 | mulberry raw silk yarn manufacturers in china | 无法归 | 商业 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 64 | mulberry raw silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 65 | mulberry silk cloth price | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 66 | mulberry silk fabric bulk | 交易 | 商业 | `/wholesale-silk-fabric/` 面料批发页 | 改 |
| 67 | mulberry silk fabric buy | 信息 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 | 改 |
| 68 | mulberry silk fabric cost | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 69 | mulberry silk fabric for sale | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 70 | mulberry silk fabric manufacturers | 交易 | 商业 | `/silk-fabric-manufacturers/` 制造商页 | 改 |
| 71 | mulberry silk fabric per meter | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 72 | mulberry silk fabric price | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 73 | mulberry silk fabric price per meter | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 74 | mulberry silk fabric supplier | 商业/交易 | 商业 | `/wholesale-mulberry-silk-fabric/` 桑蚕丝批发页 | 改 |
| 75 | mulberry silk fabric to buy | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 76 | mulberry silk fabric where to buy | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 77 | mulberry silk fabric wholesale | 商业/交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 | 改 |
| 78 | mulberry silk price | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 79 | mulberry silk thread price | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 80 | mulberry silk yarn for sale | 交易 | 交易 | `/mulberry-silk-yarn/` 桑蚕丝纱线页 |  |
| 81 | mulberry silk yarn manufacturers in china | 无法归 | 商业 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 82 | mulberry silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 83 | mulberry silk yarn price per kg | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 84 | organic silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 85 | plain silk fabric price | 商业 | 商业 | `/silk-fabric-price-guide/` 价格解析页 |  |
| 86 | price dupion silk fabric | 商业 | 商业 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 87 | price mulberry silk fabric | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 88 | price of mulberry silk fabric | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 89 | price of silk yarn | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 90 | price of silk yarn per kg | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 91 | price pure raw silk fabric | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 92 | price pure silk fabric | 商业 | 商业 | `/silk-fabric-price-guide/` 价格解析页 |  |
| 93 | price raw silk fabric | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 94 | price raw silk fabric by the meter | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 95 | price raw silk material | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 96 | pure dupion silk fabric price | 商业 | 商业 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 97 | pure kota silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 98 | pure mulberry silk fabric price per meter | 商业 | 商业 | `/mulberry-silk-fabric-price/` 桑蚕丝面料价格页 |  |
| 99 | pure mulberry silk fabric wholesale | 交易 | 交易 | `/wholesale-mulberry-silk-fabric/` 桑蚕丝批发页 |  |
| 100 | pure organza silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 101 | pure raw silk fabric price per meter | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 102 | pure silk fabric buy | 信息 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 | 改 |
| 103 | pure silk fabric buy online | 信息 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 | 改 |
| 104 | pure silk fabric by the yard wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 105 | pure silk fabric for sale | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 106 | pure silk fabric to buy | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 107 | pure silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 108 | pure silk fabric with zari border | 信息 | 信息 | `/wholesale-silk-fabric/` 批发页 |  |
| 109 | pure silk thread buy online | 信息 | 交易 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 | 改 |
| 110 | pure silk thread cost | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 111 | pure silk thread price | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 112 | pure silk velvet fabric price | 商业 | 商业 | `/silk-fabric-price-guide/` 价格解析页 |  |
| 113 | pure silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 114 | pure silk yarn price per kg | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 115 | pure silk yarn suppliers | 交易 | 商业 | `/mulberry-silk-yarn/` 桑蚕丝纱线页 | 改 |
| 116 | pure tussar silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 117 | raw silk blouse material 1 meter price | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 118 | raw silk fabric 1 meter price | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 119 | raw silk fabric buy | 信息 | 交易 | `/buy-raw-silk-fabric/` 购买生丝页 | 改 |
| 120 | raw silk fabric buy online | 信息 | 交易 | `/buy-raw-silk-fabric/` 购买生丝页 | 改 |
| 121 | raw silk fabric cost | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 122 | raw silk fabric cost per meter | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 123 | raw silk fabric for sale | 交易 | 交易 | `/buy-raw-silk-fabric/` 购买生丝页 |  |
| 124 | raw silk fabric manufacturers | 交易 | 商业 | `/silk-fabric-manufacturers/` 制造商页 | 改 |
| 125 | raw silk fabric manufacturers in elampillai | 无法归 | 商业 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 126 | raw silk fabric manufacturers in salem | 无法归 | 商业 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 127 | raw silk fabric manufacturers salem | 无法归 | 商业 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 128 | raw silk fabric price | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 129 | raw silk fabric price per meter | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 130 | raw silk fabric where to buy | 交易 | 交易 | `/buy-raw-silk-fabric/` 购买生丝页 |  |
| 131 | raw silk fabric wholesale | 交易 | 交易 | `/wholesale-raw-silk-fabric/` 生丝批发页 |  |
| 132 | raw silk fabric wholesale in erode | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 133 | raw silk fabric wholesale market | 交易 | 交易 | `/wholesale-raw-silk-fabric/` 生丝批发页 |  |
| 134 | raw silk fabric wholesale price | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 135 | raw silk fabric with border | 信息 | 信息 | `/wholesale-silk-fabric/` 批发页 |  |
| 136 | raw silk fabric with butta wholesale | 交易 | 交易 | `/wholesale-raw-silk-fabric/` 生丝批发页 |  |
| 137 | raw silk fabric with embroidery price | 商业 | 商业 | `/raw-silk-fabric-price/` 生丝面料价格页 |  |
| 138 | raw silk fabric with embroidery wholesale | 交易 | 交易 | `/wholesale-raw-silk-fabric/` 生丝批发页 |  |
| 139 | raw silk material wholesale | 交易 | 交易 | `/wholesale-raw-silk-fabric/` 生丝批发页 |  |
| 140 | raw silk thread price | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 141 | raw silk with zari border fabric | 信息 | 交易 | `/wholesale-silk-fabric/` 批发页 | 改 |
| 142 | raw silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 143 | raw silk yarn price per kg | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 144 | roman silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 145 | roman silk fabric wholesale price | 商业 | 商业 | `/silk-fabric-price-guide/` 价格解析页 |  |
| 146 | russian silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 147 | satin fabric wholesale price | 商业 | 商业 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 148 | sheesha silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 149 | silk charmeuse fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 150 | silk chiffon fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 151 | silk city fibers yarn wholesale | 交易 | 交易 | `/wholesale-silk-yarn/` 纱线批发页 |  |
| 152 | silk cloth price | 商业 | 商业 | `/silk-fabric-price-guide/` 价格解析页 |  |
| 153 | silk fabric by the yard wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 154 | silk fabric dress material wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 155 | silk fabric material wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 156 | silk fabric near me wholesale | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 157 | silk fabric roll wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 158 | silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 159 | silk fabric wholesale karachi | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 160 | silk fabric wholesale market | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 161 | silk fabric wholesale market karachi | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 162 | silk fabric wholesale near me | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 163 | silk fabric wholesale price | 商业 | 商业 | `/silk-fabric-price-guide/` 价格解析页 |  |
| 164 | silk lace fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 165 | silk organza fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 166 | silk satin fabric price | 商业 | 商业 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 167 | silk satin fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 168 | silk taffeta fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 169 | silk thread 1kg price | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 170 | silk thread bangles materials wholesale near me | 无法归 | 交易 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 171 | silk thread bangles price | 无法归 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 172 | silk thread bangles price list | 无法归 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 173 | silk thread bangles wholesale | 无法归 | 交易 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 174 | silk thread bangles wholesale price | 无法归 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 175 | silk thread box price | 商业 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 |  |
| 176 | silk thread earrings price | 无法归 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 177 | silk thread garland price | 无法归 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 178 | silk thread jewellery price | 无法归 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 179 | silk thread jewellery wholesale | 无法归 | 交易 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 180 | silk thread jhumka price | 无法归 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 181 | silk thread kit price | 商业 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 |  |
| 182 | silk thread materials wholesale | 交易 | 交易 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 183 | silk thread materials wholesale in coimbatore | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 184 | silk thread necklace price list | 无法归 | 商业 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 | 改 |
| 185 | silk thread price | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 186 | silk thread price one piece | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 187 | silk thread price per kg | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 188 | silk thread price under 15 | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 189 | silk thread price under 25 | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 190 | silk thread raw materials wholesale near me | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 191 | silk thread wholesale | 交易 | 交易 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 192 | silk thread wholesale market | 交易 | 交易 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 193 | silk thread wholesale near me | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 194 | silk thread wholesale price | 商业 | 商业 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 195 | silk thread wholesale shop | 交易 | 交易 | 不建页：silk thread 缝纫线/散线非本站面料品类，v367 令不建 |  |
| 196 | silk thread wholesale shop near me | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 197 | silk thread zepto price | 无法归 | 无法归 | 不建页：silk thread 首饰/配件类，v367 令不建；本站仅面料/纱线 |  |
| 198 | silk velvet fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 199 | silk vs wool price | 无法归 | 无法归 | 不建页：羊毛/地毯词，非本站丝绸品类 |  |
| 200 | silk wool carpet price | 无法归 | 无法归 | 不建页：羊毛/地毯词，非本站丝绸品类 |  |
| 201 | silk wool fabric price | 无法归 | 无法归 | 不建页：羊毛/地毯词，非本站丝绸品类 |  |
| 202 | silk yarn bulk | 交易 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 | 改 |
| 203 | silk yarn cone price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 204 | silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 205 | silk yarn price in china | 无法归 | 商业 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 206 | silk yarn price per kg | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 207 | silk yarn price today | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 208 | silk yarn wholesale | 交易 | 交易 | `/wholesale-silk-yarn/` 纱线批发页 |  |
| 209 | spun silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 210 | tissue silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 211 | tussar silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 212 | tussar silk fabric wholesale near me | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 213 | tussar silk yarn price | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 214 | tussar silk yarn price per kg | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 215 | uppada silk fabric wholesale | 交易 | 交易 | `/wholesale-silk-fabric-by-type/` 按类型批发页 |  |
| 216 | where can i buy yarn at wholesale prices | 商业 | 商业 | `/raw-silk-yarn-price/` 纱线价格页 |  |
| 217 | where to buy 100 silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 218 | where to buy cheap silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 219 | where to buy dupioni silk fabric | 交易 | 交易 | `/products/dupioni/` + `/blog/dupioni-silk-fabric-wholesale/` |  |
| 220 | where to buy mulberry silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 221 | where to buy mulberry silk fabric by the yard | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 222 | where to buy mulberry silk fabric near me | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 223 | where to buy mulberry silk fabric online | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 224 | where to buy mulberry silk yarn | 交易 | 交易 | `/mulberry-silk-yarn/` 桑蚕丝纱线页 |  |
| 225 | where to buy pure silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 226 | where to buy raw silk fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 227 | where to buy raw silk fabric near me | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 228 | where to buy silk fabric online | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 229 | where to buy silk satin fabric | 交易 | 交易 | `/buy-mulberry-silk-fabric/` 购买页 |  |
| 230 | white raw silk fabric wholesale | 交易 | 交易 | `/wholesale-raw-silk-fabric/` 生丝批发页 |  |
| 231 | wholesale raw silk fabric near me | 无法归 | 交易 | 不建页：地域/本地限定词，无对应本地页；不冒充本地服务 | 改 |
| 232 | wholesale raw silk fabric online | 交易 | 交易 | `/wholesale-raw-silk-fabric/` 生丝批发页 |  |
| 233 | wholesale silk fabric by the yard | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 234 | wholesale silk fabric online | 交易 | 交易 | `/wholesale-silk-fabric/` 面料批发页 |  |
| 235 | wholesale silk fabric suppliers | 交易 | 商业 | `/wholesale-silk-fabric/` 面料批发页 | 改 |

## 分布对账（如实，不凑数）

| 分层 | 规则重标实测 | Claude 聚合 | 差 |
|---|---|---|---|
| 交易 | 124 | 121 | +3 |
| 商业 | 102 | 105 | -3 |
| 信息 | 3 | 3 | +0 |
| 无法归 | 6 | 6 | +0 |

逐词层级变动 **51** 条。信息/无法归已对齐（3/6）；交易124 vs 121（+3）、商业102 vs 105（-3），差 3 词全部来自 wholesale 边界词（near me / market / 地域限定，共 18 个候选），无法在无逐词原文时判定 Claude 具体把哪 3 个归为商业。**不猜、不硬凑。**
