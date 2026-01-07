window.BQ_ANSWERS['team-02'] = {
    situation: `
        <p>During a <span class="replaceable">[group project in my software engineering course]</span>, I had a conflict with a teammate over <span class="replaceable">[code ownership and commit practices]</span>. He would frequently modify my code without discussing it first, sometimes breaking functionality. When I raised it, he said he was "just improving things."</p>
        <p>Tension was building and affecting team morale.</p>
    `,
    task: `
        <p>I needed to <span class="scoring-point">resolve the conflict</span> in a way that established healthy collaboration norms while preserving our working relationship.</p>
    `,
    action: `
        <p><span class="scoring-point">I addressed this directly but constructively:</span></p>
        <ul>
            <li><span class="scoring-point">1. Private Conversation</span>:
                <ul>
                    <li>Asked to talk privately—not in group chat or meeting</li>
                    <li>Started with: "I want to figure out how we can work together better"</li>
                    <li>Avoided accusatory language—focused on impact, not intent</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Active Listening</span>:
                <ul>
                    <li>Asked him to explain his perspective first</li>
                    <li>Learned: He genuinely thought he was helping improve code quality</li>
                    <li>He didn't realize his changes were breaking things</li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Shared My Perspective</span>:
                <ul>
                    <li>Used "I" statements: "I feel frustrated when I find my code changed without discussion"</li>
                    <li>Gave specific examples with specific impact (broken tests, wasted debugging time)</li>
                    <li>Acknowledged his good intentions</li>
                </ul>
            </li>
            <li><span class="scoring-point">4. Collaborate on Solution</span>:
                <ul>
                    <li>Asked: "How can we both get what we need?"</li>
                    <li>Agreed on process: code review via PRs before merging</li>
                    <li>He could suggest improvements, I'd review and merge</li>
                    <li>Applied same process in reverse for his code</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Conflict resolved within <span class="replaceable">[one conversation]</span></li>
            <li>We implemented PR-based workflow that prevented future issues</li>
            <li>His code suggestions through PRs actually did improve quality</li>
            <li>Working relationship improved—we became <span class="scoring-point">better collaborators</span></li>
            <li>Other teammates adopted the same PR practice</li>
        </ul>
        <p><span class="scoring-point">Key insight</span>: Most conflicts come from misaligned expectations, not malicious intent. Addressing issues directly and finding mutual solutions works better than avoidance or escalation.</p>
    `,
    scoringPoints: [
        'Shows DIRECT COMMUNICATION—addressed issue, didn\'t avoid',
        'Demonstrates PRIVACY—handled 1:1, not publicly',
        'Exhibits ACTIVE LISTENING—understood other perspective',
        'Shows NON-DEFENSIVE approach—used "I" statements',
        'Demonstrates COLLABORATIVE PROBLEM SOLVING—found mutual solution',
        'Exhibits RELATIONSHIP PRESERVATION—ended up with better relationship'
    ],
    replaceGuide: `
        <p><strong>常见的同事冲突类型：</strong></p>
        <ul>
            <li>Code ownership/修改争议</li>
            <li>工作方式/coding style分歧</li>
            <li>Credit/recognition分配不公</li>
            <li>Workload分配不均</li>
            <li>沟通风格冲突</li>
            <li>技术决策分歧</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>冲突内容</strong>：选择一个你成功解决的冲突</li>
            <li><strong>解决过程</strong>：保持"私下→倾听→表达→共同解决"框架</li>
            <li><strong>结果</strong>：必须是positive—关系改善或至少不再是问题</li>
        </ul>
    `,
    tips: `
        <p><strong>冲突解决的黄金法则：</strong></p>
        <ol>
            <li><strong>Private first</strong>: 永远先私下解决</li>
            <li><strong>Listen first</strong>: 先理解对方perspective</li>
            <li><strong>"I" statements</strong>: 描述impact，不指责</li>
            <li><strong>Assume good intent</strong>: 大多数人不是故意的</li>
            <li><strong>Collaborate on solution</strong>: 一起想办法</li>
        </ol>
        <p><strong>这道题和general-08类似，但这个更侧重个人冲突</strong></p>
    `
};
