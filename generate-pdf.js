const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
    console.log('🚀 Démarrage de la génération du PDF...');

    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();

        // Charger le fichier HTML
        const htmlPath = path.join(__dirname, 'cv-ats.html');
        const htmlContent = fs.readFileSync(htmlPath, 'utf8');

        await page.setContent(htmlContent, {
            waitUntil: 'networkidle0'
        });

        // Générer le PDF
        const pdfPath = path.join(__dirname, 'CV-Arnaud-Barotteaux-ATS.pdf');
        await page.pdf({
            path: pdfPath,
            format: 'A4',
            printBackground: true,
            margin: {
                top: '0mm',
                right: '0mm',
                bottom: '0mm',
                left: '0mm'
            }
        });

        console.log('✅ PDF généré avec succès:', pdfPath);
    } catch (error) {
        console.error('❌ Erreur lors de la génération du PDF:', error);
        throw error;
    } finally {
        await browser.close();
    }
}

generatePDF();
