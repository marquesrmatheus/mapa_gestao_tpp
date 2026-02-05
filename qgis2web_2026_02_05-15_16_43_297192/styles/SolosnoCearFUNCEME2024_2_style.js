var size = 0;
var placement = 'point';
function categories_SolosnoCearFUNCEME2024_2(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {default:
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(204,190,247,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Vila':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,0,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Corpos d\'água':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,138,255,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Dunas':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,255,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Carcinicultura':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(140,204,202,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Área de Preservação Ambiental':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(163,255,115,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Salinas':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,255,188,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Afloramento de rocha':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(230,152,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Mineração':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0,0,0,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.988}),fill: new ol.style.Fill({color: 'rgba(179,90,42,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Vila/Povo*':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,0,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Povoado':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,0,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Urbano':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,0,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Cidade':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,0,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Fortaleza':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,0,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Acinzentado distrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(181,108,49,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Acinzentado eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(219,200,175,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Amarelos distróficos':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(247,195,121,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Amarelos eutróficos':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(245,164,59,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Vermelho Amarelo distrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(191,138,109,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Vermelho Amarelo eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(247,153,106,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Vermelho Ta Alumínico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(250,130,60,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Vermelho distrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(199,149,74,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Argissolo Vermelho eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(209,171,125,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Cambissolo Háplico Carbonático':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(205,55,222,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Cambissolos Háplicos Ta Eutróficos':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,85,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Cambissolos Háplicos Tb Distróficos':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(201,108,204,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Cambissolos Háplicos Tb Eutróficos':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(246,178,247,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Gleissolo':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(38,115,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Gleissolo Sálico sódico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(38,115,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Latossolo Acinzentado Distrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(245,97,83,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Latossolo Amarelo distrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(76,230,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Latossolo Vermelho distrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(178,93,110,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Latossolo Vermelho-Amarelo distrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(184,48,68,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Luvissolo Háplico Órtico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(59,128,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Luvissolo Crômico Pálico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(230,230,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Luvissolo Crômico Órtico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(178,178,178,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Flúvico Sódico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(235,82,108,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Flúvico Ta eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,255,197,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Flúvico Tb Eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,168,132,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Flúvico psamítico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(178,112,114,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Litólico distrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(181,129,101,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Litólico eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(232,205,183,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Quartzarênico Hidromórfico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(190,210,255,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Quartzarênico Órtico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,255,115,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Regolítico eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(222,124,129,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Neossolo Regolítico psamítico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(192,222,129,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Nitossolo Vermelho eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(217,128,160,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Planossolo Háplico eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(135,188,204,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Planossolo Háplico sálico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(50,124,194,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Planossolo Nátrico sálico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(58,182,240,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Planossolo Nátrico órtico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(47,148,173,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Plintossolo Argilúvico Eutrófico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(170,92,184,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Vertissolo Ebânico sódico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(178,178,178,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Vertissolo Ebânico órtico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(197,0,255,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Vertissolo Háplico Carbonático':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(230,230,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Vertissolo Háplico Órtico':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(230,230,0,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_SolosnoCearFUNCEME2024_2 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("Classe");
    var labelFont = "13.0px \'Arial\', sans-serif";
    var labelFill = "#fff5f0";
    var bufferColor = "#000000";
    var bufferWidth = 3.0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if (feature.get("Classe") !== null) {
        labelText = String(feature.get("Classe"));
    }
    
    var style = categories_SolosnoCearFUNCEME2024_2(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
