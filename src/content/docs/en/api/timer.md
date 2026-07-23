---
title: "Timer"
source: https://docs.scriptable.app/timer/
upstreamLastModified: 2024-11-27
upstreamHash: fdfa19370f32c1dfb9f5c662c1bf7a47892cecc7e7bfed14046cd224554bb895
translationStatus: source
---
A timer that fires after a time interval has elapsed.

The timer fires after a specified time interval has elapsed. The timer can be repeating in which case it will fire multiple times.

## timeInterval

The frequency at which the timer fires, in milliseconds.

Be aware that the time interval is specified in setting. Defaults to 0, causing the timer to fire instantly.

```js
timeInterval: number
```

---

## repeats

Whether the timer should repeat.

A repeating timer will keep firing until it is invalidated. In contrast to non-repeating timers, repeating timers are not automatically invalidated. Defaults to false.

```js
repeats: bool
```

---

## -new Timer

Constructs a timer.

```js
new Timer()
```

Constructs a timer that fires after a specified time interval.

---

## -schedule

Schedules the timer.

```js
schedule(callback: fn())
```

Schedules the timer using its configuration. The supplied function is called when the timer fires. To stop the timer from firing, call the `invalidate()` function.

### Parameters

**callback**
_fn()_
The callback to be called when the timer fires.

---

## -invalidate

Stops the timer from firing.

```js
invalidate()
```

Stops the timer from firing ever again. Non-repeating timers are automatically invalidated after they have fired once. Repeating timers must be manually invalidated.

---

## +schedule

Schedules a timer.

```js
static schedule(timeInterval: number, repeats: bool, callback: fn()): Timer
```

This is a convenience function for creating a new timer. The created timer is instantly scheduled and will fire after the specified time interval.

### Parameters

**timeInterval**
_number_
The time interval to fire the timer at.

**repeats**
_bool_
Whether the timer should repeat or not.

**callback**
_fn()_
The callback to be called when the timer fires.

### Return value

_Timer_
The constructed timer.

---
