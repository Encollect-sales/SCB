const { defineConfig } = require('cypress');
const path = require('path');
const fs = require('fs');
const XLSX = require('xlsx');
const excelUtils = require('./cypress/e2e/utils/excelutils.js');

module.exports = defineConfig({
    projectId: 'tb2cx2',
    reporter: 'cypress-mochawesome-reporter',

    e2e: {
        setupNodeEvents(on, config) {

            require('cypress-mochawesome-reporter/plugin')(on);

            on('task', {

                fileExists(filePath) {
                    return fs.existsSync(filePath);
                },

                getExcelData(filePath) {
                    const resolvedFilePath = path.join(
                        config.projectRoot,
                        'cypress',
                        'e2e',
                        filePath
                    );

                    return excelUtils.readExcelFile(resolvedFilePath);
                },

                updateExcelCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateProductMasterTemplateCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateBankMasterTemplateCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateBulktrailCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updatePrimaryAgency_CustomerlevelCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateENCollectSecondaryAllocationCollectionStaff_CustomerlevelCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateAllocationToOwner_customeridLevelCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateUnAllocation_acclevelCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateUnAllocation_customeridlevelCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateBulkPaymentsUploadTemplateCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateAgentCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateStaffCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateAgentTemplateCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateAgencyTemplateCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                updateStaffTemplateCell({ filePath, sheetName, data }) {
                    return excelUtils.writeExcelFile(
                        filePath,
                        sheetName,
                        data
                    );
                },

                moveFileToFixtures({ fileName }) {

                    const downloadsFolder = path.join(
                        config.projectRoot,
                        'cypress',
                        'downloads'
                    );

                    const fixturesFolder = path.join(
                        config.projectRoot,
                        'cypress',
                        'fixtures'
                    );

                    const source = path.join(
                        downloadsFolder,
                        fileName
                    );

                    const destination = path.join(
                        fixturesFolder,
                        fileName
                    );

                    if (!fs.existsSync(source)) {
                        throw new Error(
                            `File not found in downloads folder: ${source}`
                        );
                    }

                    if (!fs.existsSync(fixturesFolder)) {
                        fs.mkdirSync(
                            fixturesFolder,
                            { recursive: true }
                        );
                    }

                    if (fs.existsSync(destination)) {
                        try {
                            fs.unlinkSync(destination);
                        } catch (error) {
                            throw new Error(
                                `Unable to remove existing fixture file: ${destination}. ${error.message}`
                            );
                        }
                    }

                    try {
                        fs.copyFileSync(
                            source,
                            destination
                        );
                    } catch (error) {
                        throw new Error(
                            `Unable to copy file from ${source} to ${destination}. ${error.message}`
                        );
                    }

                    return `File copied successfully: ${fileName}`;
                },

                readAgentTemplateFirstName({ filePath, sheetName }) {

                    const workbook = XLSX.readFile(filePath);

                    const worksheet = workbook.Sheets[sheetName];

                    if (!worksheet) {
                        throw new Error(
                            `Sheet not found: ${sheetName}`
                        );
                    }

                    const firstNameCell = worksheet['B2'];

                    if (!firstNameCell) {
                        throw new Error(
                            'First Name not found in cell B2'
                        );
                    }

                    return firstNameCell.v;
                },

                readAgencyTemplateName({ filePath, sheetName }) {

                    const workbook = XLSX.readFile(filePath);

                    const worksheet = workbook.Sheets[sheetName];

                    if (!worksheet) {
                        throw new Error(
                            `Sheet not found: ${sheetName}`
                        );
                    }

                    const agencyNameCell = worksheet['D2'];

                    if (!agencyNameCell) {
                        throw new Error(
                            'Agency Name not found in cell D2'
                        );
                    }

                    return agencyNameCell.v;
                },

                readStaffNameFromProcessedFile({ filePath, sheetName }) {

                    const workbook = XLSX.readFile(filePath);

                    const worksheet = workbook.Sheets[sheetName];

                    if (!worksheet) {
                        throw new Error(
                            `Sheet not found: ${sheetName}`
                        );
                    }

                    const nameCell = worksheet['C2'];

                    if (!nameCell) {
                        throw new Error(
                            'Staff First Name not found in cell C2'
                        );
                    }

                    return nameCell.v;
                },

                moveAgentTemplateToFixtures({ fileName }) {

                    const downloadsFolder = path.join(
                        config.projectRoot,
                        'cypress',
                        'downloads'
                    );

                    const fixturesFolder = path.join(
                        config.projectRoot,
                        'cypress',
                        'fixtures'
                    );

                    const source = path.join(
                        downloadsFolder,
                        fileName
                    );

                    const destination = path.join(
                        fixturesFolder,
                        fileName
                    );

                    if (!fs.existsSync(source)) {
                        throw new Error(
                            `File not found: ${source}`
                        );
                    }

                    if (!fs.existsSync(fixturesFolder)) {
                        fs.mkdirSync(
                            fixturesFolder,
                            { recursive: true }
                        );
                    }

                    if (fs.existsSync(destination)) {
                        fs.unlinkSync(destination);
                    }

                    try {
                        fs.copyFileSync(
                            source,
                            destination
                        );
                    } catch (error) {
                        throw new Error(
                            `Unable to copy ${source} to ${destination}. ${error.message}`
                        );
                    }

                    return `File copied successfully: ${fileName}`;
                },

                moveAllDownloadsToFixtures() {

                    const downloadsFolder = path.join(
                        config.projectRoot,
                        'cypress',
                        'downloads'
                    );

                    const fixturesFolder = path.join(
                        config.projectRoot,
                        'cypress',
                        'fixtures'
                    );

                    if (!fs.existsSync(downloadsFolder)) {
                        return `Downloads folder not found: ${downloadsFolder}`;
                    }

                    if (!fs.existsSync(fixturesFolder)) {
                        fs.mkdirSync(
                            fixturesFolder,
                            { recursive: true }
                        );
                    }

                    const files = fs.readdirSync(
                        downloadsFolder
                    );

                    if (files.length === 0) {
                        return `No files found in ${downloadsFolder}`;
                    }

                    let movedFiles = 0;
                    let skippedFiles = 0;

                    files.forEach(file => {

                        const sourcePath = path.join(
                            downloadsFolder,
                            file
                        );

                        const destPath = path.join(
                            fixturesFolder,
                            file
                        );

                        try {

                            if (fs.existsSync(destPath)) {
                                fs.unlinkSync(destPath);
                            }

                            fs.copyFileSync(
                                sourcePath,
                                destPath
                            );

                            fs.unlinkSync(
                                sourcePath
                            );

                            movedFiles++;

                        } catch (error) {

                            skippedFiles++;

                            console.log(
                                `Skipped ${file}: ${error.message}`
                            );
                        }
                    });

                    return `Moved ${movedFiles} file(s) from downloads to fixtures. Skipped ${skippedFiles} locked file(s).`;
                }
            });

            return config;
        },

        specPattern: 'cypress/e2e/tests/**/*.cy.js',

        screenshotOnRunFailure: true,

        video: false
    }
});
