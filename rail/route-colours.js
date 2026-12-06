// ==========================================
// Railway route colour configuration
// ==========================================

// Default colours for unmapped routes
const FALLBACK_ROUTE_COLOR = "#ffffff";
const FALLBACK_ROUTE_BORDER_COLOR = "#000000";

// Custom railway route colour dictionary
// When there is more than one colour, choose the one that is closer to a metropolitian area
const ROUTE_COLOR_DICTIONARY = {
    "東京地下鉄": { //Tokyo metro
    "2号線日比谷線": { 
        color: "#B5B5AC",
        borderColor: "#000000"
    },
    "3号線銀座線": {color: "#F39700"},
    "4号線丸ノ内線": {color: "#F62E36"},
    "4号線丸ノ内線分岐線": {color: "#F62E36"},
    "5号線東西線": {color: "#00A7DB"},
    "7号線南北線": {color: "#00AC9B"},
    "8号線有楽町線": {color: "#C1A470"},
    "13号線副都心線": {color: "#9C5E31"},
    "11号線半蔵門線": {color: "#8F76D6"},
    "9号線千代田線": {color: "#00BB85"}}, //completed
    
    "東京都":{
    "10号線新宿線": {color: "#B0C124"},
    "12号線大江戸線": {color: "#CE045B"},
    "1号線浅草線": {color: "#EC6E65"},
    "6号線三田線": {color: "#0079C2"},
    "荒川線": {color: "#E43081"},
    "日暮里・舎人ライナー": {color: "#009D43"}
    }, //comp

    "ゆりかもめ":{
        "東京臨海新交通臨海線": {color: "#0065A6"}
    },
    "東京臨海高速鉄道": {
        "臨海副都心線": {color: "#00418E"}
    }, //bothcomp

    "首都圏新都市鉄道":{
        "常磐新線": {color: "#000084"}
    }, //comp

    "東京モノレール": {
        "東京モノレール羽田空港線": {color: "#26326A"}
    },
    "舞浜リゾートライン": {
        "ディズニーリゾートライン": {color: "#ffff99"}
    }, //bothcomp

    "小田急電鉄": {
        "江ノ島線": {color: "#2288CC"},
        "小田原線": {color: "#2288CC"},
        "多摩線": {color: "#2288CC"}
    }, //comp

    "西武鉄道": {
        "池袋線": {color: "#EF7A00"},
        "新宿線": {color: "#00A6BF"},
        "拝島線": {color: "#00A6BF"},
        "多摩湖線": {color: "#F7AF0E"},
        "西武秩父線": {color: "#EF7A00"},
        "多摩川線": {color: "#EF7A00"},
        "国分寺線": {color: "#1EAD4C"},
        "狭山線": {color: "#EF7A00"},
        "山口線": {color: "#F37052"},
        "西武有楽町線": {color: "#EF7A00"},
        "西武園線": {color: "#1EAD4C"},
        "豊島線": {color: "#EF7A00"}
    }, //comp

    "東武鉄道": {
        "伊勢崎線": {color: "#0F6CC3"},
        "東上本線": {color: "#004098"},
        "野田線": {color: "#40B3E5"},
        "日光線": {color: "#F68B1E"},
        "宇都宮線": {color: "#F68B1E"},
        "佐野線": {color: "#E72019"},
        "鬼怒川線": {color: "#F68B1E"},
        "小泉線": {color: "#E72019"},
        "越生線": {color: "#004098"},
        "桐生線": {color: "#E72019"},
        "亀戸線": {color: "#0F6CC3"},
        "大師線": {color: "#0F6CC3"}
    }, //comp

    "東海旅客鉄道": {
        "飯田線": {color: "#75A2DB"},
        "東海道線": {color: "#F68B1E"},
        "紀勢線": {color: "#EE6D00"}, //company colour
        "中央線": {color: "#327198"},
        "身延線": {color: "#6F2D98"},
        "高山線": {color: "#9E1813"},
        "御殿場線": {color: "#40743C"},
        "関西線": {color: "#05A88A"},
        "東海道新幹線": {color: "#0072BA"}, //shinkansen
        "名松線": {color: "#EE6D00"},
        "参宮線": {color: "#EE6D00"},
        "武豊線": {color: "#83502F"},
        "太多線": {color: "#C8BA45"}
    }, //comp

    "名古屋市": {
        "1号線東山線": {color: "#FAB123"},
        "2号線名城線": {color: "#B074D6"},
        "2号線名港線": {color: "#B074D6"},
        "3号線鶴舞線": {color: "#009BBF"},
        "4号線名城線": {color: "#B074D6"},
        "6号線桜通線": {color: "#BD342C"},
        "上飯田線": {color: "#EC78B4"}
    }, //comp

    "京都市": {
        "烏丸線": {color: "#3CB371"},
        "東西線": {color: "#FF6600"}
    }, //comp

    "大阪市高速電気軌道": {
        "1号線(御堂筋線)": {color: "#E5171F"},
        "2号線(谷町線)": {color: "#522886"},
        "3号線(四つ橋線)": {color: "#0078BA"},
        "4号線(中央線)": {color: "#019A66"},
        "5号線(千日前線)": {color: "#E44D93"},
        "6号線(堺筋線)": {color: "#814721"},
        "7号線(長堀鶴見緑地線)": {color: "#BBD300"},
        "8号線(今里筋線)": {color: "#EE781A"},
        "南港ポートタウン線": {color: "#00A0DE"}
    }, //comp

    "嵯峨野観光鉄道": {"嵯峨野観光線": {color: "#B22222"}}, //comp

    "南海電気鉄道": {
        "南海本線": {color: "#0077CE"},
        "空港線": {color: "#594BAC"},
        "高野線": {color: "#009A41"},
        "泉北線": {color: "#99C221"}
    },
    
    "名古屋鉄道": {
        "空港線": {color: "#0068B6"},
        "常滑線": {color: "#0068B6"},
        "名古屋本線": {color: "#D12027"},
        "三河線": {color: "#9FAF2C"},
        "豊田線": {color: "#9FAF2C"},
        "西尾線": {color: "#654E9E"},
        "蒲郡線": {color: "#654E9E"}
    },

    "東日本旅客鉄道":{
        "山手線": {color: "#9ACD32"},
        "京葉線": {color: "#DC143C"},
        "総武線": {color: "#FFD400"},
        "中央線": {color: "#F15A22"},
        "東海道線": {color: "#F68B1E"}
    },

    "西日本旅客鉄道": {
        "東海道線": {color: "#0072BA"},
        "山陰線": {color: "#878DDC"},
        "関西空港線": {color: "#0072BA"}
    }
};

// Make configuration available to map.js
window.ROUTE_COLOR_CONFIG = Object.freeze({
    fallbackColor: FALLBACK_ROUTE_COLOR,
    fallbackBorderColor: FALLBACK_ROUTE_BORDER_COLOR,
    routes: Object.freeze(ROUTE_COLOR_DICTIONARY)
});
