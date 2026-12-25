// ==========================================
// Railway route colour configuration
// ==========================================

// Default colours for unmapped routes
const FALLBACK_ROUTE_COLOR = "#ffffff";
const FALLBACK_ROUTE_BORDER_COLOR = "#aaaaaa";

// Custom railway route colour dictionary
// When there is more than one colour, choose the one that is closer to a metropolitian area
const ROUTE_COLOR_DICTIONARY = {
    "東京地下鉄": { //Tokyo metro
    "2号線日比谷線": { 
        color: "#B5B5AC",
        borderColor: "#149DD3"
    },
    "3号線銀座線": {color: "#F39700",borderColor: "#149DD3"},
    "4号線丸ノ内線": {color: "#F62E36",borderColor: "#149DD3"},
    "4号線丸ノ内線分岐線": {color: "#F62E36",borderColor: "#149DD3"},
    "5号線東西線": {color: "#00A7DB",borderColor: "#149DD3"},
    "7号線南北線": {color: "#00AC9B",borderColor: "#149DD3"},
    "8号線有楽町線": {color: "#C1A470",borderColor: "#149DD3"},
    "13号線副都心線": {color: "#9C5E31",borderColor: "#149DD3"},
    "11号線半蔵門線": {color: "#8F76D6",borderColor: "#149DD3"},
    "9号線千代田線": {color: "#00BB85",borderColor: "#149DD3"}}, //completed
    
    "東京都":{
    "10号線新宿線": {color: "#B0C124", borderColor: "#12942E"},
    "12号線大江戸線": {color: "#CE045B",borderColor: "#12942E"},
    "1号線浅草線": {color: "#EC6E65",borderColor: "#12942E"},
    "6号線三田線": {color: "#0079C2",borderColor: "#12942E"},
    "荒川線": {color: "#E43081",borderColor: "#12942E"},
    "日暮里・舎人ライナー": {color: "#009D43",borderColor: "#12942E"}
    }, //comp

    "ゆりかもめ":{
        "東京臨海新交通臨海線": {color: "#0065A6", borderColor: "#1662B8"}
    },
    "東京臨海高速鉄道": {
        "臨海副都心線": {color: "#00418E", borderColor: "#00418E"}
    }, //bothcomp

    "首都圏新都市鉄道":{
        "常磐新線": {color: "#000084", borderColor: "#000084"}
    }, //comp

    "東京モノレール": {
        "東京モノレール羽田空港線": {color: "#26326A", borderColor: "#019DE5"}
    },
    "舞浜リゾートライン": {
        "ディズニーリゾートライン": {color: "#ffff99", borderColor: "#E8AA01"}
    }, //bothcomp

    "小田急電鉄": {
        "江ノ島線": {color: "#2288CC", borderColor:"#009FE8"},
        "小田原線": {color: "#2288CC",borderColor:"#009FE8"},
        "多摩線": {color: "#2288CC",borderColor:"#009FE8"}
    }, //comp

    "西武鉄道": {
        "池袋線": {color: "#EF7A00", borderColor:"#59CAF5"},
        "新宿線": {color: "#00A6BF", borderColor:"#59CAF5"},
        "拝島線": {color: "#00A6BF", borderColor:"#59CAF5"},
        "多摩湖線": {color: "#F7AF0E", borderColor:"#59CAF5"},
        "西武秩父線": {color: "#EF7A00", borderColor:"#59CAF5"},
        "多摩川線": {color: "#EF7A00", borderColor:"#59CAF5"},
        "国分寺線": {color: "#1EAD4C", borderColor:"#59CAF5"},
        "狭山線": {color: "#EF7A00", borderColor:"#59CAF5"},
        "山口線": {color: "#F37052", borderColor:"#59CAF5"},
        "西武有楽町線": {color: "#EF7A00", borderColor:"#59CAF5"},
        "西武園線": {color: "#1EAD4C", borderColor:"#59CAF5"},
        "豊島線": {color: "#EF7A00", borderColor:"#59CAF5"}
    }, //comp

    "東武鉄道": {
        "伊勢崎線": {color: "#0F6CC3", borderColor:"#005BAC"},
        "東上本線": {color: "#004098", borderColor:"#005BAC"},
        "野田線": {color: "#40B3E5", borderColor:"#005BAC"},
        "日光線": {color: "#F68B1E", borderColor:"#005BAC"},
        "宇都宮線": {color: "#F68B1E", borderColor:"#005BAC"},
        "佐野線": {color: "#E72019", borderColor:"#005BAC"},
        "鬼怒川線": {color: "#F68B1E", borderColor:"#005BAC"},
        "小泉線": {color: "#E72019", borderColor:"#005BAC"},
        "越生線": {color: "#004098", borderColor:"#005BAC"},
        "桐生線": {color: "#E72019", borderColor:"#005BAC"},
        "亀戸線": {color: "#0F6CC3", borderColor:"#005BAC"},
        "大師線": {color: "#0F6CC3", borderColor:"#005BAC"}
    }, //comp

    "東海旅客鉄道": {
        "飯田線": {color: "#75A2DB", borderColor:"#EE6D00"},
        "東海道線": {color: "#F68B1E", borderColor:"#EE6D00"},
        "紀勢線": {color: "#EE6D00", borderColor:"#EE6D00"},
        "中央線": {color: "#327198", borderColor:"#EE6D00"},
        "身延線": {color: "#6F2D98", borderColor:"#EE6D00"},
        "高山線": {color: "#9E1813", borderColor:"#EE6D00"},
        "御殿場線": {color: "#40743C", borderColor:"#EE6D00"},
        "関西線": {color: "#05A88A", borderColor:"#EE6D00"},
        "東海道新幹線": {color: "#0072BA", borderColor:"#EE6D00"}, //shinkansen
        "名松線": {color: "#EE6D00", borderColor:"#EE6D00"},
        "参宮線": {color: "#EE6D00", borderColor:"#EE6D00"},
        "武豊線": {color: "#83502F", borderColor:"#EE6D00"},
        "太多線": {color: "#C8BA45", borderColor:"#EE6D00"}
    }, //comp

    "名古屋市": {
        "1号線東山線": {color: "#FAB123", borderColor:"#005C92"},
        "2号線名城線": {color: "#B074D6", borderColor:"#005C92"},
        "2号線名港線": {color: "#B074D6", borderColor:"#005C92"},
        "3号線鶴舞線": {color: "#009BBF", borderColor:"#005C92"},
        "4号線名城線": {color: "#B074D6", borderColor:"#005C92"},
        "6号線桜通線": {color: "#BD342C", borderColor:"#005C92"},
        "上飯田線": {color: "#EC78B4", borderColor:"#005C92"}
    }, //comp

    "京都市": {
        "烏丸線": {color: "#3CB371", borderColor:"#004098"},
        "東西線": {color: "#FF6600", borderColor:"#004098"}
    }, //comp

    "大阪市高速電気軌道": {
        "1号線(御堂筋線)": {color: "#E5171F", borderColor:"#1D2088"},
        "2号線(谷町線)": {color: "#522886", borderColor:"#1D2088"},
        "3号線(四つ橋線)": {color: "#0078BA", borderColor:"#1D2088"},
        "4号線(中央線)": {color: "#019A66", borderColor:"#1D2088"},
        "5号線(千日前線)": {color: "#E44D93", borderColor:"#1D2088"},
        "6号線(堺筋線)": {color: "#814721", borderColor:"#1D2088"},
        "7号線(長堀鶴見緑地線)": {color: "#BBD300", borderColor:"#1D2088"},
        "8号線(今里筋線)": {color: "#EE781A", borderColor:"#1D2088"},
        "南港ポートタウン線": {color: "#00A0DE", borderColor:"#1D2088"}
    }, //comp

    "嵯峨野観光鉄道": {"嵯峨野観光線": {color: "#B22222", borderColor:"#B22222"}}, //comp

    "京阪電気鉄道": {
        "京阪本線": {color: "#1D2088", borderColor:"#FE330F"},
        "鴨東線": {color: "#1D2088", borderColor:"#FE330F"},
        "中之島線": {color: "#1D2088", borderColor:"#FE330F"},
        "交野線": {color: "#1D2088", borderColor:"#FE330F"},
        "宇治線": {color: "#1D2088", borderColor:"#FE330F"},
        "京津線": {color: "#AACE24", borderColor:"#FE330F"},
        "石山坂本線": {color: "#70C8E0", borderColor:"#FE330F"},
        "鋼索線": {color: "#1D2088", borderColor:"#FE330F"} //comp
    },

    "京福電気鉄道": {
        "嵐山本線": {color: "#A0290E", borderColor:"#5654A2"},
        "北野線": {color: "#416681", borderColor:"#5654A2"},
        "鋼索線": {color: "#5654A2", borderColor:"#5654A2"} //comp
    },

    "近江鉄道": {
        "本線": {color: "#f01008"},
        "八日市線": {color: "#4bc560"},
        "多賀線": {color: "#f01008"} //comp, company no colour
    },
    
    "名古屋鉄道": {
        "空港線": {color: "#0068B6", borderColor:"#004EA2"},
        "常滑線": {color: "#0068B6", borderColor:"#004EA2"},
        "名古屋本線": {color: "#D12027", borderColor:"#004EA2"},
        "三河線": {color: "#9FAF2C", borderColor:"#004EA2"},
        "豊田線": {color: "#9FAF2C", borderColor:"#004EA2"},
        "西尾線": {color: "#654E9E", borderColor:"#004EA2"},
        "蒲郡線": {color: "#654E9E", borderColor:"#004EA2"},
        "尾西線": {color: "#EA5504", borderColor:"#004EA2"},
        "河和線": {color: "#00AEEF", borderColor:"#004EA2"},
        "瀬戸線": {color: "#802990", borderColor:"#004EA2"},
        "各務原線": {color: "#018B44", borderColor:"#004EA2"},
        "犬山線": {color: "#018B44", borderColor:"#004EA2"},
        "広見線": {color: "#018B44", borderColor:"#004EA2"},
        "小牧線": {color: "#DA5290", borderColor:"#004EA2"},
        "竹鼻線": {color: "#D8A50F", borderColor:"#004EA2"},
        "羽島線": {color: "#D8A50F", borderColor:"#004EA2"},
        "津島線": {color: "#EA5504", borderColor:"#004EA2"},
        "知多新線": {color: "#00AEEF", borderColor:"#004EA2"},
        "豊川線": {color: "#D12027", borderColor:"#004EA2"},
        "築港線": {color: "#6C6D70", borderColor:"#004EA2"} //comp
    },

    "近畿日本鉄道": {
        "大阪線": {color:"#4694D1", borderColor:"#0068B7"},
        "信貴線": {color:"#4694D1", borderColor:"#0068B7"},
        "難波線": {color: "#D21644", borderColor:"#0068B7"},
        "奈良線": {color: "#D21644", borderColor:"#0068B7"},
        "生駒線": {color: "#D21644", borderColor:"#0068B7"},
        "けいはんな線": {color: "#32CD32", borderColor:"#0068B7"},
        "京都線": {color: "#FAB202", borderColor:"#0068B7"},
        "橿原線": {color: "#FAB202", borderColor:"#0068B7"},
        "天理線": {color: "#FAB202", borderColor:"#0068B7"},
        "田原本線": {color: "#FAB202", borderColor:"#0068B7"},
        "名古屋線": {color: "#153F97", borderColor:"#0068B7"},
        "湯の山線": {color: "#153F97", borderColor:"#0068B7"},
        "鈴鹿線": {color: "#153F97", borderColor:"#0068B7"},
        "山田線": {color: "#00B3C1", borderColor:"#0068B7"},
        "鳥羽線": {color: "#00B3C1", borderColor:"#0068B7"},
        "志摩線": {color: "#00B3C1", borderColor:"#0068B7"},
        "南大阪線": {color: "#028E46", borderColor:"#0068B7"},
        "道明寺線": {color: "#028E46", borderColor:"#0068B7"},
        "長野線": {color: "#028E46", borderColor:"#0068B7"},
        "御所線": {color: "#028E46", borderColor:"#0068B7"},
        "吉野線": {color: "#028E46", borderColor:"#0068B7"},
        "生駒鋼索線": {color: "#DD9966", borderColor:"#0068B7"},
        "西信貴鋼索線": {color: "#DD9966", borderColor:"#0068B7"} //comp
    },

    "東急電鉄": {
        "東横線": {color: "#DA0442", borderColor:"#E73917"},
        "目黒線": {color: "#009CD2", borderColor:"#E73917"},
        "東急新横浜線": {color: "#890D84", borderColor:"#E73917"},
        "田園都市線": {color: "#20A288", borderColor:"#E73917"},
        "大井町線": {color: "#F18C43", borderColor:"#E73917"},
        "池上線": {color: "#EE86A7", borderColor:"#E73917"},
        "東急多摩川線": {color: "#AE0378", borderColor:"#E73917"},
        "世田谷線": {color: "#FCC70D", borderColor:"#E73917"},
        "こどもの国線": {color: "#0068B7", borderColor:"#E73917"} //comp
    },

    "京王電鉄": {
        "京王線": {color: "#E3379F", borderColor:"#00377E"},
        "相模原線": {color: "#E3379F", borderColor:"#00377E"},
        "競馬場線": {color: "#E3379F", borderColor:"#00377E"},
        "動物園線": {color: "#E3379F", borderColor:"#00377E"},
        "高尾線": {color: "#E3379F", borderColor:"#00377E"},
        "井の頭線": {color: "#1A407B", borderColor:"#00377E"} //comp
    },

    "阪急電鉄": {
        "神戸線": {color: "#007AC2", borderColor:"#C90729"},
        "神戸高速線": {color: "#007AC2", borderColor:"#C90729"},
        "伊丹線": {color: "#007AC2", borderColor:"#C90729"},
        "今津線": {color: "#007AC2", borderColor:"#C90729"},
        "甲陽線": {color: "#007AC2", borderColor:"#C90729"},
        "宝塚線": {color: "#F1662B", borderColor:"#C90729"},
        "箕面線": {color: "#F1662B", borderColor:"#C90729"},
        "京都線": {color: "#34B580", borderColor:"#C90729"},
        "千里線": {color: "#34B580", borderColor:"#C90729"},
        "嵐山線": {color: "#34B580", borderColor:"#C90729"} //comp
    },

    "京成電鉄": {
        "本線": {color: "#15388B", borderColor:"#004EA2"},
        "東成田線": {color: "#15388B", borderColor:"#004EA2"},
        "押上線": {color: "#15388B", borderColor:"#004EA2"},
        "金町線": {color: "#15388B", borderColor:"#004EA2"},
        "千葉線": {color: "#15388B", borderColor:"#004EA2"},
        "千原線": {color: "#15388B", borderColor:"#004EA2"},
        "松戸線": {color: "#15388B", borderColor:"#004EA2"},
        "成田空港線": {color: "#EC7B02", borderColor:"#004EA2"} //comp
    },

    "札幌市": {
        "東西線": {color: "#FF9100", borderColor:"#F93357"},
        "南北線": {color: "#00947F", borderColor:"#F93357"},
        "東豊線": {color: "#0077DD", borderColor:"#F93357"} //comp
    },

    "北海道旅客鉄道": {
        "北海道新幹線": {color: "#9ACD32", borderColor:"#00BD16"},
        "函館線": {color: "#F7931D", borderColor:"#00BD16"},
        "千歳線": {color: "#0072BC", borderColor:"#00BD16"},
        "室蘭線": {color: "#0072BC", borderColor:"#00BD16"},
        "札沼線": {color: "#00A54F", borderColor:"#00BD16"},
        "石勝線": {color: "#8CC63E", borderColor:"#00BD16"},
        "根室線": {color: "#8CC63E", borderColor:"#00BD16"},
        "石北線": {color: "#F7931D", borderColor:"#00BD16"},
        "宗谷線": {color: "#954A35", borderColor:"#00BD16"},
        "富良野線": {color: "#AA5EA6", borderColor:"#00BD16"},
        "釧網線": {color: "#EF59A1", borderColor:"#00BD16"},
        "留萌線": {color: "#808080", borderColor:"#00BD16"},
        "日高線": {color: "#2CB431", borderColor:"#00BD16"},
        "海峡線": {color: "#2CB431", borderColor:"#00BD16"} //comp
    },

    "京浜急行電鉄": {
        "本線": {color: "#00A3E4", borderColor: "#00A3E4"},
        "大師線": {color: "#00A3E4", borderColor: "#00A3E4"},
        "逗子線": {color: "#00A3E4", borderColor: "#00A3E4"},
        "久里浜線": {color: "#00A3E4", borderColor: "#00A3E4"},
        "空港線": {color: "#00A3E4", borderColor: "#00A3E4"}, //comp
    },

    "横浜市": {
        "1号線": {color:"#006BF0", borderColor:"#006BF0"},
        "3号線": {color:"#006BF0", borderColor:"#006BF0"},
        "4号線": {color:"#048D58", borderColor:"#006BF0"}, //comp
    },

    "一般社団法人札幌市交通事業振興公社": {
        "都心線": {color: "#96CC00", borderColor:"#96CC00"},
        "1条線": {color: "#96CC00", borderColor:"#96CC00"},
        "山鼻線": {color: "#96CC00", borderColor:"#96CC00"},
        "山鼻西線": {color: "#96CC00", borderColor:"#96CC00"} //comp
    },

    "道南いさりび鉄道": {
        "道南いさりび鉄道線": {color: "#1884C0", borderColor:"#1884C0"} //comp
    },

    "函館市": {
        "大森線": {color: "#457BE6", borderColor:"#DD1C50"},
        "本線": {color: "#457BE6", borderColor:"#DD1C50"},
        "宝来・谷地頭線": {color: "#E63A57", borderColor:"#DD1C50"},
        "湯の川線": {color: "#457BE6", borderColor:"#DD1C50"} //comp
    },

    "南海電気鉄道": {
        "南海本線": {color: "#0077CE",borderColor:"#DF4E00"},
        "空港線": {color: "#594BAC",borderColor:"#DF4E00"},
        "高野線": {color: "#009A41",borderColor:"#DF4E00"},
        "泉北線": {color: "#99C221",borderColor:"#DF4E00"}
    },

    "東日本旅客鉄道":{
        "山手線": {color: "#9ACD32", borderColor:"#008803"},
        "京葉線": {color: "#DC143C", borderColor:"#008803"},
        "総武線": {color: "#FFD400", borderColor:"#008803"},
        "中央線": {color: "#F15A22", borderColor:"#008803"},
        "東海道線": {color: "#F68B1E", borderColor:"#008803"},
        "東北線": {color: "#F18E41", borderColor:"#008803"},
        "東北新幹線": {color: "#008000", borderColor:"#008803"}, //shinkansen
        "常磐線": {color: "#36AE6E", borderColor:"#008803"},
        "赤羽線": {color: "#14A676", borderColor:"#008803"},
        "南武線": {color: "#FFD400", borderColor:"#008803"},
        "武蔵野線": {color: "#F15A22", borderColor:"#008803"},
        "横浜線": {color: "#9ACD32", borderColor:"#008803"},
        "相模線": {color: "#009793", borderColor:"#008803"},
        "根岸線": {color: "#00B2E5", borderColor:"#008803"},
        "内房線": {color: "#00B2E5", borderColor:"#008803"},
        "久留里線": {color: "#00B5AD", borderColor:"#008803"},
        "外房線": {color: "#E70C24", borderColor:"#008803"},
        "鶴見線": {color: "#FFD700", borderColor:"#008803"},
        "川越線": {color: "#00AC9A", borderColor:"#008803"},
        "八高線": {color: "#A8A39D", borderColor:"#008803"},
        "青梅線": {color: "#F15A22", borderColor:"#008803"},
        "五日市線": {color: "#F15A22", borderColor:"#008803"},
        "上越新幹線": {color: "#008000", borderColor:"#008803"}, 
        "上越線": {color: "#00B3E6", borderColor:"#008803"},
        "横須賀線": {color: "#007AC1", borderColor:"#008803"},
        "水戸線": {color: "#3333FF", borderColor:"#008803"},
        "水郡線": {color: "#008000", borderColor:"#008803"},
        "只見線": {color: "#008DD1", borderColor:"#008803"},
        "磐越西線": {color: "#CB7B35", borderColor:"#008803"},
        "越後線": {color: "#40934D", borderColor:"#008803"},
        "信越線": {color: "#00B3E6", borderColor:"#008803"},
        "米坂線": {color: "#9E7EB9", borderColor:"#008803"},
        "奥羽線": {color: "#EE7B28", borderColor:"#008803"},
        "仙山線": {color: "#77DD00", borderColor:"#008803"},
        "仙石線": {color: "#00AAEE", borderColor:"#008803"},
        "陸羽東線": {color: "#75787A", borderColor:"#008803"},
        "北上線": {color: "#9B007B", borderColor:"#008803"},
        "田沢湖線": {color: "#9D72B0", borderColor:"#008803"},
        "花輪線": {color: "#B31C31", borderColor:"#008803"},
        "大湊線": {color: "#DDAF00", borderColor:"#008803"},
        "五能線": {color: "#0081B8", borderColor:"#008803"},
        "津軽線": {color: "#15A2C4", borderColor:"#008803"}
    },

    "西日本旅客鉄道": {
        "東海道線": {color: "#0072BA", borderColor:"#0068B7"},
        "山陰線": {color: "#878DDC", borderColor:"#0068B7"},
        "関西空港線": {color: "#0072BA", borderColor:"#0068B7"},
        "桜島線": {color: "#003C88", borderColor:"#0068B7"},
        "大阪環状線": {color: "#E73042", borderColor:"#0068B7"},
        "JR東西線": {color: "#FF1493", borderColor:"#0068B7"},
        "おおさか東線": {color: "#3B7293", borderColor:"#0068B7"},
        "山陽新幹線": {color: "#24197C", borderColor:"#0068B7"},
        "関西線": {color: "#00A469", borderColor:"#0068B7"}
    }
};

// Make configuration available to map.js
window.ROUTE_COLOR_CONFIG = Object.freeze({
    fallbackColor: FALLBACK_ROUTE_COLOR,
    fallbackBorderColor: FALLBACK_ROUTE_BORDER_COLOR,
    routes: Object.freeze(ROUTE_COLOR_DICTIONARY)
});
