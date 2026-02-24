const { image_search } = require('duckduckgo-images-api');
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const queries = [
    { keyword: 'mumbai taj mahal palace hotel exterior high resolution', name: 'hero-mumbai' },
    { keyword: 'mumbai luxury hotel reception elegant', name: 'lobby-elegant' },
    { keyword: 'luxury hotel interior abstract detail texture gold', name: 'lobby-detail' },
    { keyword: 'mumbai luxury hotel presidential suite bedroom', name: 'suite-presidential' },
    { keyword: 'mumbai 5 star hotel room sea view', name: 'suite-signature' },
    { keyword: 'mumbai heritage hotel room traditional', name: 'suite-heritage' },
    { keyword: 'mumbai luxury hotel rooftop infinity pool', name: 'infinity-pool' },
    { keyword: 'mumbai luxury hotel fine dining restaurant interior', name: 'dining-saffron' },
    { keyword: 'mumbai luxury hotel japanese restaurant sushi', name: 'dining-umi' },
    { keyword: 'luxury hotel jazz bar whiskey cigar lounge', name: 'dining-goldbar' },
    { keyword: 'professional business woman portrait luxury hotel', name: 'testimonial-user' },
    { keyword: 'mumbai marine drive night map dark mode', name: 'map-mumbai' },
    { keyword: 'mumbai luxury hotel spa treatment room massage', name: 'wellness-spa' },
    { keyword: 'mumbai luxury hotel gym fitness modern equipment', name: 'wellness-fitness' },
    { keyword: 'mumbai luxury hotel romantic private dinner', name: 'experiences-dining' },
    { keyword: 'mumbai local heritage tour experience', name: 'experiences-heritage' }
];

const destDir = path.join(__dirname, 'src', 'assets', 'images');
if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

async function downloadImage(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        const client = url.startsWith('https') ? https : http;
        const req = client.get(url, (response) => {
            if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
                // Handle redirect
                const newUrl = new URL(response.headers.location, url).href;
                downloadImage(newUrl, dest).then(resolve).catch(reject);
                return;
            }
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to download image: ${response.statusCode}`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                resolve(true);
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => { });
            reject(err);
        });

        // Timeout
        req.setTimeout(5000, () => {
            req.abort();
            reject(new Error('Request timeout'));
        });
    });
}

(async () => {
    for (const q of queries) {
        console.log(`Searching for: ${q.keyword}`);
        try {
            const results = await image_search({ query: q.keyword, moderate: false });
            let downloaded = false;
            for (let res of results.slice(0, 10)) {
                if (!res.image || !res.image.startsWith('http')) continue;
                const urlToUse = res.image;
                const extMatch = urlToUse.match(/\.(jpg|jpeg|png|webp)(\?|$)/i);
                const ext = extMatch ? extMatch[1].toLowerCase() : 'jpg';
                const destPath = path.join(destDir, `${q.name}.${ext}`);

                try {
                    console.log(`  Trying to download: ${urlToUse}`);
                    await downloadImage(urlToUse, destPath);
                    console.log(`=> Successfully downloaded ${q.name}.${ext}`);
                    downloaded = true;
                    break;
                } catch (e) {
                    console.log(`  Failed downloading ${urlToUse}: ${e.message}`);
                }
            }
            if (!downloaded) {
                console.log(`=> Failed to find any working image for ${q.name}`);
            }
        } catch (err) {
            console.error(`Error scraping ${q.keyword}:`, err);
        }
    }
    console.log('All images processed! Please check src/assets/images');
})();
