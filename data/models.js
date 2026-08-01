/**
 * Seed catalog of common wireless mic / IEM band variants.
 * Ranges are approximate published tuning windows in MHz (USA-oriented).
 * Extend or replace with your inventory CSV as needed.
 */
window.WIRELESS_MODELS = [
  // Shure ULXD
  { id: "shure-ulxd-g50", manufacturer: "Shure", family: "ULX-D", band: "G50", type: "Wireless Mic", minMHz: 470.0, maxMHz: 534.0, notes: "TV 14–24" },
  { id: "shure-ulxd-h50", manufacturer: "Shure", family: "ULX-D", band: "H50", type: "Wireless Mic", minMHz: 534.0, maxMHz: 598.0, notes: "TV 25–35" },
  { id: "shure-ulxd-j50", manufacturer: "Shure", family: "ULX-D", band: "J50", type: "Wireless Mic", minMHz: 572.0, maxMHz: 636.0, notes: "TV 31–41" },
  { id: "shure-ulxd-l50", manufacturer: "Shure", family: "ULX-D", band: "L50", type: "Wireless Mic", minMHz: 632.0, maxMHz: 696.0, notes: "TV 41–51" },
  { id: "shure-ulxd-x52", manufacturer: "Shure", family: "ULX-D", band: "X52", type: "Wireless Mic", minMHz: 902.0, maxMHz: 928.0, notes: "ISM 900" },

  // Shure QLXD
  { id: "shure-qlxd-g50", manufacturer: "Shure", family: "QLX-D", band: "G50", type: "Wireless Mic", minMHz: 470.0, maxMHz: 534.0, notes: "TV 14–24" },
  { id: "shure-qlxd-h50", manufacturer: "Shure", family: "QLX-D", band: "H50", type: "Wireless Mic", minMHz: 534.0, maxMHz: 598.0, notes: "TV 25–35" },
  { id: "shure-qlxd-j50", manufacturer: "Shure", family: "QLX-D", band: "J50", type: "Wireless Mic", minMHz: 572.0, maxMHz: 636.0, notes: "TV 31–41" },
  { id: "shure-qlxd-l50", manufacturer: "Shure", family: "QLX-D", band: "L50", type: "Wireless Mic", minMHz: 632.0, maxMHz: 696.0, notes: "TV 41–51" },

  // Shure Axient Digital
  { id: "shure-ad-g57", manufacturer: "Shure", family: "Axient Digital", band: "G57", type: "Wireless Mic", minMHz: 470.0, maxMHz: 616.0, notes: "Wide UHF" },
  { id: "shure-ad-h54", manufacturer: "Shure", family: "Axient Digital", band: "H54", type: "Wireless Mic", minMHz: 520.0, maxMHz: 636.0, notes: "UHF mid" },
  { id: "shure-ad-j56", manufacturer: "Shure", family: "Axient Digital", band: "J56", type: "Wireless Mic", minMHz: 606.0, maxMHz: 714.0, notes: "UHF upper" },
  { id: "shure-ad-x55", manufacturer: "Shure", family: "Axient Digital", band: "X55", type: "Wireless Mic", minMHz: 941.0, maxMHz: 960.0, notes: "941–960" },

  // Shure SLXD
  { id: "shure-slxd-g58", manufacturer: "Shure", family: "SLX-D", band: "G58", type: "Wireless Mic", minMHz: 470.0, maxMHz: 514.0, notes: "TV 14–21" },
  { id: "shure-slxd-h55", manufacturer: "Shure", family: "SLX-D", band: "H55", type: "Wireless Mic", minMHz: 514.0, maxMHz: 558.0, notes: "TV 21–28" },
  { id: "shure-slxd-j52", manufacturer: "Shure", family: "SLX-D", band: "J52", type: "Wireless Mic", minMHz: 558.0, maxMHz: 602.0, notes: "TV 28–35" },
  { id: "shure-slxd-l55", manufacturer: "Shure", family: "SLX-D", band: "L55", type: "Wireless Mic", minMHz: 638.0, maxMHz: 698.0, notes: "TV 42–51" },

  // Shure PSM / IEM
  { id: "shure-psm1000-g10", manufacturer: "Shure", family: "PSM 1000", band: "G10", type: "IEM", minMHz: 470.0, maxMHz: 542.0, notes: "TV 14–25" },
  { id: "shure-psm1000-j8", manufacturer: "Shure", family: "PSM 1000", band: "J8", type: "IEM", minMHz: 554.0, maxMHz: 626.0, notes: "TV 28–40" },
  { id: "shure-psm1000-l8", manufacturer: "Shure", family: "PSM 1000", band: "L8", type: "IEM", minMHz: 626.0, maxMHz: 698.0, notes: "TV 40–51" },
  { id: "shure-psm900-g7", manufacturer: "Shure", family: "PSM 900", band: "G7", type: "IEM", minMHz: 470.0, maxMHz: 542.0, notes: "TV 14–25" },
  { id: "shure-psm900-j6", manufacturer: "Shure", family: "PSM 900", band: "J6", type: "IEM", minMHz: 572.0, maxMHz: 636.0, notes: "TV 31–41" },

  // Sennheiser EW-D
  { id: "senn-ewd-q1-6", manufacturer: "Sennheiser", family: "EW-D", band: "Q1-6", type: "Wireless Mic", minMHz: 470.2, maxMHz: 526.0, notes: "UHF low" },
  { id: "senn-ewd-r1-6", manufacturer: "Sennheiser", family: "EW-D", band: "R1-6", type: "Wireless Mic", minMHz: 520.0, maxMHz: 576.0, notes: "UHF mid" },
  { id: "senn-ewd-r4-9", manufacturer: "Sennheiser", family: "EW-D", band: "R4-9", type: "Wireless Mic", minMHz: 552.0, maxMHz: 607.8, notes: "UHF mid-high" },
  { id: "senn-ewd-s1-7", manufacturer: "Sennheiser", family: "EW-D", band: "S1-7", type: "Wireless Mic", minMHz: 606.0, maxMHz: 662.0, notes: "UHF high" },
  { id: "senn-ewd-s4-7", manufacturer: "Sennheiser", family: "EW-D", band: "S4-7", type: "Wireless Mic", minMHz: 630.0, maxMHz: 662.0, notes: "UHF upper" },
  { id: "senn-ewd-u1-6", manufacturer: "Sennheiser", family: "EW-D", band: "U1/5", type: "Wireless Mic", minMHz: 823.2, maxMHz: 831.8, notes: "EU / limited US" },

  // Sennheiser EW 500 G4
  { id: "senn-g4-aw+", manufacturer: "Sennheiser", family: "EW 500 G4", band: "Aw+", type: "Wireless Mic", minMHz: 470.0, maxMHz: 558.0, notes: "Wide Aw+" },
  { id: "senn-g4-gw", manufacturer: "Sennheiser", family: "EW 500 G4", band: "Gw", type: "Wireless Mic", minMHz: 558.0, maxMHz: 608.0, notes: "Gw band" },
  { id: "senn-g4-gw1", manufacturer: "Sennheiser", family: "EW 500 G4", band: "Gw1", type: "Wireless Mic", minMHz: 558.0, maxMHz: 576.0, notes: "Gw1" },
  { id: "senn-g4-bw", manufacturer: "Sennheiser", family: "EW 500 G4", band: "Bw", type: "Wireless Mic", minMHz: 626.0, maxMHz: 698.0, notes: "Bw band" },

  // Sennheiser Digital 6000 / 9000
  { id: "senn-d6000-a1-a4", manufacturer: "Sennheiser", family: "Digital 6000", band: "A1–A4", type: "Wireless Mic", minMHz: 470.0, maxMHz: 558.0, notes: "A1–A4" },
  { id: "senn-d6000-a5-a8", manufacturer: "Sennheiser", family: "Digital 6000", band: "A5–A8", type: "Wireless Mic", minMHz: 550.0, maxMHz: 638.0, notes: "A5–A8" },
  { id: "senn-d6000-b1-b4", manufacturer: "Sennheiser", family: "Digital 6000", band: "B1–B4", type: "Wireless Mic", minMHz: 630.0, maxMHz: 718.0, notes: "B1–B4" },

  // Lectrosonics
  { id: "lect-dchr-a1", manufacturer: "Lectrosonics", family: "DCHR / DCR822", band: "A1", type: "Wireless Mic", minMHz: 470.1, maxMHz: 537.5, notes: "Block A1" },
  { id: "lect-dchr-b1", manufacturer: "Lectrosonics", family: "DCHR / DCR822", band: "B1", type: "Wireless Mic", minMHz: 537.6, maxMHz: 614.3, notes: "Block B1" },
  { id: "lect-dchr-c1", manufacturer: "Lectrosonics", family: "DCHR / DCR822", band: "C1", type: "Wireless Mic", minMHz: 614.4, maxMHz: 691.1, notes: "Block C1" },
  { id: "lect-ssm-a1", manufacturer: "Lectrosonics", family: "SSM", band: "A1", type: "Wireless Mic", minMHz: 470.1, maxMHz: 537.5, notes: "Beltpack A1" },
  { id: "lect-ssm-b1", manufacturer: "Lectrosonics", family: "SSM", band: "B1", type: "Wireless Mic", minMHz: 537.6, maxMHz: 614.3, notes: "Beltpack B1" },
  { id: "lect-hha-a1", manufacturer: "Lectrosonics", family: "HHa", band: "A1", type: "Wireless Mic", minMHz: 470.1, maxMHz: 537.5, notes: "Handheld A1" },

  // Audio-Technica
  { id: "at-3000-de2", manufacturer: "Audio-Technica", family: "3000 Series", band: "DE2", type: "Wireless Mic", minMHz: 470.0, maxMHz: 530.0, notes: "DE2" },
  { id: "at-3000-ee1", manufacturer: "Audio-Technica", family: "3000 Series", band: "EE1", type: "Wireless Mic", minMHz: 530.0, maxMHz: 590.0, notes: "EE1" },
  { id: "at-3000-ef1", manufacturer: "Audio-Technica", family: "3000 Series", band: "EF1", type: "Wireless Mic", minMHz: 590.0, maxMHz: 650.0, notes: "EF1" },
  { id: "at-3000-fg1", manufacturer: "Audio-Technica", family: "3000 Series", band: "FG1", type: "Wireless Mic", minMHz: 650.0, maxMHz: 700.0, notes: "FG1" },
  { id: "at-5000-c", manufacturer: "Audio-Technica", family: "5000 Series", band: "C", type: "Wireless Mic", minMHz: 541.5, maxMHz: 566.375, notes: "Band C" },
  { id: "at-5000-d", manufacturer: "Audio-Technica", family: "5000 Series", band: "D", type: "Wireless Mic", minMHz: 655.5, maxMHz: 680.375, notes: "Band D" },

  // Sony
  { id: "sony-dwx-g", manufacturer: "Sony", family: "DWX", band: "G", type: "Wireless Mic", minMHz: 470.025, maxMHz: 542.0, notes: "TV 14–25" },
  { id: "sony-dwx-n", manufacturer: "Sony", family: "DWX", band: "N", type: "Wireless Mic", minMHz: 566.025, maxMHz: 638.0, notes: "TV 30–41" },
  { id: "sony-uwpd-ce42", manufacturer: "Sony", family: "UWP-D", band: "CE42", type: "Wireless Mic", minMHz: 638.125, maxMHz: 698.0, notes: "TV 42–51" },
  { id: "sony-uwpd-ce33", manufacturer: "Sony", family: "UWP-D", band: "CE33", type: "Wireless Mic", minMHz: 566.125, maxMHz: 630.0, notes: "TV 30–40" },

  // Sennheiser IEM
  { id: "senn-g4-iem-a1", manufacturer: "Sennheiser", family: "EW IEM G4", band: "A1", type: "IEM", minMHz: 516.0, maxMHz: 558.0, notes: "IEM A1" },
  { id: "senn-g4-iem-g", manufacturer: "Sennheiser", family: "EW IEM G4", band: "G", type: "IEM", minMHz: 566.0, maxMHz: 608.0, notes: "IEM G" },
  { id: "senn-g4-iem-gb", manufacturer: "Sennheiser", family: "EW IEM G4", band: "GB", type: "IEM", minMHz: 606.0, maxMHz: 648.0, notes: "IEM GB" },

  // Line 6 / digital 2.4
  { id: "line6-relay-g10", manufacturer: "Line 6", family: "Relay G10", band: "2.4", type: "Instrument", minMHz: 2400.0, maxMHz: 2483.5, notes: "2.4 GHz ISM" },
  { id: "shure-glxd-plus", manufacturer: "Shure", family: "GLX-D+", band: "Z4", type: "Wireless Mic", minMHz: 2400.0, maxMHz: 2483.5, notes: "2.4 GHz + Z4 dual band" },

  // Comtek / IFB style
  { id: "comtek-pr216", manufacturer: "Comtek", family: "PR-216", band: "216", type: "IFB", minMHz: 216.0, maxMHz: 217.0, notes: "216–217 MHz" },
  { id: "lect-ifbt4-a1", manufacturer: "Lectrosonics", family: "IFBT4", band: "A1", type: "IFB", minMHz: 470.1, maxMHz: 537.5, notes: "IFB A1" },

  // ——— Two-way radios: low VHF through 5 GHz ———

  // VHF Low (≈30–50 MHz)
  { id: "moto-vhf-low", manufacturer: "Motorola", family: "Commercial VHF Low", band: "VHF-L", type: "Two-Way Radio", minMHz: 29.7, maxMHz: 50.0, notes: "Low-band VHF" },
  { id: "kenwood-vhf-low", manufacturer: "Kenwood", family: "Commercial VHF Low", band: "VHF-L", type: "Two-Way Radio", minMHz: 29.7, maxMHz: 50.0, notes: "Low-band VHF" },
  { id: "icomo-vhf-low", manufacturer: "Icom", family: "Commercial VHF Low", band: "VHF-L", type: "Two-Way Radio", minMHz: 29.7, maxMHz: 50.0, notes: "Low-band VHF" },

  // Aircraft AM
  { id: "icom-airband", manufacturer: "Icom", family: "Air Band", band: "AIR", type: "Two-Way Radio", minMHz: 118.0, maxMHz: 136.975, notes: "Civil aviation AM" },
  { id: "yaesu-airband", manufacturer: "Yaesu", family: "Air Band", band: "AIR", type: "Two-Way Radio", minMHz: 118.0, maxMHz: 136.975, notes: "Civil aviation AM" },

  // VHF High business / public safety
  { id: "moto-xpr7550e-vhf", manufacturer: "Motorola", family: "XPR 7550e", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "MOTOTRBO VHF" },
  { id: "moto-apx6000-vhf", manufacturer: "Motorola", family: "APX 6000", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "P25 VHF" },
  { id: "kenwood-nx5200-vhf", manufacturer: "Kenwood", family: "NX-5200", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "NXDN / DMR VHF" },
  { id: "kenwood-tk3180-vhf", manufacturer: "Kenwood", family: "TK-3180", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "Analog / digital VHF" },
  { id: "hytera-pd982-vhf", manufacturer: "Hytera", family: "PD982", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "DMR VHF" },
  { id: "icom-f3261d-vhf", manufacturer: "Icom", family: "F3261D", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "IDAS VHF" },
  { id: "vertex-evx531-vhf", manufacturer: "Vertex Standard", family: "EVX-531", band: "VHF", type: "Two-Way Radio", minMHz: 134.0, maxMHz: 174.0, notes: "Digital VHF" },
  { id: "maxon-sp200-vhf", manufacturer: "Maxon", family: "SP-200", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "Business VHF" },
  { id: "retevis-rt29-vhf", manufacturer: "Retevis", family: "RT29", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "High-power VHF" },
  { id: "baofeng-uv5r-vhf", manufacturer: "Baofeng", family: "UV-5R", band: "VHF", type: "Two-Way Radio", minMHz: 136.0, maxMHz: 174.0, notes: "Amateur / dual-band half" },

  // MURS
  { id: "murs-generic", manufacturer: "Multi-brand", family: "MURS", band: "MURS", type: "Two-Way Radio", minMHz: 151.820, maxMHz: 154.600, notes: "MURS unlicensed" },

  // Marine VHF
  { id: "icom-m37", manufacturer: "Icom", family: "M37", band: "Marine", type: "Two-Way Radio", minMHz: 156.025, maxMHz: 157.425, notes: "Marine VHF" },
  { id: "standard-hx890", manufacturer: "Standard Horizon", family: "HX890", band: "Marine", type: "Two-Way Radio", minMHz: 156.025, maxMHz: 163.275, notes: "Marine + WX" },
  { id: "uniden-mhs235", manufacturer: "Uniden", family: "MHS235", band: "Marine", type: "Two-Way Radio", minMHz: 156.025, maxMHz: 163.275, notes: "Marine VHF" },

  // 220 MHz
  { id: "amateur-1-25m", manufacturer: "Multi-brand", family: "1.25 m Amateur", band: "220", type: "Two-Way Radio", minMHz: 222.0, maxMHz: 225.0, notes: "1.25 m ham" },

  // UHF business / public safety
  { id: "moto-xpr7550e-uhf", manufacturer: "Motorola", family: "XPR 7550e", band: "UHF", type: "Two-Way Radio", minMHz: 403.0, maxMHz: 527.0, notes: "MOTOTRBO UHF" },
  { id: "moto-apx6000-uhf", manufacturer: "Motorola", family: "APX 6000", band: "UHF", type: "Two-Way Radio", minMHz: 380.0, maxMHz: 520.0, notes: "P25 UHF" },
  { id: "kenwood-nx5300-uhf", manufacturer: "Kenwood", family: "NX-5300", band: "UHF", type: "Two-Way Radio", minMHz: 400.0, maxMHz: 520.0, notes: "NXDN / DMR UHF" },
  { id: "hytera-pd982-uhf", manufacturer: "Hytera", family: "PD982", band: "UHF", type: "Two-Way Radio", minMHz: 400.0, maxMHz: 527.0, notes: "DMR UHF" },
  { id: "icom-f4261d-uhf", manufacturer: "Icom", family: "F4261D", band: "UHF", type: "Two-Way Radio", minMHz: 400.0, maxMHz: 520.0, notes: "IDAS UHF" },
  { id: "vertex-evx531-uhf", manufacturer: "Vertex Standard", family: "EVX-531", band: "UHF", type: "Two-Way Radio", minMHz: 400.0, maxMHz: 470.0, notes: "Digital UHF" },
  { id: "maxon-sp200-uhf", manufacturer: "Maxon", family: "SP-200", band: "UHF", type: "Two-Way Radio", minMHz: 400.0, maxMHz: 470.0, notes: "Business UHF" },
  { id: "retevis-rt29d-uhf", manufacturer: "Retevis", family: "RT29D", band: "UHF", type: "Two-Way Radio", minMHz: 400.0, maxMHz: 480.0, notes: "High-power UHF" },
  { id: "retevis-rt86", manufacturer: "Retevis", family: "RT86", band: "UHF", type: "Two-Way Radio", minMHz: 400.0, maxMHz: 480.0, notes: "Business UHF" },
  { id: "baofeng-uv5r-uhf", manufacturer: "Baofeng", family: "UV-5R", band: "UHF", type: "Two-Way Radio", minMHz: 400.0, maxMHz: 520.0, notes: "Amateur / dual-band half" },
  { id: "tia-uhf-business", manufacturer: "Multi-brand", family: "Business Band UHF", band: "UHF-B", type: "Two-Way Radio", minMHz: 450.0, maxMHz: 470.0, notes: "Part 90 UHF" },

  // FRS / GMRS / bubble pack
  { id: "frs-generic", manufacturer: "Multi-brand", family: "FRS", band: "FRS", type: "Two-Way Radio", minMHz: 462.5625, maxMHz: 467.7125, notes: "FRS channels" },
  { id: "gmrs-generic", manufacturer: "Multi-brand", family: "GMRS", band: "GMRS", type: "Two-Way Radio", minMHz: 462.550, maxMHz: 467.725, notes: "GMRS repeater + simplex" },
  { id: "midland-gxt1000", manufacturer: "Midland", family: "GXT1000", band: "GMRS", type: "Two-Way Radio", minMHz: 462.550, maxMHz: 467.725, notes: "Consumer GMRS" },
  { id: "motorola-talkabout-t600", manufacturer: "Motorola", family: "Talkabout T600", band: "FRS/GMRS", type: "Two-Way Radio", minMHz: 462.550, maxMHz: 467.725, notes: "Consumer FRS/GMRS" },
  { id: "retevis-rb27", manufacturer: "Retevis", family: "RB27", band: "GMRS", type: "Two-Way Radio", minMHz: 462.550, maxMHz: 467.725, notes: "GMRS handheld" },

  // 700 / 800 MHz public safety
  { id: "moto-apx6000-7-800", manufacturer: "Motorola", family: "APX 6000", band: "7/800", type: "Two-Way Radio", minMHz: 763.0, maxMHz: 870.0, notes: "P25 700/800" },
  { id: "moto-apx8000-7-800", manufacturer: "Motorola", family: "APX 8000", band: "7/800", type: "Two-Way Radio", minMHz: 763.0, maxMHz: 870.0, notes: "Multi-band incl. 7/800" },
  { id: "kenwood-nx5400-7-800", manufacturer: "Kenwood", family: "NX-5400", band: "7/800", type: "Two-Way Radio", minMHz: 763.0, maxMHz: 870.0, notes: "P25 / NXDN 7/800" },
  { id: "harris-xl200p-7-800", manufacturer: "Harris / L3Harris", family: "XL-200P", band: "7/800", type: "Two-Way Radio", minMHz: 763.0, maxMHz: 870.0, notes: "P25 700/800" },
  { id: "icom-f7010-7-800", manufacturer: "Icom", family: "F7010", band: "7/800", type: "Two-Way Radio", minMHz: 763.0, maxMHz: 870.0, notes: "P25 700/800" },

  // 900 MHz ISM / business / SMR
  { id: "moto-xpr-900", manufacturer: "Motorola", family: "MOTOTRBO 900", band: "900", type: "Two-Way Radio", minMHz: 896.0, maxMHz: 941.0, notes: "900 MHz SMR / ISM variants" },
  { id: "kenwood-nx-900", manufacturer: "Kenwood", family: "NX 900 Series", band: "900", type: "Two-Way Radio", minMHz: 896.0, maxMHz: 941.0, notes: "900 MHz business" },
  { id: "ism-900-generic", manufacturer: "Multi-brand", family: "900 MHz ISM", band: "902-928", type: "Two-Way Radio", minMHz: 902.0, maxMHz: 928.0, notes: "ISM FHSS / digital" },

  // 1.2 GHz / 23 cm
  { id: "amateur-23cm", manufacturer: "Multi-brand", family: "23 cm Amateur", band: "1.2G", type: "Two-Way Radio", minMHz: 1240.0, maxMHz: 1300.0, notes: "1.2 GHz ham" },
  { id: "icom-id51-23cm", manufacturer: "Icom", family: "ID-51 / ID-52", band: "1.2G RX", type: "Two-Way Radio", minMHz: 1240.0, maxMHz: 1320.0, notes: "Wide RX incl. 1.2 GHz" },

  // 2.4 GHz digital / mesh / DMR-adjacent ISM
  { id: "goTenna-mesh", manufacturer: "goTenna", family: "Mesh", band: "2.4", type: "Two-Way Radio", minMHz: 2400.0, maxMHz: 2483.5, notes: "Mesh ISM (region variants)" },
  { id: "beartooth-mkii", manufacturer: "Beartooth", family: "Mark II", band: "2.4", type: "Two-Way Radio", minMHz: 2400.0, maxMHz: 2483.5, notes: "Off-grid mesh" },
  { id: "motorola-dtr700", manufacturer: "Motorola", family: "DTR700", band: "900", type: "Two-Way Radio", minMHz: 902.0, maxMHz: 928.0, notes: "Digital FHSS on-site" },
  { id: "motorola-dtr600", manufacturer: "Motorola", family: "DTR600", band: "900", type: "Two-Way Radio", minMHz: 902.0, maxMHz: 928.0, notes: "Digital FHSS on-site" },
  { id: "hytera-bd5-2.4", manufacturer: "Hytera", family: "BD5 / ISM digital", band: "2.4", type: "Two-Way Radio", minMHz: 2400.0, maxMHz: 2483.5, notes: "2.4 GHz digital variants" },
  { id: "wifi-ptt-2.4", manufacturer: "Multi-brand", family: "Wi-Fi PTT", band: "2.4", type: "Two-Way Radio", minMHz: 2400.0, maxMHz: 2483.5, notes: "Wi-Fi / PoC 2.4 GHz" },

  // 3.x–4.9 GHz transitional / public safety broadband adjacent
  { id: "cbrs-ptt", manufacturer: "Multi-brand", family: "CBRS PTT", band: "3.5G", type: "Two-Way Radio", minMHz: 3550.0, maxMHz: 3700.0, notes: "CBRS private LTE/PTT" },
  { id: "public-safety-4.9", manufacturer: "Multi-brand", family: "4.9 GHz Public Safety", band: "4.9G", type: "Two-Way Radio", minMHz: 4940.0, maxMHz: 4990.0, notes: "4.9 GHz PS broadband" },

  // 5 GHz Wi-Fi / PoC / mesh radios
  { id: "wifi-ptt-5", manufacturer: "Multi-brand", family: "Wi-Fi PTT", band: "5G", type: "Two-Way Radio", minMHz: 5150.0, maxMHz: 5850.0, notes: "Wi-Fi / PoC 5 GHz" },
  { id: "silvus-streamcaster-5", manufacturer: "Silvus", family: "StreamCaster", band: "5G", type: "Two-Way Radio", minMHz: 4400.0, maxMHz: 5945.0, notes: "MANET mid/high band configs" },
  { id: "persistent-MPU5-5", manufacturer: "Persistent Systems", family: "MPU5", band: "5G", type: "Two-Way Radio", minMHz: 4400.0, maxMHz: 5945.0, notes: "Wave Relay dual-band options" },
  { id: "tri-band-ism-5", manufacturer: "Multi-brand", family: "ISM Mesh Radio", band: "5G", type: "Two-Way Radio", minMHz: 5150.0, maxMHz: 5850.0, notes: "5 GHz ISM mesh / video+voice" },
  { id: "unlicensed-unii-5", manufacturer: "Multi-brand", family: "UNII Two-Way / PoC", band: "UNII", type: "Two-Way Radio", minMHz: 5150.0, maxMHz: 7125.0, notes: "UNII-1 through UNII-4 class devices" },
];
