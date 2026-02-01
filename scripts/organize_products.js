import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SOURCE_DIR = path.resolve(__dirname, '../LUNELA');
const DEST_BASE_DIR = path.resolve(__dirname, '../public/products');
const DATA_FILE = path.resolve(__dirname, '../src/data/products.json');

// Mappings based on directory names found (including trailing spaces if any)
const DIR_MAPPING = {
    'Bodys': 'bodys',
    'Camisetas Caballero ': 'hombre',
    'Camisetas Sin Manga Dama': 'camisetas',
    'Camisetas con Manga para Dama': 'camisetas',
    'Corsets ': 'corsets',
};

// Ensure destination base exists
if (!fs.existsSync(DEST_BASE_DIR)) {
    fs.mkdirSync(DEST_BASE_DIR, { recursive: true });
}

// Ensure data directory exists
const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

const products = [];
let productIdCounter = 1;

async function processDirectories() {
    try {
        if (!fs.existsSync(SOURCE_DIR)) {
            console.error(`Source directory not found: ${SOURCE_DIR}`);
            return;
        }

        const entries = fs.readdirSync(SOURCE_DIR, { withFileTypes: true });

        for (const entry of entries) {
            if (entry.isDirectory()) {
                const sourceName = entry.name;
                const mappedCategory = DIR_MAPPING[sourceName];

                if (mappedCategory) {
                    console.log(`Processing directory: "${sourceName}" -> category: "${mappedCategory}"`);
                    const categoryDir = path.join(SOURCE_DIR, sourceName);
                    const destCategoryDir = path.join(DEST_BASE_DIR, mappedCategory);

                    if (!fs.existsSync(destCategoryDir)) {
                        fs.mkdirSync(destCategoryDir, { recursive: true });
                    }

                    const files = fs.readdirSync(categoryDir);

                    for (const file of files) {
                        // Filter for images (simple check)
                        if (!/\.(jpg|jpeg|png|webp)$/i.test(file)) continue;

                        const sourcePath = path.join(categoryDir, file);

                        // Generate clean name
                        const ext = path.extname(file);
                        const nameWithoutExt = path.basename(file, ext);

                        // "Pretty name": replace special chars with spaces, capitalize words
                        // Example: "body_rojo" -> "Body Rojo"
                        const prettyName = nameWithoutExt
                            .replace(/[-_]/g, ' ')
                            .replace(/\s+/g, ' ')
                            .trim()
                            .split(' ')
                            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                            .join(' ');

                        // Safe filename for web
                        const safeFilename = nameWithoutExt
                            .toLowerCase()
                            .replace(/[^a-z0-9]/g, '-')
                            + ext.toLowerCase();

                        const destPath = path.join(destCategoryDir, safeFilename);

                        // Copy file (using copyFile to be safe, can change to rename for move)
                        fs.copyFileSync(sourcePath, destPath);
                        console.log(`  Copied: ${file} -> ${mappedCategory}/${safeFilename}`);

                        // Add to product list
                        products.push({
                            id: productIdCounter++,
                            name: prettyName,
                            material: "Material por defecto", // Placeholder, logic for material not specified
                            category: mappedCategory,
                            image: `/products/${mappedCategory}/${safeFilename}`
                        });
                    }
                } else {
                    console.warn(`Skipping unmapped directory: "${sourceName}"`);
                }
            }
        }

        // Write JSON file
        fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2), 'utf-8');
        console.log(`\nSuccessfully generated product list with ${products.length} items at ${DATA_FILE}`);

    } catch (err) {
        console.error("Error processing directories:", err);
    }
}

processDirectories();
