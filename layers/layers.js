var wms_layers = [];


        var lyr_Googlesatelit_0 = new ol.layer.Tile({
            'title': 'Google satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_GENERALIZIRANA_NAMENSKA_RABA_1 = new ol.format.GeoJSON();
var features_GENERALIZIRANA_NAMENSKA_RABA_1 = format_GENERALIZIRANA_NAMENSKA_RABA_1.readFeatures(json_GENERALIZIRANA_NAMENSKA_RABA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GENERALIZIRANA_NAMENSKA_RABA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GENERALIZIRANA_NAMENSKA_RABA_1.addFeatures(features_GENERALIZIRANA_NAMENSKA_RABA_1);
var lyr_GENERALIZIRANA_NAMENSKA_RABA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GENERALIZIRANA_NAMENSKA_RABA_1, 
                style: style_GENERALIZIRANA_NAMENSKA_RABA_1,
                popuplayertitle: 'GENERALIZIRANA_NAMENSKA_RABA',
                interactive: false,
    title: 'GENERALIZIRANA_NAMENSKA_RABA<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_0.png" /> A<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_1.png" /> BC<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_2.png" /> BD<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_3.png" /> BT<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_4.png" /> CD<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_5.png" /> CU<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_6.png" /> E<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_7.png" /> f<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_8.png" /> G<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_9.png" /> IG<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_10.png" /> IK<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_11.png" /> IP<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_12.png" /> K1<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_13.png" /> K2<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_14.png" /> LN<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_15.png" /> O<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_16.png" /> PC<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_17.png" /> PO<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_18.png" /> PR<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_19.png" /> PŽ<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_20.png" /> SB<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_21.png" /> SK<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_22.png" /> SP<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_23.png" /> SS<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_24.png" /> V<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_25.png" /> VC<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_26.png" /> VI<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_27.png" /> ZD<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_28.png" /> ZK<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_29.png" /> ZP<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_30.png" /> ZS<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_31.png" /> ZV<br />\
    <img src="styles/legend/GENERALIZIRANA_NAMENSKA_RABA_1_32.png" /> <br />' });
var format_belapodlagaclip_2 = new ol.format.GeoJSON();
var features_belapodlagaclip_2 = format_belapodlagaclip_2.readFeatures(json_belapodlagaclip_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_belapodlagaclip_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_belapodlagaclip_2.addFeatures(features_belapodlagaclip_2);
var lyr_belapodlagaclip_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_belapodlagaclip_2, 
                style: style_belapodlagaclip_2,
                popuplayertitle: 'bela podlaga clip',
                interactive: false,
                title: '<img src="styles/legend/belapodlagaclip_2.png" /> bela podlaga clip'
            });
var format_Medvode_parcele_v_lasti_obcine_3 = new ol.format.GeoJSON();
var features_Medvode_parcele_v_lasti_obcine_3 = format_Medvode_parcele_v_lasti_obcine_3.readFeatures(json_Medvode_parcele_v_lasti_obcine_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Medvode_parcele_v_lasti_obcine_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Medvode_parcele_v_lasti_obcine_3.addFeatures(features_Medvode_parcele_v_lasti_obcine_3);
var lyr_Medvode_parcele_v_lasti_obcine_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Medvode_parcele_v_lasti_obcine_3, 
                style: style_Medvode_parcele_v_lasti_obcine_3,
                popuplayertitle: 'Medvode_parcele_v_lasti_obcine',
                interactive: true,
                title: '<img src="styles/legend/Medvode_parcele_v_lasti_obcine_3.png" /> Medvode_parcele_v_lasti_obcine'
            });
var group_group1 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'group1'});

lyr_Googlesatelit_0.setVisible(true);lyr_GENERALIZIRANA_NAMENSKA_RABA_1.setVisible(true);lyr_belapodlagaclip_2.setVisible(true);lyr_Medvode_parcele_v_lasti_obcine_3.setVisible(true);
var layersList = [lyr_Googlesatelit_0,lyr_GENERALIZIRANA_NAMENSKA_RABA_1,lyr_belapodlagaclip_2,lyr_Medvode_parcele_v_lasti_obcine_3];
lyr_GENERALIZIRANA_NAMENSKA_RABA_1.set('fieldAliases', {'DATUM': 'DATUM', 'NRP_LETO': 'NRP_LETO', 'NRP_OPIS': 'NRP_OPIS', 'NRP_OPOMBE': 'NRP_OPOMBE', 'NRP_OZN': 'NRP_OZN', 'NRP_VIR': 'NRP_VIR', 'OBJECTID': 'OBJECTID', 'OB_ID': 'OB_ID', 'ONRP': 'ONRP', 'PNRP1': 'PNRP1', 'PNRP2': 'PNRP2', 'PRIPRAVA_O': 'PRIPRAVA_O', 'ROWID': 'ROWID', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LENG': 'SHAPE_LENG', 'TIP_AKTA': 'TIP_AKTA', });
lyr_belapodlagaclip_2.set('fieldAliases', {'id': 'id', });
lyr_Medvode_parcele_v_lasti_obcine_3.set('fieldAliases', {'_uid_': '_uid_', 'gid': 'gid', '_mid_pa': '_mid_pa', '_mid_pl': '_mid_pl', '_mid_ob': '_mid_ob', 'sifra_ko': 'sifra_ko', 'parcela': 'parcela', 'povrsina': 'povrsina', 'namenske_r': 'namenske_r', 'dejanske_r': 'dejanske_r', 'bonitete': 'bonitete', 'vrednost': 'vrednost', 'vrednost_e': 'vrednost_e', 'lastniki': 'lastniki', 'datum': 'datum', 'Medvode_parcele_v_lasti_obcine – kopija_namenske_r2': 'Medvode_parcele_v_lasti_obcine – kopija_namenske_r2', 'Medvode_parcele_v_lasti_obcine – kopija_dejanske_r2': 'Medvode_parcele_v_lasti_obcine – kopija_dejanske_r2', });
lyr_GENERALIZIRANA_NAMENSKA_RABA_1.set('fieldImages', {'DATUM': 'DateTime', 'NRP_LETO': 'TextEdit', 'NRP_OPIS': 'TextEdit', 'NRP_OPOMBE': 'TextEdit', 'NRP_OZN': 'TextEdit', 'NRP_VIR': 'TextEdit', 'OBJECTID': 'TextEdit', 'OB_ID': 'TextEdit', 'ONRP': 'TextEdit', 'PNRP1': 'TextEdit', 'PNRP2': 'TextEdit', 'PRIPRAVA_O': 'TextEdit', 'ROWID': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'TIP_AKTA': 'TextEdit', });
lyr_belapodlagaclip_2.set('fieldImages', {'id': 'TextEdit', });
lyr_Medvode_parcele_v_lasti_obcine_3.set('fieldImages', {'_uid_': 'TextEdit', 'gid': 'TextEdit', '_mid_pa': 'TextEdit', '_mid_pl': 'TextEdit', '_mid_ob': 'TextEdit', 'sifra_ko': 'TextEdit', 'parcela': 'TextEdit', 'povrsina': 'TextEdit', 'namenske_r': 'TextEdit', 'dejanske_r': 'TextEdit', 'bonitete': 'TextEdit', 'vrednost': 'TextEdit', 'vrednost_e': 'TextEdit', 'lastniki': 'TextEdit', 'datum': 'DateTime', 'Medvode_parcele_v_lasti_obcine – kopija_namenske_r2': 'TextEdit', 'Medvode_parcele_v_lasti_obcine – kopija_dejanske_r2': 'TextEdit', });
lyr_GENERALIZIRANA_NAMENSKA_RABA_1.set('fieldLabels', {'DATUM': 'no label', 'NRP_LETO': 'no label', 'NRP_OPIS': 'no label', 'NRP_OPOMBE': 'no label', 'NRP_OZN': 'no label', 'NRP_VIR': 'no label', 'OBJECTID': 'no label', 'OB_ID': 'no label', 'ONRP': 'no label', 'PNRP1': 'no label', 'PNRP2': 'no label', 'PRIPRAVA_O': 'no label', 'ROWID': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LENG': 'no label', 'TIP_AKTA': 'no label', });
lyr_belapodlagaclip_2.set('fieldLabels', {'id': 'no label', });
lyr_Medvode_parcele_v_lasti_obcine_3.set('fieldLabels', {'_uid_': 'hidden field', 'gid': 'hidden field', '_mid_pa': 'hidden field', '_mid_pl': 'hidden field', '_mid_ob': 'hidden field', 'sifra_ko': 'inline label - always visible', 'parcela': 'inline label - always visible', 'povrsina': 'inline label - always visible', 'namenske_r': 'hidden field', 'dejanske_r': 'hidden field', 'bonitete': 'hidden field', 'vrednost': 'hidden field', 'vrednost_e': 'hidden field', 'lastniki': 'hidden field', 'datum': 'hidden field', 'Medvode_parcele_v_lasti_obcine – kopija_namenske_r2': 'inline label - always visible', 'Medvode_parcele_v_lasti_obcine – kopija_dejanske_r2': 'inline label - always visible', });
lyr_Medvode_parcele_v_lasti_obcine_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});