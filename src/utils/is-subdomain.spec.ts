import isSubdomain = require('./is-subdomain');

describe('isSubdomain', () => {
    it('returns 0 for a bare registrable domain', () => {
        expect(isSubdomain('example.com')).toBe(0);
    });

    it('returns 1 for a subdomain', () => {
        expect(isSubdomain('api.example.com')).toBe(1);
    });

    it('ignores a leading www.', () => {
        expect(isSubdomain('www.example.com')).toBe(0);
    });

    it('looks only at the hostname of a full URL', () => {
        expect(isSubdomain('https://example.com/page.html')).toBe(0);
        expect(isSubdomain('https://api.example.com/page.html')).toBe(1);
    });

    it('ignores port, query and fragment', () => {
        expect(isSubdomain('https://example.com:8080/a.b.c?x=1.2#y.z')).toBe(0);
    });
});
