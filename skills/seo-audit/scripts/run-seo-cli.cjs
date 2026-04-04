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

const auditDir = path.join(process.cwd(), 'seo-audit');
const pnpm = 'pnpm';

const routesPath = path.join(process.cwd(), '.outputs/routes.json');
const urlsPath = path.join(process.cwd(), '.outputs/urls.txt');
const actionsPath = path.join(process.cwd(), '.outputs/action-plan.md');

if (command === 'discover') {
    console.log(`\n--- [Stage 1/3] Discover: Analyzing Source Code ---`);
    run(`cd ${auditDir} && ${pnpm} run run:discover -- --project-root ${projectRoot} --origin ${origin}`);
    console.log(`\n✅ Discover complete. Please review the routes in: ${routesPath}`);
    console.log(`👉 IMPORTANT: You can manually edit routes.json to include specific IDs or exclude paths.`);
    console.log(`👉 Next step: Run 'generate' when you are ready to generate URLs.`);
}

else if (command === 'generate') {
    console.log(`\n--- [Stage 2/3] Generate: Building URL List ---`);
    if (fs.existsSync(routesPath)) {
        run(`cd ${auditDir} && ${pnpm} run run:generate -- --routes ${routesPath} --origin ${origin}`);
        console.log(`\n✅ URL list generated: ${urlsPath}`);
        console.log(`👉 Next step: Run 'audit' to start auditing these URLs.`);
    } else {
        console.error(`❌ Error: routes.json not found. Please run 'discover' first.`);
    }
}

else if (command === 'audit') {
    console.log(`\n--- [Stage 3/3] Audit: Auditing URLs ---`);
    const isUrlMode = projectRoot.startsWith('http');
    let auditCmd = `cd ${auditDir} && ${pnpm} run run:audit -- --origin ${origin}`;
    
    if (isUrlMode) {
        auditCmd += ` --urls ${projectRoot}`;
    } else if (fs.existsSync(urlsPath)) {
        auditCmd += ` --urls ${urlsPath}`;
    } else if (fs.existsSync(routesPath)) {
        auditCmd += ` --routes ${routesPath}`;
    } else {
        console.error(`❌ Error: No URLs or routes found to audit. Run 'discover' and 'generate' first, or provide a URL.`);
        process.exit(1);
    }
    
    run(auditCmd);
    
    // Output the actions markdown for the LLM to read
    if (fs.existsSync(actionsPath)) {
        console.log(`\n--- SEO Audit Actions & Fixes (From ${actionsPath}) ---`);
        const actionsContent = fs.readFileSync(actionsPath, 'utf8');
        console.log(actionsContent);
    } else {
        console.log(`\n✅ Audit complete, but action-plan.md was not generated.`);
    }
}

else {
    console.log(`
Usage:
  node run-seo-cli.cjs discover [projectRoot] [origin] - Discover source routes.
  node run-seo-cli.cjs generate [projectRoot] [origin] - Generate URL list from routes.json.
  node run-seo-cli.cjs audit [URL|projectRoot] [origin] - Audit URLs and report fixes.
    `);
}
