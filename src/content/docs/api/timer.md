---
title: "Timer"
description: "在时间间隔过后触发的计时器。"
source: https://docs.scriptable.app/timer/
upstreamLastModified: 2024-11-27
upstreamHash: fdfa19370f32c1dfb9f5c662c1bf7a47892cecc7e7bfed14046cd224554bb895
translationStatus: draft
---

在时间间隔过后触发的计时器。

计时器在指定的时间间隔过后触发。计时器可以重复，在这种情况下它将多次触发。

## timeInterval

计时器触发的频率，以毫秒为单位。

请注意，时间间隔以毫秒为单位指定。默认为 0，导致计时器立即触发。

```js
timeInterval: number
```

---

## repeats

计时器是否应重复。

重复的计时器将持续触发直到被置为无效。与非重复计时器不同，重复计时器不会自动置为无效。默认为 false。

```js
repeats: bool
```

---

## -new Timer

构造一个计时器。

```js
new Timer()
```

构造一个在指定时间间隔后触发的计时器。

---

## -schedule

安排计时器。

```js
schedule(callback: fn())
```

使用其配置安排计时器。当计时器触发时，调用提供的函数。要阻止计时器触发，请调用 `invalidate()` 函数。

### Parameters

**callback**
_fn()_
计时器触发时要调用的回调。

---

## -invalidate

阻止计时器触发。

```js
invalidate()
```

永久阻止计时器再次触发。非重复计时器在触发一次后会自动置为无效。重复计时器必须手动置为无效。

---

## +schedule

安排一个计时器。

```js
static schedule(timeInterval: number, repeats: bool, callback: fn()): Timer
```

这是创建新计时器的便捷函数。创建的计时器会立即被安排，并将在指定的时间间隔后触发。

### Parameters

**timeInterval**
_number_
触发计时器的时间间隔。

**repeats**
_bool_
计时器是否应重复。

**callback**
_fn()_
计时器触发时要调用的回调。

### Return value

_Timer_
构造的计时器。

---
