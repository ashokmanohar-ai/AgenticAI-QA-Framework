'use strict';

const copilot = require('./copilot.cjs');

async function main() {
    try {
        console.log('Node version:', process.version);
        console.log('Platform:', process.platform);
        console.log('Architecture:', process.arch);
        console.log('Script:', __filename);

        const result = await copilot.status();

        console.log('\n=== COPILOT CONNECTION RESULT ===');
        console.log(JSON.stringify(result, null, 2));

        if (result.authenticated) {
            console.log('\nSUCCESS: Copilot authenticated.');
            console.log('Available models:', result.models.length);
        } else {
            console.log('\nFAILED: Authentication unavailable.');
            process.exitCode = 1;
        }

    } catch (error) {
        console.error('\n=== COPILOT ERROR ===');
        console.error(error.stack);

        if (error.cause) {
            console.error('\nUnderlying cause:');
            console.error(error.cause.stack);
        }

        process.exitCode = 1;
    }
}

main();
