var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BatimetriaCPRM2014_1 = new ol.format.GeoJSON();
var features_BatimetriaCPRM2014_1 = format_BatimetriaCPRM2014_1.readFeatures(json_BatimetriaCPRM2014_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatimetriaCPRM2014_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatimetriaCPRM2014_1.addFeatures(features_BatimetriaCPRM2014_1);
var lyr_BatimetriaCPRM2014_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatimetriaCPRM2014_1, 
                style: style_BatimetriaCPRM2014_1,
                popuplayertitle: 'Batimetria (CPRM, 2014)',
                interactive: true,
    title: 'Batimetria (CPRM, 2014)<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_0.png" /> 0-25<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_1.png" /> 25-50<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_2.png" /> 50-75<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_3.png" /> 75-100<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_4.png" /> 100-200<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_5.png" /> 200-300<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_6.png" /> 300-400<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_7.png" /> 400-500<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_8.png" /> 500-600<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_9.png" /> 600-700<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_10.png" /> 700-800<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_11.png" /> 800-900<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_12.png" /> 900-1000<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_13.png" /> 1000-1100<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_14.png" /> 1100-1200<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_15.png" /> 1200-1300<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_16.png" /> 1300-1400<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_17.png" /> 1400-1500<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_18.png" /> 1500-1600<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_19.png" /> 1600-1700<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_20.png" /> 1700-1800<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_21.png" /> 1800-1900<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_22.png" /> 1900-2000<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_23.png" /> 2000-2250<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_24.png" /> 2250-2500<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_25.png" /> 2500-2750<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_26.png" /> 2750-3000<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_27.png" /> 3000-3250<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_28.png" /> 3250-3500<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_29.png" /> 3500-3750<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_30.png" /> 3750-4000<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_31.png" /> 4000-4250<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_32.png" /> 4250-4500<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_33.png" /> 4500-4750<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_34.png" /> 4750-5000<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_35.png" /> 5000-5250<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_36.png" /> 5250-5500<br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_37.png" /> <all other values><br />\
    <img src="styles/legend/BatimetriaCPRM2014_1_38.png" /> 1400-1500<br />' });
var format_SolosnoCearFUNCEME2024_2 = new ol.format.GeoJSON();
var features_SolosnoCearFUNCEME2024_2 = format_SolosnoCearFUNCEME2024_2.readFeatures(json_SolosnoCearFUNCEME2024_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SolosnoCearFUNCEME2024_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SolosnoCearFUNCEME2024_2.addFeatures(features_SolosnoCearFUNCEME2024_2);
var lyr_SolosnoCearFUNCEME2024_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SolosnoCearFUNCEME2024_2, 
                style: style_SolosnoCearFUNCEME2024_2,
                popuplayertitle: 'Solos no Ceará (FUNCEME, 2024)',
                interactive: true,
    title: 'Solos no Ceará (FUNCEME, 2024)<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_0.png" /> <all other values><br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_1.png" /> Vila<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_2.png" /> Corpos d\'água<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_3.png" /> Dunas<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_4.png" /> Carcinicultura<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_5.png" /> Área de Preservação Ambiental<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_6.png" /> Salinas<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_7.png" /> Afloramento de rocha<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_8.png" /> Mineração<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_9.png" /> Vila/Povo*<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_10.png" /> Povoado<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_11.png" /> Urbano<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_12.png" /> Cidade<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_13.png" /> Fortaleza<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_14.png" /> Argissolo Acinzentado distrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_15.png" /> Argissolo Acinzentado eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_16.png" /> Argissolo Amarelos distróficos<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_17.png" /> Argissolo Amarelos eutróficos<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_18.png" /> Argissolo Vermelho Amarelo distrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_19.png" /> Argissolo Vermelho Amarelo eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_20.png" /> Argissolo Vermelho Ta Alumínico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_21.png" /> Argissolo Vermelho distrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_22.png" /> Argissolo Vermelho eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_23.png" /> Cambissolo Háplico Carbonático<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_24.png" /> Cambissolos Háplicos Ta Eutróficos<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_25.png" /> Cambissolos Háplicos Tb Distróficos<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_26.png" /> Cambissolos Háplicos Tb Eutróficos<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_27.png" /> Gleissolo<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_28.png" /> Gleissolo Sálico sódico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_29.png" /> Latossolo Acinzentado Distrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_30.png" /> Latossolo Amarelo distrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_31.png" /> Latossolo Vermelho distrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_32.png" /> Latossolo Vermelho-Amarelo distrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_33.png" /> Luvissolo Háplico Órtico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_34.png" /> Luvissolo Crômico Pálico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_35.png" /> Luvissolo Crômico Órtico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_36.png" /> Neossolo Flúvico Sódico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_37.png" /> Neossolo Flúvico Ta eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_38.png" /> Neossolo Flúvico Tb Eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_39.png" /> Neossolo Flúvico psamítico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_40.png" /> Neossolo Litólico distrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_41.png" /> Neossolo Litólico eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_42.png" /> Neossolo Quartzarênico Hidromórfico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_43.png" /> Neossolo Quartzarênico Órtico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_44.png" /> Neossolo Regolítico eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_45.png" /> Neossolo Regolítico psamítico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_46.png" /> Nitossolo Vermelho eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_47.png" /> Planossolo Háplico eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_48.png" /> Planossolo Háplico sálico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_49.png" /> Planossolo Nátrico sálico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_50.png" /> Planossolo Nátrico órtico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_51.png" /> Plintossolo Argilúvico Eutrófico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_52.png" /> Vertissolo Ebânico sódico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_53.png" /> Vertissolo Ebânico órtico<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_54.png" /> Vertissolo Háplico Carbonático<br />\
    <img src="styles/legend/SolosnoCearFUNCEME2024_2_55.png" /> Vertissolo Háplico Órtico<br />' });
var format_FitoecologiaFUNCEME2015_3 = new ol.format.GeoJSON();
var features_FitoecologiaFUNCEME2015_3 = format_FitoecologiaFUNCEME2015_3.readFeatures(json_FitoecologiaFUNCEME2015_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FitoecologiaFUNCEME2015_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FitoecologiaFUNCEME2015_3.addFeatures(features_FitoecologiaFUNCEME2015_3);
var lyr_FitoecologiaFUNCEME2015_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FitoecologiaFUNCEME2015_3, 
                style: style_FitoecologiaFUNCEME2015_3,
                popuplayertitle: 'Fitoecologia (FUNCEME, 2015)',
                interactive: true,
    title: 'Fitoecologia (FUNCEME, 2015)<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_0.png" /> Água<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_1.png" /> Capital<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_2.png" /> Complexo Vegetacional da Zona Litorânea<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_3.png" /> Bosques de manguezais<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_4.png" /> Cerrado costeiro<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_5.png" /> Carrasco<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_6.png" /> Mata ciliar com carnaúba<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_7.png" /> Caatinga Arbustiva Aberta<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_8.png" /> Caatinga Arbustiva Densa<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_9.png" /> Floresta Caducifólia Espinhosa (Caatinga Arbórea)<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_10.png" /> Floresta Subcaducifólia Tropical Pluvial (Mata Seca)<br />\
    <img src="styles/legend/FitoecologiaFUNCEME2015_3_11.png" /> Floresta Subperenifólia Tropical Pluvio-Nebular (Mata Úmidas<br />' });
var format_PotencialidadeHidrogeolgicaCPRM2014_4 = new ol.format.GeoJSON();
var features_PotencialidadeHidrogeolgicaCPRM2014_4 = format_PotencialidadeHidrogeolgicaCPRM2014_4.readFeatures(json_PotencialidadeHidrogeolgicaCPRM2014_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotencialidadeHidrogeolgicaCPRM2014_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotencialidadeHidrogeolgicaCPRM2014_4.addFeatures(features_PotencialidadeHidrogeolgicaCPRM2014_4);
var lyr_PotencialidadeHidrogeolgicaCPRM2014_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotencialidadeHidrogeolgicaCPRM2014_4, 
                style: style_PotencialidadeHidrogeolgicaCPRM2014_4,
                popuplayertitle: 'Potencialidade Hidrogeológica (CPRM, 2014)',
                interactive: true,
    title: 'Potencialidade Hidrogeológica (CPRM, 2014)<br />\
    <img src="styles/legend/PotencialidadeHidrogeolgicaCPRM2014_4_0.png" /> Aquiferos porosos muito produtivos<br />\
    <img src="styles/legend/PotencialidadeHidrogeolgicaCPRM2014_4_1.png" /> Aquiferos porosos moderadamente produtivos<br />\
    <img src="styles/legend/PotencialidadeHidrogeolgicaCPRM2014_4_2.png" /> Aquiferos porosos pouco produtivos<br />\
    <img src="styles/legend/PotencialidadeHidrogeolgicaCPRM2014_4_3.png" /> Aquiferos porosos muito pouco produtivos<br />\
    <img src="styles/legend/PotencialidadeHidrogeolgicaCPRM2014_4_4.png" /> Aquiferos porosos-fissurais muito pouco produtivos<br />\
    <img src="styles/legend/PotencialidadeHidrogeolgicaCPRM2014_4_5.png" /> Aquiferos fissurais muito produtivos<br />\
    <img src="styles/legend/PotencialidadeHidrogeolgicaCPRM2014_4_6.png" /> Aquiferos fissurais muito pouco produtivos<br />\
    <img src="styles/legend/PotencialidadeHidrogeolgicaCPRM2014_4_7.png" /> <br />' });
var format_GeomorfologiaCPRM2014_5 = new ol.format.GeoJSON();
var features_GeomorfologiaCPRM2014_5 = format_GeomorfologiaCPRM2014_5.readFeatures(json_GeomorfologiaCPRM2014_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeomorfologiaCPRM2014_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeomorfologiaCPRM2014_5.addFeatures(features_GeomorfologiaCPRM2014_5);
var lyr_GeomorfologiaCPRM2014_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeomorfologiaCPRM2014_5, 
                style: style_GeomorfologiaCPRM2014_5,
                popuplayertitle: 'Geomorfologia (CPRM, 2014)',
                interactive: true,
    title: 'Geomorfologia (CPRM, 2014)<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_0.png" /> Baixos Platôs<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_1.png" /> Campos de dunas<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_2.png" /> Chapadas e platôs<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_3.png" /> Degraus estruturais e rebordos erosivos<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_4.png" /> Domínio de colinas amplas e suaves<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_5.png" /> Domínio de colinas dissecadas e morros baixos<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_6.png" /> Domínio de morros e de serras baixas<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_7.png" /> Domínio montanhoso<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_8.png" /> Escarpas serranas<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_9.png" /> Inselbergs<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_10.png" /> Planaltos<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_11.png" /> Planícies costeiras<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_12.png" /> Planícies fluviais ou flúvio-lacustres<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_13.png" /> Planícies flúvio-marinhas<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_14.png" /> Superfícies aplainadas conservadas<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_15.png" /> Superfícies aplainadas degradadas<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_16.png" /> Tabuleiros<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_17.png" /> Tabuleiros dissecados<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_18.png" /> Vales encaixados<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_19.png" /> Vertentes recobertas por depósitos de encosta<br />\
    <img src="styles/legend/GeomorfologiaCPRM2014_5_20.png" /> <br />' });
var format_TiposclimticosFUNCEME2020_6 = new ol.format.GeoJSON();
var features_TiposclimticosFUNCEME2020_6 = format_TiposclimticosFUNCEME2020_6.readFeatures(json_TiposclimticosFUNCEME2020_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TiposclimticosFUNCEME2020_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TiposclimticosFUNCEME2020_6.addFeatures(features_TiposclimticosFUNCEME2020_6);
var lyr_TiposclimticosFUNCEME2020_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TiposclimticosFUNCEME2020_6, 
                style: style_TiposclimticosFUNCEME2020_6,
                popuplayertitle: 'Tipos climáticos (FUNCEME, 2020)',
                interactive: true,
    title: 'Tipos climáticos (FUNCEME, 2020)<br />\
    <img src="styles/legend/TiposclimticosFUNCEME2020_6_0.png" /> Tropical Quente Semi-Árido<br />\
    <img src="styles/legend/TiposclimticosFUNCEME2020_6_1.png" /> Tropical Quente Semi-Árido Brando<br />\
    <img src="styles/legend/TiposclimticosFUNCEME2020_6_2.png" /> Tropical Quente Subúmido<br />\
    <img src="styles/legend/TiposclimticosFUNCEME2020_6_3.png" /> Tropical Quente Úmido<br />\
    <img src="styles/legend/TiposclimticosFUNCEME2020_6_4.png" /> Tropical Subquente Úmido<br />' });
var format_LitologiaCPRM2020_7 = new ol.format.GeoJSON();
var features_LitologiaCPRM2020_7 = format_LitologiaCPRM2020_7.readFeatures(json_LitologiaCPRM2020_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LitologiaCPRM2020_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LitologiaCPRM2020_7.addFeatures(features_LitologiaCPRM2020_7);
var lyr_LitologiaCPRM2020_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LitologiaCPRM2020_7, 
                style: style_LitologiaCPRM2020_7,
                popuplayertitle: 'Litologia (CPRM, 2020)',
                interactive: true,
    title: 'Litologia (CPRM, 2020)<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_0.png" /> A24g<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_1.png" /> A4cz<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_2.png" /> A4czbif<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_3.png" /> C_cortado_1_gamma_a<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_4.png" /> C_cortado_1_gamma_m<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_5.png" /> C_cortado_1_gamma_m1<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_6.png" /> C_cortado_1_gamma_m2<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_7.png" /> C_cortado_1_gamma_m3<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_8.png" /> C_cortado_1_gamma_sp<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_9.png" /> C_cortado_1_gamma_t<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_10.png" /> C_cortado_1m<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_11.png" /> C_cortado_Oja<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_12.png" /> C_cortado_Orjat<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_13.png" /> C_cortado_Orjco<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_14.png" /> C_cortado_Orjm<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_15.png" /> C_cortado_Osb<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_16.png" /> C_cortado_Osf<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_17.png" /> C_cortado_Osm<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_18.png" /> C_cortado_alfa_jp<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_19.png" /> C_cortado_beta_jp<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_20.png" /> C_cortado_i<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_21.png" /> C_cortado_jmp<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_22.png" /> C_cortado_jpc<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_23.png" /> E3_lambda_ms<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_24.png" /> ENb<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_25.png" /> ENfa<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_26.png" /> J1_beta_u<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_27.png" /> J1ib<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_28.png" /> J1sl<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_29.png" /> J3bs<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_30.png" /> J3m<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_31.png" /> K12a<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_32.png" /> K12e<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_33.png" /> K1aa<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_34.png" /> K1an<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_35.png" /> K1ba<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_36.png" /> K1ic<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_37.png" /> K1lc<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_38.png" /> K1mv<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_39.png" /> K1s<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_40.png" /> K1st<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_41.png" /> K2j<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_42.png" /> MPNPnb<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_43.png" /> MPNPnc<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_44.png" /> MPNPncmb<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_45.png" /> MPNPncmcd<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_46.png" /> MPNPncmch<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_47.png" /> MPNPncmub<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_48.png" /> N2Q1c<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_49.png" /> N2m<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_50.png" /> NP1la<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_51.png" /> NP2caz<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_52.png" /> NP2ci<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_53.png" /> NP2cica<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_54.png" /> NP2ciq<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_55.png" /> NP2cit<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_56.png" /> NP2mac<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_57.png" /> NP2mag<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_58.png" /> NP2masj<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_59.png" /> NP2mast<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_60.png" /> NP2mastq<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_61.png" /> NP2uc<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_62.png" /> NP2uco<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_63.png" /> NP2uf<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_64.png" /> NP2ut<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_65.png" /> NP3_delta_2s<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_66.png" /> NP3_delta_2s1<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_67.png" /> NP3_delta_2s2<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_68.png" /> NP3_delta_2tudi<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_69.png" /> NP3_delta_tsd<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_70.png" /> NP3_gamma_1b<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_71.png" /> NP3_gamma_1bm<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_72.png" /> NP3_gamma_1bn<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_73.png" /> NP3_gamma_2c<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_74.png" /> NP3_gamma_2it<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_75.png" /> NP3_gamma_2it19<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_76.png" /> NP3_gamma_2it3<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_77.png" /> NP3_gamma_2it65<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_78.png" /> NP3_gamma_2it66<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_79.png" /> NP3_gamma_2it67<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_80.png" /> NP3_gamma_2it68<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_81.png" /> NP3_gamma_2tu1<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_82.png" /> NP3_gamma_2tu2<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_83.png" /> NP3_gamma_2tu3<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_84.png" /> NP3_gamma_2tu4<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_85.png" /> NP3_gamma_2tug<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_86.png" /> NP3_gamma_3amt<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_87.png" /> NP3_gamma_3bj<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_88.png" /> NP3_gamma_3gb<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_89.png" /> NP3_gamma_3gu<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_90.png" /> NP3_gamma_3lp<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_91.png" /> NP3_gamma_3ls<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_92.png" /> NP3_gamma_3mc<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_93.png" /> NP3_gamma_3pq<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_94.png" /> NP3_gamma_3t<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_95.png" /> NP3_gamma_i<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_96.png" /> NP3_gamma_tsq<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_97.png" /> NP3_gamma_tst<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_98.png" /> NP3_lambda_2ct<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_99.png" /> NP3j<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_100.png" /> NP3lm<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_101.png" /> NP3lmfl<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_102.png" /> NP3lmq<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_103.png" /> NP3mt<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_104.png" /> NP3st<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_105.png" /> O2_gamma_t<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_106.png" /> PP12g<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_107.png" /> PP12gg<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_108.png" /> PP1ara<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_109.png" /> PP2_beta_al<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_110.png" /> PP2_delta_mu_al<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_111.png" /> PP2_gamma_ban<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_112.png" /> PP2_gamma_bvi<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_113.png" /> PP2_gamma_cai<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_114.png" /> PP2_gamma_cip<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_115.png" /> PP2_gamma_ip<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_116.png" /> PP2_gamma_ma<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_117.png" /> PP2_gamma_mir<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_118.png" /> PP2_gamma_spa<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_119.png" /> PP2aco<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_120.png" /> PP2al<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_121.png" /> PP2alms<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_122.png" /> PP2almva<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_123.png" /> PP2cai<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_124.png" /> PP2cncar<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_125.png" /> PP2cno<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_126.png" /> PP2cnp<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_127.png" /> PP2cnpq<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_128.png" /> PP2gn<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_129.png" /> PP2j<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_130.png" /> PP2jo<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_131.png" /> PP2jp<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_132.png" /> PP2pc<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_133.png" /> PP2trp<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_134.png" /> PP2trpu<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_135.png" /> PP2trs<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_136.png" /> PP4_gamma_s<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_137.png" /> PP4oca<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_138.png" /> PP4os<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_139.png" /> PP4osq<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_140.png" /> PP4s<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_141.png" /> PP4sj<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_142.png" /> PP_gamma_c<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_143.png" /> Q2a<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_144.png" /> Q2el<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_145.png" /> Q2tl<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_146.png" /> Sm<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_147.png" /> Ssgi<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_148.png" /> Ssgj<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_149.png" /> Ssgt<br />\
    <img src="styles/legend/LitologiaCPRM2020_7_150.png" /> <all other values><br />' });
var format_PoosSIAGASCPRM2014_8 = new ol.format.GeoJSON();
var features_PoosSIAGASCPRM2014_8 = format_PoosSIAGASCPRM2014_8.readFeatures(json_PoosSIAGASCPRM2014_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoosSIAGASCPRM2014_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoosSIAGASCPRM2014_8.addFeatures(features_PoosSIAGASCPRM2014_8);
var lyr_PoosSIAGASCPRM2014_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoosSIAGASCPRM2014_8, 
                style: style_PoosSIAGASCPRM2014_8,
                popuplayertitle: 'Poços SIAGAS (CPRM, 2014)',
                interactive: true,
                title: '<img src="styles/legend/PoosSIAGASCPRM2014_8.png" /> Poços SIAGAS (CPRM, 2014)'
            });
var format_PontosdeamostragemdeRudoAmbiental_9 = new ol.format.GeoJSON();
var features_PontosdeamostragemdeRudoAmbiental_9 = format_PontosdeamostragemdeRudoAmbiental_9.readFeatures(json_PontosdeamostragemdeRudoAmbiental_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PontosdeamostragemdeRudoAmbiental_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PontosdeamostragemdeRudoAmbiental_9.addFeatures(features_PontosdeamostragemdeRudoAmbiental_9);
var lyr_PontosdeamostragemdeRudoAmbiental_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PontosdeamostragemdeRudoAmbiental_9, 
                style: style_PontosdeamostragemdeRudoAmbiental_9,
                popuplayertitle: 'Pontos de amostragem de Ruído Ambiental',
                interactive: true,
                title: '<img src="styles/legend/PontosdeamostragemdeRudoAmbiental_9.png" /> Pontos de amostragem de Ruído Ambiental'
            });
var format_PontosdemonitoramentoQAR_10 = new ol.format.GeoJSON();
var features_PontosdemonitoramentoQAR_10 = format_PontosdemonitoramentoQAR_10.readFeatures(json_PontosdemonitoramentoQAR_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PontosdemonitoramentoQAR_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PontosdemonitoramentoQAR_10.addFeatures(features_PontosdemonitoramentoQAR_10);
var lyr_PontosdemonitoramentoQAR_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PontosdemonitoramentoQAR_10, 
                style: style_PontosdemonitoramentoQAR_10,
                popuplayertitle: 'Pontos de monitoramento - QAR',
                interactive: true,
                title: '<img src="styles/legend/PontosdemonitoramentoQAR_10.png" /> Pontos de monitoramento - QAR'
            });
var format_Pontosdebiotaaquticamartima_11 = new ol.format.GeoJSON();
var features_Pontosdebiotaaquticamartima_11 = format_Pontosdebiotaaquticamartima_11.readFeatures(json_Pontosdebiotaaquticamartima_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pontosdebiotaaquticamartima_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pontosdebiotaaquticamartima_11.addFeatures(features_Pontosdebiotaaquticamartima_11);
var lyr_Pontosdebiotaaquticamartima_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pontosdebiotaaquticamartima_11, 
                style: style_Pontosdebiotaaquticamartima_11,
                popuplayertitle: 'Pontos de biota aquática marítima',
                interactive: true,
                title: '<img src="styles/legend/Pontosdebiotaaquticamartima_11.png" /> Pontos de biota aquática marítima'
            });
var format_BentosdepraiaInfaunaeEpifauna_12 = new ol.format.GeoJSON();
var features_BentosdepraiaInfaunaeEpifauna_12 = format_BentosdepraiaInfaunaeEpifauna_12.readFeatures(json_BentosdepraiaInfaunaeEpifauna_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BentosdepraiaInfaunaeEpifauna_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BentosdepraiaInfaunaeEpifauna_12.addFeatures(features_BentosdepraiaInfaunaeEpifauna_12);
var lyr_BentosdepraiaInfaunaeEpifauna_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BentosdepraiaInfaunaeEpifauna_12, 
                style: style_BentosdepraiaInfaunaeEpifauna_12,
                popuplayertitle: 'Bentos de praia (Infauna e Epifauna)',
                interactive: true,
                title: '<img src="styles/legend/BentosdepraiaInfaunaeEpifauna_12.png" /> Bentos de praia (Infauna e Epifauna)'
            });
var format_Bentosdefundomarinho_13 = new ol.format.GeoJSON();
var features_Bentosdefundomarinho_13 = format_Bentosdefundomarinho_13.readFeatures(json_Bentosdefundomarinho_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bentosdefundomarinho_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bentosdefundomarinho_13.addFeatures(features_Bentosdefundomarinho_13);
var lyr_Bentosdefundomarinho_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bentosdefundomarinho_13, 
                style: style_Bentosdefundomarinho_13,
                popuplayertitle: 'Bentos de fundo marinho',
                interactive: true,
                title: '<img src="styles/legend/Bentosdefundomarinho_13.png" /> Bentos de fundo marinho'
            });
var format_Monitoramentoderudossubaquticos_14 = new ol.format.GeoJSON();
var features_Monitoramentoderudossubaquticos_14 = format_Monitoramentoderudossubaquticos_14.readFeatures(json_Monitoramentoderudossubaquticos_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Monitoramentoderudossubaquticos_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Monitoramentoderudossubaquticos_14.addFeatures(features_Monitoramentoderudossubaquticos_14);
var lyr_Monitoramentoderudossubaquticos_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Monitoramentoderudossubaquticos_14, 
                style: style_Monitoramentoderudossubaquticos_14,
                popuplayertitle: 'Monitoramento de ruídos subaquáticos',
                interactive: true,
                title: '<img src="styles/legend/Monitoramentoderudossubaquticos_14.png" /> Monitoramento de ruídos subaquáticos'
            });
var format_Monitoramentodeplacasderecrutamento_15 = new ol.format.GeoJSON();
var features_Monitoramentodeplacasderecrutamento_15 = format_Monitoramentodeplacasderecrutamento_15.readFeatures(json_Monitoramentodeplacasderecrutamento_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Monitoramentodeplacasderecrutamento_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Monitoramentodeplacasderecrutamento_15.addFeatures(features_Monitoramentodeplacasderecrutamento_15);
var lyr_Monitoramentodeplacasderecrutamento_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Monitoramentodeplacasderecrutamento_15, 
                style: style_Monitoramentodeplacasderecrutamento_15,
                popuplayertitle: 'Monitoramento de placas de recrutamento',
                interactive: true,
                title: '<img src="styles/legend/Monitoramentodeplacasderecrutamento_15.png" /> Monitoramento de placas de recrutamento'
            });
var format_MonitoramentodaIctiofaunaMarinha_16 = new ol.format.GeoJSON();
var features_MonitoramentodaIctiofaunaMarinha_16 = format_MonitoramentodaIctiofaunaMarinha_16.readFeatures(json_MonitoramentodaIctiofaunaMarinha_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MonitoramentodaIctiofaunaMarinha_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MonitoramentodaIctiofaunaMarinha_16.addFeatures(features_MonitoramentodaIctiofaunaMarinha_16);
var lyr_MonitoramentodaIctiofaunaMarinha_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MonitoramentodaIctiofaunaMarinha_16, 
                style: style_MonitoramentodaIctiofaunaMarinha_16,
                popuplayertitle: 'Monitoramento da Ictiofauna Marinha',
                interactive: true,
                title: '<img src="styles/legend/MonitoramentodaIctiofaunaMarinha_16.png" /> Monitoramento da Ictiofauna Marinha'
            });
var format_Trajetodomonitoramentodebiotaporterra_17 = new ol.format.GeoJSON();
var features_Trajetodomonitoramentodebiotaporterra_17 = format_Trajetodomonitoramentodebiotaporterra_17.readFeatures(json_Trajetodomonitoramentodebiotaporterra_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trajetodomonitoramentodebiotaporterra_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trajetodomonitoramentodebiotaporterra_17.addFeatures(features_Trajetodomonitoramentodebiotaporterra_17);
var lyr_Trajetodomonitoramentodebiotaporterra_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Trajetodomonitoramentodebiotaporterra_17, 
                style: style_Trajetodomonitoramentodebiotaporterra_17,
                popuplayertitle: 'Trajeto do monitoramento de biota - por terra',
                interactive: true,
                title: '<img src="styles/legend/Trajetodomonitoramentodebiotaporterra_17.png" /> Trajeto do monitoramento de biota - por terra'
            });
var format_Registrosdebiotaencalhadade2014a2025porterra_18 = new ol.format.GeoJSON();
var features_Registrosdebiotaencalhadade2014a2025porterra_18 = format_Registrosdebiotaencalhadade2014a2025porterra_18.readFeatures(json_Registrosdebiotaencalhadade2014a2025porterra_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Registrosdebiotaencalhadade2014a2025porterra_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Registrosdebiotaencalhadade2014a2025porterra_18.addFeatures(features_Registrosdebiotaencalhadade2014a2025porterra_18);
var lyr_Registrosdebiotaencalhadade2014a2025porterra_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Registrosdebiotaencalhadade2014a2025porterra_18, 
                style: style_Registrosdebiotaencalhadade2014a2025porterra_18,
                popuplayertitle: 'Registros de biota encalhada de 2014 a 2025 - por terra',
                interactive: true,
                title: '<img src="styles/legend/Registrosdebiotaencalhadade2014a2025porterra_18.png" /> Registros de biota encalhada de 2014 a 2025 - por terra'
            });
var format_MonitoramentodebiotaporterraPontoFixo_19 = new ol.format.GeoJSON();
var features_MonitoramentodebiotaporterraPontoFixo_19 = format_MonitoramentodebiotaporterraPontoFixo_19.readFeatures(json_MonitoramentodebiotaporterraPontoFixo_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MonitoramentodebiotaporterraPontoFixo_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MonitoramentodebiotaporterraPontoFixo_19.addFeatures(features_MonitoramentodebiotaporterraPontoFixo_19);
var lyr_MonitoramentodebiotaporterraPontoFixo_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MonitoramentodebiotaporterraPontoFixo_19, 
                style: style_MonitoramentodebiotaporterraPontoFixo_19,
                popuplayertitle: 'Monitoramento de biota - por terra - Ponto Fixo',
                interactive: true,
                title: '<img src="styles/legend/MonitoramentodebiotaporterraPontoFixo_19.png" /> Monitoramento de biota - por terra - Ponto Fixo'
            });
var format_LinhasdecostanoPecm20102025_20 = new ol.format.GeoJSON();
var features_LinhasdecostanoPecm20102025_20 = format_LinhasdecostanoPecm20102025_20.readFeatures(json_LinhasdecostanoPecm20102025_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LinhasdecostanoPecm20102025_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LinhasdecostanoPecm20102025_20.addFeatures(features_LinhasdecostanoPecm20102025_20);
var lyr_LinhasdecostanoPecm20102025_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LinhasdecostanoPecm20102025_20, 
                style: style_LinhasdecostanoPecm20102025_20,
                popuplayertitle: 'Linhas de costa no Pecém (2010 - 2025)',
                interactive: true,
    title: 'Linhas de costa no Pecém (2010 - 2025)<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_0.png" /> 27/06/2010<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_1.png" /> 20/11/2012<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_2.png" /> 01/12/2013<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_3.png" /> 21/06/2014<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_4.png" /> 29/11/2015<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_5.png" /> 05/09/2016<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_6.png" /> 08/07/2017<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_7.png" /> 09/09/2018<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_8.png" /> 06/06/2019<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_9.png" /> 24/08/2022<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_10.png" /> 14/11/2023<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_11.png" /> 09/02/2024<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_12.png" /> 06/08/2024<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_13.png" /> 14/02/2025<br />\
    <img src="styles/legend/LinhasdecostanoPecm20102025_20_14.png" /> 26/08/2025<br />' });
var format_Pontosamostraisdosperfismorfossedimentares_21 = new ol.format.GeoJSON();
var features_Pontosamostraisdosperfismorfossedimentares_21 = format_Pontosamostraisdosperfismorfossedimentares_21.readFeatures(json_Pontosamostraisdosperfismorfossedimentares_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pontosamostraisdosperfismorfossedimentares_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pontosamostraisdosperfismorfossedimentares_21.addFeatures(features_Pontosamostraisdosperfismorfossedimentares_21);
var lyr_Pontosamostraisdosperfismorfossedimentares_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pontosamostraisdosperfismorfossedimentares_21, 
                style: style_Pontosamostraisdosperfismorfossedimentares_21,
                popuplayertitle: 'Pontos amostrais dos perfis morfossedimentares',
                interactive: true,
                title: '<img src="styles/legend/Pontosamostraisdosperfismorfossedimentares_21.png" /> Pontos amostrais dos perfis morfossedimentares'
            });
var format_Pontosdecoletaembarcado_22 = new ol.format.GeoJSON();
var features_Pontosdecoletaembarcado_22 = format_Pontosdecoletaembarcado_22.readFeatures(json_Pontosdecoletaembarcado_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pontosdecoletaembarcado_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pontosdecoletaembarcado_22.addFeatures(features_Pontosdecoletaembarcado_22);
var lyr_Pontosdecoletaembarcado_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pontosdecoletaembarcado_22, 
                style: style_Pontosdecoletaembarcado_22,
                popuplayertitle: 'Pontos de coleta - embarcado',
                interactive: true,
                title: '<img src="styles/legend/Pontosdecoletaembarcado_22.png" /> Pontos de coleta - embarcado'
            });
var format_PontosdemonitoramentoHoriba_23 = new ol.format.GeoJSON();
var features_PontosdemonitoramentoHoriba_23 = format_PontosdemonitoramentoHoriba_23.readFeatures(json_PontosdemonitoramentoHoriba_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PontosdemonitoramentoHoriba_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PontosdemonitoramentoHoriba_23.addFeatures(features_PontosdemonitoramentoHoriba_23);
var lyr_PontosdemonitoramentoHoriba_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PontosdemonitoramentoHoriba_23, 
                style: style_PontosdemonitoramentoHoriba_23,
                popuplayertitle: 'Pontos de monitoramento - Horiba',
                interactive: true,
                title: '<img src="styles/legend/PontosdemonitoramentoHoriba_23.png" /> Pontos de monitoramento - Horiba'
            });
var format_reademelhorpontodepassagem_24 = new ol.format.GeoJSON();
var features_reademelhorpontodepassagem_24 = format_reademelhorpontodepassagem_24.readFeatures(json_reademelhorpontodepassagem_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reademelhorpontodepassagem_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reademelhorpontodepassagem_24.addFeatures(features_reademelhorpontodepassagem_24);
var lyr_reademelhorpontodepassagem_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reademelhorpontodepassagem_24, 
                style: style_reademelhorpontodepassagem_24,
                popuplayertitle: 'Área de melhor ponto de passagem',
                interactive: true,
                title: '<img src="styles/legend/reademelhorpontodepassagem_24.png" /> Área de melhor ponto de passagem'
            });
var format_Estruturasoffshore_25 = new ol.format.GeoJSON();
var features_Estruturasoffshore_25 = format_Estruturasoffshore_25.readFeatures(json_Estruturasoffshore_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Estruturasoffshore_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Estruturasoffshore_25.addFeatures(features_Estruturasoffshore_25);
var lyr_Estruturasoffshore_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Estruturasoffshore_25, 
                style: style_Estruturasoffshore_25,
                popuplayertitle: 'Estruturas off shore',
                interactive: true,
    title: 'Estruturas off shore<br />\
    <img src="styles/legend/Estruturasoffshore_25_0.png" /> Píer I<br />\
    <img src="styles/legend/Estruturasoffshore_25_1.png" /> Píer II<br />\
    <img src="styles/legend/Estruturasoffshore_25_2.png" /> Ponte 1<br />\
    <img src="styles/legend/Estruturasoffshore_25_3.png" /> Ponte 2<br />\
    <img src="styles/legend/Estruturasoffshore_25_4.png" /> Quebra-mar do TMUT<br />\
    <img src="styles/legend/Estruturasoffshore_25_5.png" /> Terminal de Múltiplo Uso - TMUT<br />' });
var format_reaPorturia_26 = new ol.format.GeoJSON();
var features_reaPorturia_26 = format_reaPorturia_26.readFeatures(json_reaPorturia_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reaPorturia_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reaPorturia_26.addFeatures(features_reaPorturia_26);
var lyr_reaPorturia_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reaPorturia_26, 
                style: style_reaPorturia_26,
                popuplayertitle: 'Área Portuária',
                interactive: true,
    title: 'Área Portuária<br />\
    <img src="styles/legend/reaPorturia_26_0.png" /> Área de Apoio<br />\
    <img src="styles/legend/reaPorturia_26_1.png" /> Armazém 1<br />\
    <img src="styles/legend/reaPorturia_26_2.png" /> Armazém 2<br />\
    <img src="styles/legend/reaPorturia_26_3.png" /> Bag\'s de Drenagem<br />\
    <img src="styles/legend/reaPorturia_26_4.png" /> Bloco Administrativo<br />\
    <img src="styles/legend/reaPorturia_26_5.png" /> Gate 1<br />\
    <img src="styles/legend/reaPorturia_26_6.png" /> Gate 2<br />\
    <img src="styles/legend/reaPorturia_26_7.png" /> Geração de Energia<br />\
    <img src="styles/legend/reaPorturia_26_8.png" /> Pátio<br />\
    <img src="styles/legend/reaPorturia_26_9.png" /> Patio de Armazenagem  Descoberto<br />\
    <img src="styles/legend/reaPorturia_26_10.png" /> Pátio de Cargas IMO<br />\
    <img src="styles/legend/reaPorturia_26_11.png" /> Tanque de Contenção<br />\
    <img src="styles/legend/reaPorturia_26_12.png" /> Área de Apoio (antigas Oficinas)<br />\
    <img src="styles/legend/reaPorturia_26_13.png" /> Área das Oficinas<br />\
    <img src="styles/legend/reaPorturia_26_14.png" /> Pátio Ampliado<br />' });
var format_LimitesmunicipaisIPECE2019_27 = new ol.format.GeoJSON();
var features_LimitesmunicipaisIPECE2019_27 = format_LimitesmunicipaisIPECE2019_27.readFeatures(json_LimitesmunicipaisIPECE2019_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimitesmunicipaisIPECE2019_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitesmunicipaisIPECE2019_27.addFeatures(features_LimitesmunicipaisIPECE2019_27);
var lyr_LimitesmunicipaisIPECE2019_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitesmunicipaisIPECE2019_27, 
                style: style_LimitesmunicipaisIPECE2019_27,
                popuplayertitle: 'Limites municipais - (IPECE, 2019)',
                interactive: true,
                title: '<img src="styles/legend/LimitesmunicipaisIPECE2019_27.png" /> Limites municipais - (IPECE, 2019)'
            });
var format_readoCIPPDecreto2017_28 = new ol.format.GeoJSON();
var features_readoCIPPDecreto2017_28 = format_readoCIPPDecreto2017_28.readFeatures(json_readoCIPPDecreto2017_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_readoCIPPDecreto2017_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_readoCIPPDecreto2017_28.addFeatures(features_readoCIPPDecreto2017_28);
var lyr_readoCIPPDecreto2017_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_readoCIPPDecreto2017_28, 
                style: style_readoCIPPDecreto2017_28,
                popuplayertitle: 'Área do CIPP - Decreto (2017)',
                interactive: false,
                title: '<img src="styles/legend/readoCIPPDecreto2017_28.png" /> Área do CIPP - Decreto (2017)'
            });
var format_UCEstaoEcolgicadoPecmDecreto308952012_29 = new ol.format.GeoJSON();
var features_UCEstaoEcolgicadoPecmDecreto308952012_29 = format_UCEstaoEcolgicadoPecmDecreto308952012_29.readFeatures(json_UCEstaoEcolgicadoPecmDecreto308952012_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UCEstaoEcolgicadoPecmDecreto308952012_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UCEstaoEcolgicadoPecmDecreto308952012_29.addFeatures(features_UCEstaoEcolgicadoPecmDecreto308952012_29);
var lyr_UCEstaoEcolgicadoPecmDecreto308952012_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UCEstaoEcolgicadoPecmDecreto308952012_29, 
                style: style_UCEstaoEcolgicadoPecmDecreto308952012_29,
                popuplayertitle: 'UC - Estação Ecológica do Pecém (Decreto 30.895/2012)',
                interactive: true,
                title: '<img src="styles/legend/UCEstaoEcolgicadoPecmDecreto308952012_29.png" /> UC - Estação Ecológica do Pecém (Decreto 30.895/2012)'
            });
var format_reasdePreservaoPermanenteFBDS2021_30 = new ol.format.GeoJSON();
var features_reasdePreservaoPermanenteFBDS2021_30 = format_reasdePreservaoPermanenteFBDS2021_30.readFeatures(json_reasdePreservaoPermanenteFBDS2021_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reasdePreservaoPermanenteFBDS2021_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reasdePreservaoPermanenteFBDS2021_30.addFeatures(features_reasdePreservaoPermanenteFBDS2021_30);
var lyr_reasdePreservaoPermanenteFBDS2021_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reasdePreservaoPermanenteFBDS2021_30, 
                style: style_reasdePreservaoPermanenteFBDS2021_30,
                popuplayertitle: 'Áreas de Preservação Permanente (FBDS, 2021)',
                interactive: false,
                title: '<img src="styles/legend/reasdePreservaoPermanenteFBDS2021_30.png" /> Áreas de Preservação Permanente (FBDS, 2021)'
            });
var format_MassasdguaFBDS2021_31 = new ol.format.GeoJSON();
var features_MassasdguaFBDS2021_31 = format_MassasdguaFBDS2021_31.readFeatures(json_MassasdguaFBDS2021_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MassasdguaFBDS2021_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MassasdguaFBDS2021_31.addFeatures(features_MassasdguaFBDS2021_31);
var lyr_MassasdguaFBDS2021_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MassasdguaFBDS2021_31, 
                style: style_MassasdguaFBDS2021_31,
                popuplayertitle: 'Massas d\'água (FBDS, 2021)',
                interactive: false,
                title: '<img src="styles/legend/MassasdguaFBDS2021_31.png" /> Massas d\'água (FBDS, 2021)'
            });
var format_RiosduplosFBDS2021_32 = new ol.format.GeoJSON();
var features_RiosduplosFBDS2021_32 = format_RiosduplosFBDS2021_32.readFeatures(json_RiosduplosFBDS2021_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RiosduplosFBDS2021_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RiosduplosFBDS2021_32.addFeatures(features_RiosduplosFBDS2021_32);
var lyr_RiosduplosFBDS2021_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RiosduplosFBDS2021_32, 
                style: style_RiosduplosFBDS2021_32,
                popuplayertitle: 'Rios duplos (FBDS, 2021)',
                interactive: false,
                title: '<img src="styles/legend/RiosduplosFBDS2021_32.png" /> Rios duplos (FBDS, 2021)'
            });
var format_RiossimplesFBDS2021_33 = new ol.format.GeoJSON();
var features_RiossimplesFBDS2021_33 = format_RiossimplesFBDS2021_33.readFeatures(json_RiossimplesFBDS2021_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RiossimplesFBDS2021_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RiossimplesFBDS2021_33.addFeatures(features_RiossimplesFBDS2021_33);
var lyr_RiossimplesFBDS2021_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RiossimplesFBDS2021_33, 
                style: style_RiossimplesFBDS2021_33,
                popuplayertitle: 'Rios simples (FBDS, 2021)',
                interactive: false,
                title: '<img src="styles/legend/RiossimplesFBDS2021_33.png" /> Rios simples (FBDS, 2021)'
            });
var format_RodoviasIPECE_34 = new ol.format.GeoJSON();
var features_RodoviasIPECE_34 = format_RodoviasIPECE_34.readFeatures(json_RodoviasIPECE_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RodoviasIPECE_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RodoviasIPECE_34.addFeatures(features_RodoviasIPECE_34);
var lyr_RodoviasIPECE_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RodoviasIPECE_34, 
                style: style_RodoviasIPECE_34,
                popuplayertitle: 'Rodovias (IPECE)',
                interactive: true,
                title: '<img src="styles/legend/RodoviasIPECE_34.png" /> Rodovias (IPECE)'
            });
var format_SedesmunicipaisIBGE2015_35 = new ol.format.GeoJSON();
var features_SedesmunicipaisIBGE2015_35 = format_SedesmunicipaisIBGE2015_35.readFeatures(json_SedesmunicipaisIBGE2015_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SedesmunicipaisIBGE2015_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SedesmunicipaisIBGE2015_35.addFeatures(features_SedesmunicipaisIBGE2015_35);
var lyr_SedesmunicipaisIBGE2015_35 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SedesmunicipaisIBGE2015_35, 
                style: style_SedesmunicipaisIBGE2015_35,
                popuplayertitle: 'Sedes municipais (IBGE, 2015)',
                interactive: true,
                title: '<img src="styles/legend/SedesmunicipaisIBGE2015_35.png" /> Sedes municipais (IBGE, 2015)'
            });
var group_Convenescartogrficas = new ol.layer.Group({
                                layers: [lyr_LimitesmunicipaisIPECE2019_27,lyr_readoCIPPDecreto2017_28,lyr_UCEstaoEcolgicadoPecmDecreto308952012_29,lyr_reasdePreservaoPermanenteFBDS2021_30,lyr_MassasdguaFBDS2021_31,lyr_RiosduplosFBDS2021_32,lyr_RiossimplesFBDS2021_33,lyr_RodoviasIPECE_34,lyr_SedesmunicipaisIBGE2015_35,],
                                fold: 'close',
                                title: 'Convenções cartográficas'});
var group_reasadministrativas = new ol.layer.Group({
                                layers: [lyr_reademelhorpontodepassagem_24,lyr_Estruturasoffshore_25,lyr_reaPorturia_26,],
                                fold: 'close',
                                title: 'Áreas administrativas'});
var group_ProgramadeMonitoramentodaQualidadedaguaedoSedimento = new ol.layer.Group({
                                layers: [lyr_Pontosdecoletaembarcado_22,lyr_PontosdemonitoramentoHoriba_23,],
                                fold: 'close',
                                title: 'Programa de Monitoramento da Qualidade da Água e do Sedimento'});
var group_ProgramadeMonitoramentodaDinmicaSedimentar = new ol.layer.Group({
                                layers: [lyr_LinhasdecostanoPecm20102025_20,lyr_Pontosamostraisdosperfismorfossedimentares_21,],
                                fold: 'close',
                                title: 'Programa de Monitoramento da Dinâmica Sedimentar'});
var group_ProgramadeMonitoramentodaBiotaAquticaIntegrado = new ol.layer.Group({
                                layers: [lyr_Pontosdebiotaaquticamartima_11,lyr_BentosdepraiaInfaunaeEpifauna_12,lyr_Bentosdefundomarinho_13,lyr_Monitoramentoderudossubaquticos_14,lyr_Monitoramentodeplacasderecrutamento_15,lyr_MonitoramentodaIctiofaunaMarinha_16,lyr_Trajetodomonitoramentodebiotaporterra_17,lyr_Registrosdebiotaencalhadade2014a2025porterra_18,lyr_MonitoramentodebiotaporterraPontoFixo_19,],
                                fold: 'close',
                                title: 'Programa de Monitoramento da Biota Aquática Integrado'});
var group_ProgramadeMonitoramentoeControledeEmissesAtmosfricas = new ol.layer.Group({
                                layers: [lyr_PontosdemonitoramentoQAR_10,],
                                fold: 'close',
                                title: 'Programa de Monitoramento e Controle de Emissões Atmosféricas'});
var group_ProgramadeMonitoramentodeRudoAmbiental = new ol.layer.Group({
                                layers: [lyr_PontosdeamostragemdeRudoAmbiental_9,],
                                fold: 'close',
                                title: 'Programa de Monitoramento de Ruído Ambiental'});
var group_Temasambientais = new ol.layer.Group({
                                layers: [lyr_BatimetriaCPRM2014_1,lyr_SolosnoCearFUNCEME2024_2,lyr_FitoecologiaFUNCEME2015_3,lyr_PotencialidadeHidrogeolgicaCPRM2014_4,lyr_GeomorfologiaCPRM2014_5,lyr_TiposclimticosFUNCEME2020_6,lyr_LitologiaCPRM2020_7,lyr_PoosSIAGASCPRM2014_8,],
                                fold: 'open',
                                title: 'Temas ambientais'});

lyr_GoogleSatellite_0.setVisible(true);lyr_BatimetriaCPRM2014_1.setVisible(false);lyr_SolosnoCearFUNCEME2024_2.setVisible(false);lyr_FitoecologiaFUNCEME2015_3.setVisible(false);lyr_PotencialidadeHidrogeolgicaCPRM2014_4.setVisible(false);lyr_GeomorfologiaCPRM2014_5.setVisible(false);lyr_TiposclimticosFUNCEME2020_6.setVisible(false);lyr_LitologiaCPRM2020_7.setVisible(false);lyr_PoosSIAGASCPRM2014_8.setVisible(false);lyr_PontosdeamostragemdeRudoAmbiental_9.setVisible(false);lyr_PontosdemonitoramentoQAR_10.setVisible(false);lyr_Pontosdebiotaaquticamartima_11.setVisible(false);lyr_BentosdepraiaInfaunaeEpifauna_12.setVisible(false);lyr_Bentosdefundomarinho_13.setVisible(false);lyr_Monitoramentoderudossubaquticos_14.setVisible(false);lyr_Monitoramentodeplacasderecrutamento_15.setVisible(false);lyr_MonitoramentodaIctiofaunaMarinha_16.setVisible(false);lyr_Trajetodomonitoramentodebiotaporterra_17.setVisible(false);lyr_Registrosdebiotaencalhadade2014a2025porterra_18.setVisible(false);lyr_MonitoramentodebiotaporterraPontoFixo_19.setVisible(false);lyr_LinhasdecostanoPecm20102025_20.setVisible(false);lyr_Pontosamostraisdosperfismorfossedimentares_21.setVisible(false);lyr_Pontosdecoletaembarcado_22.setVisible(false);lyr_PontosdemonitoramentoHoriba_23.setVisible(false);lyr_reademelhorpontodepassagem_24.setVisible(false);lyr_Estruturasoffshore_25.setVisible(false);lyr_reaPorturia_26.setVisible(false);lyr_LimitesmunicipaisIPECE2019_27.setVisible(false);lyr_readoCIPPDecreto2017_28.setVisible(false);lyr_UCEstaoEcolgicadoPecmDecreto308952012_29.setVisible(false);lyr_reasdePreservaoPermanenteFBDS2021_30.setVisible(false);lyr_MassasdguaFBDS2021_31.setVisible(false);lyr_RiosduplosFBDS2021_32.setVisible(false);lyr_RiossimplesFBDS2021_33.setVisible(false);lyr_RodoviasIPECE_34.setVisible(false);lyr_SedesmunicipaisIBGE2015_35.setVisible(false);
var layersList = [lyr_GoogleSatellite_0,group_Temasambientais,group_ProgramadeMonitoramentodeRudoAmbiental,group_ProgramadeMonitoramentoeControledeEmissesAtmosfricas,group_ProgramadeMonitoramentodaBiotaAquticaIntegrado,group_ProgramadeMonitoramentodaDinmicaSedimentar,group_ProgramadeMonitoramentodaQualidadedaguaedoSedimento,group_reasadministrativas,group_Convenescartogrficas];
lyr_BatimetriaCPRM2014_1.set('fieldAliases', {'fid': 'fid', 'COTA': 'COTA', 'ID': 'ID', 'LEGENDA': 'LEGENDA', });
lyr_SolosnoCearFUNCEME2024_2.set('fieldAliases', {'fid': 'fid', 'UnidMapFin': 'UnidMapFin', 'Classe': 'Classe', });
lyr_FitoecologiaFUNCEME2015_3.set('fieldAliases', {'fid': 'fid', 'CLASSES': 'CLASSES', 'SIGLAS': 'SIGLAS', });
lyr_PotencialidadeHidrogeolgicaCPRM2014_4.set('fieldAliases', {'fid': 'fid', 'NOME_UNIDA': 'NOME_UNIDA', 'HIERARQUIA': 'HIERARQUIA', 'LITO_HIDRO': 'LITO_HIDRO', 'Tipo_Poten': 'Tipo_Poten', });
lyr_GeomorfologiaCPRM2014_5.set('fieldAliases', {'fid': 'fid', 'NOME_UNIDA': 'NOME_UNIDA', 'LITOTIPO1': 'LITOTIPO1', 'LITOTIPO2': 'LITOTIPO2', 'RELEVO': 'RELEVO', });
lyr_TiposclimticosFUNCEME2020_6.set('fieldAliases', {'fid': 'fid', 'CLIMA_': 'CLIMA_', });
lyr_LitologiaCPRM2020_7.set('fieldAliases', {'fid': 'fid', 'COD_UNI_ES': 'COD_UNI_ES', 'SIGLA_UNID': 'SIGLA_UNID', 'SIGLAS_ANT': 'SIGLAS_ANT', 'NOME_UNIDA': 'NOME_UNIDA', 'HIERARQUIA': 'HIERARQUIA', 'EPOCA_MIN': 'EPOCA_MIN', 'LITOTIPO1': 'LITOTIPO1', 'LITOTIPO2': 'LITOTIPO2', });
lyr_PoosSIAGASCPRM2014_8.set('fieldAliases', {'fid': 'fid', 'PONTO': 'PONTO', 'LATITUDE_D': 'LATITUDE_D', 'LONGITUDE_': 'LONGITUDE_', 'MUNICIPIO': 'MUNICIPIO', 'LOCALIZACA': 'LOCALIZACA', 'PROPRIETAR': 'PROPRIETAR', });
lyr_PontosdeamostragemdeRudoAmbiental_9.set('fieldAliases', {'id': 'id', 'NOME': 'NOME', 'PONTO': 'PONTO', });
lyr_PontosdemonitoramentoQAR_10.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'LESTE': 'LESTE', 'NORTE': 'NORTE', 'X': 'X', 'Y': 'Y', });
lyr_Pontosdebiotaaquticamartima_11.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'LOCALIZACA': 'LOCALIZACA', 'PONTOS': 'PONTOS', 'cC': 'cC', 'YH': 'YH', });
lyr_BentosdepraiaInfaunaeEpifauna_12.set('fieldAliases', {'Name': 'Name', });
lyr_Bentosdefundomarinho_13.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'LOCALIZACA': 'LOCALIZACA', 'PONTOS': 'PONTOS', 'cC': 'cC', 'YH': 'YH', });
lyr_Monitoramentoderudossubaquticos_14.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Monitoramentodeplacasderecrutamento_15.set('fieldAliases', {'PONTOS': 'PONTOS', 'X': 'X', 'Y': 'Y', });
lyr_MonitoramentodaIctiofaunaMarinha_16.set('fieldAliases', {'PONTOS': 'PONTOS', 'X': 'X', 'Y': 'Y', });
lyr_Trajetodomonitoramentodebiotaporterra_17.set('fieldAliases', {'Id': 'Id', 'NOME': 'NOME', });
lyr_Registrosdebiotaencalhadade2014a2025porterra_18.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_MonitoramentodebiotaporterraPontoFixo_19.set('fieldAliases', {'Id': 'Id', 'NOME': 'NOME', 'LOCAL': 'LOCAL', 'E_UTM': 'E_UTM', 'N_UTM': 'N_UTM', });
lyr_LinhasdecostanoPecm20102025_20.set('fieldAliases', {'DATA': 'DATA', 'COMPRIMENT': 'COMPRIMENT', 'DATE': 'DATE', });
lyr_Pontosamostraisdosperfismorfossedimentares_21.set('fieldAliases', {'Id': 'Id', 'NOME': 'NOME', });
lyr_Pontosdecoletaembarcado_22.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'LOCALIZACA': 'LOCALIZACA', 'PONTOS': 'PONTOS', 'cC': 'cC', 'YH': 'YH', });
lyr_PontosdemonitoramentoHoriba_23.set('fieldAliases', {'Id': 'Id', 'NOME': 'NOME', });
lyr_reademelhorpontodepassagem_24.set('fieldAliases', {'Id': 'Id', });
lyr_Estruturasoffshore_25.set('fieldAliases', {'Id': 'Id', 'NOME': 'NOME', 'RES': 'RES', });
lyr_reaPorturia_26.set('fieldAliases', {'NOME': 'NOME', });
lyr_LimitesmunicipaisIPECE2019_27.set('fieldAliases', {'cod_ibge': 'cod_ibge', 'municipio': 'municipio', });
lyr_readoCIPPDecreto2017_28.set('fieldAliases', {'NOME': 'NOME', });
lyr_UCEstaoEcolgicadoPecmDecreto308952012_29.set('fieldAliases', {'nome_uc': 'nome_uc', 'cat_manejo': 'cat_manejo', 'grupo': 'grupo', 'esf_admin': 'esf_admin', 'ano_cria': 'ano_cria', 'ato_legal': 'ato_legal', 'a_dec_km2': 'a_dec_km2', 'a_dec_ha': 'a_dec_ha', 'obs': 'obs', });
lyr_reasdePreservaoPermanenteFBDS2021_30.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'GEOCODIGO': 'GEOCODIGO', 'MUNICIPIO': 'MUNICIPIO', 'UF': 'UF', 'CD_UF': 'CD_UF', 'HIDRO': 'HIDRO', 'APP_M': 'APP_M', 'AREA_HA': 'AREA_HA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_MassasdguaFBDS2021_31.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'GEOCODIGO': 'GEOCODIGO', 'MUNICIPIO': 'MUNICIPIO', 'UF': 'UF', 'CD_UF': 'CD_UF', 'HIDRO': 'HIDRO', 'NATUREZA': 'NATUREZA', 'RIO': 'RIO', 'SETOR': 'SETOR', 'AREA_HA': 'AREA_HA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_RiosduplosFBDS2021_32.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'GEOCODIGO': 'GEOCODIGO', 'MUNICIPIO': 'MUNICIPIO', 'UF': 'UF', 'CD_UF': 'CD_UF', 'HIDRO': 'HIDRO', 'AREA_HA': 'AREA_HA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_RiossimplesFBDS2021_33.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'GEOCODIGO': 'GEOCODIGO', 'MUNICIPIO': 'MUNICIPIO', 'UF': 'UF', 'CD_UF': 'CD_UF', 'HIDRO': 'HIDRO', 'COMP_KM': 'COMP_KM', 'Shape_Leng': 'Shape_Leng', 'display_': 'display_', });
lyr_RodoviasIPECE_34.set('fieldAliases', {'fid': 'fid', 'nome_da_ro': 'nome_da_ro', });
lyr_SedesmunicipaisIBGE2015_35.set('fieldAliases', {'fid': 'fid', 'NAME': 'NAME', 'GEOCODIGO_': 'GEOCODIGO_', 'NOME_MUNIC': 'NOME_MUNIC', 'UF': 'UF', });
lyr_BatimetriaCPRM2014_1.set('fieldImages', {'fid': 'TextEdit', 'COTA': 'TextEdit', 'ID': 'TextEdit', 'LEGENDA': 'TextEdit', });
lyr_SolosnoCearFUNCEME2024_2.set('fieldImages', {'fid': 'TextEdit', 'UnidMapFin': 'TextEdit', 'Classe': 'TextEdit', });
lyr_FitoecologiaFUNCEME2015_3.set('fieldImages', {'fid': '', 'CLASSES': 'TextEdit', 'SIGLAS': 'TextEdit', });
lyr_PotencialidadeHidrogeolgicaCPRM2014_4.set('fieldImages', {'fid': '', 'NOME_UNIDA': 'TextEdit', 'HIERARQUIA': 'TextEdit', 'LITO_HIDRO': 'TextEdit', 'Tipo_Poten': 'TextEdit', });
lyr_GeomorfologiaCPRM2014_5.set('fieldImages', {'fid': '', 'NOME_UNIDA': 'TextEdit', 'LITOTIPO1': 'TextEdit', 'LITOTIPO2': 'TextEdit', 'RELEVO': 'TextEdit', });
lyr_TiposclimticosFUNCEME2020_6.set('fieldImages', {'fid': 'TextEdit', 'CLIMA_': 'TextEdit', });
lyr_LitologiaCPRM2020_7.set('fieldImages', {'fid': 'TextEdit', 'COD_UNI_ES': 'TextEdit', 'SIGLA_UNID': 'TextEdit', 'SIGLAS_ANT': 'TextEdit', 'NOME_UNIDA': 'TextEdit', 'HIERARQUIA': 'TextEdit', 'EPOCA_MIN': 'TextEdit', 'LITOTIPO1': 'TextEdit', 'LITOTIPO2': 'TextEdit', });
lyr_PoosSIAGASCPRM2014_8.set('fieldImages', {'fid': '', 'PONTO': '', 'LATITUDE_D': '', 'LONGITUDE_': '', 'MUNICIPIO': '', 'LOCALIZACA': '', 'PROPRIETAR': '', });
lyr_PontosdeamostragemdeRudoAmbiental_9.set('fieldImages', {'id': 'TextEdit', 'NOME': 'TextEdit', 'PONTO': 'TextEdit', });
lyr_PontosdemonitoramentoQAR_10.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'LESTE': 'TextEdit', 'NORTE': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Pontosdebiotaaquticamartima_11.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'LOCALIZACA': 'TextEdit', 'PONTOS': 'TextEdit', 'cC': '', 'YH': '', });
lyr_BentosdepraiaInfaunaeEpifauna_12.set('fieldImages', {'Name': '', });
lyr_Bentosdefundomarinho_13.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'LOCALIZACA': 'TextEdit', 'PONTOS': 'TextEdit', 'cC': '', 'YH': '', });
lyr_Monitoramentoderudossubaquticos_14.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Monitoramentodeplacasderecrutamento_15.set('fieldImages', {'PONTOS': '', 'X': '', 'Y': '', });
lyr_MonitoramentodaIctiofaunaMarinha_16.set('fieldImages', {'PONTOS': '', 'X': '', 'Y': '', });
lyr_Trajetodomonitoramentodebiotaporterra_17.set('fieldImages', {'Id': '', 'NOME': '', });
lyr_Registrosdebiotaencalhadade2014a2025porterra_18.set('fieldImages', {'id': '', 'Name': '', });
lyr_MonitoramentodebiotaporterraPontoFixo_19.set('fieldImages', {'Id': 'Range', 'NOME': 'TextEdit', 'LOCAL': 'TextEdit', 'E_UTM': 'TextEdit', 'N_UTM': 'TextEdit', });
lyr_LinhasdecostanoPecm20102025_20.set('fieldImages', {'DATA': 'TextEdit', 'COMPRIMENT': 'TextEdit', 'DATE': 'DateTime', });
lyr_Pontosamostraisdosperfismorfossedimentares_21.set('fieldImages', {'Id': 'Range', 'NOME': 'TextEdit', });
lyr_Pontosdecoletaembarcado_22.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'LOCALIZACA': 'TextEdit', 'PONTOS': 'TextEdit', 'cC': '', 'YH': '', });
lyr_PontosdemonitoramentoHoriba_23.set('fieldImages', {'Id': 'Range', 'NOME': 'TextEdit', });
lyr_reademelhorpontodepassagem_24.set('fieldImages', {'Id': 'Range', });
lyr_Estruturasoffshore_25.set('fieldImages', {'Id': 'Range', 'NOME': 'TextEdit', 'RES': 'TextEdit', });
lyr_reaPorturia_26.set('fieldImages', {'NOME': 'TextEdit', });
lyr_LimitesmunicipaisIPECE2019_27.set('fieldImages', {'cod_ibge': 'TextEdit', 'municipio': 'TextEdit', });
lyr_readoCIPPDecreto2017_28.set('fieldImages', {'NOME': 'TextEdit', });
lyr_UCEstaoEcolgicadoPecmDecreto308952012_29.set('fieldImages', {'nome_uc': '', 'cat_manejo': '', 'grupo': '', 'esf_admin': '', 'ano_cria': '', 'ato_legal': '', 'a_dec_km2': '', 'a_dec_ha': '', 'obs': '', });
lyr_reasdePreservaoPermanenteFBDS2021_30.set('fieldImages', {'fid': '', 'OBJECTID': '', 'GEOCODIGO': '', 'MUNICIPIO': '', 'UF': '', 'CD_UF': '', 'HIDRO': '', 'APP_M': '', 'AREA_HA': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_MassasdguaFBDS2021_31.set('fieldImages', {'fid': '', 'OBJECTID': 'TextEdit', 'GEOCODIGO': 'TextEdit', 'MUNICIPIO': 'TextEdit', 'UF': 'TextEdit', 'CD_UF': 'TextEdit', 'HIDRO': 'TextEdit', 'NATUREZA': 'TextEdit', 'RIO': 'TextEdit', 'SETOR': 'TextEdit', 'AREA_HA': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_RiosduplosFBDS2021_32.set('fieldImages', {'fid': '', 'OBJECTID': '', 'GEOCODIGO': '', 'MUNICIPIO': '', 'UF': '', 'CD_UF': '', 'HIDRO': '', 'AREA_HA': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_RiossimplesFBDS2021_33.set('fieldImages', {'fid': '', 'OBJECTID': '', 'GEOCODIGO': '', 'MUNICIPIO': '', 'UF': '', 'CD_UF': '', 'HIDRO': '', 'COMP_KM': '', 'Shape_Leng': '', 'display_': '', });
lyr_RodoviasIPECE_34.set('fieldImages', {'fid': 'TextEdit', 'nome_da_ro': 'TextEdit', });
lyr_SedesmunicipaisIBGE2015_35.set('fieldImages', {'fid': '', 'NAME': 'TextEdit', 'GEOCODIGO_': 'Range', 'NOME_MUNIC': 'TextEdit', 'UF': 'TextEdit', });
lyr_BatimetriaCPRM2014_1.set('fieldLabels', {'fid': 'no label', 'COTA': 'no label', 'ID': 'no label', 'LEGENDA': 'no label', });
lyr_SolosnoCearFUNCEME2024_2.set('fieldLabels', {'fid': 'no label', 'UnidMapFin': 'no label', 'Classe': 'inline label - always visible', });
lyr_FitoecologiaFUNCEME2015_3.set('fieldLabels', {'fid': 'no label', 'CLASSES': 'inline label - always visible', 'SIGLAS': 'no label', });
lyr_PotencialidadeHidrogeolgicaCPRM2014_4.set('fieldLabels', {'fid': 'no label', 'NOME_UNIDA': 'no label', 'HIERARQUIA': 'no label', 'LITO_HIDRO': 'no label', 'Tipo_Poten': 'no label', });
lyr_GeomorfologiaCPRM2014_5.set('fieldLabels', {'fid': 'no label', 'NOME_UNIDA': 'no label', 'LITOTIPO1': 'no label', 'LITOTIPO2': 'no label', 'RELEVO': 'inline label - always visible', });
lyr_TiposclimticosFUNCEME2020_6.set('fieldLabels', {'fid': 'no label', 'CLIMA_': 'inline label - always visible', });
lyr_LitologiaCPRM2020_7.set('fieldLabels', {'fid': 'no label', 'COD_UNI_ES': 'no label', 'SIGLA_UNID': 'no label', 'SIGLAS_ANT': 'no label', 'NOME_UNIDA': 'inline label - always visible', 'HIERARQUIA': 'no label', 'EPOCA_MIN': 'no label', 'LITOTIPO1': 'no label', 'LITOTIPO2': 'no label', });
lyr_PoosSIAGASCPRM2014_8.set('fieldLabels', {'fid': 'no label', 'PONTO': 'no label', 'LATITUDE_D': 'no label', 'LONGITUDE_': 'no label', 'MUNICIPIO': 'no label', 'LOCALIZACA': 'no label', 'PROPRIETAR': 'no label', });
lyr_PontosdeamostragemdeRudoAmbiental_9.set('fieldLabels', {'id': 'no label', 'NOME': 'no label', 'PONTO': 'no label', });
lyr_PontosdemonitoramentoQAR_10.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'LESTE': 'no label', 'NORTE': 'no label', 'X': 'no label', 'Y': 'no label', });
lyr_Pontosdebiotaaquticamartima_11.set('fieldLabels', {'X': 'no label', 'Y': 'no label', 'LOCALIZACA': 'no label', 'PONTOS': 'no label', 'cC': 'no label', 'YH': 'no label', });
lyr_BentosdepraiaInfaunaeEpifauna_12.set('fieldLabels', {'Name': 'no label', });
lyr_Bentosdefundomarinho_13.set('fieldLabels', {'X': 'no label', 'Y': 'no label', 'LOCALIZACA': 'no label', 'PONTOS': 'no label', 'cC': 'no label', 'YH': 'no label', });
lyr_Monitoramentoderudossubaquticos_14.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Monitoramentodeplacasderecrutamento_15.set('fieldLabels', {'PONTOS': 'no label', 'X': 'no label', 'Y': 'no label', });
lyr_MonitoramentodaIctiofaunaMarinha_16.set('fieldLabels', {'PONTOS': 'no label', 'X': 'no label', 'Y': 'no label', });
lyr_Trajetodomonitoramentodebiotaporterra_17.set('fieldLabels', {'Id': 'no label', 'NOME': 'no label', });
lyr_Registrosdebiotaencalhadade2014a2025porterra_18.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_MonitoramentodebiotaporterraPontoFixo_19.set('fieldLabels', {'Id': 'no label', 'NOME': 'no label', 'LOCAL': 'no label', 'E_UTM': 'no label', 'N_UTM': 'no label', });
lyr_LinhasdecostanoPecm20102025_20.set('fieldLabels', {'DATA': 'no label', 'COMPRIMENT': 'no label', 'DATE': 'no label', });
lyr_Pontosamostraisdosperfismorfossedimentares_21.set('fieldLabels', {'Id': 'no label', 'NOME': 'no label', });
lyr_Pontosdecoletaembarcado_22.set('fieldLabels', {'X': 'no label', 'Y': 'no label', 'LOCALIZACA': 'no label', 'PONTOS': 'no label', 'cC': 'no label', 'YH': 'no label', });
lyr_PontosdemonitoramentoHoriba_23.set('fieldLabels', {'Id': 'no label', 'NOME': 'no label', });
lyr_reademelhorpontodepassagem_24.set('fieldLabels', {'Id': 'no label', });
lyr_Estruturasoffshore_25.set('fieldLabels', {'Id': 'no label', 'NOME': 'no label', 'RES': 'no label', });
lyr_reaPorturia_26.set('fieldLabels', {'NOME': 'no label', });
lyr_LimitesmunicipaisIPECE2019_27.set('fieldLabels', {'cod_ibge': 'no label', 'municipio': 'inline label - always visible', });
lyr_readoCIPPDecreto2017_28.set('fieldLabels', {'NOME': 'no label', });
lyr_UCEstaoEcolgicadoPecmDecreto308952012_29.set('fieldLabels', {'nome_uc': 'no label', 'cat_manejo': 'no label', 'grupo': 'no label', 'esf_admin': 'no label', 'ano_cria': 'no label', 'ato_legal': 'no label', 'a_dec_km2': 'no label', 'a_dec_ha': 'no label', 'obs': 'no label', });
lyr_reasdePreservaoPermanenteFBDS2021_30.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'GEOCODIGO': 'no label', 'MUNICIPIO': 'no label', 'UF': 'no label', 'CD_UF': 'no label', 'HIDRO': 'no label', 'APP_M': 'no label', 'AREA_HA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_MassasdguaFBDS2021_31.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'GEOCODIGO': 'no label', 'MUNICIPIO': 'no label', 'UF': 'no label', 'CD_UF': 'no label', 'HIDRO': 'no label', 'NATUREZA': 'no label', 'RIO': 'no label', 'SETOR': 'no label', 'AREA_HA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_RiosduplosFBDS2021_32.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'GEOCODIGO': 'no label', 'MUNICIPIO': 'no label', 'UF': 'no label', 'CD_UF': 'no label', 'HIDRO': 'no label', 'AREA_HA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_RiossimplesFBDS2021_33.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'GEOCODIGO': 'no label', 'MUNICIPIO': 'no label', 'UF': 'no label', 'CD_UF': 'no label', 'HIDRO': 'no label', 'COMP_KM': 'no label', 'Shape_Leng': 'no label', 'display_': 'no label', });
lyr_RodoviasIPECE_34.set('fieldLabels', {'fid': 'no label', 'nome_da_ro': 'inline label - always visible', });
lyr_SedesmunicipaisIBGE2015_35.set('fieldLabels', {'fid': 'no label', 'NAME': 'no label', 'GEOCODIGO_': 'no label', 'NOME_MUNIC': 'inline label - always visible', 'UF': 'no label', });
lyr_SedesmunicipaisIBGE2015_35.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});