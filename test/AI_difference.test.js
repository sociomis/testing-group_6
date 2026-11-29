import { expect } from 'chai'
import {
  readFile,
  writeFile
} from 'node:fs/promises'

const differencePath = new URL(
  '../src/difference.js',
  import.meta.url
)

const dependencyPath = new URL(
  '../src/isArrayLikeObject.js',
  import.meta.url
)

const workingStub = `
export default function isArrayLikeObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.length === 'number' &&
    Number.isInteger(value.length) &&
    value.length >= 0
  )
}
`

describe('difference [AI-generated test suite]', function () {
  let originalDependency
  let difference

  before(async function () {
    originalDependency = await readFile(
      dependencyPath,
      'utf8'
    )

    await writeFile(
      dependencyPath,
      workingStub,
      'utf8'
    )

    /*
     * The query parameter prevents Node from reusing a previously
     * cached difference.js module.
     */
    const module = await import(
      `${differencePath.href}?ai-test=${Date.now()}`
    )

    difference = module.default
  })

  after(async function () {
    await writeFile(
      dependencyPath,
      originalDependency,
      'utf8'
    )
  })

  it('[AI-generated] removes values contained in one exclusion array', function () {
    expect(
      difference([2, 1], [2, 3])
    ).to.deep.equal([1])
  })

  it('[AI-generated] removes values from multiple exclusion arrays', function () {
    expect(
      difference(
        [1, 2, 3, 4, 5],
        [2, 4],
        [1],
        [8, 9]
      )
    ).to.deep.equal([3, 5])
  })

  it('[AI-generated] removes every occurrence of an excluded value', function () {
    expect(
      difference([1, 2, 1, 3, 1], [1])
    ).to.deep.equal([2, 3])
  })

  it('[AI-generated] preserves duplicate values that are not excluded', function () {
    expect(
      difference([1, 2, 1, 3, 1], [2])
    ).to.deep.equal([1, 1, 3, 1])
  })

  it('[AI-generated] preserves the order of the input', function () {
    expect(
      difference([5, 1, 4, 2, 3], [1, 3])
    ).to.deep.equal([5, 4, 2])
  })

  it('[AI-generated] returns an empty array when all values are excluded', function () {
    expect(
      difference([1, 2, 3], [3, 2, 1])
    ).to.deep.equal([])
  })

  it('[AI-generated] handles an empty input array', function () {
    expect(
      difference([], [1, 2, 3])
    ).to.deep.equal([])
  })

  it('[AI-generated] returns a new array when no exclusions are supplied', function () {
    const input = [1, 2, 3]
    const result = difference(input)

    expect(result).to.deep.equal(input)
    expect(result).to.not.equal(input)
  })

  it('[AI-generated] does not mutate the input array', function () {
    const input = [1, 2, 3]
    const original = [...input]

    difference(input, [2])

    expect(input).to.deep.equal(original)
  })

  it('[AI-generated] does not mutate exclusion arrays', function () {
    const excluded = [2, 3]
    const original = [...excluded]

    difference([1, 2, 3], excluded)

    expect(excluded).to.deep.equal(original)
  })

  it('[AI-generated] removes NaN using SameValueZero comparison', function () {
    expect(
      difference([1, NaN, 2, NaN], [NaN])
    ).to.deep.equal([1, 2])
  })

  it('[AI-generated] treats positive zero and negative zero as equal', function () {
    expect(
      difference([-0, 1, 0, 2], [0])
    ).to.deep.equal([1, 2])

    expect(
      difference([0, 1, -0, 2], [-0])
    ).to.deep.equal([1, 2])
  })

  it('[AI-generated] compares objects by reference', function () {
    const retained = { id: 1 }
    const excluded = { id: 1 }

    expect(
      difference(
        [retained, excluded],
        [excluded]
      )
    ).to.deep.equal([retained])
  })

  it('[AI-generated] does not remove a structurally equal object', function () {
    const inputObject = { id: 1 }
    const differentReference = { id: 1 }

    expect(
      difference(
        [inputObject],
        [differentReference]
      )
    ).to.deep.equal([inputObject])
  })

  it('[AI-generated] handles null and undefined values', function () {
    expect(
      difference(
        [null, undefined, 0, false],
        [null],
        [undefined]
      )
    ).to.deep.equal([0, false])
  })

  it('[AI-generated] distinguishes values with different types', function () {
    expect(
      difference(
        [1, '1', true, 'true', null],
        [1, true]
      )
    ).to.deep.equal(['1', 'true', null])
  })

  it('[AI-generated] compares symbols by identity', function () {
    const retained = Symbol('value')
    const excluded = Symbol('value')

    expect(
      difference(
        [retained, excluded],
        [excluded]
      )
    ).to.deep.equal([retained])
  })

  it('[AI-generated] ignores null and undefined exclusion arguments', function () {
    expect(
      difference(
        [1, 2, 3],
        null,
        undefined,
        [2]
      )
    ).to.deep.equal([1, 3])
  })

  it('[AI-generated] ignores primitive exclusion arguments', function () {
    expect(
      difference(
        [1, 2, 3],
        1,
        'abc',
        true,
        [2]
      )
    ).to.deep.equal([1, 3])
  })

  it('[AI-generated] accepts an array-like object as input', function () {
    const arrayLike = {
      0: 'first',
      1: 'second',
      2: 'third',
      length: 3
    }

    expect(
      difference(arrayLike, ['second'])
    ).to.deep.equal(['first', 'third'])
  })

  it('[AI-generated] accepts an arguments object as input', function () {
    function runDifference() {
      return difference(arguments, [2])
    }

    expect(
      runDifference(1, 2, 3)
    ).to.deep.equal([1, 3])
  })

  it('[AI-generated] accepts an array-like exclusion object', function () {
    const excluded = {
      0: 2,
      1: 4,
      length: 2
    }

    expect(
      difference([1, 2, 3, 4], excluded)
    ).to.deep.equal([1, 3])
  })

  it('[AI-generated] flattens exclusion arguments only one level', function () {
    expect(
      difference([1, 2, 3], [[1, 2]])
    ).to.deep.equal([1, 2, 3])
  })

  it('[AI-generated] converts sparse input slots to undefined', function () {
    const sparse = []
    sparse.length = 2
    sparse[1] = 'present'

    expect(
      difference(sparse, [])
    ).to.deep.equal([undefined, 'present'])
  })

  it('[AI-generated] can remove undefined sparse slot values', function () {
    const sparse = []
    sparse.length = 2
    sparse[1] = 'present'

    expect(
      difference(sparse, [undefined])
    ).to.deep.equal(['present'])
  })

  it('[AI-generated] returns an empty array for null input', function () {
    expect(
      difference(null, [1, 2])
    ).to.deep.equal([])
  })

  it('[AI-generated] returns an empty array for undefined input', function () {
    expect(
      difference(undefined, [1, 2])
    ).to.deep.equal([])
  })

  it('[AI-generated] returns an empty array for string input', function () {
    expect(
      difference('abc', ['a'])
    ).to.deep.equal([])
  })

  it('[AI-generated] returns an empty array for numeric input', function () {
    expect(
      difference(123, [1, 2, 3])
    ).to.deep.equal([])
  })

  it('[AI-generated] returns an empty array for function input', function () {
    expect(
      difference(function example() {}, [])
    ).to.deep.equal([])
  })
})