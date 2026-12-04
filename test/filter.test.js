import { expect } from 'chai';
import filter from '../src/filter.js';

const users = [
   { 'user': 'barney', 'active': true },
   { 'user': 'fred',   'active': false }
]


const users2 = [
   { 'user': 'barney', 'vip': true },
   { 'user': 'fred',   'vip': false }
]

describe('[Test plan function] filter', function() {
    it('returns empty array when called with an empty array and a predicate', function() {
        expect(filter([], ({ active }) => active)).to.deep.equal([]);
    });
    it('returns empty array when called with an empty array and no element evaluates true from predicate', function() {
        expect(filter([], ({user}) => user === 'tom')).to.deep.equal([]);
    });
    it('returns empty array when no element evaluates true from predicate', function() {
        expect(filter(users, ({user}) => user === 'tom')).to.deep.equal([]);
    });
    it('returns an array of elements that evaluate true from the predicate', function() {
        expect(filter(users, ({ active }) => active)).to.deep.equal([{ user: 'barney', active: true }]);
    });
    it('throws exception when predicate returns invalid type', function() {
        expect(() => filter(users, 'hello')).to.throw();
    });
});
