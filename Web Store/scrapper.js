// scraper.js

const axios = require('axios');
const cheerio = require('cheerio');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;

// --- CONFIGURATION ---
// 1. Target URL (A training website designed for scraping)
const targetUrl = 'http://books.toscrape.com/catalogue/category/books/travel_2/index.html'; 

// 2. CSS Selectors for the target website
// These selectors are stable and should work correctly.
const SELECTORS = {
    PRODUCT_ITEM: 'li.col-xs-6.col-sm-4.col-md-3.col-lg-3', // The main li container for each book
    NAME: 'h3 a', // The link containing the book title
    PRICE: '.price_color', // The span with the price
    RATING: '.star-rating', // The div with the star rating class
    LINK: 'h3 a' // The link element itself
};

// 3. Define the CSV file details
const csvWriter = createCsvWriter({
    path: 'books_data.csv',
    header: [
        {id: 'name', title: 'Title'},
        {id: 'price', title: 'Price'},
        {id: 'rating', title: 'Rating'},
        {id: 'link', title: 'Book Link'}
    ]
});
// --------------------


async function scrapeProducts() {
    console.log(`Starting scrape on: ${targetUrl}`);
    
    try {
        // Fetch the HTML content
        const { data } = await axios.get(targetUrl);
        
        // Load the HTML into Cheerio
        const $ = cheerio.load(data);
        const products = [];
        
        // Loop through each product item
        $(SELECTORS.PRODUCT_ITEM).each((index, element) => {
            
            // Extract Name (The title is in the 'title' attribute of the link)
            const name = $(element).find(SELECTORS.NAME).attr('title');
            
            // Extract Price
            const price = $(element).find(SELECTORS.PRICE).text().trim();
            
            // Extract Rating (We get the class, which Cheerio reads as a list of classes)
            // e.g., ['star-rating', 'Two']
            const ratingClasses = $(element).find(SELECTORS.RATING).attr('class');
            const ratingText = ratingClasses.split(' ')[1]; // Takes the second class (e.g., 'Two')

            // Extract Link 
            const relativeLink = $(element).find(SELECTORS.LINK).attr('href');
            // Construct the full URL by replacing the relative part
            const link = 'http://books.toscrape.com/catalogue/' + relativeLink.replace('../../../', ''); 


            if (name) {
                products.push({ name, price, rating: ratingText, link });
            }
        });

        // Write the data to the CSV file
        await csvWriter.writeRecords(products);
        console.log(`\n✅ Success! Scraped ${products.length} products.`);
        console.log('Data successfully saved to books_data.csv in your project folder.');

    } catch (error) {
        console.error('❌ Error during scraping:', error.message);
    }
}

// Run the function
scrapeProducts();