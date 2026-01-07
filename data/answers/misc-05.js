window.BQ_ANSWERS['misc-05'] = {
    situation: `
        <p>During my <span class="replaceable">[capstone project demo day]</span>, we discovered a critical bug <span class="replaceable">[2 hours before the presentation]</span>. Our <span class="replaceable">[real-time sync feature]</span> broke when more than 3 users connected simultaneously—exactly what we planned to demo.</p>
    `,
    task: `
        <p>I needed to <span class="scoring-point">fix the issue quickly</span> while maintaining quality, and manage my stress to think clearly under pressure.</p>
    `,
    action: `
        <p><span class="scoring-point">I handled the crisis methodically:</span></p>
        <ul>
            <li><span class="scoring-point">1. Stay Calm</span>:
                <ul>
                    <li>Took a breath—panic wouldn't help</li>
                    <li>Told the team: "We have 2 hours. Let's focus on diagnosing first."</li>
                    <li>Set timer: 30 min to diagnose, then decide if we fix or pivot demo</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Rapid Diagnosis</span>:
                <ul>
                    <li>Reproduced the bug consistently</li>
                    <li>Checked logs—found <span class="replaceable">[race condition in session handling]</span></li>
                    <li>Root cause identified in <span class="replaceable">[20 minutes]</span></li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Pragmatic Fix</span>:
                <ul>
                    <li>Full fix would take hours—not an option</li>
                    <li>Applied <span class="replaceable">[mutex lock]</span> as quick fix (not elegant, but worked)</li>
                    <li>Added logging to catch if issue recurred</li>
                </ul>
            </li>
            <li><span class="scoring-point">4. Test Thoroughly</span>:
                <ul>
                    <li>Tested with <span class="replaceable">[5 concurrent users]</span>—more than demo required</li>
                    <li>Ran multiple test cycles to ensure stability</li>
                </ul>
            </li>
            <li><span class="scoring-point">5. Prepare Backup</span>:
                <ul>
                    <li>Had teammate prepare demo script that avoided the risky flow</li>
                    <li>If fix failed, we had a fallback plan</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Fix deployed <span class="replaceable">[45 minutes before demo]</span></li>
            <li>Demo went flawlessly—no issues</li>
            <li>Professor praised our <span class="scoring-point">"professional handling of the last-minute issue"</span></li>
            <li>Later refactored to proper fix, learning from the root cause</li>
        </ul>
        <p><span class="scoring-point">How I felt about it:</span></p>
        <ul>
            <li>Initially: stressed (natural reaction)</li>
            <li>During: focused—adrenaline helped</li>
            <li>After: relieved, proud we handled it well, motivated to prevent future issues</li>
        </ul>
    `,
    scoringPoints: [
        'Shows COMPOSURE under pressure—didn\'t panic',
        'Demonstrates SYSTEMATIC DEBUGGING—methodical approach',
        'Exhibits PRAGMATISM—quick fix over perfect fix when time-constrained',
        'Shows RISK MANAGEMENT—prepared backup plan',
        'Demonstrates TESTING—validated fix thoroughly',
        'Exhibits REFLECTION—learned from the experience'
    ],
    replaceGuide: `
        <p><strong>Last-minute changes的常见场景：</strong></p>
        <ul>
            <li>Demo/presentation前发现bug</li>
            <li>发布前需要紧急修复</li>
            <li>客户反馈需要immediate response</li>
            <li>需求变更在deadline前</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>具体问题</strong>：你遇到的紧急情况</li>
            <li><strong>时间压力</strong>：多少时间解决</li>
            <li><strong>解决方法</strong>：pragmatic fix</li>
            <li><strong>感受</strong>：诚实描述stressed但handled well</li>
        </ul>
    `,
    tips: `
        <p><strong>这道题的核心是"how did you feel"：</strong></p>
        <ul>
            <li>承认stress是正常的</li>
            <li>展示你能manage emotions to stay effective</li>
            <li>说明你learn from the experience</li>
        </ul>
        <p><strong>好的回答展示：</strong></p>
        <ul>
            <li>Composure under pressure</li>
            <li>Methodical problem-solving</li>
            <li>Pragmatic decision-making</li>
            <li>Self-awareness about emotions</li>
        </ul>
    `
};
