import { expect } from 'chai'
import filter from '../src/filter.js'

describe('[AI-generated] filter test suite', function () {
  describe('[AI-generated] basic filtering', function () {
    it('[AI-generated] returns values for which the predicate is truthy', function () {
      const result = filter(
        [1, 2, 3, 4, 5],
        value => value % 2 === 0
      )

      expect(result).to.deep.equal([2, 4])
    })

    it('[AI-generated] returns all values when the predicate always returns true', function () {
      const input = [1, 2, 3]

      expect(
        filter(input, () => true)
      ).to.deep.equal([1, 2, 3])
    })

    it('[AI-generated] returns an empty array when the predicate always returns false', function () {
      expect(
        filter([1, 2, 3], () => false)
      ).to.deep.equal([])
    })

    it('[AI-generated] returns an empty array for an empty input array', function () {
      expect(
        filter([], () => true)
      ).to.deep.equal([])
    })

    it('[AI-generated] filters objects using one of their properties', function () {
      const users = [
        { user: 'barney', active: true },
        { user: 'fred', active: false },
        { user: 'pebbles', active: true }
      ]

      expect(
        filter(users, user => user.active)
      ).to.deep.equal([
        { user: 'barney', active: true },
        { user: 'pebbles', active: true }
      ])
    })

    it('[AI-generated] preserves the original order of retained values', function () {
      expect(
        filter(
          [5, 1, 4, 2, 3],
          value => value >= 3
        )
      ).to.deep.equal([5, 4, 3])
    })

    it('[AI-generated] preserves duplicate retained values', function () {
      expect(
        filter(
          [1, 2, 1, 3, 1],
          value => value === 1
        )
      ).to.deep.equal([1, 1, 1])
    })
  })

  describe('[AI-generated] predicate arguments', function () {
    it('[AI-generated] passes each value to the predicate', function () {
      const receivedValues = []

      filter([10, 20, 30], value => {
        receivedValues.push(value)
        return false
      })

      expect(receivedValues).to.deep.equal([10, 20, 30])
    })

    it('[AI-generated] passes the current index to the predicate', function () {
      const receivedIndexes = []

      filter([10, 20, 30], (value, index) => {
        receivedIndexes.push(index)
        return false
      })

      expect(receivedIndexes).to.deep.equal([0, 1, 2])
    })

    it('[AI-generated] passes the original array as the third predicate argument', function () {
      const input = [10, 20, 30]
      const receivedArrays = []

      filter(input, (value, index, array) => {
        receivedArrays.push(array)
        return false
      })

      expect(receivedArrays).to.have.lengthOf(3)

      for (const receivedArray of receivedArrays) {
        expect(receivedArray).to.equal(input)
      }
    })

    it('[AI-generated] can filter values using their indexes', function () {
      expect(
        filter(
          ['zero', 'one', 'two', 'three'],
          (value, index) => index % 2 === 0
        )
      ).to.deep.equal(['zero', 'two'])
    })

    it('[AI-generated] invokes the predicate exactly once per element', function () {
      let callCount = 0

      filter([1, 2, 3, 4], () => {
        callCount += 1
        return true
      })

      expect(callCount).to.equal(4)
    })

    it('[AI-generated] invokes the predicate from index zero to the final index', function () {
      const callOrder = []

      filter(['a', 'b', 'c'], (value, index) => {
        callOrder.push({ value, index })
        return false
      })

      expect(callOrder).to.deep.equal([
        { value: 'a', index: 0 },
        { value: 'b', index: 1 },
        { value: 'c', index: 2 }
      ])
    })
  })

  describe('[AI-generated] predicate truthiness', function () {
    it('[AI-generated] accepts non-boolean truthy predicate results', function () {
      const values = [0, 1, '', 'text', null, { id: 1 }]

      expect(
        filter(values, value => value)
      ).to.deep.equal([1, 'text', { id: 1 }])
    })

    it('[AI-generated] rejects non-boolean falsy predicate results', function () {
      const values = [0, false, '', null, undefined, NaN]

      expect(
        filter(values, value => value)
      ).to.deep.equal([])
    })

    it('[AI-generated] treats an object returned by the predicate as truthy', function () {
      expect(
        filter([1, 2], () => ({}))
      ).to.deep.equal([1, 2])
    })

    it('[AI-generated] treats an empty string returned by the predicate as falsy', function () {
      expect(
        filter([1, 2], () => '')
      ).to.deep.equal([])
    })
  })

  describe('[AI-generated] special values', function () {
    it('[AI-generated] can retain null values', function () {
      expect(
        filter(
          [null, 1, null, 2],
          value => value === null
        )
      ).to.deep.equal([null, null])
    })

    it('[AI-generated] can retain undefined values', function () {
      expect(
        filter(
          [undefined, 1, undefined],
          value => value === undefined
        )
      ).to.deep.equal([undefined, undefined])
    })

    it('[AI-generated] can retain NaN values', function () {
      const result = filter(
        [1, NaN, 2, NaN],
        Number.isNaN
      )

      expect(result).to.have.lengthOf(2)
      expect(result.every(Number.isNaN)).to.equal(true)
    })

    it('[AI-generated] preserves object references', function () {
      const first = { id: 1 }
      const second = { id: 2 }

      const result = filter(
        [first, second],
        value => value.id === 1
      )

      expect(result).to.have.lengthOf(1)
      expect(result[0]).to.equal(first)
    })

    it('[AI-generated] preserves symbol references', function () {
      const retained = Symbol('retained')
      const rejected = Symbol('rejected')

      const result = filter(
        [retained, rejected],
        value => value === retained
      )

      expect(result).to.deep.equal([retained])
      expect(result[0]).to.equal(retained)
    })
  })

  describe('[AI-generated] null and undefined input', function () {
    it('[AI-generated] returns an empty array for null input', function () {
      let callCount = 0

      const result = filter(null, () => {
        callCount += 1
        return true
      })

      expect(result).to.deep.equal([])
      expect(callCount).to.equal(0)
    })

    it('[AI-generated] returns an empty array for undefined input', function () {
      let callCount = 0

      const result = filter(undefined, () => {
        callCount += 1
        return true
      })

      expect(result).to.deep.equal([])
      expect(callCount).to.equal(0)
    })
  })

  describe('[AI-generated] array-like inputs', function () {
    it('[AI-generated] filters an array-like object', function () {
      const arrayLike = {
        0: 'first',
        1: 'second',
        2: 'third',
        length: 3
      }

      expect(
        filter(
          arrayLike,
          value => value !== 'second'
        )
      ).to.deep.equal(['first', 'third'])
    })

    it('[AI-generated] filters an arguments object', function () {
      function filterArguments() {
        return filter(
          arguments,
          value => value > 1
        )
      }

      expect(
        filterArguments(1, 2, 3)
      ).to.deep.equal([2, 3])
    })

    it('[AI-generated] filters characters from a string input', function () {
      expect(
        filter(
          'abcd',
          character => character === 'b' || character === 'd'
        )
      ).to.deep.equal(['b', 'd'])
    })

    it('[AI-generated] returns an empty array for a zero-length array-like object', function () {
      expect(
        filter(
          { length: 0 },
          () => true
        )
      ).to.deep.equal([])
    })
  })

  describe('[AI-generated] sparse arrays', function () {
    it('[AI-generated] visits every index in a sparse array', function () {
      const sparse = []
      sparse.length = 3
      sparse[1] = 'present'

      const visitedIndexes = []

      filter(sparse, (value, index) => {
        visitedIndexes.push(index)
        return false
      })

      expect(visitedIndexes).to.deep.equal([0, 1, 2])
    })

    it('[AI-generated] passes undefined for missing sparse-array values', function () {
      const sparse = []
      sparse.length = 3
      sparse[1] = 'present'

      expect(
        filter(
          sparse,
          value => value === undefined
        )
      ).to.deep.equal([undefined, undefined])
    })

    it('[AI-generated] returns a dense result for matching sparse values', function () {
      const sparse = []
      sparse.length = 3
      sparse[1] = 'present'

      const result = filter(sparse, () => true)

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

  describe('[AI-generated] mutation and return value', function () {
    it('[AI-generated] does not mutate the input array', function () {
      const input = [1, 2, 3, 4]
      const original = [...input]

      filter(input, value => value > 2)

      expect(input).to.deep.equal(original)
    })

    it('[AI-generated] returns a new array when every value is retained', function () {
      const input = [1, 2, 3]
      const result = filter(input, () => true)

      expect(result).to.deep.equal(input)
      expect(result).to.not.equal(input)
    })

    it('[AI-generated] returns a new array when no value is retained', function () {
      const firstResult = filter([1, 2], () => false)
      const secondResult = filter([1, 2], () => false)

      expect(firstResult).to.deep.equal([])
      expect(secondResult).to.deep.equal([])
      expect(firstResult).to.not.equal(secondResult)
    })
  })

  describe('[AI-generated] error propagation', function () {
    it('[AI-generated] propagates an error thrown by the predicate', function () {
      const expectedError = new Error('predicate failure')

      expect(() => {
        filter([1, 2, 3], value => {
          if (value === 2) {
            throw expectedError
          }

          return true
        })
      }).to.throw(expectedError)
    })

    it('[AI-generated] throws when a nonempty array is passed without a predicate', function () {
      expect(() => {
        filter([1])
      }).to.throw(TypeError)
    })

    it('[AI-generated] does not invoke a missing predicate for an empty array', function () {
      expect(() => {
        filter([])
      }).to.not.throw()
    })
  })
})