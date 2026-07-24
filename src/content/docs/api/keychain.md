---
title: "Keychain"
description: "凭据的安全存储。"
source: https://docs.scriptable.app/keychain/
upstreamLastModified: 2024-11-27
upstreamHash: 70b50770fe3d3d1447ea32fafc8f7ab6d68e996954a9b96f19dd2dcb6ced6a52
translationStatus: draft
---

凭据的安全存储。

钥匙串是凭据、密钥等的安全存储。使用 `set()` 方法向钥匙串中添加值。之后可以使用 `get()` 方法检索该值。

## +contains

检查钥匙串中是否包含某个键。

```js
static contains(key: string): bool
```

检查钥匙串中是否包含指定的键。

### Parameters

**key**
_string_
要在钥匙串中查找的键。

### Return value

_bool_
如果键存在于钥匙串中则为 true，否则为 false。

---

## +set

将指定键的值添加到钥匙串中。

```js
static set(key: string, value: string)
```

将值添加到钥匙串中，并将其分配给指定的键。如果键已存在于钥匙串中，则值将被覆盖。

值安全地存储在加密数据库中。

### Parameters

**key**
_string_
值应分配给的键。

**value**
_string_
要分配给指定键的值。

---

## +get

从钥匙串中读取值。

```js
static get(key: string): string
```

读取指定键的值。如果键不存在，该方法将抛出错误。使用 `contains` 方法检查钥匙串中是否存在键。

### Parameters

**key**
_string_
要读取值的键。

### Return value

_string_
分配给指定键的值。

---

## +remove

从钥匙串中移除键。

```js
static remove(key: string)
```

### Parameters

**key**
_string_
要从钥匙串中移除的键。

---
