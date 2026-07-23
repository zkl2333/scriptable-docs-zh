---
title: "Photos"
source: https://docs.scriptable.app/photos/
upstreamLastModified: 2024-11-27
upstreamHash: b9c89d5a260c003d77ce2ba9a3a66ea4b4a4ad8bee12a6f2feef8b3e76b41913
translationStatus: source
---
Provides access to your photo library.

In order to read from your photo library, you must grant the app access to your photo library. The first time you use the APIs, the app will prompt for access but if you deny the request, all API calls will fail. In that case you must enable access to the photo library from the system settings.

## +fromLibrary

Presents the photo library for picking an image.

```js
static fromLibrary(): Promise<Image>
```

Use this for picking an image from the photo library.

### Return value

_Promise_
Promise that provide the selected image when fulfilled.

---

## +fromCamera

Opens the camera for taking an image.

```js
static fromCamera(): Promise<Image>
```

Use this for taking a new image using the camera.

### Return value

_Promise_
Promise that provide the captured image when fulfilled.

---

## +latestPhoto

Get latest photo.

```js
static latestPhoto(): Promise<Image>
```

Reads the latest photo from your photo library. If no photo is available, the promise will be rejected.

### Return value

_Promise_
Promise that provides the photo when fulfilled.

---

## +latestPhotos

Get latest photos.

```js
static latestPhotos(count: number): Promise<[Image]>
```

Reads the latests photos from your photo library. If no photo is available, the promise will be rejected.

### Parameters

**count**
_number_
Number of photos to fetch.

### Return value

_Promise_
Promise that provides the photos when fulfilled.

---

## +latestScreenshot

Get latest screenshot.

```js
static latestScreenshot(): Promise<Image>
```

Reads the latest screenshot from your photo library. If no screenshot is available, the promise will be rejected.

### Return value

_Promise_
Promise that provides the screenshot when fulfilled.

---

## +latestScreenshots

Get latest screenshots.

```js
static latestScreenshots(count: number): Promise<[Image]>
```

Reads the latests screenshots from your photo library. If no screenshot is available, the promise will be rejected.

### Parameters

**count**
_number_
Number of screenshots to fetch.

### Return value

_Promise_
Promise that provides the screenshots when fulfilled.

---

## +removeLatestPhoto

Removes latest photo.

```js
static removeLatestPhoto()
```

Before removing the photo, an alert is shown prompting you to confirm the removal.

---

## +removeLatestPhotos

Removes latest photos.

```js
static removeLatestPhotos(count: number)
```

Before removing the photos, an alert is shown prompting you to confirm the removal.

### Parameters

**count**
_number_
Number of photos to remove.

---

## +removeLatestScreenshot

Removes latest screenshot.

```js
static removeLatestScreenshot()
```

Before removing the screenshot, an alert is shown prompting you to confirm the removal.

---

## +removeLatestScreenshots

Removes latest screenshots.

```js
static removeLatestScreenshots(count: number)
```

Before removing the screenshots, an alert is shown prompting you to confirm the removal.

### Parameters

**count**
_number_
Number of screenshots to remove.

---

## +save

Save an image.

```js
static save(image: Image)
```

Saves the image to the photo library.

### Parameters

**image**
_Image_
The image to save.

---
