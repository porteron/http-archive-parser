import isSubdomain = require('./is-subdomain');

describe('isSubdomain', () => {
  it('returns 0 for a full URL on a registrable domain, ignoring dots in the path', () => {
    expect(isSubdomain('https://example.com/page.html')).toBe(0);
    expect(isSubdomain('https://example.com/a.b.c.html?x=1.2.3')).toBe(0);
  });

  it('returns 1 for a full URL whose hostname has a subdomain', () => {
    expect(isSubdomain('https://a.example.com/page')).toBe(1);
    expect(isSubdomain('https://a.b.example.com:8080/x?y=a.b.c')).toBe(1);
  });

  it('returns 0 for a bare registrable domain and 1 for a bare subdomain', () => {
    expect(isSubdomain('example.com')).toBe(0);
    expect(isSubdomain('sub.example.com')).toBe(1);
  });

  it('treats a leading www. as not a subdomain', () => {
    expect(isSubdomain('www.example.com')).toBe(0);
    expect(isSubdomain('https://www.example.com/page.html')).toBe(0);
  });
});
