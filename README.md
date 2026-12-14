# @plylang/effect

Suspended synchronous side effects (Effect), exception catching (catch, tryEffect, ensure), and effectful control flow.

- [Clock](#plylangeffectclock)
- [Random](#plylangeffectrandom)

### Types

#### `.newtype Effect a = ( -- a ) ;`

A suspended side-effecting computation. Zero-overhead newtype over a nullary thunk.

#### `.foreign Thrown ;`

An opaque value thrown at runtime and caught by catch.

### Instances

- `Functor Effect`
- `Apply Effect`
- `Applicative Effect`
- `Chain Effect`
- `Monad Effect`
- `Semigroup a => Semigroup ( Effect a )`
- `Monoid a => Monoid ( Effect a )`

### Words

#### `.def perform ( ( Effect a ) -- a ) ;`

Runs a suspended effect and returns its result.

```ply
[ 42 ] Effect perform  ' => 42
```

#### `.def catch ( ( -- a ) ( Thrown -- a ) -- a ) ;`

Runs the first quotation, catching any thrown error with the second quotation.

```ply
[ 7 ] [ drop 0 ] catch              ' => 7
[ "boom" throw ] [ message ] catch  ' => "boom"
```

#### `.def tryEffect ( ( Effect a ) -- ( Effect ( Either Thrown a ) ) ) ;`

Suspends an effect that catches any thrown error into Left.

```ply
[ 5 ] Effect tryEffect perform  ' => 5 Right
```

#### `.def throwEffect ( Str -- ( Effect a ) ) ;`

Suspends an effect that throws the given error message when performed.

```ply
"boom" throwEffect tryEffect perform [ Left -> Left>> message, Right -> drop "" ] call  ' => "boom"
```

#### `.def ensure ( ( -- a ) ( -- ) -- a ) ;`

Runs the first quotation and guarantees the cleanup quotation runs afterwards.

```ply
[ 9 ] [] ensure  ' => 9
```

#### `.def message ( Thrown -- Str ) ;`

Extracts a readable string message from a caught Thrown value.

#### `.def when ( Bool ( Effect Unit ) -- ( Effect Unit ) ) ;`

Runs the effect when the condition is true, otherwise does nothing.

```ply
true [ unit ] Effect when perform          ' => unit
false [ "bad" throw ] Effect when perform  ' => unit
```

#### `.def unless ( Bool ( Effect Unit ) -- ( Effect Unit ) ) ;`

Runs the effect when the condition is false, otherwise does nothing.

```ply
true [ "bad" throw ] Effect unless perform  ' => unit
false [ unit ] Effect unless perform        ' => unit
```

#### `.def whileEffect ( ( Effect Bool ) ( Effect Unit ) -- ( Effect Unit ) ) ;`

Repeats the action while the condition effect returns true.

```ply
[ false ] Effect [ "bad" throw ] Effect whileEffect perform  ' => unit
```

#### `.def untilEffect ( ( Effect Bool ) -- ( Effect Unit ) ) ;`

Repeats the effect until it returns true.

```ply
[ true ] Effect untilEffect perform  ' => unit
```

---

## @plylang/effect/Clock

Wall-clock time effects (Unix epoch milliseconds).

### Words

#### `.def nowMs ( -- ( Effect Num ) ) ;`

Suspends reading the current Unix epoch timestamp in milliseconds.

```ply
nowMs perform 1700000000000 gt  ' => true
```

---

## @plylang/effect/Random

Random number and cryptographic UUID effects.

### Words

#### `.def randomFloat ( -- ( Effect Num ) ) ;`

Suspends generating a uniform floating-point number in [0, 1).

```ply
randomFloat perform dup 0 gte swap 1 lt and  ' => true
```

#### `.def randomUuid ( -- ( Effect Str ) ) ;`

Suspends generating a cryptographic RFC 4122 v4 UUID string.

```ply
randomUuid perform randomUuid perform notEqual  ' => true
```

