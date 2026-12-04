import { expect } from 'chai';
import ceil from '../src/ceil.js';

describe('[Test plan function] ceil', function () {
  describe('normal functionality', function () {
    it('rounds a positive decimal up to the next integer', function () {
      expect(ceil(4.006)).to.equal(5);
    });

    it('leaves an integer unchanged', function () {
      expect(ceil(5)).to.equal(5);
    });

    it('rounds a negative decimal toward positive infinity', function () {
      expect(ceil(-4.006)).to.equal(-4);
    });
  });

  describe('rounds with positive precision', function () {
    it('rounds up to two decimal places', function () {
      expect(ceil(6.004, 2)).to.equal(6.01);
    });

    it('leaves a number unchanged when it already has the requested precision', function () {
      expect(ceil(6.01, 2)).to.equal(6.01);
    });

    it('rounds a negative number toward positive infinity', function () {
      expect(ceil(-6.006, 2)).to.equal(-6);
    });
  });

  describe('rounds with negative precision', function () {
    it('rounds up to nearest ten', function () {
      expect(ceil(6.004, -1)).to.equal(10);
    });

    it('rounds up to nearest hundred', function () {
      expect(ceil(6.01, -2)).to.equal(100);
    });

    it('rounds up to nearest ten but bigger', function () {
      expect(ceil(41, -1)).to.equal(50);
    });

    it('rounds up to nearest hundred but bigger', function () {
      expect(ceil(5030, -2)).to.equal(5100);
    });
  });

  describe('unusual parameters', function () {
    it('works with NaN', function () {
      expect(ceil(NaN)).to.be.NaN;
    });

    it('return NaN when given a string', function () {
      expect(ceil('bean', 2)).to.be.NaN;
    });

    it('return NaN when given a undefined', function () {
      expect(ceil(undefined , 2)).to.be.NaN;
    });

   
  });

  
});
