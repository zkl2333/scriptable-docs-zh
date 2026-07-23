---
title: "Request"
source: https://docs.scriptable.app/request/
upstreamLastModified: 2024-11-27
upstreamHash: 3f35a2cb62a7ff8530303f6e174f2028b5d655cedc95d595ba280aa30008f3cd
translationStatus: source
---
Performs HTTP requests.

Performs a URL request and returns the response in an appropriate format.

## url

URL to send request to.

```js
url: string
```

---

## method

HTTP method used for the request.

Specifies the HTTP method to use when sending the request. The default is to send the request using the GET HTTP method.

```js
method: string
```

---

## headers

HTTP headers to send with the request.

Key value pairs where the key is the name of an HTTP header and the value will be sent as the value for the HTTP header.

```js
headers: {string: string}
```

---

## body

Body to send with the request.

The body will be send along the request. While this property can be any value, currently only strings and Data is supported.

Be aware that this property is ignored if you convert the request to a multipart request using `addParameterToMultipart`,
`addFileToMultipart` or `addFileDataToMultipart`.

```js
body: any
```

---

## timeoutInterval

Timeout interval of the request.

If a request remains idle for longer than the timeout interval, the request is considered timed out.

The timeout interval is measured in seconds and defaults to 60 seconds.

```js
timeoutInterval: number
```

---

## onRedirect

Function called upon redirect.

The function determines how redirects should be handled. By default redirects are allowed. When invoked the function is supplied with the request that we're about to redirect to. The function can return the request to continue redirecting or it can return another request to redirect to. Returning null will stop the redirect. Note that onRedirect will only be invoked on the initial request. Consecutive redirects should be handled on the initial request.

```js
onRedirect: fn(Request) -> Request
```

---

## response

Response of the request.

_Read-only._

The response is not populated until the request has been completed. The response is an object that looks like the following example.

```js
{
"url": "https://example.com/",
"statusCode": 200
"mimeType": "application/json",
"textEncodingName": "utf-8",
"headers": {
"Content-Type": "application/json;charset=utf-8",
"Content-Length": "17671"
},
"cookies": [{
"path": "/",
"httpOnly": true,
"domain": "www.example.com",
"sessionOnly": true,
"name": "JSESSIONID",
"value": "7616271F4878CFD05182D20C45F4CEB3"
}]
}
```

```js
response: {string: any}
```

---

## allowInsecureRequest

Allow the request even if it is deemed insecure.

By default Scriptable will attempt to reject requests that are deemed insecure.

As an example, Scriptable will reject communicating with a server that has an invalid certificate. Such servers might be malicious and may put confidentional information at risk. By enabling this setting, those requests will be allowed.

Enable this setting at your own risk.

```js
allowInsecureRequest: bool
```

---

## -new Request

Constructs a request.

```js
new Request(url: string)
```

Constructs a new request that will be sent to the provided URL. The request is not sent until an appropriate load method is called, e.g. loadImage for downloading and interpreting the response as an image.

### Parameters

**url**
_string_
URL to send request to.

---

## -load

Sends request.

```js
load(): Promise<Data>
```

Call to send the configured request to the specified URL. The raw response is provided when the returned promise is fulfilled.

### Return value

_Promise_
Promise that provides the response as data when fulfilled.

---

## -loadString

Sends request and parses response as a string.

```js
loadString(): Promise<string>
```

Call to send the configured request to the specified URL. The response is parsed to a string and provided when the returned promise is fulfilled.

### Return value

_Promise_
Promise that provides the response as a string when fulfilled.

---

## -loadJSON

Sends request and parses response as JSON.

```js
loadJSON(): Promise<any>
```

Call to send the configured request to the specified URL. The response is expected to be a valid JSON string and is parsed into an object.

### Return value

_Promise_
Promise that provides the response as an object when fulfilled.

---

## -loadImage

Sends request and parses response as an image.

```js
loadImage(): Promise<Image>
```

Call to send the configured request to the specified URL. The response is expected to be an image.

### Return value

_Promise_
Promise that provides the response as an image.

---

## -addParameterToMultipart

Adds a parameter to a multipart request.

```js
addParameterToMultipart(name: string, value: string)
```

Converts the request to a multipart request and adds a parameter with the specified name and value. Be aware that the `body` property on the request is ignored for multipart requests as parameters and files added to the request constitutes the body.

Calling this function will make the request a multipart request. When the request is send, the content type will automatically be set to "multipart/form-data".

### Parameters

**name**
_string_
Name of the parameter.

**value**
_string_
Value of the parameter.

---

## -addFileDataToMultipart

Adds a file to a multipart request.

```js
addFileDataToMultipart(data: Data, mimeType: string, name: string, filename: string)
```

Converts the request to a multipart request and adds the file to the request. Be aware that the `body` property on the request is ignored for multipart requests as parameters and files added to the request constitutes the body.

Calling this function will make the request a multipart request. When the request is send, the content type will automatically be set to "multipart/form-data".

### Parameters

**data**
_Data_
File data to add.

**mimeType**
_string_
MIME type of the file to add.

**name**
_string_
Name of the parameter which holds the file.

**filename**
_string_
Name of the file.

---

## -addFileToMultipart

Adds a file to a multipart request.

```js
addFileToMultipart(filePath: string, name: string, filename: string)
```

Converts the request to a multipart request and adds the file to the request. The function will automatically determine the MIME type of the file as well as the filename. Be aware that the `body` property on the request is ignored for multipart requests as parameters and files added to the request constitutes the body.

Calling this function will make the request a multipart request. When the request is send, the content type will automatically be set to "multipart/form-data".

### Parameters

**filePath**
_string_
Path of the file to add.

**name**
_string_
Name of the parameter which holds the file.

**filename**
_string_
Optional name of the uploaded file.

---

## -addImageToMultipart

Adds an image to a multipart request.

```js
addImageToMultipart(image: Image, name: string, filename: string)
```

Converts the request to a multipart request and adds the image to the request. The function will automatically determine the MIME type of the file Be aware that the `body` property on the request is ignored for multipart requests as parameters and files added to the request constitutes the body.

Calling this function will make the request a multipart request. When the request is send, the content type will automatically be set to "multipart/form-data".

### Parameters

**image**
_Image_
Image to add.

**name**
_string_
Name of the parameter which holds the file.

**filename**
_string_
Optional name of the uploaded file.

---
