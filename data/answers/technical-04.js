window.BQ_ANSWERS['technical-04'] = {
    situation: `
        <p>During my <span class="replaceable">[capstone project]</span>, our team of <span class="replaceable">[4 developers]</span> was building a <span class="replaceable">[healthcare scheduling system]</span>. Early on, I noticed code quality issues creeping in:</p>
        <ul>
            <li>No consistent code style—each person formatted differently</li>
            <li>No tests—features broke when others made changes</li>
            <li>No code review—bugs made it to main branch</li>
            <li>Inconsistent commit messages—hard to understand history</li>
        </ul>
    `,
    task: `
        <p>I wanted to <span class="scoring-point">establish quality practices</span> that the team would actually adopt, improving our codebase without slowing down development significantly.</p>
    `,
    action: `
        <p><span class="scoring-point">I introduced quality practices incrementally:</span></p>
        <ul>
            <li><span class="scoring-point">1. Start with Quick Wins</span>:
                <ul>
                    <li>Set up <span class="replaceable">[ESLint + Prettier]</span> with auto-formatting on save</li>
                    <li>Added <span class="replaceable">[Husky pre-commit hooks]</span> to enforce formatting</li>
                    <li>Result: Immediate consistency, zero ongoing effort</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Introduce Testing Culture</span>:
                <ul>
                    <li>Set up <span class="replaceable">[Jest]</span> and wrote first tests myself as examples</li>
                    <li>Proposed rule: "New features need at least 1 happy path test"</li>
                    <li>Paired with teammates to help them write their first tests</li>
                    <li>Set up <span class="replaceable">[GitHub Actions CI]</span> to run tests automatically</li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Establish Code Review</span>:
                <ul>
                    <li>Created PR template with checklist</li>
                    <li>Proposed: all PRs need 1 approval before merge</li>
                    <li>Led by example: gave thorough, constructive reviews</li>
                    <li>Created short guidelines: "How to give good code review"</li>
                </ul>
            </li>
            <li><span class="scoring-point">4. Make It Sustainable</span>:
                <ul>
                    <li>Automated everything possible (CI/CD, formatting, linting)</li>
                    <li>Kept rules minimal—only essential checks, not bureaucracy</li>
                    <li>Celebrated when tests caught bugs before production</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Test coverage grew from <span class="replaceable">[0% to 65%]</span></li>
            <li>Bugs reaching main branch decreased by <span class="replaceable">[~80%]</span> (estimated from git history)</li>
            <li>Code reviews caught <span class="replaceable">[3 significant bugs]</span> that would have been costly to fix later</li>
            <li>New team members could onboard faster with consistent codebase</li>
            <li>Final project received <span class="scoring-point">praise for code quality</span> from the professor</li>
        </ul>
        <p><span class="scoring-point">Key specific example</span>: Our code review process caught a <span class="replaceable">[SQL injection vulnerability]</span> in a teammate's PR before it was merged. Without review, this would have been a security issue in our healthcare app.</p>
    `,
    scoringPoints: [
        'Shows INITIATIVE—proactively improved team practices',
        'Demonstrates PRAGMATIC approach—started with quick wins',
        'Exhibits TEACHING ability—helped teammates adopt practices',
        'Shows AUTOMATION mindset—reduced manual burden',
        'Demonstrates BALANCE—quality without bureaucracy',
        'Exhibits MEASUREMENT—tracked improvement metrics',
        'Shows SPECIFIC IMPACT—concrete example of review catching bug'
    ],
    replaceGuide: `
        <p><strong>可替换的质量实践：</strong></p>
        <ul>
            <li>引入测试框架（Jest, pytest, JUnit）</li>
            <li>设置CI/CD pipeline</li>
            <li>建立code review流程</li>
            <li>引入type checking（TypeScript, mypy）</li>
            <li>设置linting和formatting</li>
            <li>建立文档标准</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>工具</strong>：使用你熟悉的具体工具</li>
            <li><strong>指标</strong>：test coverage%、bug reduction等</li>
            <li><strong>具体例子</strong>：必须有一个质量提升挽救的具体案例</li>
        </ul>
    `,
    tips: `
        <p><strong>回答要点：</strong></p>
        <ul>
            <li>不要只说"我们写测试"——说明如何推动团队采纳</li>
            <li>展示循序渐进的方式，不是强制命令</li>
            <li>必须有具体例子：质量实践如何 prevented 一个问题</li>
            <li>强调自动化——减少人的负担</li>
        </ul>
        <p><strong>面试官想看到：</strong></p>
        <ul>
            <li>你对代码质量有主动意识</li>
            <li>你能影响团队而不是只管自己</li>
            <li>你理解质量和速度的平衡</li>
        </ul>
    `
};
