// Returns the hostname of a URL or bare domain, without scheme, port, path, query or fragment
const getHostname = (url) => {
    return url
        .replace(/^[a-z][a-z0-9+.-]*:\/\//i, "")
        .split(/[/?#]/)[0]
        .split(":")[0];
};

// Checks to see if a domain is a subdomain, based on how many periods its hostname has
const isSubdomain = (url) => {
    try {
        let splitDomain = getHostname(url).replace("www.", "");
        splitDomain = splitDomain.split(".");

        if (splitDomain.length > 2) {
            return 1;
        }
        return 0;
    } catch (error) {
        console.log("Subdomain Check Error: ", error)
    }
}

module.exports = isSubdomain;