---
title: "Location"
source: https://docs.scriptable.app/location/
upstreamLastModified: 2024-11-27
upstreamHash: 06581ab659aaeb573f73f40221080a55fd480ec28071e2f6362868201ad2d49b
translationStatus: source
---
Fetches your location.

Uses GPS, WiFi and cellular hardware to determine your location. The first time you use the API, the application will prompt you to authorize access to your location. If you do not authorize access, the application cannot fetch your location. You can change this later from the system settings.

## +current

Fetches your location.

```js
static current(): Promise<{string: number}>
```

Your location is fetched using GPS, WiFi and cellular hardware. The object carried by the promise includes the latitude, longitude and altitude as well as the horizontal and vertical accuracy measured in meters.

### Return value

_Promise_
Promise providing an object containing information about your location.

---

## +setAccuracyToBest

Uses best accuracy. This is default.

```js
static setAccuracyToBest()
```

Set this when you want to achieve the best possible accuracy when retrieving your location. This is the default accuracy.

---

## +setAccuracyToTenMeters

Sets accuracy to within ten meters.

```js
static setAccuracyToTenMeters()
```

---

## +setAccuracyToHundredMeters

Sets accuracy to within hundred meters.

```js
static setAccuracyToHundredMeters()
```

---

## +setAccuracyToKilometer

Sets accuracy to within one kilometer.

```js
static setAccuracyToKilometer()
```

---

## +setAccuracyToThreeKilometers

Sets accuracy to within three kilometers.

```js
static setAccuracyToThreeKilometers()
```

---

## +reverseGeocode

Performs reverse-geocoding for a location.

```js
static reverseGeocode(latitude: number, longitude: number, locale: string): [{string: any}]
```

A reverse-geocoding request fetches information about the current location. The data is delivered by Apple's geocoding service.

### Parameters

**latitude**
_number_
Latitude of coordinate to fetch information about.

**longitude**
_number_
Longitude of coordinate to fetch information about.

**locale**
_string_
Optional. Preferred locale to fetch information in. Uses the default locale of the device if null.

### Return value

_[{string: any}]_
Promise that carries all available information about the address when resolved.

---
