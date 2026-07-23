---
title: "Keychain"
source: https://docs.scriptable.app/keychain/
upstreamLastModified: 2024-11-27
upstreamHash: 70b50770fe3d3d1447ea32fafc8f7ab6d68e996954a9b96f19dd2dcb6ced6a52
translationStatus: source
---
Secure storage for credentials.

The keychain is a secure storage for credentials, keys etc. Use the `set()` method to add values to the keychain. You can then later use the `get()` method to retrieve the value.

## +contains

Check if keychain contains a key.

```js
static contains(key: string): bool
```

Checks if the keychain contains the specified key.

### Parameters

**key**
_string_
Key to look up in the keychain.

### Return value

_bool_
True if the key exists in the keychain, otherwise false.

---

## +set

Add value for a specified key to keychain.

```js
static set(key: string, value: string)
```

Adds the value to the keychain, assigning it to the specified key. If the key already exists in the keychain, the value is overwritten.

Values are securely stored in an encrypted database.

### Parameters

**key**
_string_
Key which the value should be assigned to.

**value**
_string_
Value to assign to the specified key.

---

## +get

Reads a value from the keychain.

```js
static get(key: string): string
```

Reads the value for the specified key. If the key doesn't exist the method will throw an error. Used the `contains` method to check if a key exists in the keychain.

### Parameters

**key**
_string_
Key to read value for.

### Return value

_string_
Value assigned to the specified key.

---

## +remove

Remove key from keychain.

```js
static remove(key: string)
```

### Parameters

**key**
_string_
Key to remove from the keychain.

---
