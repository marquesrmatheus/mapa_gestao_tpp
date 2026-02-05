var size = 0;
var placement = 'point';
function categories_BatimetriaCPRM2014_1(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case '0-25':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(213,253,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '25-50':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(214,254,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '50-75':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(194,251,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '75-100':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(194,251,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '100-200':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(174,250,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '200-300':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,240,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '300-400':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,240,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '400-500':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,240,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '500-600':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,231,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '600-700':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,231,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '700-800':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,231,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '800-900':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,231,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '900-1000':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,231,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1000-1100':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,222,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1100-1200':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,222,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1200-1300':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,222,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1300-1400':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,222,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1400-1500':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,222,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1500-1600':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(143,197,251,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1600-1700':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(144,199,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1700-1800':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(144,199,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1800-1900':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(144,199,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1900-2000':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(144,199,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '2000-2250':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(125,187,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '2250-2500':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(124,186,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '2500-2750':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(104,176,253,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '2750-3000':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(104,179,252,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '3000-3250':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(84,165,252,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '3250-3500':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(84,169,251,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '3500-3750':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(54,154,251,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '3750-4000':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(54,154,251,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '4000-4250':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(25,134,251,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '4250-4500':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(25,139,250,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '4500-4750':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,131,218,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '4750-5000':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,131,218,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '5000-5250':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,105,198,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '5250-5500':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,105,198,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
default:
                    return [ new ol.style.Style({
        
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '1400-1700':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(164,222,254,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_BatimetriaCPRM2014_1 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("COTA");
    var labelFont = "10.4px \'Arial\', sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_BatimetriaCPRM2014_1(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
