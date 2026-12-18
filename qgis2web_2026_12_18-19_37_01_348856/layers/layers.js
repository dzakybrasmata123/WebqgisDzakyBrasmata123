var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PenggunaanLahanKotaPadang_1 = new ol.format.GeoJSON();
var features_PenggunaanLahanKotaPadang_1 = format_PenggunaanLahanKotaPadang_1.readFeatures(json_PenggunaanLahanKotaPadang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahanKotaPadang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahanKotaPadang_1.addFeatures(features_PenggunaanLahanKotaPadang_1);
var lyr_PenggunaanLahanKotaPadang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahanKotaPadang_1, 
                style: style_PenggunaanLahanKotaPadang_1,
                popuplayertitle: 'Penggunaan Lahan Kota Padang',
                interactive: true,
    title: 'Penggunaan Lahan Kota Padang<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_0.png" /> Hutan<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_1.png" /> Kebun<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_2.png" /> Ladang<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_3.png" /> Pasir<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_4.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_5.png" /> Sawah<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_6.png" /> Sawah Tadah Hujan<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_7.png" /> Semak Belukar<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_8.png" /> Sungai<br />\
    <img src="styles/legend/PenggunaanLahanKotaPadang_1_9.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_PenggunaanLahanKotaPadang_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_PenggunaanLahanKotaPadang_1];
lyr_PenggunaanLahanKotaPadang_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Tutupan La': 'Tutupan La', 'Nilai Cp': 'Nilai Cp', });
lyr_PenggunaanLahanKotaPadang_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Tutupan La': 'TextEdit', 'Nilai Cp': 'TextEdit', });
lyr_PenggunaanLahanKotaPadang_1.set('fieldLabels', {'fid': 'no label', 'id': 'inline label - always visible', 'Tutupan La': 'inline label - always visible', 'Nilai Cp': 'inline label - always visible', });
lyr_PenggunaanLahanKotaPadang_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});