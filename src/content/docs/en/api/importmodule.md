---
title: "importModule"
source: https://docs.scriptable.app/importmodule/
upstreamLastModified: 2024-11-27
upstreamHash: c5986c53baffc4bf38c785c697aa7b9b75c9bed5bd3fb5f393aec5330f640140
translationStatus: source
---
_Imports module with specified name._

```js
importModule(name: string)
```

Modules are imported by specifying the name of the file. For example, to import the file `foo.js`, call `importModule('foo')`. Including the file extension is optional. Scriptable will look for modules in the following directories, in order:

- Relative to the file the module is imported into.

- In Scriptables folder in iCloud if you have iCloud Drive enabled. This folder is accessible from the Files app.

- In Scriptables "app group" folder which is not accessible to the user but your scripts are stored in this folder if you do not have iCloud Drive enabled.

- In Scriptables local folder. This folder is accessible from the Files app.

You can specify a file path rather than the name of a file e.g. `importModule('/lib/foo')`. If the path points to a directory, Scriptable will look for a file named `index.js` in the directory.

The `importModule` function returns `module.exports` of the imported module.

Consider the following file.

```js
let circle = importModule('circle')
let r = 2
let area = circle.area(r)
log('Area of circle: ' + area)
```

The file imports the module `circle.js` which has the following contents.

```js
module.exports.area = (r) => {
return Math.PI * Math.pow(r, 2)
}

module.exports.circumference = (r) => {
return 2 * Math.PI * r
}
```

The `circle.js` module exports the functions `area` and `circumference`.

For more information about modules, refer to the documentation on the `module` variable.

## Parameters

**name**
_string_
Name of the module to import.

---
