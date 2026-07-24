---
title: "Request"
description: "执行 HTTP 请求。"
source: https://docs.scriptable.app/request/
upstreamLastModified: 2024-11-27
upstreamHash: 3f35a2cb62a7ff8530303f6e174f2028b5d655cedc95d595ba280aa30008f3cd
translationStatus: draft
---

执行 HTTP 请求。

执行 URL 请求并以适当的格式返回响应。

## url

要发送请求的 URL。

```js
url: string
```

---

## method

请求使用的 HTTP 方法。

指定发送请求时使用的 HTTP 方法。默认使用 GET HTTP 方法发送请求。

```js
method: string
```

---

## headers

随请求发送的 HTTP 头。

键值对，其中键是 HTTP 头的名称，值将作为该 HTTP 头的值发送。

```js
headers: {string: string}
```

---

## body

随请求发送的正文。

正文将随请求一起发送。虽然此属性可以是任何值，但目前仅支持字符串和 Data。

请注意，如果使用 `addParameterToMultipart`、`addFileToMultipart` 或 `addFileDataToMultipart` 将请求转换为 multipart 请求，则此属性将被忽略。

```js
body: any
```

---

## timeoutInterval

请求的超时间隔。

如果请求保持空闲的时间超过超时间隔，则请求被视为超时。

超时间隔以秒为单位，默认为 60 秒。

```js
timeoutInterval: number
```

---

## onRedirect

重定向时调用的函数。

该函数确定如何处理重定向。默认情况下允许重定向。调用时，该函数会接收即将重定向到的请求。该函数可以返回请求以继续重定向，也可以返回另一个请求以重定向到该请求。返回 null 将停止重定向。请注意，onRedirect 仅在初始请求上被调用。连续的重定向应在初始请求上处理。

```js
onRedirect: fn(Request) -> Request
```

---

## response

请求的响应。

_只读。_

响应在请求完成之前不会被填充。响应是一个类似以下示例的对象。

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

即使请求被认为不安全也允许执行。

默认情况下，Scriptable 会尝试拒绝被认为不安全的请求。

例如，Scriptable 会拒绝与具有无效证书的服务器通信。此类服务器可能是恶意的，可能将机密信息置于风险之中。启用此设置后，将允许这些请求。

启用此设置的风险由你自行承担。

```js
allowInsecureRequest: bool
```

---

## -new Request

构造一个请求。

```js
new Request(url: string)
```

构造一个将发送到提供的 URL 的新请求。请求在调用适当的加载方法（例如 loadImage 用于下载并将响应解释为图像）之前不会被发送。

### Parameters

**url**
_string_
要发送请求的 URL。

---

## -load

发送请求。

```js
load(): Promise<Data>
```

调用以将配置的请求发送到指定的 URL。当返回的 Promise 完成时，提供原始响应。

### Return value

_Promise_
完成时提供数据形式的响应的 Promise。

---

## -loadString

发送请求并将响应解析为字符串。

```js
loadString(): Promise<string>
```

调用以将配置的请求发送到指定的 URL。响应将被解析为字符串，并在返回的 Promise 完成时提供。

### Return value

_Promise_
完成时提供字符串形式的响应的 Promise。

---

## -loadJSON

发送请求并将响应解析为 JSON。

```js
loadJSON(): Promise<any>
```

调用以将配置的请求发送到指定的 URL。响应预期为有效的 JSON 字符串，并将被解析为对象。

### Return value

_Promise_
完成时提供对象形式的响应的 Promise。

---

## -loadImage

发送请求并将响应解析为图像。

```js
loadImage(): Promise<Image>
```

调用以将配置的请求发送到指定的 URL。响应预期为图像。

### Return value

_Promise_
完成时提供图像形式的响应的 Promise。

---

## -addParameterToMultipart

向 multipart 请求添加参数。

```js
addParameterToMultipart(name: string, value: string)
```

将请求转换为 multipart 请求，并添加具有指定名称和值的参数。请注意，请求的 `body` 属性对于 multipart 请求将被忽略，因为添加到请求中的参数和文件构成正文。

调用此函数将使请求变为 multipart 请求。发送请求时，内容类型将自动设置为 "multipart/form-data"。

### Parameters

**name**
_string_
参数的名称。

**value**
_string_
参数的值。

---

## -addFileDataToMultipart

向 multipart 请求添加文件。

```js
addFileDataToMultipart(data: Data, mimeType: string, name: string, filename: string)
```

将请求转换为 multipart 请求，并将文件添加到请求中。请注意，请求的 `body` 属性对于 multipart 请求将被忽略，因为添加到请求中的参数和文件构成正文。

调用此函数将使请求变为 multipart 请求。发送请求时，内容类型将自动设置为 "multipart/form-data"。

### Parameters

**data**
_Data_
要添加的文件数据。

**mimeType**
_string_
要添加文件的 MIME 类型。

**name**
_string_
持有文件的参数名称。

**filename**
_string_
文件的名称。

---

## -addFileToMultipart

向 multipart 请求添加文件。

```js
addFileToMultipart(filePath: string, name: string, filename: string)
```

将请求转换为 multipart 请求，并将文件添加到请求中。该函数将自动确定文件的 MIME 类型以及文件名。请注意，请求的 `body` 属性对于 multipart 请求将被忽略，因为添加到请求中的参数和文件构成正文。

调用此函数将使请求变为 multipart 请求。发送请求时，内容类型将自动设置为 "multipart/form-data"。

### Parameters

**filePath**
_string_
要添加文件的路径。

**name**
_string_
持有文件的参数名称。

**filename**
_string_
上传文件的可选名称。

---

## -addImageToMultipart

向 multipart 请求添加图像。

```js
addImageToMultipart(image: Image, name: string, filename: string)
```

将请求转换为 multipart 请求，并将图像添加到请求中。该函数将自动确定文件的 MIME 类型。请注意，请求的 `body` 属性对于 multipart 请求将被忽略，因为添加到请求中的参数和文件构成正文。

调用此函数将使请求变为 multipart 请求。发送请求时，内容类型将自动设置为 "multipart/form-data"。

### Parameters

**image**
_Image_
要添加的图像。

**name**
_string_
持有文件的参数名称。

**filename**
_string_
上传文件的可选名称。

---
