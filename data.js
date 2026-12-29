// Papers: the 26 articles on his ResearchGate profile. Titles, journals, authors and citation counts from Crossref, 29 December 2026. Author roles from the 2017 CV; the four papers it does not list are marked co-author.
const PUBS=[
{"t": "Highly Efficient Organic Hole Transporting Materials for Perovskite and Organic Solar Cells with Long‐Term Stability", "j": "Advanced Materials", "y": 2015, "c": 178, "doi": "10.1002/adma.201503729", "k": "Perovskite", "r": "Co-author", "n": 10, "a": "Saripally Sudhaker Reddy, Gunasekar Kumarasamy, Jin Hyuck Heo, Sang Hyuk Im, Chang Su Kim, Dong-Ho Kim, Jong Hun Moon, Jin Yong Lee, Myungkwan Song, Sung-Ho Jin"},
{"t": "High‐Performance Long‐Term‐Stable Dopant‐Free Perovskite Solar Cells and Additive‐Free Organic Solar Cells by Employing Newly Designed Multirole π‐Conjugated Polymers", "j": "Advanced Materials", "y": 2017, "c": 163, "doi": "10.1002/adma.201700183", "k": "Perovskite", "r": "Equal-contribution co-author", "n": 11, "a": "Kakaraparthi Kranthiraja, Gunasekar Kumarasamy, Hyunji Kim, An-Na Cho, Nam-Gyu Park, Seonha Kim, Bumjoon J. Kim, Ryosuke Nishikubo, Akinori Saeki, Myungkwan Song, Sung-Ho Jin"},
{"t": "Side‐Chain Fluorination: An Effective Approach to Achieving High‐Performance All‐Polymer Solar Cells with Efficiency Exceeding 7%", "j": "Advanced Materials", "y": 2016, "c": 115, "doi": "10.1002/adma.201602298", "k": "Polymers", "r": "Co-author", "n": 8, "a": "Jiho Oh, Kakaraparthi Kranthiraja, Changyeon Lee, Gunasekar Kumarasamy, Seonha Kim, Biwu Ma, Bumjoon J. Kim, Sung-Ho Jin"},
{"t": "Highly Efficient Bipolar Deep‐Blue Fluorescent Emitters for Solution‐Processed Non‐Doped Organic Light‐Emitting Diodes Based on 9,9‐Dimethyl‐9,10‐dihydroacridine/Phenanthroimadazole Derivatives", "j": "Advanced Optical Materials", "y": 2016, "c": 70, "doi": "10.1002/adom.201600217", "k": "OLED", "r": "Co-author", "n": 8, "a": "Saripally Sudhaker Reddy, Vijaya Gopalan Sree, Gunasekar Kumarasamy, Woosum Cho, Yeong-Soon Gal, Myungkwan Song, Jae-Wook Kang, Sung-Ho Jin"},
{"t": "The Impact of Sequential Fluorination of π‐Conjugated Polymers on Charge Generation in All‐Polymer Solar Cells", "j": "Advanced Functional Materials", "y": 2017, "c": 62, "doi": "10.1002/adfm.201701256", "k": "Polymers", "r": "Co-author", "n": 9, "a": "Kakaraparthi Kranthiraja, Seonha Kim, Changyeon Lee, Gunasekar Kumarasamy, Vijaya Gopalan Sree, Bhoj Gautam, Kenan Gundogdu, Sung-Ho Jin, Bumjoon J. Kim"},
{"t": "A simple structured and efficient triazine-based molecule as an interfacial layer for high performance organic electronics", "j": "Energy & Environmental Science", "y": 2016, "c": 48, "doi": "10.1039/c6ee00292g", "k": "Interlayers", "r": "Equal-contribution co-author", "n": 11, "a": "Nallan Chakravarthi, Gunasekar Kumarasamy, Woosum Cho, Dang Xuan Long, Yun-Hi Kim, Chang Eun Song, Jong-Cheol Lee, Antonio Facchetti, Myungkwan Song, Yong-Young Noh, Sung-Ho Jin"},
{"t": "Alkoxyphenylthiophene Linked Benzodithiophene Based Medium Band Gap Polymers for Organic Photovoltaics: Efficiency Improvement upon Methanol Treatment Depends on the Planarity of Backbone", "j": "Macromolecules", "y": 2014, "c": 35, "doi": "10.1021/ma5010875", "k": "Polymers", "r": "Equal-contribution co-author", "n": 12, "a": "Kakaraparthi Kranthiraja, Gunasekar Kumarasamy, Woosum Cho, Myungkwan Song, Young Geun Park, Jin Yong Lee, Yurim Shin, In-Nam Kang, Ajeong Kim, Hyunjung Kim, BongSoo Kim, Sung-Ho Jin"},
{"t": "Accomplishment of Multifunctional π-Conjugated Polymers by Regulating the Degree of Side-Chain Fluorination for Efficient Dopant-Free Ambient-Stable Perovskite Solar Cells and Organic Solar Cells", "j": "ACS Applied Materials & Interfaces", "y": 2017, "c": 34, "doi": "10.1021/acsami.7b09146", "k": "Perovskite", "r": "Co-author", "n": 13, "a": "Kakaraparthi Kranthiraja, Sang Ho Park, Hyunji Kim, Gunasekar Kumarasamy, Gibok Han, Bumjoon J. Kim, Chang Su Kim, Soohyun Kim, Hyunjung Lee, Ryosuke Nishikubo, Akinori Saeki, Sung-Ho Jin, Myungkwan Song"},
{"t": "New alkylselenyl substituted benzodithiophene-based solution-processable 2D π-conjugated polymers for bulk heterojunction polymer solar cell applications", "j": "Solar Energy Materials and Solar Cells", "y": 2014, "c": 31, "doi": "10.1016/j.solmat.2013.11.019", "k": "Polymers", "r": "Co-author", "n": 10, "a": "Nallan Chakravarthi, Kakaraparthi Kranthiraja, Myungkwan Song, Gunasekar Kumarasamy, Pyeongsu Jeong, Sang-Jin Moon, Won Suk Shin, In-Nam Kang, Jae Wook Lee, Sung-Ho Jin"},
{"t": "Efficient Approach for Improving the Performance of Nonhalogenated Green Solvent-Processed Polymer Solar Cells via Ternary-Blend Strategy", "j": "ACS Applied Materials & Interfaces", "y": 2018, "c": 26, "doi": "10.1021/acsami.7b19548", "k": "Polymers", "r": "Co-author", "n": 9, "a": "Kakaraparthi Kranthiraja, Um Kanta Aryal, Vijaya Gopalan Sree, Gunasekar Kumarasamy, Changyeon Lee, Minseok Kim, Bumjoon J. Kim, Myungkwan Song, Sung-Ho Jin"},
{"t": "Triazine-based Polyelectrolyte as an Efficient Cathode Interfacial Material for Polymer Solar Cells", "j": "ACS Applied Materials & Interfaces", "y": 2017, "c": 24, "doi": "10.1021/acsami.7b03187", "k": "Interlayers", "r": "Co-author", "n": 9, "a": "Nallan Chakravarthi, Um Kanta Aryal, Gunasekar Kumarasamy, Ho-Yeol Park, Yeong-Soon Gal, Young-Rae Cho, Seong Il Yoo, Myungkwan Song, Sung-Ho Jin"},
{"t": "Synthesis, Characterization, and Photovoltaic Properties of 4,8-Dithienylbenzo[1,2-b:4,5-b′]dithiophene-Based Donor–Acceptor Polymers with New Polymerization and 2D Conjugation Extension Pathways: A Potential Donor Building Block for High Performance and Stable Inverted Organic Solar Cells", "j": "Macromolecules", "y": 2015, "c": 24, "doi": "10.1021/acs.macromol.5b00115", "k": "Polymers", "r": "Co-author", "n": 10, "a": "Nallan Chakravarthi, Gunasekar Kumarasamy, Chang Su Kim, Dong-Ho Kim, Myungkwan Song, Young Geun Park, Jin Yong Lee, Yurim Shin, In-Nam Kang, Sung-Ho Jin"},
{"t": "Influential effects of π-spacers, alkyl side chains, and various processing conditions on the photovoltaic properties of alkylselenyl substituted benzodithiophene based polymers", "j": "Journal of Materials Chemistry C", "y": 2015, "c": 24, "doi": "10.1039/c4tc02092h", "k": "Polymers", "r": "Equal-contribution co-author", "n": 11, "a": "Kakaraparthi Kranthiraja, Gunasekar Kumarasamy, Woosum Cho, Young Geun Park, Jin Yong Lee, Yurim Shin, In-Nam Kang, Myungkwan Song, Keun Hwa Chae, BongSoo Kim, Sung-Ho Jin"},
{"t": "Optical absorption and electrical properties of enhanced efficiency in organic solar cells as interfacial layer with Au NPs", "j": "Synthetic Metals", "y": 2016, "c": 23, "doi": "10.1016/j.synthmet.2016.03.025", "k": "Interlayers", "r": "Equal-contribution co-author", "n": 8, "a": "Selvakumaran Nagamani, Gunasekar Kumarasamy, Myungkwan Song, Chang Su Kim, Dong-Ho Kim, Seung Yoon Ryu, Jae-Wook Kang, Sung-Ho Jin"},
{"t": "Carbazole linked phenylquinoline-based fullerene derivatives as acceptors for bulk heterojunction polymer solar cells: effect of interfacial contacts on device performance", "j": "Journal of Materials Chemistry A", "y": 2014, "c": 22, "doi": "10.1039/c4ta00013g", "k": "Polymers", "r": "Co-author", "n": 9, "a": "Pachagounder Sakthivel, Kakaraparthi Kranthiraja, Chinnusamy Saravanan, Gunasekar Kumarasamy, Hong Il Kim, Won Suk Shin, Ji-Eun Jeong, Han Young Woo, Sung-Ho Jin"},
{"t": "Phenylquinoline Derivatives as Efficient Interfacial Layer Materials for High‐Performance Organic Electronic Devices", "j": "Advanced Electronic Materials", "y": 2016, "c": 13, "doi": "10.1002/aelm.201600086", "k": "Interlayers", "r": "First author", "n": 7, "a": "Gunasekar Kumarasamy, Woosum Cho, Dang Xuan Long, Saripally Sudhaker Reddy, Myungkwan Song, Yong-Young Noh, Sung-Ho Jin"},
{"t": "Synthesis and characterization of alkoxyphenylthiophene substituted benzodithiophene-based 2D conjugated polymers for organic electronics applications", "j": "Dyes and Pigments", "y": 2015, "c": 10, "doi": "10.1016/j.dyepig.2015.07.032", "k": "Polymers", "r": "Co-author", "n": 8, "a": "Kakaraparthi Kranthiraja, Gunasekar Kumarasamy, Nallan Chakravarthi, Myungkwan Song, Jong Hun Moon, Jin Yong Lee, In-Nam Kang, Sung-Ho Jin"},
{"t": "Optimization of polymer solar cells performance by incorporated scattering of ZnO nanoparticles with different particle geometry", "j": "Synthetic Metals", "y": 2015, "c": 10, "doi": "10.1016/j.synthmet.2015.04.009", "k": "Interlayers", "r": "First author", "n": 8, "a": "Gunasekar Kumarasamy, Nallan Chakravarthi, Woosum Cho, Jae Wook Lee, Seong Woo Kim, Sang-Ho Cha, Nicholas A. Kotov, Sung-Ho Jin"},
{"t": "New benzodithiophene‐ and benzooxadiazole/benzothiadiazole‐based donor–acceptor π‐conjugated polymers for organic photovoltaics", "j": "Journal of Polymer Science Part A: Polymer Chemistry", "y": 2016, "c": 9, "doi": "10.1002/pola.28145", "k": "Polymers", "r": "Co-author", "n": 7, "a": "Kakaraparthi Kranthiraja, Gunasekar Kumarasamy, Sang Ho Park, In-Nam Kang, Jin Yong Lee, Myungkwan Song, Sung-Ho Jin"},
{"t": "Impact of Topology of Alkoxy Side Chain in Alkoxyphenylthiophene Subsituted Benzodithiophene Based 2D Conjugated Low Bandgap Polymers on Photophysical and Photovoltaic Properties", "j": "Macromolecular Research", "y": 2018, "c": 9, "doi": "10.1007/s13233-018-6074-4", "k": "Polymers", "r": "Co-author", "n": 9, "a": "Kakaraparthi Kranthiraja, Ho-Yeol Park, Gunasekar Kumarasamy, Won-Tae Park, Yong-Young Noh, Yeong-Soon Gal, Jong Hun Moon, Jin Yong Lee, Sung-Ho Jin"},
{"t": "Alkoxyphenyl-thiophene, -selenophene and -furan substituted benzodithiophene based 2D π-conjugated polymers for polymer solar cells and effect of chalcogen on optoelectronic properties", "j": "Synthetic Metals", "y": 2016, "c": 8, "doi": "10.1016/j.synthmet.2016.11.018", "k": "Polymers", "r": "Equal-contribution co-author", "n": 6, "a": "Nallan Chakravarthi, Kakaraparthi Kranthiraja, Gunasekar Kumarasamy, Yeong-Soon Gal, Young-Rae Cho, Sung-Ho Jin"},
{"t": "The effect of with/without resonance-mediated interactions on the organic solar cell performance of new 2D π-conjugated polymers", "j": "Polymer Chemistry", "y": 2015, "c": 8, "doi": "10.1039/c5py00769k", "k": "Polymers", "r": "Co-author", "n": 9, "a": "Nallan Chakravarthi, Gunasekar Kumarasamy, Kakaraparthi Kranthiraja, Taeik Kim, Woosum Cho, Chang Su Kim, Dong-Ho Kim, Myungkwan Song, Sung-Ho Jin"},
{"t": "Synthesis and Characterization of New Dihydroindolo[3,2-b]indole and 5,6-Bis(octyloxy)-4,7-di(thiophen-2-yl)benzo[c][1,2,5]thiadiazole-Based Polymer for Bulk Heterojunction Polymer Solar Cells", "j": "Bulletin of the Korean Chemical Society", "y": 2014, "c": 7, "doi": "10.5012/bkcs.2014.35.5.1485", "k": "Polymers", "r": "Co-author", "n": 6, "a": "Kakaraparthi Kranthiraja, Gunasekar Kumarasamy, Myungkwan Song, Yeong-Soon Gal, Jae Wook Lee, Sung-Ho Jin"},
{"t": "Synthesis and optoelectronic properties of new acceptor-donor-acceptor type solution processed conjugated small molecules for optoelectronics", "j": "Molecular Crystals and Liquid Crystals", "y": 2016, "c": 5, "doi": "10.1080/15421406.2016.1200000", "k": "Polymers", "r": "Co-author", "n": 5, "a": "Kakaraparthi Kranthiraja, Gunasekar Kumarasamy, Won-Tae Park, Yong-Young Noh, Sung-Ho Jin"},
{"t": "Synthesis and Photovoltaic Properties of 2D π-Conjugated Polymers Based on Alkylbenzothiophene Substituted Benzodithiophene Donor Unit with Titanium Sub-Oxide (TiOX) as an Interlayer in the Bulk Heterojunction Device Structure", "j": "Journal of Inorganic and Organometallic Polymers and Materials", "y": 2014, "c": 2, "doi": "10.1007/s10904-014-0108-y", "k": "Polymers", "r": "Equal-contribution co-author", "n": 4, "a": "Nallan Chakravarthi, Gunasekar Kumarasamy, Sung-Ho Jin, Jun Hee Lee"},
{"t": "Synthesis, characterization and photovoltaic properties of low band gap donor-acceptor polymers containing benzodithiophene donor unit with fluorenylthiophene as 2D-conjugated side for organic solar cell application", "j": "Molecular Crystals and Liquid Crystals", "y": 2016, "c": 1, "doi": "10.1080/15421406.2016.1199999", "k": "Polymers", "r": "Co-author", "n": 4, "a": "Taeik Kim, Nallan Chakravarthi, Gunasekar Kumarasamy, Sung-Ho Jin"}
];
// Conference abstracts from the 2017 CV, titles shortened.
const TALKS=[
 [
  "Dopant- and additive-free 2D conjugated polymers for perovskite and organic solar cells",
  "40th Anniversary of the Polymer Society of Korea, Jeju, October 2016"
 ],
 [
  "New set of fluorinated conjugated polymers for organic and perovskite solar cells",
  "Global Photovoltaic Conference, Daegu, April 2016"
 ],
 [
  "Impedance spectroscopy analysis of green-solvent-processable organic solar cells",
  "Global Photovoltaic Conference, Daegu, April 2016"
 ],
 [
  "New fluorinated 2D conjugated polymers for organic and perovskite solar cells",
  "Polymer Society of Korea, Daejeon, April 2016"
 ],
 [
  "Impedance spectroscopy study of green-solvent-processable polymer solar cells",
  "Polymer Society of Korea, Daejeon, April 2016"
 ],
 [
  "New bulky side chain linked benzodithiophene-based conjugated polymers",
  "PVSEC-25 and Global Photovoltaic Conference, Busan, November 2015"
 ],
 [
  "Quantifying electromagnetic nanoparticle geometry for solar cells",
  "PVSEC-25 and Global Photovoltaic Conference, Busan, November 2015"
 ],
 [
  "Narrow band gap diketopyrrolopyrrole-based polymers for polymer solar cells",
  "Polymer Society of Korea, Daegu, October 2015"
 ],
 [
  "Nanoparticle electromagnetic properties for organic solar cells",
  "IUPAC 2015, Busan, August 2015"
 ],
 [
  "Polymer solar cells with ZnO nanoparticles of different particle geometry",
  "Korea Photovoltaic Society, Buan, April 2015"
 ],
 [
  "Interface investigation and engineering to achieve high-performance organic solar cells",
  "Korea Photovoltaic Society, Buan, April 2015"
 ],
 [
  "Optimization of polymer solar cells by scattering from ZnO nanoparticles with different particle geometry",
  "Polymer Society of Korea, Daejeon, April 2015"
 ],
 [
  "Solvent treatment effect on alkylselenyl-substituted benzodithiophene polymer solar cells, studied with impedance spectroscopy",
  "Global Photovoltaic Conference, Busan, November 2014"
 ],
 [
  "Low band gap polymers based on benzooxadiazole or benzothiadiazole for organic photovoltaics",
  "Polymer Society of Korea, Jeju, October 2014"
 ],
 [
  "Semiconducting polymers containing benzodithiophene with alkoxyphenylthiophene substituents for organic photovoltaics",
  "Korea Photovoltaic Society, Daegu, April 2014"
 ],
 [
  "Influence of injection barrier on open-circuit voltage of carbazole-linked phenylquinoline fullerene derivatives",
  "Korea Photovoltaic Society, Daegu, April 2014"
 ],
 [
  "New alkylselenyl-substituted benzodithiophene-based 2D conjugated polymers for bulk heterojunction photovoltaics",
  "Korea Photovoltaic Society, Daegu, April 2014"
 ],
 [
  "Donor–acceptor polymers containing benzothiophene as a conjugated side chain on the benzodithiophene unit",
  "Polymer Society of Korea, Daejeon, April 2014"
 ],
 [
  "Barrier effect of interfacial contacts on device performance of carbazole-linked phenylquinoline fullerene derivatives",
  "Polymer Society of Korea, Daejeon, April 2014"
 ]
];
