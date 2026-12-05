'use strict';

const copilot = require('./copilot.cjs');

async function main() {
    try {
        console.log('=== COPILOT LIVE INFERENCE TEST ===');

        const result = await copilot.status();

        if (!result.authenticated) {
            throw new Error('Copilot authentication unavailable.');
        }

        console.log('Authentication: SUCCESS');
        console.log('Available models:', result.models.length);

        const model = process.argv[2] || 'claude-haiku-4.5';

        console.log('Selected model:', model);

        const agent = {
            id: 'pipeline',
            name: 'Pipeline Orchestrator',
            file: 'pipeline-orchestrator',
            skills: [
                'knowledge-pipeline-plan',
                'knowledge-quality-gates',
                'knowledge-guardrails'
            ]
        };

        console.log('Starting live model inference...');

        const response = await copilot.ask({
            agent,
            model,
            prompt: 'Discover application pages and navigation links.',
            kind: 'plan'
        });

        console.log('\n=== MODEL RESPONSE ===');
        console.log(JSON.stringify(response, null, 2));

        if (!['navigate', 'discover'].includes(response?.mode)
            || Object.keys(response).length !== 1) {
            throw new Error('Unexpected planning response.');
        }

        console.log('\nSUCCESS: Live model inference completed.');

    } catch (error) {
        console.error('\n=== INFERENCE FAILED ===');
        console.error('Error name:', error.name);
        console.error('Error code:', error.code || 'UNKNOWN');
        console.error('Error message:', error.message);
        console.error('Stack:', error.stack);

        process.exitCode = 1;
    }
}

main();
