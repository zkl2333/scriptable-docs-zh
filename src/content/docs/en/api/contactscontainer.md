---
title: "ContactsContainer"
source: https://docs.scriptable.app/contactscontainer/
upstreamLastModified: 2024-11-27
upstreamHash: af25acb04f4841e779a57cfdefffb25ac5e5b15e64b7f1cee9bae2a5a827714d
translationStatus: source
---
Collection of contacts.

If you're signed into multiple accounts on your device, you may have multiple contact containers. A contact can be in only one container. CardDAV accounts usually have a single container whereas Exchange accounts may have multiple containers. A container may have multiple groups. While a single contact can only belong to one container, a contact may belong to many groups.

## identifier

Identifier of the contacts container.

_Read-only._

```js
identifier: string
```

---

## name

Name of the contacts container.

_Read-only._

```js
name: string
```

---

## +default

Fetches default contacts container.

```js
static default(): Promise<ContactsContainer>
```

### Return value

_Promise_
Promise that provides the default contacts container when fulfilled.

---

## +all

Fetches all contacts containers.

```js
static all(): Promise<[ContactsContainer]>
```

### Return value

_Promise_
Promise that provides all contacts containers when fulfilled.

---

## +withIdentifier

Fetches a contacts container.

```js
static withIdentifier(identifier: string): Promise<ContactsContainer>
```

### Parameters

**identifier**
_string_
Identifier of the contacts container to fetch.

### Return value

_Promise_
Promise that provides the contacts container when fulfilled.

---
