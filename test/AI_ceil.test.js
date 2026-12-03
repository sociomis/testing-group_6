import { expect } from 'chai'
import ceil from '../src/ceil.js'

describe('[AI-generated] ceil test suite', function () {
  describe('[AI-generated] default precision', function () {
    it('[AI-generated] rounds a positive decimal upward to an integer', function () {
      expect(ceil(4.006)).to.equal(5)
    })

    it('[AI-generated] leaves a positive integer unchanged', function () {
      expect(ceil(4)).to.equal(4)
    })

    it('[AI-generated] rounds a positive value below one upward to one', function () {
      expect(ceil(0.001)).to.equal(1)
    })

    it('[AI-generated] returns zero for zero', function () {
      expect(ceil(0)).to.equal(0)
    })

    it('[AI-generated] rounds a negative decimal toward positive infinity', function () {
      expect(ceil(-4.006)).to.equal(-4)
    })

    it('[AI-generated] leaves a negative integer unchanged', function () {
      expect(ceil(-4)).to.equal(-4)
    })

    it('[AI-generated] rounds a negative value between minus one and zero to negative zero', function () {
      const result = ceil(-0.5)

      expect(Object.is(result, -0)).to.equal(true)
    })
  })

  describe('[AI-generated] positive precision', function () {
    it('[AI-generated] rounds upward to one decimal place', function () {
      expect(
        ceil(6.004, 1)
      ).to.equal(6.1)
    })

    it('[AI-generated] rounds upward to two decimal places', function () {
      expect(
        ceil(6.004, 2)
      ).to.equal(6.01)
    })

    it('[AI-generated] rounds upward to three decimal places', function () {
      expect(
        ceil(6.0001, 3)
      ).to.equal(6.001)
    })

    it('[AI-generated] leaves an exactly represented value unchanged', function () {
      expect(
        ceil(6.01, 2)
      ).to.equal(6.01)
    })

    it('[AI-generated] rounds a small positive value at four decimal places', function () {
      expect(
        ceil(0.00001, 4)
      ).to.equal(0.0001)
    })

    it('[AI-generated] rounds a negative value upward at two decimal places', function () {
      expect(
        ceil(-6.004, 2)
      ).to.equal(-6)
    })

    it('[AI-generated] rounds another negative value toward positive infinity', function () {
      expect(
        ceil(-6.006, 2)
      ).to.equal(-6)
    })
  })

  describe('[AI-generated] negative precision', function () {
    it('[AI-generated] rounds upward to the nearest ten', function () {
      expect(
        ceil(6040, -1)
      ).to.equal(6040)
    })

    it('[AI-generated] rounds upward to the nearest hundred', function () {
      expect(
        ceil(6040, -2)
      ).to.equal(6100)
    })

    it('[AI-generated] rounds upward to the nearest thousand', function () {
      expect(
        ceil(6040, -3)
      ).to.equal(7000)
    })

    it('[AI-generated] leaves an exact multiple unchanged', function () {
      expect(
        ceil(6000, -3)
      ).to.equal(6000)
    })

    it('[AI-generated] rounds a negative number upward to the nearest hundred', function () {
      expect(
        ceil(-6040, -2)
      ).to.equal(-6000)
    })

    it('[AI-generated] rounds a small positive number upward to ten', function () {
      expect(
        ceil(1, -1)
      ).to.equal(10)
    })
  })

  describe('[AI-generated] omitted and special precision values', function () {
    it('[AI-generated] uses zero precision when precision is omitted', function () {
      expect(
        ceil(4.006)
      ).to.equal(5)
    })

    it('[AI-generated] uses zero precision when precision is undefined', function () {
      expect(
        ceil(4.006, undefined)
      ).to.equal(5)
    })

    it('[AI-generated] handles explicit zero precision', function () {
      expect(
        ceil(4.006, 0)
      ).to.equal(5)
    })

    it('[AI-generated] handles negative zero precision as zero', function () {
      expect(
        ceil(4.006, -0)
      ).to.equal(5)
    })

    it('[AI-generated] coerces null precision to zero', function () {
      expect(
        ceil(4.006, null)
      ).to.equal(5)
    })

    it('[AI-generated] truncates fractional positive precision', function () {
      expect(
        ceil(6.004, 2.8)
      ).to.equal(6.01)
    })

    it('[AI-generated] truncates fractional negative precision', function () {
      expect(
        ceil(6040, -2.8)
      ).to.equal(6100)
    })
  })

  describe('[AI-generated] number coercion', function () {
    it('[AI-generated] coerces a numeric string', function () {
      expect(
        ceil('4.006')
      ).to.equal(5)
    })

    it('[AI-generated] coerces a numeric string with precision', function () {
      expect(
        ceil('6.004', 2)
      ).to.equal(6.01)
    })

    it('[AI-generated] coerces a numeric precision string', function () {
      expect(
        ceil(6.004, '2')
      ).to.equal(6.01)
    })

    it('[AI-generated] coerces null to zero', function () {
      expect(
        ceil(null)
      ).to.equal(0)
    })

    it('[AI-generated] coerces false to zero', function () {
      expect(
        ceil(false)
      ).to.equal(0)
    })

    it('[AI-generated] coerces true to one', function () {
      expect(
        ceil(true)
      ).to.equal(1)
    })

    it('[AI-generated] handles an object with a numeric valueOf result', function () {
      const value = {
        valueOf() {
          return 4.006
        }
      }

      expect(ceil(value)).to.equal(5)
    })

    it('[AI-generated] returns NaN for a nonnumeric string', function () {
      expect(
        Number.isNaN(ceil('not a number'))
      ).to.equal(true)
    })

    it('[AI-generated] returns NaN for undefined', function () {
      expect(
        Number.isNaN(ceil(undefined))
      ).to.equal(true)
    })
  })

  describe('[AI-generated] special numeric values', function () {
    it('[AI-generated] preserves positive infinity', function () {
      expect(
        ceil(Infinity)
      ).to.equal(Infinity)
    })

    it('[AI-generated] preserves negative infinity', function () {
      expect(
        ceil(-Infinity)
      ).to.equal(-Infinity)
    })

    it('[AI-generated] preserves NaN', function () {
      expect(
        Number.isNaN(ceil(NaN))
      ).to.equal(true)
    })

    it('[AI-generated] preserves positive zero', function () {
      const result = ceil(0)

      expect(Object.is(result, 0)).to.equal(true)
      expect(Object.is(result, -0)).to.equal(false)
    })

    it('[AI-generated] preserves negative zero', function () {
      const result = ceil(-0)

      expect(Object.is(result, -0)).to.equal(true)
    })
  })

  describe('[AI-generated] floating-point edge cases', function () {
    it('[AI-generated] handles decimal precision without ordinary multiplication errors', function () {
      expect(
        ceil(1.005, 2)
      ).to.equal(1.01)
    })

    it('[AI-generated] handles a value immediately above an exact decimal boundary', function () {
      expect(
        ceil(1.0000001, 6)
      ).to.equal(1.000001)
    })

    it('[AI-generated] handles a very small positive number', function () {
      expect(
        ceil(1e-7, 7)
      ).to.equal(1e-7)
    })

    it('[AI-generated] rounds a very small positive number at lower precision', function () {
      expect(
        ceil(1e-7, 6)
      ).to.equal(0.000001)
    })

    it('[AI-generated] rounds a large number using negative precision', function () {
      expect(
        ceil(123456789, -5)
      ).to.equal(123500000)
    })
  })

  describe('[AI-generated] mathematical invariants', function () {
    it('[AI-generated] never returns less than the input at zero precision', function () {
      const values = [
        -100.9,
        -5.5,
        -0.1,
        0,
        0.1,
        5.5,
        100.9
      ]

      for (const value of values) {
        expect(ceil(value)).to.be.at.least(value)
      }
    })

    it('[AI-generated] returns an integer at zero precision', function () {
      const values = [
        -10.9,
        -1.1,
        0,
        1.1,
        10.9
      ]

      for (const value of values) {
        expect(Number.isInteger(ceil(value))).to.equal(true)
      }
    })

    it('[AI-generated] is idempotent when called repeatedly with the same precision', function () {
      const values = [
        6.004,
        -6.004,
        0.001,
        123.456
      ]

      const precisions = [-2, 0, 2]

      for (const value of values) {
        for (const precision of precisions) {
          const rounded = ceil(value, precision)

          expect(
            ceil(rounded, precision)
          ).to.equal(rounded)
        }
      }
    })
  })
})