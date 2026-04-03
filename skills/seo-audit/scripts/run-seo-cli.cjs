const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function run(command) {
    console.log(`Running: ${command}`);
    try {
        return execSync(command, { encoding: 'utf8', stdio: 'inherit' });
    } catch (error) {
        console.error(`Error running command: ${command}`);
        return null;
    }
}

const args = process.argv.slice(2);
const command = args[0] || 'help'; 
const projectRoot = args[1] || process.cwd();
const origin = args[2] || 'http://localhost:3000';

const auditDir = path.join(process.cwd(), 'tooling/seo-audit');
const pnpm = 'pnpm';

const routesPath = path.join(process.cwd(), '.outputs/routes.json');
const urlsPath = path.join(process.cwd(), '.outputs/urls.txt');
const actionsPath = path.join(process.cwd(), '.outputs/check-actions.md');

if (command === 'scan') {
    console.log(`\n--- [Stage 1/3] Scan: Analyzing Source Code ---`);
    run(`cd ${auditDir} && ${pnpm} scan -- --project-root ${projectRoot} --origin ${origin}`);
    console.log(`\n✅ Scan complete. Please review the routes in: ${routesPath}`);
    console.log(`👉 IMPORTANT: You can manually edit routes.json to include specific IDs or exclude paths.`);
    console.log(`👉 Next step: Run 'build' when you are ready to generate URLs.`);
}

else if (command === 'build') {
    console.log(`\n--- [Stage 2/3] Build: Generating URL List ---`);
    if (fs.existsSync(routesPath)) {
        run(`cd ${auditDir} && ${pnpm} build -- --routes ${routesPath} --origin ${origin}`);
        console.log(`\n✅ URL list built: ${urlsPath}`);
        console.log(`👉 Next step: Run 'check' to start auditing these URLs.`);
    } else {
        console.error(`❌ Error: routes.json not found. Please run 'scan' first.`);
    }
}

else if (command === 'check') {
    console.log(`\n--- [Stage 3/3] Check: Auditing URLs ---`);
    const isUrlMode = projectRoot.startsWith('http');
    let checkCmd = `cd ${auditDir} && ${pnpm} check --origin ${origin}`;
    
    if (isUrlMode) {
        checkCmd += ` --urls ${projectRoot}`;
    } else if (fs.existsSync(urlsPath)) {
        checkCmd += ` --urls ${urlsPath}`;
    } else if (fs.existsSync(routesPath)) {
        checkCmd += ` --routes ${routesPath}`;
    } else {
        console.error(`❌ Error: No URLs or routes found to check. Run 'scan' and 'build' first, or provide a URL.`);
        process.exit(1);
    }
    
    run(checkCmd);
    
    // Output the actions markdown for the LLM to read
    if (fs.existsSync(actionsPath)) {
        console.log(`\n--- SEO Audit Actions & Fixes (From ${actionsPath}) ---`);
        const actionsContent = fs.readFileSync(actionsPath, 'utf8');
        console.log(actionsContent);
    } else {
        console.log(`\n✅ Audit complete, but check-actions.md was not generated.`);
    }
}

else {
    console.log(`
Usage:
  node run-seo-cli.cjs scan [projectRoot] [origin]  - Scan source code for routes.
  node run-seo-cli.cjs build [projectRoot] [origin] - Build URL list from routes.json.
  node run-seo-cli.cjs check [URL|projectRoot] [origin] - Audit URLs and report fixes.
    `);
}
