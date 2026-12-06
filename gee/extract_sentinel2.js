function maskS2clouds(image) {
  var qa = image.select('QA60');
  var cloudBitMask = 1 << 10;
  var cirrusBitMask = 1 << 11;
  var mask = qa.bitwiseAnd(cloudBitMask).eq(0)
      .and(qa.bitwiseAnd(cirrusBitMask).eq(0));
  return image.updateMask(mask).divide(10000);
}

function getSentinelComposite(tahun) {
  var startDate = tahun + '-07-01';
  var endDate   = tahun + '-09-30';
  
  var collection = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
      .filterBounds(geometry)
      .filterDate(startDate, endDate)
      .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 15))
      .map(maskS2clouds);
      
  return collection.median().clip(geometry);
}

var citra2019 = getSentinelComposite('2019');
var citra2025 = getSentinelComposite('2025');

var bandPilihan = ['B4', 'B8', 'B11'];

var export2019 = citra2019.select(bandPilihan);
var export2025 = citra2025.select(bandPilihan);

Map.centerObject(geometry, 13);
Map.addLayer(export2019, {bands: ['B8', 'B11', 'B4'], min: 0, max: 0.4}, 'Bandung 2019');
Map.addLayer(export2025, {bands: ['B8', 'B11', 'B4'], min: 0, max: 0.4}, 'Bandung 2025');

Export.image.toDrive({
  image: export2019.toFloat(),
  description: 'Sentinel2_Bandung_2019',
  folder: 'GEE_Bandung_Project',
  region: geometry,
  scale: 10,
  crs: 'EPSG:32748',
  maxPixels: 1e9
});

Export.image.toDrive({
  image: export2025.toFloat(),
  description: 'Sentinel2_Bandung_2025',
  folder: 'GEE_Bandung_Project',
  region: geometry,
  scale: 10,
  crs: 'EPSG:32748',
  maxPixels: 1e9
});
