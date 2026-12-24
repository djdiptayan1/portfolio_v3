/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.djdiptayan.in',
    generateRobotsTxt: true,
    exclude: ['/certifications'],
    generateIndexSitemap: false,
    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*',
                allow: '/',
            },
        ],
    },
}
