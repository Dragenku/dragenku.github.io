// ==========================================
// Railway route colour configuration
// ==========================================

// Default colours for unmapped routes
const FALLBACK_ROUTE_COLOR = "#ffffff";
const FALLBACK_ROUTE_BORDER_COLOR = "#000000";

// Custom railway route colour dictionary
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
        "豊島線": {color: "#EF7A00"},
    }, //comp
    
    "東日本旅客鉄道":{
        "山手線": {color: "#9ACD32"},
        "京葉線": {color: "#DC143C"},
        "総武線": {color: "#FFD400"},
        "中央線": {color: "#F15A22"}
    }
};

// Make configuration available to map.js
window.ROUTE_COLOR_CONFIG = Object.freeze({
    fallbackColor: FALLBACK_ROUTE_COLOR,
    fallbackBorderColor: FALLBACK_ROUTE_BORDER_COLOR,
    routes: Object.freeze(ROUTE_COLOR_DICTIONARY)
});