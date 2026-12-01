import { expect } from 'chai';
import slice from '../src/slice.js';

var array = [1, 2, 3, 4, 5, 6, 7]

describe('slice', function () {
    describe('does not slice by default', function () {
        it('returns array with no parameters', function(){
	        expect(slice(array)).to.deep.equal(array)
        });

        it('returns array with parameters of array length', function(){
	        expect(slice(array, 0, array.length)).to.deep.equal(array)
        });
    })
    
    describe('normal functionality', function () {
        it('slices correctly with one parameter', function () {
            expect(slice(array, 2)).to.deep.equal([3, 4, 5, 6, 7])
        });

        it('slices correctly with one negative parameter', function () {
            expect(slice(array, -2)).to.deep.equal([6, 7])
        });

        it('slices correctly with two valid parameters', function () {
            expect(slice(array, 1, 4)).to.deep.equal([2, 3, 4])
        });
    })
    
    describe('slicing with too large start and end ', function () {
        it('slices correctly with one too large parameter', function () {
            expect(slice(array, array.length + 1)).to.deep.equal([])
        });

        it('slices correctly with one too large negative parameter', function () {
            expect(slice(array, -array.length - 1)).to.deep.equal(array)
        });

        it('slices correctly with end being too large', function () {
            expect(slice(array, 1, array.length + 3)).to.deep.equal([2, 3, 4, 5, 6, 7])
        });
    })

    describe('works correctly with invalid inputs', function () {
        
        it('does not crash with empty array', function(){
	        expect(slice([])).to.deep.equal([])
        });
        
        it('does not crash with invalid parameter', function () {
            expect(slice(array, 'beans')).to.deep.equal([])
        });
    })

    

    

});