import { expect } from 'chai'
import slice from '../src/slice.js'

describe('slice [AI-generated test suite]', function () {
  describe('basic slicing [AI-generated]', function () {
    it('[AI-generated] returns values from start up to but not including end', function () {
      expect(
        slice([1, 2, 3, 4], 1, 3)
      ).to.deep.equal([2, 3])
    })

    it('[AI-generated] returns all values from start when end is omitted', function () {
      expect(
        slice([1, 2, 3, 4], 2)
      ).to.deep.equal([3, 4])
    })

    it('[AI-generated] returns the entire array when start and end are omitted', function () {
      expect(
        slice([1, 2, 3, 4])
      ).to.deep.equal([1, 2, 3, 4])
    })

    it('[AI-generated] uses zero as start when start is null', function () {
      expect(
        slice([1, 2, 3, 4], null, 2)
      ).to.deep.equal([1, 2])
    })

    it('[AI-generated] uses the array length when end is undefined', function () {
      expect(
        slice([1, 2, 3, 4], 1, undefined)
      ).to.deep.equal([2, 3, 4])
    })

    it('[AI-generated] returns an empty array when start equals end', function () {
      expect(
        slice([1, 2, 3, 4], 2, 2)
      ).to.deep.equal([])
    })

    it('[AI-generated] returns an empty array when start is greater than end', function () {
      expect(
        slice([1, 2, 3, 4], 3, 1)
      ).to.deep.equal([])
    })

    it('[AI-generated] can return the first element', function () {
      expect(
        slice([1, 2, 3, 4], 0, 1)
      ).to.deep.equal([1])
    })

    it('[AI-generated] can return the final element', function () {
      expect(
        slice([1, 2, 3, 4], 3, 4)
      ).to.deep.equal([4])
    })
  })

  describe('negative indexes [AI-generated]', function () {
    it('[AI-generated] treats a negative start as an offset from the end', function () {
      expect(
        slice([1, 2, 3, 4], -2)
      ).to.deep.equal([3, 4])
    })

    it('[AI-generated] treats a negative end as an offset from the end', function () {
      expect(
        slice([1, 2, 3, 4], 0, -1)
      ).to.deep.equal([1, 2, 3])
    })

    it('[AI-generated] handles both start and end as negative indexes', function () {
      expect(
        slice([1, 2, 3, 4, 5], -4, -1)
      ).to.deep.equal([2, 3, 4])
    })

    it('[AI-generated] clamps a start before the beginning to zero', function () {
      expect(
        slice([1, 2, 3], -10, 2)
      ).to.deep.equal([1, 2])
    })

    it('[AI-generated] returns an empty array when a negative end is before the beginning', function () {
      expect(
        slice([1, 2, 3], 0, -10)
      ).to.deep.equal([])
    })

    it('[AI-generated] treats negative zero as zero', function () {
      expect(
        slice([1, 2, 3], -0, 2)
      ).to.deep.equal([1, 2])
    })
  })

  describe('empty and invalid input [AI-generated]', function () {
    it('[AI-generated] returns an empty array for an empty input array', function () {
      expect(
        slice([], 0, 2)
      ).to.deep.equal([])
    })

    it('[AI-generated] returns an empty array for null', function () {
      expect(
        slice(null, 0, 2)
      ).to.deep.equal([])
    })

    it('[AI-generated] returns an empty array for undefined', function () {
      expect(
        slice(undefined, 0, 2)
      ).to.deep.equal([])
    })

    it('[AI-generated] returns an empty array for an array-like object with zero length', function () {
      expect(
        slice({ length: 0 }, 0, 2)
      ).to.deep.equal([])
    })
  })

  describe('indexes outside the array [AI-generated]', function () {
    it('[AI-generated] returns an empty array when start equals the array length', function () {
      expect(
        slice([1, 2, 3], 3)
      ).to.deep.equal([])
    })

    it('[AI-generated] returns an empty array when start exceeds the array length', function () {
      expect(
        slice([1, 2, 3], 10)
      ).to.deep.equal([])
    })

    it('[AI-generated] clamps an end beyond the array length to the array length', function () {
      expect(
        slice([1, 2, 3], 1, 10)
      ).to.deep.equal([2, 3])
    })

    it('[AI-generated] handles start and end beyond the array length', function () {
      expect(
        slice([1, 2, 3], 5, 10)
      ).to.deep.equal([])
    })
  })

  describe('return value and mutation [AI-generated]', function () {
    it('[AI-generated] returns a new array when the whole input is selected', function () {
      const input = [1, 2, 3]
      const result = slice(input)

      expect(result).to.deep.equal(input)
      expect(result).to.not.equal(input)
    })

    it('[AI-generated] does not mutate the input array', function () {
      const input = [1, 2, 3, 4]
      const original = [...input]

      slice(input, 1, 3)

      expect(input).to.deep.equal(original)
    })

    it('[AI-generated] preserves object references in the returned array', function () {
      const first = { id: 1 }
      const second = { id: 2 }

      const result = slice([first, second], 0, 1)

      expect(result).to.deep.equal([first])
      expect(result[0]).to.equal(first)
    })

    it('[AI-generated] preserves nested array references', function () {
      const nested = [1, 2]

      const result = slice([nested], 0, 1)

      expect(result).to.deep.equal([[1, 2]])
      expect(result[0]).to.equal(nested)
    })
  })

  describe('dense array behavior [AI-generated]', function () {
    it('[AI-generated] converts sparse slots into explicit undefined values', function () {
      const sparse = []
      sparse.length = 3
      sparse[1] = 'present'

      const result = slice(sparse)

      expect(result).to.deep.equal([
        undefined,
        'present',
        undefined
      ])

      expect(0 in result).to.equal(true)
      expect(1 in result).to.equal(true)
      expect(2 in result).to.equal(true)
    })

    it('[AI-generated] returns a dense partial slice from a sparse array', function () {
      const sparse = []
      sparse.length = 4
      sparse[2] = 'present'

      const result = slice(sparse, 1, 4)

      expect(result).to.deep.equal([
        undefined,
        'present',
        undefined
      ])

      expect(Object.keys(result)).to.deep.equal([
        '0',
        '1',
        '2'
      ])
    })
  })

  describe('array-like input [AI-generated]', function () {
    it('[AI-generated] slices an array-like object', function () {
      const arrayLike = {
        0: 'first',
        1: 'second',
        2: 'third',
        length: 3
      }

      expect(
        slice(arrayLike, 1, 3)
      ).to.deep.equal(['second', 'third'])
    })

    it('[AI-generated] slices an arguments object', function () {
      function performSlice() {
        return slice(arguments, 1, 3)
      }

      expect(
        performSlice('first', 'second', 'third', 'fourth')
      ).to.deep.equal(['second', 'third'])
    })

    it('[AI-generated] slices a string as an array-like value', function () {
      expect(
        slice('abcd', 1, 3)
      ).to.deep.equal(['b', 'c'])
    })
  })

  describe('special values [AI-generated]', function () {
    it('[AI-generated] preserves undefined values', function () {
      expect(
        slice([1, undefined, 3], 1, 2)
      ).to.deep.equal([undefined])
    })

    it('[AI-generated] preserves null values', function () {
      expect(
        slice([1, null, 3], 1, 2)
      ).to.deep.equal([null])
    })

    it('[AI-generated] preserves NaN values', function () {
      const result = slice([1, NaN, 3], 1, 2)

      expect(result).to.have.lengthOf(1)
      expect(result[0]).to.satisfy(Number.isNaN)
    })

    it('[AI-generated] preserves symbols', function () {
      const value = Symbol('value')
      const result = slice([1, value, 3], 1, 2)

      expect(result).to.deep.equal([value])
      expect(result[0]).to.equal(value)
    })

    it('[AI-generated] preserves false and zero values', function () {
      expect(
        slice([false, 0, '', 1], 0, 3)
      ).to.deep.equal([false, 0, ''])
    })
  })

  describe('index coercion [AI-generated]', function () {
    it('[AI-generated] accepts numeric strings as indexes', function () {
      expect(
        slice([1, 2, 3, 4], '1', '3')
      ).to.deep.equal([2, 3])
    })

    it('[AI-generated] treats false as index zero', function () {
      expect(
        slice([1, 2, 3], false, 2)
      ).to.deep.equal([1, 2])
    })

    it('[AI-generated] truncates a fractional start index', function () {
      expect(
        slice([1, 2, 3, 4], 1.8, 3)
      ).to.deep.equal([2, 3])
    })

    it('[AI-generated] truncates a fractional end index', function () {
      expect(
        slice([1, 2, 3, 4], 1, 3.8)
      ).to.deep.equal([2, 3])
    })
  })
})