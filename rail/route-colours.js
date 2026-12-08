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

    "南海電気鉄道": {
        "南海本線": {color: "#0077CE",borderColor:"#DF4E00"},
        "空港線": {color: "#594BAC",borderColor:"#DF4E00"},
        "高野線": {color: "#009A41",borderColor:"#DF4E00"},
        "泉北線": {color: "#99C221",borderColor:"#DF4E00"}
    },
    
    "名古屋鉄道": {
        "空港線": {color: "#0068B6", borderColor:"#004EA2"},
        "常滑線": {color: "#0068B6", borderColor:"#004EA2"},
        "名古屋本線": {color: "#D12027", borderColor:"#004EA2"},
        "三河線": {color: "#9FAF2C", borderColor:"#004EA2"},
        "豊田線": {color: "#9FAF2C", borderColor:"#004EA2"},
        "西尾線": {color: "#654E9E", borderColor:"#004EA2"},
        "蒲郡線": {color: "#654E9E", borderColor:"#004EA2"}
    },

    "東日本旅客鉄道":{
        "山手線": {color: "#9ACD32", borderColor:"#008803"},
        "京葉線": {color: "#DC143C", borderColor:"#008803"},
        "総武線": {color: "#FFD400", borderColor:"#008803"},
        "中央線": {color: "#F15A22", borderColor:"#008803"},
        "東海道線": {color: "#F68B1E", borderColor:"#008803"}
    },

    "西日本旅客鉄道": {
        "東海道線": {color: "#0072BA", borderColor:"#0068B7"},
        "山陰線": {color: "#878DDC", borderColor:"#0068B7"},
        "関西空港線": {color: "#0072BA", borderColor:"#0068B7"}
    }
};

// Make configuration available to map.js
window.ROUTE_COLOR_CONFIG = Object.freeze({
    fallbackColor: FALLBACK_ROUTE_COLOR,
    fallbackBorderColor: FALLBACK_ROUTE_BORDER_COLOR,
    routes: Object.freeze(ROUTE_COLOR_DICTIONARY)
});
