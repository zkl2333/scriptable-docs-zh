---
title: "XMLParser"
source: https://docs.scriptable.app/xmlparser/
upstreamLastModified: 2024-11-27
upstreamHash: daca221f37232534a56479948dce9150073daacee349bc3797dab02a5c0721cb
translationStatus: source
---
Event driven XML parser.

The XMLParser is an event driven XML parser that calls provided callback functions when it encounters elements to be parsed. It does not iself do any parsing.

## didStartDocument

Function called when the parser begins parsing a document.

```js
didStartDocument: fn()
```

---

## didEndDocument

Function called when the parser ends parsing a document.

When the parser calls the function, it has successfully completed parsing the document.

```js
didEndDocument: fn()
```

---

## didStartElement

Function called when starting to parse an element.

Called by the parser when it encounters a start tag for an element. The function takes the element name as a parameter as well as a key value pair containing all the attributes associated with the element.

Use this function to update your state and prepare for receiving the characters of the element. After this function is called, the parser will call the foundCharacters callback function with all or parts of the characters of the element.

```js
didStartElement: fn(string, {string: string})
```

---

## didEndElement

Function called when ended parsing an element.

Called by the parser when it encounters an end tag for an element. The function takes the element name as a parameter.

```js
didEndElement: fn()
```

---

## foundCharacters

Function called when the parser finds characters of an element.

The parser calls this function with a string whenever it finds characters for the current element. This function may be called several times for a single element.

```js
foundCharacters: fn()
```

---

## parseErrorOccurred

Function called when the parser encounters an error.

The parser will call this function when it encounters a fatal error preventing it from continuing to parse. When the function is called the parsing is stopped.

```js
parseErrorOccurred: fn()
```

---

## string

XML string to be parsed.

```js
string: string
```

---

## -new XMLParser

Constructs an XMLParser.

```js
new XMLParser(string: string)
```

Constructs an event driven XML parser. It does not do any parsing on its own and therefore the callback functions must be set before starting to parse.

### Parameters

**string**
_string_
XML string to be parsed.

---

## -parse

Starts parsing.

```js
parse(): bool
```

Before calling this function you should ensure that the parser is correctly configured, i.e. the necessary callback functions should be set.

### Return value

_bool_
Whether parsing was successfully started.

---
